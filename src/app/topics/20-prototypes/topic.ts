import { Topic } from '@core/models/topic.model';

export const prototypesTopic: Topic = {
  id: 20,
  slug: 'prototypes',
  title: 'Prototypes & Inheritance',
  part: 'objects',
  level: 'core',
  hero: true,
  outline: [
    'what-is-a-prototype', // [[Prototype]]: the hidden link
    'prototype-chain', // The prototype chain lookup
    'proto-vs-prototype', // __proto__ vs .prototype
    'constructor-functions', // Constructor functions
    'what-new-does', // What new does, step by step
    'object-create', // Object.create and Object.create(null) · ES5
    'native-prototypes', // Native prototypes (and why not to extend them)
    'instanceof', // How instanceof works
    'shadowing-properties', // Shadowing and own vs inherited
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'what-is-a-prototype', title: '[[Prototype]]: the hidden link', es: 'es2015' },
    { slug: 'prototype-chain', title: 'The prototype chain lookup', es: 'es2015' },
    { slug: 'proto-vs-prototype', title: '__proto__ vs .prototype', es: 'es2022' },
    { slug: 'constructor-functions', title: 'Constructor functions', es: 'es2022' },
    { slug: 'what-new-does', title: 'What new does, step by step', es: 'es2015' },
    { slug: 'object-create', title: 'Object.create and Object.create(null)', es: 'es2015' },
    {
      slug: 'native-prototypes',
      title: 'Native prototypes (and why not to extend them)',
      es: 'es2022',
    },
    { slug: 'instanceof', title: 'How instanceof works', es: 'es2015' },
    { slug: 'shadowing-properties', title: 'Shadowing and own vs inherited', es: 'es2022' },
  ],
  content: () => import('./lessons'),
};
