import { Topic } from '@core/models/topic.model';

export const controlFlowTopic: Topic = {
  id: 6,
  slug: 'control-flow',
  title: 'Control Flow & Loops',
  part: 'start',
  level: 'basic',
  outline: [
    'if-else',               // if / else if / else
    'switch',                // switch: strict compare and fall-through
    'for-while-do',          // for, while, do…while
    'break-continue-labels', // break, continue and labels
    'for-in-vs-for-of',      // for…in vs for…of · ES2015
    'guard-clauses',         // Guard clauses & early return
    'loop-choice',           // Which loop when
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
