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
    related: ['lexical-scope', 'scope'],
    lessons: ['/closures/what-is-a-closure'],
  },
  {
    slug: 'lexical-scope',
    term: 'Lexical scope',
    short:
      'The rule that a function sees the variables around the place where it is written in the code, not where it is called from.',
    body: '"Lexical" means "decided by the source text". JavaScript looks up a variable in the current [[scope]], then the scope around it, and so on outwards. That chain is fixed when the code is written, which is what makes a [[closure]] possible.',
    related: ['closure', 'scope'],
    lessons: ['/closures/what-is-a-closure'],
  },
  {
    slug: 'scope',
    term: 'Scope',
    short: 'The part of the code where a variable can be used.',
    body: 'JavaScript has global scope, module scope, function scope and block scope (`{ }` with `let`, `const` and `class`). Code inside a scope can use the variables of every scope around it, never the ones inside it.',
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
    related: ['closure', 'lexical-scope'],
    lessons: ['/closures/what-is-a-closure'],
  },
];

/** Glossary URL for a term slug. */
export function glossaryUrl(slug: string): string {
  return `/glossary/${slug}`;
}

export function findTerm(slug: string): GlossaryTerm | undefined {
  return GLOSSARY.find((entry) => entry.slug === slug);
}
