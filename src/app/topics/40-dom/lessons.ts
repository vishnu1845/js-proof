import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 40 · The DOM: the heavy part of each finished lesson.
export default {
  'dom-tree': {
    notes: () => import('./dom-tree/notes.md'),
    exercises: () => import('./dom-tree/exercises'),
    mdn: `${MDN}/Web/API/Document_Object_Model/Introduction`,
  },
  'selecting-elements': {
    notes: () => import('./selecting-elements/notes.md'),
    exercises: () => import('./selecting-elements/exercises'),
    mdn: `${MDN}/Web/API/Document/querySelector`,
  },
  'walking-the-dom': {
    notes: () => import('./walking-the-dom/notes.md'),
    exercises: () => import('./walking-the-dom/exercises'),
    mdn: `${MDN}/Web/API/Element/closest`,
  },
  'creating-and-inserting': {
    notes: () => import('./creating-and-inserting/notes.md'),
    exercises: () => import('./creating-and-inserting/exercises'),
    mdn: `${MDN}/Web/API/Element/append`,
  },
  'attributes-vs-properties': {
    notes: () => import('./attributes-vs-properties/notes.md'),
    exercises: () => import('./attributes-vs-properties/exercises'),
    mdn: `${MDN}/Web/API/Element/setAttribute`,
  },
  'classes-styles-dataset': {
    notes: () => import('./classes-styles-dataset/notes.md'),
    exercises: () => import('./classes-styles-dataset/exercises'),
    mdn: `${MDN}/Web/API/Element/classList`,
  },
  'text-vs-html': {
    notes: () => import('./text-vs-html/notes.md'),
    exercises: () => import('./text-vs-html/exercises'),
    mdn: `${MDN}/Web/API/Element/innerHTML`,
  },
  'fragments-and-templates': {
    notes: () => import('./fragments-and-templates/notes.md'),
    exercises: () => import('./fragments-and-templates/exercises'),
    mdn: `${MDN}/Web/HTML/Reference/Elements/template`,
  },
  'reflow-and-repaint': {
    notes: () => import('./reflow-and-repaint/notes.md'),
    exercises: () => import('./reflow-and-repaint/exercises'),
    mdn: `${MDN}/Web/Performance/Guides/How_browsers_work`,
  },
} satisfies TopicContent;
