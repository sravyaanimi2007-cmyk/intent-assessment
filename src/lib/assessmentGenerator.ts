import { ParsedIntent, AssessmentSettings, Question, ValidationSummary, Seniority } from './types';

const DEFAULT_TIME_LIMITS: Record<Seniority, number> = {
  'Intern': 60,
  'Junior': 75,
  'Mid': 90,
  'Senior': 120,
};

export function generateSettings(intent: ParsedIntent, questions: Question[]): AssessmentSettings {
  const estimatedTime = questions.reduce((sum, q) => sum + q.estimated_time_minutes, 0);
  const defaultTime = DEFAULT_TIME_LIMITS[intent.seniority];
  
  // Add 10% buffer to estimated time
  const calculatedTime = Math.ceil(estimatedTime * 1.1);
  
  // Use constraint if provided, otherwise use max of calculated and default
  const totalTime = intent.constraints.maxTime || Math.max(calculatedTime, defaultTime);
  
  return {
    total_time_minutes: totalTime,
    proctoring: intent.constraints.proctoring ?? (intent.seniority === 'Senior' || intent.seniority === 'Mid'),
    attempts_allowed: intent.seniority === 'Senior' ? 1 : 2,
  };
}

export function validateAssessment(
  intent: ParsedIntent,
  settings: AssessmentSettings,
  questions: Question[]
): ValidationSummary {
  const totalEstimatedTime = questions.reduce((sum, q) => sum + q.estimated_time_minutes, 0);
  
  // Check time constraint
  const timeWithinLimit = totalEstimatedTime <= settings.total_time_minutes;
  
  // Check skill coverage
  const questionSkills = new Set(questions.map(q => q.skill.toLowerCase()));
  const requiredSkills = intent.skills.map(s => s.toLowerCase());
  const coveredSkills = requiredSkills.filter(skill => 
    Array.from(questionSkills).some(qs => 
      qs.includes(skill) || skill.includes(qs)
    )
  );
  const skillCoverageComplete = coveredSkills.length >= Math.min(requiredSkills.length, questions.length);
  
  // Check difficulty balance
  const difficultyCount = {
    Easy: questions.filter(q => q.difficulty === 'Easy').length,
    Medium: questions.filter(q => q.difficulty === 'Medium').length,
    Hard: questions.filter(q => q.difficulty === 'Hard').length,
  };
  
  let difficultyBalanced = true;
  if (intent.seniority === 'Intern' && difficultyCount.Hard > 0) {
    difficultyBalanced = false;
  }
  if (intent.seniority === 'Senior' && difficultyCount.Easy > difficultyCount.Hard) {
    difficultyBalanced = false;
  }
  if (questions.length > 2 && Object.values(difficultyCount).every(c => c === questions.length)) {
    difficultyBalanced = false; // All same difficulty
  }
  
  return {
    time_within_limit: timeWithinLimit,
    skill_coverage_complete: skillCoverageComplete,
    difficulty_balanced: difficultyBalanced,
  };
}
