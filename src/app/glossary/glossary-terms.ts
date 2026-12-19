import { CodeLang } from '@core/content/code-highlighter';

/** One glossary entry. Lesson notes link to it with [[slug]] or [[slug|text]]. */
export interface GlossaryTerm {
  slug: string;
  term: string;
  /** One sentence. Shown in the hover preview and the A–Z list. `code` is allowed. */
  short: string;
  /** More explanation, in markdown. */
  body?: string;
  example?: { code: string; lang: CodeLang };
  /** Slugs of other glossary terms. */
  related?: string[];
  /** Lesson URLs that teach this term, like '/closures/what-is-a-closure'. */
  lessons?: string[];
}

// THE GLOSSARY: kept in A–Z order by slug. Terms are added with the lessons that teach them
// (CLAUDE.md, "next" step 4), so every entry links to a lesson that exists.
export const GLOSSARY: GlossaryTerm[] = [
  {
    slug: 'block-scope',
    term: 'Block scope',
    short:
      'The scope of a pair of braces `{ }`: `let`, `const` and `class` declared inside exist only there.',
    body: 'Blocks are the bodies of `if`, `for`, `while`, `try` and plain `{ }`. `var` ignores blocks and belongs to the whole function instead. Block scope arrived with `let` and `const` in ES2015.',
    example: {
      code: `if (true) {
  let drink = 'Tea'; // only inside these { }
  var food = 'Ramen'; // the whole function (or script)
}
typeof drink; // 'undefined'
food; // 'Ramen'`,
      lang: 'javascript',
    },
    related: ['scope', 'lexical-scope'],
    lessons: ['/closures/lexical-scope'],
  },
  {
    slug: 'closure',
    term: 'Closure',
    short:
      'A function together with the variables of the place where it was written. It keeps using them after the outer function has returned.',
    body: 'Every function in JavaScript is a closure: it remembers its [[lexical scope]]. Closures give private state (a counter only its own functions can change) and power callbacks, `once()`, memoize and the module pattern.',
    example: {
      code: `function makeCounter() {
  let count = 0; // only the returned function can reach this
  return () => ++count;
}

const next = makeCounter();
next(); // 1
next(); // 2`,
      lang: 'javascript',
    },
    related: ['lexical-scope', 'scope', 'scope-chain', 'iife', 'memoization'],
    lessons: [
      '/closures/what-is-a-closure',
      '/closures/private-state',
      '/closures/closures-in-loops',
      '/closures/closure-use-cases',
      '/closures/closures-and-memory',
    ],
  },
  {
    slug: 'garbage-collection',
    term: 'Garbage collection',
    short:
      'The engine freeing memory that your code can no longer reach. JavaScript does it for you; you never free memory by hand.',
    body: 'The collector starts from roots like the global object and the running functions, marks everything it can reach from them, and frees the rest. A [[closure]] keeps its variables reachable, so they are freed only when the function itself can no longer be reached. When the collector runs is up to the engine.',
    related: ['closure'],
    lessons: ['/closures/closures-and-memory'],
  },
  {
    slug: 'iife',
    term: 'IIFE',
    short:
      'Immediately Invoked Function Expression: a function that is called right where it is defined, to get a private scope.',
    body: 'Written as `(function () { … })()` or `(() => { … })()`. The variables inside stay private, which made IIFEs the base of the module pattern before ES modules.',
    example: {
      code: `const counter = (() => {
  let count = 0; // private
  return { increment: () => ++count };
})();

counter.increment(); // 1`,
      lang: 'javascript',
    },
    related: ['closure', 'scope'],
    lessons: ['/closures/module-pattern', '/closures/closures-in-loops'],
  },
  {
    slug: 'lexical-scope',
    term: 'Lexical scope',
    short:
      'The rule that a function sees the variables around the place where it is written in the code, not where it is called from.',
    body: '"Lexical" means "decided by the source text". JavaScript looks up a variable in the current [[scope]], then the scope around it, and so on outwards. That chain is fixed when the code is written, which is what makes a [[closure]] possible.',
    related: ['closure', 'scope', 'scope-chain'],
    lessons: ['/closures/lexical-scope', '/closures/what-is-a-closure'],
  },
  {
    slug: 'memoization',
    term: 'Memoization',
    short:
      'Saving the result of a function call, so the same input is answered from the saved result instead of being worked out again.',
    body: 'A memoized function keeps a cache (usually a `Map`) in its [[closure]]. Only memoize pure functions, and check the cache with `has()` so results like `0` or `false` are cached too.',
    related: ['closure'],
    lessons: ['/closures/closure-use-cases'],
  },
  {
    slug: 'scope',
    term: 'Scope',
    short: 'The part of the code where a variable can be used.',
    body: 'JavaScript has global scope, module scope, function scope and [[block scope]] (`{ }` with `let`, `const` and `class`). Code inside a scope can use the variables of every scope around it, never the ones inside it.',
    example: {
      code: `const team = 'Team 7'; // global: visible everywhere below

function show() {
  const leader = 'Kakashi'; // function scope
  if (true) {
    let member = 'Naruto'; // block scope: only inside these { }
    console.log(team, leader, member);
  }
}`,
      lang: 'javascript',
    },
    related: ['block-scope', 'lexical-scope', 'scope-chain', 'closure'],
    lessons: ['/closures/lexical-scope', '/closures/scope-chain'],
  },
  {
    slug: 'scope-chain',
    term: 'Scope chain',
    short:
      'The list of scopes JavaScript searches for a name: the current one first, then each one around it, out to the global scope.',
    body: 'The first scope that has the name wins; if none has it, reading it throws a `ReferenceError`. A nearer variable with the same name hides the outer one ([[shadowing]]).',
    related: ['scope', 'lexical-scope', 'shadowing'],
    lessons: ['/closures/scope-chain'],
  },
  {
    slug: 'shadowing',
    term: 'Shadowing',
    short:
      'Declaring a variable with the same name as one in an outer scope. Inside, the inner one wins; the outer one is untouched.',
    example: {
      code: `const power = 9000;

function goSuper() {
  const power = 9001; // shadows the outer power
  return power; // 9001
}`,
      lang: 'javascript',
    },
    related: ['scope-chain', 'scope'],
    lessons: ['/closures/scope-chain'],
  },
];

/** Glossary URL for a term slug. */
export function glossaryUrl(slug: string): string {
  return `/glossary/${slug}`;
}

export function findTerm(slug: string): GlossaryTerm | undefined {
  return GLOSSARY.find((entry) => entry.slug === slug);
}
