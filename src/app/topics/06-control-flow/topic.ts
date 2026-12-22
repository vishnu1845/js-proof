import { Topic } from '@core/models/topic.model';

export const controlFlowTopic: Topic = {
  id: 6,
  slug: 'control-flow',
  title: 'Control Flow & Loops',
  part: 'start',
  level: 'basic',
  outline: [
    'if-else', // if / else if / else
    'switch', // switch: strict compare and fall-through
    'for-while-do', // for, while, do…while
    'break-continue-labels', // break, continue and labels
    'for-in-vs-for-of', // for…in vs for…of · ES2015
    'guard-clauses', // Guard clauses & early return
    'loop-choice', // Which loop when
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'if-else', title: 'if / else if / else', es: 'es2015' },
    { slug: 'switch', title: 'switch: strict compare and fall-through', es: 'es2015' },
    { slug: 'for-while-do', title: 'for, while, do…while', es: 'es2015' },
    { slug: 'break-continue-labels', title: 'break, continue and labels', es: 'es2015' },
    { slug: 'for-in-vs-for-of', title: 'for…in vs for…of', es: 'es2017' },
    { slug: 'guard-clauses', title: 'Guard clauses & early return', es: 'es2015' },
    { slug: 'loop-choice', title: 'Which loop when', es: 'es2023' },
  ],
  content: () => import('./lessons'),
};
