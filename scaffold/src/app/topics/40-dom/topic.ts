import { Topic } from '@core/models/topic.model';

export const domTopic: Topic = {
  id: 40,
  slug: 'dom',
  title: 'The DOM',
  part: 'browser',
  level: 'core',
  outline: [
    'dom-tree',                 // The DOM tree · Web API
    'selecting-elements',       // querySelector & friends; live vs static lists
    'walking-the-dom',          // Walking the DOM
    'creating-and-inserting',   // Creating, inserting, removing
    'attributes-vs-properties', // Attributes vs properties
    'classes-styles-dataset',   // classList, style and dataset
    'text-vs-html',             // textContent vs innerHTML (and XSS)
    'fragments-and-templates',  // DocumentFragment & <template>
    'reflow-and-repaint',       // Reflow, repaint and layout thrashing
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
