import { Topic } from '@core/models/topic.model';

export const executionContextTopic: Topic = {
  id: 10,
  slug: 'execution-context',
  title: 'Execution Context & Call Stack',
  part: 'functions',
  level: 'core',
  hero: true,
  outline: [
    'what-is-execution-context', // What an execution context is
    'creation-vs-execution-phase', // Creation phase vs execution phase
    'global-execution-context', // The global execution context
    'function-execution-context', // Function execution contexts
    'call-stack', // The call stack
    'stack-overflow', // Stack overflow & RangeError
    'lexical-environment', // Lexical environments
    'hoisting-explained', // Hoisting, explained by the creation phase
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'what-is-execution-context', title: 'What an execution context is', es: 'es2015' },
    {
      slug: 'creation-vs-execution-phase',
      title: 'Creation phase vs execution phase',
      es: 'es2015',
    },
    { slug: 'global-execution-context', title: 'The global execution context', es: 'es2015' },
    { slug: 'function-execution-context', title: 'Function execution contexts', es: 'es2015' },
    { slug: 'call-stack', title: 'The call stack', es: 'es2015' },
    { slug: 'stack-overflow', title: 'Stack overflow & RangeError', es: 'es2015' },
    { slug: 'lexical-environment', title: 'Lexical environments', es: 'es2015' },
    {
      slug: 'hoisting-explained',
      title: 'Hoisting, explained by the creation phase',
      es: 'es2015',
    },
  ],
  content: () => import('./lessons'),
};
