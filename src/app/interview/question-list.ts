import type { QuestionGroup } from './question.model';

// THE 55 QUESTIONS, few on purpose: if you can answer these, you can answer their many variations.
// The answers live in questions/<slug>.md (docs/CONTENT-GUIDE.md). `lessons` and `problems` are the
// pages to open when an answer isn't clear yet.
export const QUESTION_GROUPS: readonly QuestionGroup[] = [
  {
    id: 'basics',
    title: 'The basics',
    questions: [
      {
        slug: 'var-let-const',
        question: 'What is the difference between var, let and const?',
        lessons: [
          '/variables-and-scope/let-const-var',
          '/variables-and-scope/const-is-not-immutable',
        ],
        problems: [],
      },
      {
        slug: 'hoisting',
        question: 'What is hoisting?',
        lessons: ['/variables-and-scope/hoisting', '/variables-and-scope/temporal-dead-zone'],
        problems: [],
      },
      {
        slug: 'data-types',
        question: 'Which data types does JavaScript have?',
        lessons: ['/values-and-types/seven-primitives', '/values-and-types/primitives-vs-objects'],
        problems: [],
      },
      {
        slug: 'equality',
        question: 'What is the difference between == and ===?',
        lessons: [
          '/coercion-and-equality/strict-equality',
          '/coercion-and-equality/loose-equality',
        ],
        problems: [],
      },
      {
        slug: 'type-coercion',
        question: 'What is type coercion?',
        lessons: [
          '/coercion-and-equality/what-is-coercion',
          '/coercion-and-equality/truthy-and-falsy',
        ],
        problems: [],
      },
      {
        slug: 'null-vs-undefined',
        question: 'What is the difference between null and undefined?',
        lessons: ['/values-and-types/null-vs-undefined', '/operators/nullish-coalescing'],
        problems: [],
      },
      {
        slug: 'pass-by-value',
        question: 'Does JavaScript pass by value or by reference?',
        lessons: [
          '/references-and-copying/value-vs-reference',
          '/references-and-copying/mutation-traps',
        ],
        problems: ['deep-equal'],
      },
      {
        slug: 'strict-mode',
        question: 'What is strict mode?',
        lessons: ['/how-javascript-runs/strict-mode', '/this-keyword/default-binding'],
        problems: [],
      },
    ],
  },
  {
    id: 'functions',
    title: 'Functions and scope',
    questions: [
      {
        slug: 'closures',
        question: 'What is a closure?',
        lessons: ['/closures/what-is-a-closure', '/closures/closure-use-cases'],
        problems: ['debounce', 'memoize'],
      },
      {
        slug: 'closures-in-loops',
        question: 'Why does a var loop with setTimeout print the same number?',
        lessons: ['/closures/closures-in-loops', '/output-puzzles/closure-puzzles'],
        problems: [],
      },
      {
        slug: 'this',
        question: 'How does this work?',
        lessons: ['/this-keyword/this-is-decided-at-call-time', '/this-keyword/lost-this'],
        problems: [],
      },
      {
        slug: 'call-apply-bind',
        question: 'What is the difference between call, apply and bind?',
        lessons: ['/call-apply-bind/call', '/call-apply-bind/bind-polyfill'],
        problems: ['curry'],
      },
      {
        slug: 'arrow-functions',
        question: 'How are arrow functions different from normal functions?',
        lessons: ['/function-basics/arrow-functions', '/this-keyword/arrow-this'],
        problems: [],
      },
      {
        slug: 'callbacks',
        question: 'What is a callback, and what is a higher-order function?',
        lessons: [
          '/functional-patterns/higher-order-functions',
          '/callbacks-and-timers/sync-vs-async-callbacks',
          '/callbacks-and-timers/callback-hell',
        ],
        problems: ['array-reduce'],
      },
      {
        slug: 'execution-context',
        question: 'What is an execution context, and what is the call stack?',
        lessons: ['/execution-context/what-is-execution-context', '/execution-context/call-stack'],
        problems: [],
      },
      {
        slug: 'pure-functions',
        question: 'What is a pure function?',
        lessons: [
          '/functional-patterns/pure-functions',
          '/functional-patterns/higher-order-functions',
        ],
        problems: ['memoize'],
      },
      {
        slug: 'currying',
        question: 'What is currying?',
        lessons: ['/functional-patterns/currying', '/call-apply-bind/bind'],
        problems: ['curry', 'pipe'],
      },
      {
        slug: 'iife',
        question: 'What is an IIFE?',
        lessons: ['/function-basics/iife', '/closures/module-pattern'],
        problems: [],
      },
    ],
  },
  {
    id: 'objects',
    title: 'Objects and classes',
    questions: [
      {
        slug: 'prototypes',
        question: 'How does prototypal inheritance work?',
        lessons: ['/prototypes/what-is-a-prototype', '/prototypes/prototype-chain'],
        problems: [],
      },
      {
        slug: 'new-keyword',
        question: 'What does new do?',
        lessons: ['/prototypes/what-new-does', '/prototypes/constructor-functions'],
        problems: [],
      },
      {
        slug: 'classes',
        question: 'What are classes in JavaScript?',
        lessons: ['/classes/class-syntax', '/classes/class-vs-function'],
        problems: ['event-emitter'],
      },
      {
        slug: 'oop-pillars',
        question: 'What are the four pillars of OOP in JavaScript?',
        lessons: ['/classes/four-pillars', '/classes/private-fields', '/classes/mixins'],
        problems: [],
      },
      {
        slug: 'shallow-deep-copy',
        question: 'What is the difference between a shallow and a deep copy?',
        lessons: ['/references-and-copying/shallow-copy', '/references-and-copying/deep-copy'],
        problems: ['deep-clone'],
      },
      {
        slug: 'freeze-vs-seal',
        question: 'What is the difference between const, Object.freeze and Object.seal?',
        lessons: ['/property-descriptors/freeze-seal-prevent', '/property-descriptors/deep-freeze'],
        problems: [],
      },
      {
        slug: 'map-vs-object',
        question: 'When do you use a Map instead of an object?',
        lessons: ['/map-and-set/map', '/map-and-set/set', '/map-and-set/choosing-a-collection'],
        problems: ['two-sum', 'lru-cache'],
      },
    ],
  },
  {
    id: 'arrays',
    title: 'Arrays and loops',
    questions: [
      {
        slug: 'array-methods',
        question: 'What is the difference between map, filter, reduce and forEach?',
        lessons: ['/array-methods/map', '/array-methods/filter', '/array-methods/reduce'],
        problems: ['array-reduce'],
      },
      {
        slug: 'mutating-methods',
        question: 'Which array methods change the original array?',
        lessons: [
          '/arrays/slice-vs-splice',
          '/array-methods/sort',
          '/array-methods/copying-methods',
        ],
        problems: ['rotate-array'],
      },
      {
        slug: 'for-in-vs-for-of',
        question: 'What is the difference between for...in and for...of?',
        lessons: ['/control-flow/for-in-vs-for-of', '/objects/keys-values-entries'],
        problems: [],
      },
      {
        slug: 'spread-rest-destructuring',
        question: 'What is the difference between spread and rest?',
        lessons: [
          '/destructuring-spread-rest/spread',
          '/destructuring-spread-rest/rest-in-destructuring',
        ],
        problems: [],
      },
    ],
  },
  {
    id: 'async',
    title: 'Async JavaScript',
    questions: [
      {
        slug: 'event-loop',
        question: 'How does the event loop work?',
        lessons: ['/event-loop/single-thread', '/event-loop/task-queue'],
        problems: [],
      },
      {
        slug: 'output-order',
        question: 'In which order does this async code print?',
        lessons: ['/event-loop/microtask-queue', '/output-puzzles/async-ordering-puzzles'],
        problems: [],
      },
      {
        slug: 'promises',
        question: 'What is a promise?',
        lessons: ['/promises/why-promises', '/promises/then-catch-finally'],
        problems: ['promise-all'],
      },
      {
        slug: 'async-await',
        question: 'What is async/await, and how do you run things in parallel?',
        lessons: ['/async-await/async-functions', '/async-await/await'],
        problems: ['async-pool'],
      },
      {
        slug: 'promise-combinators',
        question: 'What is the difference between Promise.all, allSettled, race and any?',
        lessons: ['/promise-combinators/promise-all', '/promise-combinators/promise-race'],
        problems: ['promise-all'],
      },
      {
        slug: 'async-errors',
        question: 'How do you handle errors in async code?',
        lessons: [
          '/async-await/error-handling-async',
          '/promises/error-propagation',
          '/promises/unhandled-rejections',
        ],
        problems: [],
      },
      {
        slug: 'fetch-errors',
        question: 'Does fetch reject on a 404?',
        lessons: [
          '/fetch-and-abort/response-ok',
          '/fetch-and-abort/fetch-basics',
          '/fetch-and-abort/retries-and-backoff',
        ],
        problems: ['retry'],
      },
      {
        slug: 'debounce-vs-throttle',
        question: 'What is the difference between debounce and throttle?',
        lessons: ['/callbacks-and-timers/debounce', '/callbacks-and-timers/throttle'],
        problems: ['debounce', 'throttle'],
      },
      {
        slug: 'race-conditions',
        question: 'An old search result replaces a new one. How do you fix it?',
        lessons: ['/fetch-and-abort/race-conditions', '/fetch-and-abort/abort-controller'],
        problems: ['debounce'],
      },
      {
        slug: 'websocket-vs-sse',
        question: 'WebSocket, Server-Sent Events or polling: when do you use which?',
        lessons: ['/fetch-and-abort/fetch-basics', '/fetch-and-abort/retries-and-backoff'],
        problems: ['retry'],
      },
    ],
  },
  {
    id: 'browser',
    title: 'In the browser',
    questions: [
      {
        slug: 'event-delegation',
        question: 'What is event bubbling, and what is event delegation?',
        lessons: ['/events/event-delegation', '/events/bubbling-and-capturing'],
        problems: ['event-emitter'],
      },
      {
        slug: 'web-storage',
        question: 'What is the difference between localStorage, sessionStorage and cookies?',
        lessons: [
          '/browser-storage/local-and-session-storage',
          '/browser-storage/cookies',
          '/browser-storage/what-to-store-where',
        ],
        problems: [],
      },
      {
        slug: 'script-loading',
        question: 'What is the difference between async and defer?',
        lessons: ['/page-lifecycle/script-loading', '/page-lifecycle/dom-content-loaded'],
        problems: [],
      },
      {
        slug: 'rendering',
        question: 'What is the difference between reflow and repaint?',
        lessons: [
          '/page-lifecycle/critical-rendering-path',
          '/callbacks-and-timers/request-animation-frame',
        ],
        problems: [],
      },
      {
        slug: 'page-speed',
        question: 'A page is slow. How do you make it faster?',
        lessons: [
          '/performance/measuring',
          '/performance/lazy-loading-code',
          '/page-lifecycle/long-tasks',
        ],
        problems: ['memoize'],
      },
      {
        slug: 'web-workers',
        question: 'How do you run heavy code without freezing the page?',
        lessons: ['/observers-and-workers/web-workers', '/page-lifecycle/long-tasks'],
        problems: [],
      },
      {
        slug: 'cors',
        question: 'What is CORS?',
        lessons: ['/fetch-and-abort/cors-basics'],
        problems: [],
      },
      {
        slug: 'xss',
        question: 'What is XSS, and how do you prevent it?',
        lessons: ['/security/xss', '/dom/text-vs-html', '/security/csp'],
        problems: [],
      },
      {
        slug: 'csrf',
        question: 'What is CSRF, and how do you prevent it?',
        lessons: [
          '/security/tokens-and-storage',
          '/browser-storage/cookies',
          '/fetch-and-abort/cors-basics',
        ],
        problems: [],
      },
      {
        slug: 'spa-routing',
        question: 'How does routing work in a single-page app?',
        lessons: ['/events/default-actions', '/events/event-delegation'],
        problems: [],
      },
    ],
  },
  {
    id: 'deeper',
    title: 'Going deeper',
    questions: [
      {
        slug: 'modules',
        question: 'What is the difference between ES modules and CommonJS?',
        lessons: ['/modules/why-modules', '/modules/named-and-default', '/modules/esm-vs-commonjs'],
        problems: [],
      },
      {
        slug: 'polyfills',
        question: 'What is a polyfill, and what is a transpiler?',
        lessons: ['/polyfills/array-polyfills', '/tooling-and-runtimes/transpilers-and-polyfills'],
        problems: ['array-reduce'],
      },
      {
        slug: 'testing-types',
        question: 'Unit, integration and end-to-end tests: what is the difference?',
        lessons: ['/functional-patterns/pure-functions', '/tooling-and-runtimes/lint-and-format'],
        problems: ['event-emitter'],
      },
      {
        slug: 'memory-leaks',
        question: 'What causes a memory leak in JavaScript?',
        lessons: [
          '/memory/common-leaks',
          '/memory/finding-leaks',
          '/map-and-set/weakmap-and-weakset',
        ],
        problems: ['lru-cache'],
      },
      {
        slug: 'generators',
        question: 'What are iterators and generators?',
        lessons: [
          '/iterators-and-generators/generators',
          '/iterators-and-generators/iteration-protocols',
        ],
        problems: ['fibonacci'],
      },
      {
        slug: 'modern-javascript',
        question: 'Which new JavaScript features do you use?',
        lessons: [
          '/whats-new/es2020-to-es2022',
          '/whats-new/es2023-to-es2025',
          '/whats-new/es2026',
        ],
        problems: ['merge-intervals'],
      },
    ],
  },
];

export const QUESTIONS = QUESTION_GROUPS.flatMap((group) => group.questions);

export function findQuestion(slug: string) {
  return QUESTIONS.find((question) => question.slug === slug);
}
