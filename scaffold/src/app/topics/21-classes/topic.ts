import { Topic } from '@core/models/topic.model';

export const classesTopic: Topic = {
  id: 21,
  slug: 'classes',
  title: 'Classes',
  part: 'objects',
  level: 'core',
  outline: [
    'class-syntax',            // Class syntax is (mostly) sugar · ES2015
    'constructor-and-methods', // constructor and methods
    'class-fields',            // Public class fields · ES2022
    'private-fields',          // Private #fields and #methods · ES2022
    'private-in-check',        // #field in obj brand checks · ES2022
    'static-members',          // static members and static blocks · ES2022
    'accessors-in-classes',    // get / set in classes
    'extends-and-super',       // extends and super
    'extending-built-ins',     // Extending Array, Error and other built-ins
    'mixins',                  // Mixins
    'class-vs-function',       // Class vs constructor function: the real differences
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
