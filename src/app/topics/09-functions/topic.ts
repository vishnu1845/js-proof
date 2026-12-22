import { Topic } from '@core/models/topic.model';

export const functionsTopic: Topic = {
  id: 9,
  slug: 'functions',
  title: 'Functions',
  part: 'functions',
  level: 'basic',
  outline: [
    'declaration-vs-expression', // Declaration vs expression
    'parameters-and-arguments', // Parameters, arguments and return
    'default-parameters', // Default parameters · ES2015
    'rest-parameters', // Rest parameters vs the arguments object · ES2015
    'arrow-functions', // Arrow functions · ES2015
    'first-class-functions', // First-class functions & callbacks
    'iife', // IIFE: run once, keep private
    'function-object', // Functions are objects: name, length, properties
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'declaration-vs-expression', title: 'Declaration vs expression', es: 'es2015' },
    { slug: 'parameters-and-arguments', title: 'Parameters, arguments and return', es: 'es2015' },
    { slug: 'default-parameters', title: 'Default parameters', es: 'es2015' },
    { slug: 'rest-parameters', title: 'Rest parameters vs the arguments object', es: 'es2015' },
    { slug: 'arrow-functions', title: 'Arrow functions', es: 'es2015' },
    { slug: 'first-class-functions', title: 'First-class functions & callbacks', es: 'es2015' },
    { slug: 'iife', title: 'IIFE: run once, keep private', es: 'es2020' },
    {
      slug: 'function-object',
      title: 'Functions are objects: name, length, properties',
      es: 'es2015',
    },
  ],
  content: () => import('./lessons'),
};
