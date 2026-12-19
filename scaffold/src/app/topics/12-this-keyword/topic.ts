import { Topic } from '@core/models/topic.model';

export const thisKeywordTopic: Topic = {
  id: 12,
  slug: 'this-keyword',
  title: 'this in Every Context',
  part: 'functions',
  level: 'core',
  hero: true,
  outline: [
    'this-is-decided-at-call-time', // this is decided at call time
    'default-binding',              // Default binding: strict vs sloppy
    'implicit-binding',             // Implicit binding: obj.method()
    'lost-this',                    // Losing this in callbacks
    'explicit-binding',             // Explicit binding: call, apply, bind
    'new-binding',                  // new binding
    'arrow-this',                   // Arrow functions keep the outer this
    'this-in-classes-and-events',   // this in classes and event handlers
    'this-precedence',              // The 4 rules in order of priority
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
