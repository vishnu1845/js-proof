import { Topic } from '@core/models/topic.model';

export const classesTopic: Topic = {
  id: 21,
  slug: 'classes',
  title: 'Classes',
  part: 'objects',
  level: 'core',
  outline: [
    'class-syntax', // Class syntax is (mostly) sugar · ES2015
    'constructor-and-methods', // constructor and methods
    'class-fields', // Public class fields · ES2022
    'private-fields', // Private #fields and #methods · ES2022
    'private-in-check', // #field in obj brand checks · ES2022
    'static-members', // static members and static blocks · ES2022
    'accessors-in-classes', // get / set in classes
    'extends-and-super', // extends and super
    'extending-built-ins', // Extending Array, Error and other built-ins
    'mixins', // Mixins
    'class-vs-function', // Class vs constructor function: the real differences
    'four-pillars', // The four pillars of OOP
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'class-syntax', title: 'Class syntax is (mostly) sugar', es: 'es2015' },
    { slug: 'constructor-and-methods', title: 'constructor and methods' },
    { slug: 'class-fields', title: 'Public class fields', es: 'es2022' },
    { slug: 'private-fields', title: 'Private #fields and #methods', es: 'es2022' },
    { slug: 'private-in-check', title: '#field in obj brand checks', es: 'es2022' },
    { slug: 'static-members', title: 'static members and static blocks', es: 'es2022' },
    { slug: 'accessors-in-classes', title: 'get / set in classes' },
    { slug: 'extends-and-super', title: 'extends and super' },
    {
      slug: 'extending-built-ins',
      title: 'Extending Array, Error and other built-ins',
    },
    { slug: 'mixins', title: 'Mixins' },
    {
      slug: 'class-vs-function',
      title: 'Class vs constructor function: the real differences',
    },
    { slug: 'four-pillars', title: 'The four pillars of OOP' },
  ],
  content: () => import('./lessons'),
};
