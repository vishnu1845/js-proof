import { TopicContent } from '@core/models/topic.model';

const MDN = 'https://developer.mozilla.org/en-US/docs';

// Topic 41 · Events: the heavy part of each finished lesson.
export default {
  'add-event-listener': {
    notes: () => import('./add-event-listener/notes.md'),
    exercises: () => import('./add-event-listener/exercises'),
    mdn: `${MDN}/Web/API/EventTarget/addEventListener`,
  },
  'event-object': {
    notes: () => import('./event-object/notes.md'),
    exercises: () => import('./event-object/exercises'),
    mdn: `${MDN}/Web/API/Event`,
  },
  'bubbling-and-capturing': {
    notes: () => import('./bubbling-and-capturing/notes.md'),
    exercises: () => import('./bubbling-and-capturing/exercises'),
    mdn: `${MDN}/Learn_web_development/Core/Scripting/Event_bubbling`,
  },
  'target-vs-current-target': {
    notes: () => import('./target-vs-current-target/notes.md'),
    exercises: () => import('./target-vs-current-target/exercises'),
    mdn: `${MDN}/Web/API/Event/currentTarget`,
  },
  'event-delegation': {
    notes: () => import('./event-delegation/notes.md'),
    exercises: () => import('./event-delegation/exercises'),
    mdn: `${MDN}/Learn_web_development/Core/Scripting/Event_bubbling#event_delegation`,
  },
  'default-actions': {
    notes: () => import('./default-actions/notes.md'),
    exercises: () => import('./default-actions/exercises'),
    mdn: `${MDN}/Web/API/Event/preventDefault`,
  },
  'custom-events': {
    notes: () => import('./custom-events/notes.md'),
    exercises: () => import('./custom-events/exercises'),
    mdn: `${MDN}/Web/API/CustomEvent`,
  },
  'keyboard-and-pointer': {
    notes: () => import('./keyboard-and-pointer/notes.md'),
    exercises: () => import('./keyboard-and-pointer/exercises'),
    mdn: `${MDN}/Web/API/Pointer_events`,
  },
  'forms-and-input': {
    notes: () => import('./forms-and-input/notes.md'),
    exercises: () => import('./forms-and-input/exercises'),
    mdn: `${MDN}/Learn_web_development/Extensions/Forms/Sending_and_retrieving_form_data`,
  },
  'removing-listeners': {
    notes: () => import('./removing-listeners/notes.md'),
    exercises: () => import('./removing-listeners/exercises'),
    mdn: `${MDN}/Web/API/EventTarget/removeEventListener`,
  },
} satisfies TopicContent;
