import { Topic } from '@core/models/topic.model';

export const prototypesTopic: Topic = {
  id: 20,
  slug: 'prototypes',
  title: 'Prototypes & Inheritance',
  part: 'objects',
  level: 'core',
  hero: true,
  outline: [
    'what-is-a-prototype',   // [[Prototype]]: the hidden link
    'prototype-chain',       // The prototype chain lookup
    'proto-vs-prototype',    // __proto__ vs .prototype
    'constructor-functions', // Constructor functions
    'what-new-does',         // What new does, step by step
    'object-create',         // Object.create and Object.create(null) · ES5
    'native-prototypes',     // Native prototypes (and why not to extend them)
    'instanceof',            // How instanceof works
    'shadowing-properties',  // Shadowing and own vs inherited
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
