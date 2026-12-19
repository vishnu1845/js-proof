import { Topic } from '@core/models/topic.model';

export const eventsTopic: Topic = {
  id: 41,
  slug: 'events',
  title: 'Events',
  part: 'browser',
  level: 'core',
  outline: [
    'add-event-listener',       // addEventListener & its options · Web API
    'event-object',             // The event object
    'bubbling-and-capturing',   // Bubbling & capturing
    'target-vs-current-target', // target vs currentTarget
    'event-delegation',         // Event delegation
    'default-actions',          // preventDefault vs stopPropagation
    'custom-events',            // Custom events
    'keyboard-and-pointer',     // Keyboard & pointer events
    'forms-and-input',          // Forms: input, change, submit
    'removing-listeners',       // Removing listeners & AbortSignal · Web API
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
