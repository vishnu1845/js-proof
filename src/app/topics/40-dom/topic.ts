import { Topic } from '@core/models/topic.model';

export const domTopic: Topic = {
  id: 40,
  slug: 'dom',
  title: 'The DOM',
  part: 'browser',
  level: 'core',
  outline: [
    'dom-tree', // The DOM tree · Web API
    'selecting-elements', // querySelector & friends; live vs static lists
    'walking-the-dom', // Walking the DOM
    'creating-and-inserting', // Creating, inserting, removing
    'attributes-vs-properties', // Attributes vs properties
    'classes-styles-dataset', // classList, style and dataset
    'text-vs-html', // textContent vs innerHTML (and XSS)
    'fragments-and-templates', // DocumentFragment & <template>
    'reflow-and-repaint', // Reflow, repaint and layout thrashing
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'dom-tree', title: 'The DOM tree' },
    { slug: 'selecting-elements', title: 'querySelector and friends; live vs static lists' },
    { slug: 'walking-the-dom', title: 'Walking the DOM' },
    { slug: 'creating-and-inserting', title: 'Creating, inserting, removing' },
    { slug: 'attributes-vs-properties', title: 'Attributes vs properties' },
    { slug: 'classes-styles-dataset', title: 'classList, style and dataset' },
    { slug: 'text-vs-html', title: 'textContent vs innerHTML (and XSS)' },
    { slug: 'fragments-and-templates', title: 'DocumentFragment and template' },
    { slug: 'reflow-and-repaint', title: 'Reflow, repaint and layout thrashing' },
  ],
  content: () => import('./lessons'),
};
