import { Topic } from '@core/models/topic.model';

export const executionContextTopic: Topic = {
  id: 10,
  slug: 'execution-context',
  title: 'Execution Context & Call Stack',
  part: 'functions',
  level: 'core',
  hero: true,
  outline: [
    'what-is-execution-context',   // What an execution context is
    'creation-vs-execution-phase', // Creation phase vs execution phase
    'global-execution-context',    // The global execution context
    'function-execution-context',  // Function execution contexts
    'call-stack',                  // The call stack
    'stack-overflow',              // Stack overflow & RangeError
    'lexical-environment',         // Lexical environments
    'hoisting-explained',          // Hoisting, explained by the creation phase
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
