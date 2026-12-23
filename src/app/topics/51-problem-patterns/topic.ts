import { Topic } from '@core/models/topic.model';

export const problemPatternsTopic: Topic = {
  id: 51,
  slug: 'problem-patterns',
  title: 'Problem-Solving Patterns',
  part: 'interview',
  level: 'advanced',
  outline: [
    'solve-in-five-steps', // Solve any problem in five steps
    'big-o', // Big O without math
    'counting-with-a-map', // Counting with a Map
    'two-pointers', // Two pointers
    'sliding-window', // The sliding window
    'stack-and-binary-search', // Stack & binary search
    'recursion-to-dp', // From recursion to dynamic programming
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'solve-in-five-steps', title: 'Solve any problem in five steps' },
    { slug: 'big-o', title: 'Big O without math' },
    { slug: 'counting-with-a-map', title: 'Counting with a Map' },
    { slug: 'two-pointers', title: 'Two pointers' },
    { slug: 'sliding-window', title: 'The sliding window' },
    { slug: 'stack-and-binary-search', title: 'Stack and binary search' },
    { slug: 'recursion-to-dp', title: 'From recursion to dynamic programming' },
  ],
  content: () => import('./lessons'),
};
