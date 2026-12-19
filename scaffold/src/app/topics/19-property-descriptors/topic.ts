import { Topic } from '@core/models/topic.model';

export const propertyDescriptorsTopic: Topic = {
  id: 19,
  slug: 'property-descriptors',
  title: 'Property Descriptors, Getters & Setters',
  part: 'objects',
  level: 'advanced',
  outline: [
    'property-flags',              // writable, enumerable, configurable · ES5
    'define-property',             // Object.defineProperty · ES5
    'getters-and-setters',         // Getters and setters · ES5
    'freeze-seal-prevent',         // freeze, seal, preventExtensions · ES5
    'deep-freeze',                 // Shallow freeze & deepFreeze
    'enumerability-and-ownership', // Enumerability and ownership
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
