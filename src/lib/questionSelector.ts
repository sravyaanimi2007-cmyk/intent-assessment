import { ParsedIntent, Question, Difficulty, Seniority } from './types';
import { questionBank } from './questionBank';

const DIFFICULTY_DISTRIBUTION: Record<Seniority, Record<Difficulty, number>> = {
  'Intern': { 'Easy': 0.7, 'Medium': 0.3, 'Hard': 0 },
  'Junior': { 'Easy': 0.5, 'Medium': 0.4, 'Hard': 0.1 },
  'Mid': { 'Easy': 0.2, 'Medium': 0.5, 'Hard': 0.3 },
  'Senior': { 'Easy': 0.1, 'Medium': 0.3, 'Hard': 0.6 },
};

const BASE_QUESTION_COUNT: Record<Seniority, number> = {
  'Intern': 3,
  'Junior': 4,
  'Mid': 5,
  'Senior': 5,
};

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function selectQuestions(intent: ParsedIntent): Question[] {
  const { seniority, skills } = intent;
  const distribution = DIFFICULTY_DISTRIBUTION[seniority];
  const targetCount = Math.min(BASE_QUESTION_COUNT[seniority], skills.length + 2);
  
  const selectedQuestions: Question[] = [];
  const usedSkills = new Set<string>();
  
  // First pass: get one question per skill
  for (const skill of skills) {
    const skillQuestions = questionBank.filter(q => 
      q.skill.toLowerCase() === skill.toLowerCase() ||
      q.skill.toLowerCase().includes(skill.toLowerCase()) ||
      skill.toLowerCase().includes(q.skill.toLowerCase())
    );
    
    if (skillQuestions.length === 0) continue;
    
    // Pick based on difficulty distribution
    const targetDifficulty = getWeightedDifficulty(distribution);
    let question = skillQuestions.find(q => q.difficulty === targetDifficulty);
    
    if (!question) {
      question = skillQuestions[0];
    }
    
    if (question && !usedSkills.has(question.skill)) {
      selectedQuestions.push({ ...question, override_allowed: true });
      usedSkills.add(question.skill);
    }
    
    if (selectedQuestions.length >= targetCount) break;
  }
  
  // Second pass: fill remaining slots with varied questions
  if (selectedQuestions.length < targetCount) {
    const remainingQuestions = shuffleArray(
      questionBank.filter(q => !usedSkills.has(q.skill))
    );
    
    for (const question of remainingQuestions) {
      if (selectedQuestions.length >= targetCount) break;
      
      const targetDifficulty = getWeightedDifficulty(distribution);
      if (question.difficulty === targetDifficulty || remainingQuestions.length < 3) {
        selectedQuestions.push({ ...question, override_allowed: true });
        usedSkills.add(question.skill);
      }
    }
  }
  
  // Sort by difficulty: Easy -> Medium -> Hard
  const difficultyOrder: Record<Difficulty, number> = { 'Easy': 1, 'Medium': 2, 'Hard': 3 };
  return selectedQuestions.sort((a, b) => difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty]);
}

function getWeightedDifficulty(distribution: Record<Difficulty, number>): Difficulty {
  const rand = Math.random();
  let cumulative = 0;
  
  for (const [difficulty, weight] of Object.entries(distribution)) {
    cumulative += weight;
    if (rand <= cumulative) {
      return difficulty as Difficulty;
    }
  }
  
  return 'Medium';
}
