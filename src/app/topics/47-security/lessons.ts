import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 47 · Security: the heavy part of each finished lesson.
export default {
  xss: {
    notes: () => import('./xss/notes.md'),
    exercises: () => import('./xss/exercises'),
    mdn: `${MDN}/Web/Security/Attacks/XSS`,
  },
  'eval-and-new-function': {
    notes: () => import('./eval-and-new-function/notes.md'),
    exercises: () => import('./eval-and-new-function/exercises'),
    mdn: `${MDN}/Web/JavaScript/Reference/Global_Objects/eval#never_use_direct_eval!`,
  },
  'prototype-pollution': {
    notes: () => import('./prototype-pollution/notes.md'),
    exercises: () => import('./prototype-pollution/exercises'),
    mdn: `${MDN}/Web/Security/Attacks/Prototype_pollution`,
  },
  csp: {
    notes: () => import('./csp/notes.md'),
    exercises: () => import('./csp/exercises'),
    mdn: `${MDN}/Web/HTTP/Guides/CSP`,
  },
  'tokens-and-storage': {
    notes: () => import('./tokens-and-storage/notes.md'),
    exercises: () => import('./tokens-and-storage/exercises'),
    mdn: `${MDN}/Web/HTTP/Guides/Cookies#security`,
  },
  'regex-dos': {
    notes: () => import('./regex-dos/notes.md'),
    exercises: () => import('./regex-dos/exercises'),
    mdn: 'https://owasp.org/www-community/attacks/Regular_expression_Denial_of_Service_-_ReDoS',
  },
} satisfies TopicContent;
