import { Topic } from '@core/models/topic.model';

export const eventsTopic: Topic = {
  id: 41,
  slug: 'events',
  title: 'Events',
  part: 'browser',
  level: 'core',
  outline: [
    'add-event-listener', // addEventListener & its options · Web API
    'event-object', // The event object
    'bubbling-and-capturing', // Bubbling & capturing
    'target-vs-current-target', // target vs currentTarget
    'event-delegation', // Event delegation
    'default-actions', // preventDefault vs stopPropagation
    'custom-events', // Custom events
    'keyboard-and-pointer', // Keyboard & pointer events
    'forms-and-input', // Forms: input, change, submit
    'removing-listeners', // Removing listeners & AbortSignal · Web API
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'add-event-listener', title: 'addEventListener and its options' },
    { slug: 'event-object', title: 'The event object' },
    { slug: 'bubbling-and-capturing', title: 'Bubbling and capturing' },
    { slug: 'target-vs-current-target', title: 'target vs currentTarget' },
    { slug: 'event-delegation', title: 'Event delegation' },
    { slug: 'default-actions', title: 'preventDefault vs stopPropagation' },
    { slug: 'custom-events', title: 'Custom events' },
    { slug: 'keyboard-and-pointer', title: 'Keyboard and pointer events' },
    { slug: 'forms-and-input', title: 'Forms: input, change, submit' },
    { slug: 'removing-listeners', title: 'Removing listeners and AbortSignal' },
  ],
  content: () => import('./lessons'),
};
