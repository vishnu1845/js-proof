import type { LazyDefault } from '@core/models/topic.model';

// One lazy file per build: a page loads only its own content.
export const BUILD_CONTENT: Record<string, LazyDefault<string>> = {
  counter: () => import('./content/counter.md'),
  accordion: () => import('./content/accordion.md'),
  'star-rating': () => import('./content/star-rating.md'),
  'todo-list': () => import('./content/todo-list.md'),
  tabs: () => import('./content/tabs.md'),
  stopwatch: () => import('./content/stopwatch.md'),
  'traffic-light': () => import('./content/traffic-light.md'),
  'otp-input': () => import('./content/otp-input.md'),
  'tic-tac-toe': () => import('./content/tic-tac-toe.md'),
  modal: () => import('./content/modal.md'),
  autocomplete: () => import('./content/autocomplete.md'),
  'nested-checkboxes': () => import('./content/nested-checkboxes.md'),
};
