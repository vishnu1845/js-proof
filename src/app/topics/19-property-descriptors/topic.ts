import { Topic } from '@core/models/topic.model';

export const propertyDescriptorsTopic: Topic = {
  id: 19,
  slug: 'property-descriptors',
  title: 'Property Descriptors, Getters & Setters',
  part: 'objects',
  level: 'advanced',
  outline: [
    'property-flags', // writable, enumerable, configurable · ES5
    'define-property', // Object.defineProperty · ES5
    'getters-and-setters', // Getters and setters · ES5
    'freeze-seal-prevent', // freeze, seal, preventExtensions · ES5
    'deep-freeze', // Shallow freeze & deepFreeze
    'enumerability-and-ownership', // Enumerability and ownership
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'property-flags', title: 'writable, enumerable, configurable', es: 'es5' },
    { slug: 'define-property', title: 'Object.defineProperty', es: 'es2017' },
    { slug: 'getters-and-setters', title: 'Getters and setters', es: 'es2022' },
    { slug: 'freeze-seal-prevent', title: 'freeze, seal, preventExtensions', es: 'es5' },
    { slug: 'deep-freeze', title: 'Shallow freeze & deepFreeze', es: 'es2015' },
    { slug: 'enumerability-and-ownership', title: 'Enumerability and ownership', es: 'es2022' },
  ],
  content: () => import('./lessons'),
};
