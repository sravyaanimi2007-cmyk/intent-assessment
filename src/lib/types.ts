export type Seniority = 'Intern' | 'Junior' | 'Mid' | 'Senior';
export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type QuestionType = 'DSA' | 'SQL' | 'Frontend' | 'Backend' | 'System Design';

export interface ParsedIntent {
  role: string;
  seniority: Seniority;
  skills: string[];
  constraints: {
    maxTime?: number;
    proctoring?: boolean;
    languagePreference?: string;
  };
}

export interface AssessmentSettings {
  total_time_minutes: number;
  proctoring: boolean;
  attempts_allowed: number;
}

export interface Question {
  id: string;
  skill: string;
  difficulty: Difficulty;
  estimated_time_minutes: number;
  question_type: QuestionType;
  question_text: string;
  override_allowed: boolean;
}

export interface ValidationSummary {
  time_within_limit: boolean;
  skill_coverage_complete: boolean;
  difficulty_balanced: boolean;
}

export interface AssessmentOutput {
  parsed_intent: ParsedIntent;
  assessment_settings: AssessmentSettings;
  questions: Question[];
  validation_summary: ValidationSummary;
}
