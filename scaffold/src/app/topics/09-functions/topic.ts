import { Topic } from '@core/models/topic.model';

export const functionsTopic: Topic = {
  id: 9,
  slug: 'functions',
  title: 'Functions',
  part: 'functions',
  level: 'basic',
  outline: [
    'declaration-vs-expression', // Declaration vs expression
    'parameters-and-arguments',  // Parameters, arguments and return
    'default-parameters',        // Default parameters · ES2015
    'rest-parameters',           // Rest parameters vs the arguments object · ES2015
    'arrow-functions',           // Arrow functions · ES2015
    'first-class-functions',     // First-class functions & callbacks
    'iife',                      // IIFE: run once, keep private
    'function-object',           // Functions are objects: name, length, properties
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
