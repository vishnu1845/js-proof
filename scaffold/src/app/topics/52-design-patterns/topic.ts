import { Topic } from '@core/models/topic.model';

export const designPatternsTopic: Topic = {
  id: 52,
  slug: 'design-patterns',
  title: 'Design Patterns in JavaScript',
  part: 'interview',
  level: 'advanced',
  outline: [
    'module-and-singleton', // Module & singleton
    'factory',              // Factory
    'observer-pub-sub',     // Observer & pub/sub
    'strategy',             // Strategy
    'decorator',            // Decorator (the pattern)
    'proxy-pattern',        // Proxy pattern
    'solid-in-js',          // SOLID in JavaScript, briefly
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
