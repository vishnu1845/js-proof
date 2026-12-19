import { Part } from '@core/models/topic.model';

/** The 10 parts of the syllabus, in learning order. */
export const PARTS: readonly Part[] = [
  { id: 'start', title: 'Getting Started' },
  { id: 'functions', title: 'Functions & Scope' },
  { id: 'objects', title: 'Objects & Prototypes' },
  { id: 'data', title: 'Data & Collections' },
  { id: 'errors', title: 'Errors & Debugging' },
  { id: 'async', title: 'Async JavaScript' },
  { id: 'modules', title: 'Modules & Tooling' },
  { id: 'browser', title: 'The Browser' },
  { id: 'internals', title: 'Under the Hood' },
  { id: 'interview', title: 'Modern JS & Interview' },
];
