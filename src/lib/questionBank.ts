import { Question } from './types';

export const questionBank: Omit<Question, 'override_allowed'>[] = [
  // Python Questions
  {
    id: 'py-001',
    skill: 'Python',
    difficulty: 'Easy',
    estimated_time_minutes: 15,
    question_type: 'Backend',
    question_text: 'Write a function to reverse a string without using built-in reverse methods.',
  },
  {
    id: 'py-002',
    skill: 'Python',
    difficulty: 'Medium',
    estimated_time_minutes: 25,
    question_type: 'Backend',
    question_text: 'Implement a decorator that caches function results with a TTL (time-to-live) mechanism.',
  },
  {
    id: 'py-003',
    skill: 'Python',
    difficulty: 'Hard',
    estimated_time_minutes: 40,
    question_type: 'Backend',
    question_text: 'Design a thread-safe connection pool manager with configurable min/max connections.',
  },
  
  // JavaScript Questions
  {
    id: 'js-001',
    skill: 'JavaScript',
    difficulty: 'Easy',
    estimated_time_minutes: 15,
    question_type: 'Frontend',
    question_text: 'Implement a debounce function that delays invoking a callback until after a wait period.',
  },
  {
    id: 'js-002',
    skill: 'JavaScript',
    difficulty: 'Medium',
    estimated_time_minutes: 30,
    question_type: 'Frontend',
    question_text: 'Create a deep clone function that handles circular references.',
  },
  {
    id: 'js-003',
    skill: 'JavaScript',
    difficulty: 'Hard',
    estimated_time_minutes: 45,
    question_type: 'Frontend',
    question_text: 'Implement a Promise.allSettled polyfill with proper TypeScript types.',
  },

  // React Questions
  {
    id: 'react-001',
    skill: 'React',
    difficulty: 'Easy',
    estimated_time_minutes: 20,
    question_type: 'Frontend',
    question_text: 'Build a controlled form component with validation for email and password fields.',
  },
  {
    id: 'react-002',
    skill: 'React',
    difficulty: 'Medium',
    estimated_time_minutes: 35,
    question_type: 'Frontend',
    question_text: 'Create a custom hook for handling infinite scroll with intersection observer.',
  },
  {
    id: 'react-003',
    skill: 'React',
    difficulty: 'Hard',
    estimated_time_minutes: 50,
    question_type: 'Frontend',
    question_text: 'Implement a virtualized list component that efficiently renders 10,000+ items.',
  },

  // SQL Questions
  {
    id: 'sql-001',
    skill: 'SQL',
    difficulty: 'Easy',
    estimated_time_minutes: 10,
    question_type: 'SQL',
    question_text: 'Write a query to find all employees who earn more than their manager.',
  },
  {
    id: 'sql-002',
    skill: 'SQL',
    difficulty: 'Medium',
    estimated_time_minutes: 20,
    question_type: 'SQL',
    question_text: 'Write a query to find the running total of sales by month with window functions.',
  },
  {
    id: 'sql-003',
    skill: 'SQL',
    difficulty: 'Hard',
    estimated_time_minutes: 35,
    question_type: 'SQL',
    question_text: 'Design and query a schema for a hierarchical category system with unlimited depth.',
  },

  // DSA Questions
  {
    id: 'dsa-001',
    skill: 'Data Structures',
    difficulty: 'Easy',
    estimated_time_minutes: 15,
    question_type: 'DSA',
    question_text: 'Implement a stack using two queues with O(1) pop operation.',
  },
  {
    id: 'dsa-002',
    skill: 'Algorithms',
    difficulty: 'Medium',
    estimated_time_minutes: 30,
    question_type: 'DSA',
    question_text: 'Find the longest palindromic substring in a given string.',
  },
  {
    id: 'dsa-003',
    skill: 'Algorithms',
    difficulty: 'Hard',
    estimated_time_minutes: 45,
    question_type: 'DSA',
    question_text: 'Implement an LRU Cache with O(1) get and put operations.',
  },

  // Java Questions
  {
    id: 'java-001',
    skill: 'Java',
    difficulty: 'Easy',
    estimated_time_minutes: 20,
    question_type: 'Backend',
    question_text: 'Implement a generic Pair class with proper equals and hashCode methods.',
  },
  {
    id: 'java-002',
    skill: 'Java',
    difficulty: 'Medium',
    estimated_time_minutes: 30,
    question_type: 'Backend',
    question_text: 'Create a thread-safe singleton pattern using double-checked locking.',
  },
  {
    id: 'java-003',
    skill: 'Java',
    difficulty: 'Hard',
    estimated_time_minutes: 45,
    question_type: 'Backend',
    question_text: 'Implement a custom ThreadPoolExecutor with work-stealing capabilities.',
  },

  // Node.js Questions
  {
    id: 'node-001',
    skill: 'Node.js',
    difficulty: 'Easy',
    estimated_time_minutes: 15,
    question_type: 'Backend',
    question_text: 'Create middleware for rate limiting API requests with configurable limits.',
  },
  {
    id: 'node-002',
    skill: 'Node.js',
    difficulty: 'Medium',
    estimated_time_minutes: 30,
    question_type: 'Backend',
    question_text: 'Implement a file upload handler with streaming and progress tracking.',
  },
  {
    id: 'node-003',
    skill: 'Node.js',
    difficulty: 'Hard',
    estimated_time_minutes: 50,
    question_type: 'Backend',
    question_text: 'Build a WebSocket-based real-time collaboration system with conflict resolution.',
  },

  // System Design Questions
  {
    id: 'sys-001',
    skill: 'System Design',
    difficulty: 'Medium',
    estimated_time_minutes: 40,
    question_type: 'System Design',
    question_text: 'Design a URL shortener service that handles 1M requests/day.',
  },
  {
    id: 'sys-002',
    skill: 'System Design',
    difficulty: 'Hard',
    estimated_time_minutes: 60,
    question_type: 'System Design',
    question_text: 'Design a distributed rate limiter for a multi-region API gateway.',
  },

  // TypeScript Questions
  {
    id: 'ts-001',
    skill: 'TypeScript',
    difficulty: 'Easy',
    estimated_time_minutes: 15,
    question_type: 'Frontend',
    question_text: 'Create type-safe utility types for making object properties optional recursively.',
  },
  {
    id: 'ts-002',
    skill: 'TypeScript',
    difficulty: 'Medium',
    estimated_time_minutes: 25,
    question_type: 'Frontend',
    question_text: 'Implement a type-safe event emitter with strongly typed event names and payloads.',
  },
];
