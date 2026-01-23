import { ParsedIntent, Seniority } from './types';

const SKILL_KEYWORDS: Record<string, string[]> = {
  'Python': ['python', 'django', 'flask', 'fastapi'],
  'JavaScript': ['javascript', 'js', 'vanilla js'],
  'TypeScript': ['typescript', 'ts'],
  'React': ['react', 'reactjs', 'react.js'],
  'Node.js': ['node', 'nodejs', 'node.js', 'express'],
  'Java': ['java', 'spring', 'spring boot'],
  'SQL': ['sql', 'mysql', 'postgresql', 'postgres', 'database', 'db'],
  'Algorithms': ['algorithm', 'algorithms', 'problem-solving', 'problem solving', 'dsa'],
  'Data Structures': ['data structure', 'data structures'],
  'System Design': ['system design', 'architecture', 'distributed systems'],
};

const SENIORITY_KEYWORDS: Record<Seniority, string[]> = {
  'Intern': ['intern', 'internship', 'entry-level', 'entry level', 'trainee'],
  'Junior': ['junior', 'jr', 'associate', 'beginner', 'fresher', 'fresh graduate'],
  'Mid': ['mid', 'mid-level', 'intermediate', 'regular', '2-4 years', '3 years', '2+ years'],
  'Senior': ['senior', 'sr', 'lead', 'principal', 'staff', 'expert', '5+ years', 'experienced'],
};

const ROLE_KEYWORDS: Record<string, string[]> = {
  'Backend Developer': ['backend', 'back-end', 'back end', 'server-side', 'api developer'],
  'Frontend Developer': ['frontend', 'front-end', 'front end', 'ui developer', 'react developer'],
  'Full Stack Developer': ['full stack', 'fullstack', 'full-stack'],
  'Software Engineer': ['software engineer', 'swe', 'developer', 'programmer', 'coder'],
  'Data Engineer': ['data engineer', 'etl', 'data pipeline'],
  'DevOps Engineer': ['devops', 'sre', 'platform engineer', 'infrastructure'],
};

export function parseIntent(prompt: string): ParsedIntent {
  const lowerPrompt = prompt.toLowerCase();
  
  // Extract seniority
  let seniority: Seniority = 'Mid';
  for (const [level, keywords] of Object.entries(SENIORITY_KEYWORDS)) {
    if (keywords.some(keyword => lowerPrompt.includes(keyword))) {
      seniority = level as Seniority;
      break;
    }
  }
  
  // Extract role
  let role = 'Software Engineer';
  for (const [roleName, keywords] of Object.entries(ROLE_KEYWORDS)) {
    if (keywords.some(keyword => lowerPrompt.includes(keyword))) {
      role = roleName;
      break;
    }
  }
  
  // Extract skills
  const skills: string[] = [];
  for (const [skill, keywords] of Object.entries(SKILL_KEYWORDS)) {
    if (keywords.some(keyword => lowerPrompt.includes(keyword))) {
      skills.push(skill);
    }
  }
  
  // Default skills if none found
  if (skills.length === 0) {
    if (role.includes('Backend')) {
      skills.push('Python', 'SQL', 'Algorithms');
    } else if (role.includes('Frontend')) {
      skills.push('JavaScript', 'React', 'TypeScript');
    } else {
      skills.push('Algorithms', 'Data Structures');
    }
  }
  
  // Extract constraints
  const constraints: ParsedIntent['constraints'] = {};
  
  // Time constraints
  const timeMatch = lowerPrompt.match(/(\d+)\s*(hour|hr|minute|min)/);
  if (timeMatch) {
    const value = parseInt(timeMatch[1]);
    const unit = timeMatch[2];
    constraints.maxTime = unit.startsWith('hour') ? value * 60 : value;
  }
  
  // Proctoring
  if (lowerPrompt.includes('proctor') || lowerPrompt.includes('camera') || lowerPrompt.includes('monitor')) {
    constraints.proctoring = true;
  }
  
  // Language preference
  const languageMatch = lowerPrompt.match(/in\s+(python|java|javascript|typescript|c\+\+|go|rust)/i);
  if (languageMatch) {
    constraints.languagePreference = languageMatch[1];
  }
  
  return {
    role,
    seniority,
    skills,
    constraints,
  };
}
