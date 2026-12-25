import { render, screen, fireEvent, act } from '@testing-library/react';
import { analyzePrompt } from '@/lib/intentParser';
import { selectQuestions } from '@/lib/questionSelector';
import { generateSettings, validateAssessment } from '@/lib/assessmentGenerator';
import Index from '@/pages/Index';

function ok(prompt: string) {
  const result = analyzePrompt(prompt);
  if (result.status !== 'ok') throw new Error(`${prompt}: ${result.message}`);
  return result;
}
const rejected = (prompt: string) => {
  const result = analyzePrompt(prompt);
  return result.status === 'rejected' ? result.title : `accepted: ${result.intent.role}`;
};
// Selection is random, so collect many runs
const allQuestions = (prompt: string) =>
  Array.from({ length: 200 }, () => selectQuestions(ok(prompt).intent)).flat();

describe('valid requests', () => {
  it('uses explicitly named skills only', () => {
    const { intent } = ok('I need a Python developer.');
    expect(intent.skills).toEqual(['Python']);
    expect(new Set(allQuestions('I need a Python developer.').map(q => q.skill))).toEqual(new Set(['Python']));
  });

  it.each([
    ['Looking for someone who builds server-side applications.', 'Backend Developer'],
    ['We want a person who designs REST APIs', 'Backend Developer'],
    ['Seeking someone who creates user interfaces', 'Frontend Developer'],
    ['Looking for a software development intern', 'Software Engineer'],
    ['Recruiting a full-stack dev, front end and back end', 'Full Stack Developer'],
  ])('understands "%s"', (prompt, role) => {
    expect(ok(prompt).intent.role).toBe(role);
  });

  it('accepts "how about" phrasing', () => {
    expect(ok('How about a senior Java engineer').intent.skills).toEqual(['Java']);
  });

  it('understands equivalent skill wording and experience in years', () => {
    const { intent } = ok('Hiring a coder: Django, Postgres and problem-solving, 6 yrs experience');
    expect(intent.skills).toEqual(['Python', 'SQL', 'Algorithms']);
    expect(intent.seniority).toBe('Senior');
  });

  it('discloses an assumed experience level', () => {
    const result = ok('I need a Python developer.');
    expect(result.intent.seniority).toBe('Mid');
    expect(result.notices.join()).toMatch(/Mid was assumed/);
  });

  it('keeps an unfamiliar title when skills are given', () => {
    expect(ok('Senior blockchain developer with TypeScript').intent.role).toBe('Blockchain Developer');
  });

  it('reports unsupported skills next to supported ones', () => {
    const result = ok('Developer with Python and Go');
    expect(result.intent.skills).toEqual(['Python']);
    expect(result.notices.join()).toMatch(/Not assessed.*Go/);
  });

  it('never gives interns Hard questions', () => {
    expect(allQuestions('Python intern').some(q => q.difficulty === 'Hard')).toBe(false);
  });

  it.each([
    'Looking for a mid-level backend developer with strong Python, SQL, and problem-solving skills',
    'Hiring a senior React developer with TypeScript experience for our frontend team',
    'Need an intern with basic JavaScript and data structures knowledge',
    'Seeking a junior full-stack developer proficient in Node.js and SQL',
  ])('built-in example still works: %s', prompt => {
    const { intent } = ok(prompt);
    const questions = selectQuestions(intent);
    const settings = generateSettings(intent, questions);
    expect(questions.length).toBeGreaterThan(1);
    expect(validateAssessment(intent, settings, questions).skill_coverage_complete).toBe(true);
    expect(questions.every(q => intent.skills.includes(q.skill))).toBe(true);
  });
});

describe('word matching and constraints', () => {
  it.each(['internal developer', 'developer for an international team', 'remote developer for internal tools'])('"%s" is not an intern', prompt => {
    expect(ok(prompt).intent.seniority).not.toBe('Intern');
  });
  it('does not find skills inside other words', () => {
    expect(ok('developer to handle JSON feedback').intent.skills).toEqual(['Algorithms', 'Data Structures']);
    expect(ok('JavaScript developer').intent.skills).toEqual(['JavaScript']);
  });
  it('reads time, negation and proctoring', () => {
    expect(ok('Python developer, 1.5 hours, no proctoring').intent.constraints).toEqual({ maxTime: 90, proctoring: false });
    expect(ok('Python developer, no React').intent.skills).toEqual(['Python']);
  });
});

describe('requests that must not produce an assessment', () => {
  it.each([
    ['I want to hire a chef.', 'Role not supported'],
    ['Tell me a joke.', 'This is not a hiring request'],
    ['What is Python?', 'This is not a hiring request'],
    ['My React app is broken, fix it', 'This is not a hiring request'],
    ['Someone who can automate our deployments', 'No matching questions available'],
    ['', 'Nothing to analyse'],
    ['   ', 'Nothing to analyse'],
    ['asdfgh qwerty', 'Could not understand the input'],
    ['!!!@@@ 12345', 'Could not understand the input'],
    ['We are hiring', 'More detail needed'],
    ['We need a cybersecurity intern.', 'No matching questions available'],
    ['Find someone to manage cloud infrastructure.', 'No matching questions available'],
    ['We need a game developer', 'No matching questions available'],
    ['Need a Go developer', 'No matching questions available'],
    ['Angular frontend developer', 'No matching questions available'],
  ])('"%s" -> %s', (prompt, title) => {
    expect(rejected(prompt)).toBe(title);
  });
});

describe('screen', () => {
  const submit = (text: string) => {
    fireEvent.change(screen.getByRole('textbox'), { target: { value: text } });
    fireEvent.click(screen.getByRole('button', { name: /generate assessment/i }));
    act(() => { vi.advanceTimersByTime(800); });
  };

  it('shows results, then replaces them with a message for unrelated input', () => {
    vi.useFakeTimers();
    render(<Index />);
    submit('I need a Python developer.');
    expect(screen.getByText('Generated Assessment')).toBeInTheDocument();
    expect(screen.getByText(/Mid was assumed/)).toBeInTheDocument();
    submit('I want to hire a chef.');
    expect(screen.getByText('Role not supported')).toBeInTheDocument();
    expect(screen.queryByText('Generated Assessment')).not.toBeInTheDocument();
    submit('Junior React developer');
    expect(screen.queryByText('Role not supported')).not.toBeInTheDocument();
    expect(screen.getByText('Generated Assessment')).toBeInTheDocument();
    vi.useRealTimers();
  });
});
