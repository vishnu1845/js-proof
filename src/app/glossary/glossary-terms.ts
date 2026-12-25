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
    slug: 'accessor-property',
    term: 'Accessor property (getter / setter)',
    short:
      'A property backed by functions: a getter runs when it is read and a setter runs when it is assigned, so `obj.x` can compute or validate a value.',
    body: 'Written as `get x() {}` and `set x(value) {}` in object literals and classes. A getter without a setter makes the property read-only. Keep getters cheap and free of [[side-effect|side effects]].',
    related: ['this-keyword'],
    lessons: ['/objects/object-methods', '/property-descriptors/getters-and-setters'],
  },
  {
    slug: 'array-like',
    term: 'Array-like object',
    short:
      "An object with a `length` and numbered properties (`0`, `1`, \u2026) that isn\u2019t a real array: `arguments`, strings, NodeLists, or `{ 0: 'a', length: 1 }`.",
    body: 'Generic array methods work on them through `call` (method borrowing). Convert with `Array.from(arrayLike)` to get a real array.',
    related: ['partial-application'],
    lessons: ['/call-apply-bind/method-borrowing', '/arrays/array-like-and-iterables'],
  },
  {
    slug: 'arrow-function',
    term: 'Arrow function',
    short:
      'A short function syntax, `(x) => x * 2` (ES2015), with no own `this`, `arguments` or `prototype`: it uses the `this` of the code around it.',
    body: 'Great for callbacks inside methods, because they can\u2019t lose `this`. Not for object methods, and they can\u2019t be used with `new`.',
    related: ['this-keyword', 'lexical-scope', 'closure'],
    lessons: [
      '/this-keyword/arrow-this',
      '/this-keyword/this-in-classes-and-events',
      '/function-basics/arrow-functions',
    ],
  },
  {
    slug: 'base-case',
    term: 'Base case',
    short:
      'The input a recursive function answers directly, without calling itself, such as `0`, an empty list or a leaf node. It\u2019s what stops the recursion.',
    body: 'Every recursive call must move closer to a base case; if it\u2019s missing or unreachable, the recursion runs until the [[stack-overflow|stack overflows]].',
    related: ['recursion', 'stack-overflow'],
    lessons: ['/recursion/base-and-recursive-case'],
  },
  {
    slug: 'baseline',
    term: 'Baseline',
    short:
      'A label for web features that work in all the core browsers: Chrome, Edge, Firefox and Safari, on desktop and mobile.',
    body: '"Newly available" means every core browser supports the feature; "Widely available" means that was at least 30 months ago. Before that, a feature has "Limited availability". MDN shows a Baseline badge on every feature page.',
    related: ['polyfill', 'transpiler', 'ecmascript'],
    lessons: ['/how-javascript-runs/baseline-and-support', '/how-javascript-runs/es-versions'],
  },
  {
    slug: 'bigint',
    term: 'BigInt',
    short:
      'A primitive for whole numbers of any size, written with an `n` at the end: `10n` (ES2020).',
    body: 'Normal numbers are exact only up to `Number.MAX_SAFE_INTEGER` (2⁵³ − 1). BigInts stay exact at any size, but can\u2019t be mixed with numbers in arithmetic, and division drops the remainder.',
    related: ['primitive'],
    lessons: [
      '/values-and-types/bigint-basics',
      '/values-and-types/seven-primitives',
      '/numbers-and-math/bigint-in-depth',
    ],
  },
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
    lessons: ['/variables-and-scope/block-function-global-scope', '/closures/lexical-scope'],
  },
  {
    slug: 'bound-function',
    term: 'Bound function',
    short:
      'The new function returned by `fn.bind(thisArg, ...args)`: it always calls `fn` with that `this` and those leading arguments.',
    body: 'Its `this` can\u2019t be changed by a method call, `call`, `apply` or another `bind`. Only `new` overrides it, and the bound arguments are kept even then.',
    related: ['this-keyword', 'arrow-function'],
    lessons: [
      '/this-keyword/explicit-binding',
      '/this-keyword/this-precedence',
      '/call-apply-bind/bind',
      '/call-apply-bind/bind-polyfill',
    ],
  },
  {
    slug: 'call-stack',
    term: 'Call stack',
    short:
      'The stack of execution contexts the engine uses to track function calls: a call pushes one, a return pops it, and only the top one runs.',
    body: 'JavaScript has a single call stack, so one piece of code runs at a time. Timer and event callbacks wait until it\u2019s empty (the [[event loop]]). Too many nested calls cause a [[stack overflow]].',
    related: ['execution-context', 'stack-overflow', 'event-loop'],
    lessons: ['/execution-context/call-stack', '/execution-context/what-is-execution-context'],
  },
  {
    slug: 'callback',
    term: 'Callback',
    short:
      'A function passed as an argument to another function, which calls it later: when an item is processed, an event happens or async work finishes.',
    body: 'Pass the function itself (`fn`), not its result (`fn()`). Array methods, event listeners, timers and `then` all take callbacks.',
    related: ['higher-order-function', 'arrow-function'],
    lessons: ['/function-basics/first-class-functions'],
  },
  {
    slug: 'class',
    term: 'Class',
    short:
      'A template for creating objects that share structure and methods, written with `class Name { constructor() {} method() {} }` (ES2015).',
    body: 'A class is a function, and its methods live on `Name.prototype`, so it builds on prototypes. But classes require `new`, run in strict mode, sit in the TDZ before their line, and add `extends`/`super`, fields, `#private` members and static blocks.',
    related: ['prototype', 'constructor-function', 'private-field'],
    lessons: ['/classes/class-syntax', '/classes/class-vs-function'],
  },
  {
    slug: 'class-field',
    term: 'Class field',
    short:
      'A property declared in a class body, like `count = 0;`, that becomes an own property of every instance (ES2022).',
    body: "Field initializers run per instance, before the constructor body (or right after `super()` in a subclass). Fields define properties rather than assign them, so they don't trigger inherited setters. `static` fields belong to the class itself.",
    related: ['class', 'private-field'],
    lessons: ['/classes/class-fields', '/classes/static-members'],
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
    slug: 'comparator',
    term: 'Comparator',
    short:
      'The function you pass to `sort`: it compares two items and returns a negative number, a positive number or `0`.',
    body: 'Negative means the first item comes first, positive means the second one does, and `0` keeps their order. For numbers it is `(a, b) => a - b`. A comparator that returns `true` or `false` is a bug, because it can never say "the first one comes first".',
    related: ['callback', 'utf-16'],
    lessons: ['/array-methods/sort'],
  },
  {
    slug: 'computed-key',
    term: 'Computed key',
    short:
      'A property name written as an expression in square brackets inside an object literal, like `{ [field]: value }`; the value of the expression becomes the key.',
    body: 'Added in ES2015. The result is converted to a string (or kept as a symbol), the same way bracket access converts keys. Use it when the key comes from a variable, a parameter or a template.',
    related: ['own-property'],
    lessons: ['/objects/object-literals', '/objects/property-access'],
  },
  {
    slug: 'constructor-function',
    term: 'Constructor function',
    short:
      'A regular function meant to be called with `new`: it gets a brand-new object as `this`, linked to the function\u2019s `prototype`, and fills it in.',
    body: 'By convention its name starts with a capital letter. Classes are the modern syntax for the same thing, and they throw if called without `new`.',
    related: ['this-keyword'],
    lessons: ['/this-keyword/new-binding', '/prototypes/constructor-functions'],
  },
  {
    slug: 'currying',
    term: 'Currying',
    short:
      'Turning a function of several arguments into a chain of one-argument functions: `add(a, b, c)` becomes `add(a)(b)(c)`.',
    body: 'Each step returns a function that remembers earlier arguments through a [[closure]]. `curry(fn)` helpers use `fn.length` to know when all arguments have arrived.',
    related: ['partial-application', 'closure', 'higher-order-function'],
    lessons: ['/functional-patterns/currying'],
  },
  {
    slug: 'deep-copy',
    term: 'Deep copy',
    short:
      'A copy of an object and everything nested inside it, so the copy shares nothing mutable with the original.',
    body: 'The built-in way is `structuredClone(value)`, which keeps Date, Map, Set and circular references but throws on functions and drops prototypes. `JSON.parse(JSON.stringify(x))` silently loses data.',
    related: ['shallow-copy', 'reference'],
    lessons: ['/references-and-copying/deep-copy', '/references-and-copying/json-copy-trap'],
  },
  {
    slug: 'destructuring',
    term: 'Destructuring',
    short:
      'Syntax that unpacks values from arrays (by position) or objects (by name) into variables: `const [a, b] = list`, `const { name } = user`.',
    body: 'Added in ES2015. Patterns can rename (`{ a: b }`), give defaults that replace `undefined` (`{ a = 1 }`), nest, and end with a rest element. Destructuring `null` or `undefined` throws a `TypeError`.',
    related: ['spread-syntax', 'rest-parameter'],
    lessons: [
      '/destructuring-spread-rest/array-destructuring',
      '/destructuring-spread-rest/object-destructuring',
      '/destructuring-spread-rest/nested-destructuring',
      '/destructuring-spread-rest/destructuring-parameters',
    ],
  },
  {
    slug: 'ecmascript',
    term: 'ECMAScript',
    short:
      'The official standard that defines the JavaScript language (ECMA-262), with a new edition every year: ES2015, ES2016, … ES2026.',
    body: 'Written by the [[tc39]] committee at Ecma International. ES2015 (also called ES6) was the big modern update; since then each yearly edition adds the proposals that reached Stage 4.',
    related: ['tc39', 'baseline', 'javascript-engine'],
    lessons: [
      '/how-javascript-runs/ecmascript-and-tc39',
      '/how-javascript-runs/es-versions',
      '/how-javascript-runs/what-is-javascript',
    ],
  },
  {
    slug: 'enumerable',
    term: 'Enumerable property',
    short:
      "A property that shows up when an object's keys are listed: by `Object.keys`, `Object.entries`, `for...in`, spread and `JSON.stringify`.",
    body: 'Properties you create by assignment or in a literal are enumerable. Built-ins like array `length` and class methods are not, so key listings skip them. Symbol keys are skipped by these listings too.',
    related: ['own-property'],
    lessons: [
      '/objects/keys-values-entries',
      '/objects/property-order',
      '/property-descriptors/enumerability-and-ownership',
    ],
  },
  {
    slug: 'es-module',
    term: 'ES module',
    short:
      'A JavaScript file with its own scope that shares code with `export` and loads code with `import` (ES2015).',
    body: 'Modules are always in [[strict mode|strict mode]], can use top-level `await`, and run only once however often they are imported. In HTML, load one with `<script type="module">`.',
    example: {
      code: `// math.js
export const double = (n) => n * 2;

// main.js
import { double } from './math.js';
double(21); // 42`,
      lang: 'javascript',
    },
    related: ['strict-mode', 'scope', 'iife'],
    lessons: ['/how-javascript-runs/script-vs-module'],
  },
  {
    slug: 'event-loop',
    term: 'Event loop',
    short:
      'The part of the runtime that runs waiting work (timers, events, network replies) one piece at a time, after the current code has finished.',
    body: 'JavaScript runs one piece of code at a time. Callbacks wait in queues, and the event loop takes the next one whenever the call stack is empty. That is why a `setTimeout(fn, 0)` callback still runs after the rest of the current script.',
    related: ['runtime'],
    lessons: [
      '/how-javascript-runs/what-is-javascript',
      '/event-loop/single-thread',
      '/event-loop/ordering-puzzles',
    ],
  },
  {
    slug: 'execution-context',
    term: 'Execution context',
    short:
      'The environment the engine creates to run some code: its variables (lexical environment), its outer link and its `this` value.',
    body: 'One global execution context runs the top-level code, and every function call creates a new one. Each is set up in a creation phase (where [[hoisting]] comes from) and then run in an execution phase.',
    related: ['call-stack', 'lexical-environment', 'hoisting'],
    lessons: [
      '/execution-context/what-is-execution-context',
      '/execution-context/creation-vs-execution-phase',
      '/execution-context/function-execution-context',
    ],
  },
  {
    slug: 'fall-through',
    term: 'Fall-through',
    short:
      'In a `switch`, execution continues from the matching `case` into the following ones until a `break` or `return`.',
    body: 'Useful for grouping cases that share code; a forgotten `break` makes it a bug. `switch` compares with `===`.',
    related: ['strict-equality'],
    lessons: ['/control-flow/switch'],
  },
  {
    slug: 'falsy',
    term: 'Falsy',
    short:
      "A value that becomes `false` in a condition. There are exactly 8: `false`, `0`, `-0`, `0n`, `''`, `null`, `undefined` and `NaN`.",
    body: "Everything else is [[truthy]], including `'0'`, `'false'`, `[]` and `{}`.",
    related: ['truthy', 'type-coercion'],
    lessons: ['/coercion-and-equality/truthy-and-falsy'],
  },
  {
    slug: 'floating-point',
    term: 'Floating point (IEEE 754)',
    short:
      'The 64-bit format of every JavaScript number: a sign, an exponent and 52 fraction bits, giving about 15\u201317 significant digits over a huge range.',
    body: 'Most decimals (like `0.1`) can\u2019t be stored exactly, so results like `0.1 + 0.2` carry tiny errors. Integers are exact up to 2\u2075\u00b3 \u2212 1.',
    related: ['safe-integer', 'nan', 'bigint'],
    lessons: ['/numbers-and-math/ieee-754', '/numbers-and-math/point-one-plus-point-two'],
  },
  {
    slug: 'frozen-object',
    term: 'Frozen object',
    short:
      'An object passed to `Object.freeze`: no properties can be added, deleted or changed. Blocked writes throw in strict code and are silently ignored in sloppy code.',
    body: 'Freezing is shallow and permanent. Nested objects stay mutable unless you deep freeze them, and Maps, Sets and Dates keep working because their data is internal. `Object.seal` and `Object.preventExtensions` are weaker locks.',
    related: ['property-descriptor', 'strict-mode'],
    lessons: ['/property-descriptors/freeze-seal-prevent', '/property-descriptors/deep-freeze'],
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
    slug: 'global-object',
    term: 'Global object',
    short:
      'The object that holds the built-in globals: `window` in a page, `self` in a worker, `global` in Node.js, and `globalThis` everywhere (ES2020).',
    body: 'In a classic script, top-level `var` and function declarations become its properties; `let`, `const` and `class` don\u2019t. Module code never adds anything to it.',
    related: ['scope', 'es-module'],
    lessons: ['/variables-and-scope/global-object'],
  },
  {
    slug: 'guard-clause',
    term: 'Guard clause',
    short:
      'An `if` at the top of a function that handles a special or invalid case and returns (or throws) early, so the main logic stays flat.',
    body: 'Special cases first, one per line, happy path last. `continue` plays the same role inside loops.',
    related: [],
    lessons: ['/control-flow/guard-clauses'],
  },
  {
    slug: 'higher-order-function',
    term: 'Higher-order function',
    short:
      'A function that takes another function as an argument or returns one, like `map`, `filter`, `addEventListener` or a function factory.',
    body: 'Possible because functions are first-class values in JavaScript. Returned functions keep access to their surroundings through [[closure|closures]].',
    related: ['callback', 'closure'],
    lessons: ['/function-basics/first-class-functions'],
  },
  {
    slug: 'hoisting',
    term: 'Hoisting',
    short:
      'Being able to use a function or variable before the line that declares it, because declarations are created before the code runs.',
    body: 'Nothing actually moves. Function declarations are created complete, `var` starts as `undefined`, and `let`, `const` and `class` exist but throw until their line runs (the [[temporal dead zone]]).',
    related: ['temporal-dead-zone', 'scope'],
    lessons: ['/variables-and-scope/hoisting', '/execution-context/hoisting-explained'],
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
    lessons: ['/closures/module-pattern', '/closures/closures-in-loops', '/function-basics/iife'],
  },
  {
    slug: 'javascript-engine',
    term: 'JavaScript engine',
    short:
      'The program that reads and runs JavaScript: V8 (Chrome, Edge, Node.js), SpiderMonkey (Firefox), JavaScriptCore (Safari).',
    body: 'An engine implements the [[ecmascript]] standard: values, functions, objects, `Promise`, `JSON`. Everything else, like the DOM or timers, comes from the [[runtime]] around it.',
    related: ['runtime', 'ecmascript'],
    lessons: ['/how-javascript-runs/engines-and-runtimes'],
  },
  {
    slug: 'lexical-environment',
    term: 'Lexical environment',
    short:
      'The structure holding the names declared in a scope, plus a link to the outer environment where that code was written.',
    body: 'Variable lookup follows these outer links: that\u2019s the [[scope chain]]. A function keeps the environment it was created in, which is how a [[closure]] works.',
    related: ['scope-chain', 'closure', 'execution-context'],
    lessons: ['/execution-context/lexical-environment'],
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
    slug: 'loose-equality',
    term: 'Loose equality (==)',
    short:
      'Comparing with `==`, which converts the two values to a common type first, following a fixed algorithm.',
    body: 'Same types compare like `===`. Otherwise `null` and `undefined` only equal each other, booleans become numbers, objects become primitives, and strings meet numbers as numbers.',
    related: ['strict-equality', 'type-coercion'],
    lessons: ['/coercion-and-equality/loose-equality', '/coercion-and-equality/coercion-puzzles'],
  },
  {
    slug: 'macrotask',
    term: 'Task (macrotask)',
    short:
      'A unit of work the event loop starts on an empty call stack: a script, a timer callback, a user event, a network callback, a message.',
    body: 'The loop runs one task per turn, oldest first, then all [[microtask|microtasks]], then may render. New tasks go to the back of their queue.',
    related: ['microtask', 'event-loop'],
    lessons: ['/event-loop/task-queue', '/event-loop/ordering-puzzles'],
  },
  {
    slug: 'map-collection',
    term: 'Map',
    short:
      'A collection of key-value pairs where a key can be of any type. It keeps the order of adding and knows its `size`.',
    body: "Use `set`, `get`, `has` and `delete`. Good for counting, caching and looking things up by id. Don't mix it up with the array method `map`.",
    related: ['set-collection', 'weakmap'],
    lessons: ['/map-and-set/map'],
  },
  {
    slug: 'memoization',
    term: 'Memoization',
    short:
      'Saving the result of a function call, so the same input is answered from the saved result instead of being worked out again.',
    body: 'A memoized function keeps a cache (usually a `Map`) in its [[closure]]. Only memoize pure functions, and check the cache with `has()` so results like `0` or `false` are cached too.',
    related: ['closure'],
    lessons: [
      '/closures/closure-use-cases',
      '/functional-patterns/memoization',
      '/recursion/recursion-and-the-stack',
    ],
  },
  {
    slug: 'microtask',
    term: 'Microtask',
    short:
      'A callback that runs as soon as the current code finishes, before the next task or rendering: promise reactions, code after `await`, `queueMicrotask`, `MutationObserver`.',
    body: 'Whenever the call stack empties, the whole microtask queue is drained, including microtasks added meanwhile. Endless microtasks starve the [[event-loop|event loop]].',
    related: ['macrotask', 'event-loop'],
    lessons: [
      '/event-loop/microtask-queue',
      '/event-loop/ordering-puzzles',
      '/event-loop/starvation',
    ],
  },
  {
    slug: 'mixin',
    term: 'Mixin',
    short:
      'A reusable set of methods added to a class without making it the single parent, usually a function `(Base) => class extends Base { … }`.',
    body: 'Mixins stack (`class X extends A(B(Base))`), and `super` works between them. The older `Object.assign(Class.prototype, methods)` style loses `super` and makes methods enumerable. Composition is often an even simpler alternative.',
    related: ['class'],
    lessons: ['/classes/mixins'],
  },
  {
    slug: 'mutation',
    term: 'Mutation',
    short:
      'Changing an existing object or array in place (setting a property, `push`, `sort`), instead of creating a new one.',
    body: 'Every reference to the object sees the change, which causes bugs when data is shared. Immutable updates create new objects instead, so change detection can rely on new references.',
    related: ['reference', 'pure-function'],
    lessons: ['/references-and-copying/mutation-traps'],
  },
  {
    slug: 'nan',
    term: 'NaN',
    short:
      '"Not a Number": the result of a failed numeric operation such as `0 / 0` or `Number(\'abc\')`. Its type is still `number`.',
    body: 'It\u2019s the only value not equal to itself, and it spreads through any maths it touches. Test it with `Number.isNaN(x)`; the global `isNaN` converts its argument first.',
    related: ['floating-point', 'falsy'],
    lessons: ['/numbers-and-math/nan-and-infinity'],
  },
  {
    slug: 'nullish-coalescing',
    term: 'Nullish coalescing (??)',
    short:
      "`a ?? b` (ES2020) gives `b` only when `a` is `null` or `undefined`; `0`, `''`, `false` and `NaN` are kept.",
    body: 'The safe way to write defaults. Unlike `||`, it doesn\u2019t replace [[falsy]] values that are real choices. `??=` (ES2021) assigns only when missing.',
    related: ['short-circuit', 'falsy'],
    lessons: ['/operators/nullish-coalescing', '/operators/logical-assignment'],
  },
  {
    slug: 'operator-precedence',
    term: 'Operator precedence',
    short:
      'The rules for which operator applies first in a mixed expression: `*` before `+`, `&&` before `||`; associativity decides within one level.',
    body: '`**`, assignment and the ternary group right to left; most others left to right. Operands still evaluate left to right. When in doubt, add parentheses.',
    related: ['short-circuit'],
    lessons: ['/operators/precedence'],
  },
  {
    slug: 'optional-chaining',
    term: 'Optional chaining',
    short:
      'The `?.` operator: it reads a property or calls a function only if the value before it is not `null` or `undefined`, and gives `undefined` otherwise.',
    body: 'Added in ES2020. When the left side is nullish, the whole rest of the chain is skipped, so `user?.team.leader` never throws on a missing `team`. Pair it with [[nullish-coalescing|`??`]] for defaults, and use it only where data is really optional.',
    related: ['nullish-coalescing'],
    lessons: ['/objects/optional-chaining', '/objects/property-access'],
  },
  {
    slug: 'own-property',
    term: 'Own property',
    short:
      'A property stored on the object itself, as opposed to one inherited through its prototype chain.',
    body: 'Check with `Object.hasOwn(obj, key)` (ES2022). `Object.keys`, `Object.entries` and spread list only own enumerable properties; `in` and `for...in` also see inherited ones.',
    related: ['prototype', 'prototype-chain', 'shadowing'],
    lessons: ['/prototypes/shadowing-properties', '/objects/checking-properties'],
  },
  {
    slug: 'partial-application',
    term: 'Partial application',
    short:
      'Fixing some of a function\u2019s arguments now and getting back a function that takes the rest later, e.g. `multiply.bind(null, 2)`.',
    body: 'Done with `bind`, a small `partial` helper or an arrow function. Related to currying, which takes one argument at a time.',
    related: ['bound-function', 'closure'],
    lessons: ['/call-apply-bind/partial-application'],
  },
  {
    slug: 'polyfill',
    term: 'Polyfill',
    short:
      'Code that adds a missing built-in function or object, so newer code also works in older browsers.',
    body: 'A polyfill checks whether the feature exists and defines it only if it doesn\u2019t. It can add functions like `Array.prototype.at`, but not new syntax: that needs a [[transpiler]].',
    related: ['transpiler', 'baseline'],
    lessons: ['/how-javascript-runs/baseline-and-support'],
  },
  {
    slug: 'predicate',
    term: 'Predicate',
    short:
      'A function that answers yes or no about a value, like `(n) => n > 10`. `filter`, `find`, `some` and `every` take one.',
    body: 'It should return a boolean, but any [[truthy|truthy]] or [[falsy|falsy]] value works. Good names read like a question: `isPaid`, `hasStock`.',
    related: ['callback', 'higher-order-function', 'truthy'],
    lessons: ['/array-methods/filter'],
  },
  {
    slug: 'primitive',
    term: 'Primitive',
    short:
      'A simple value that is not an object: a string, number, bigint, boolean, undefined, null or symbol.',
    body: 'Primitives are immutable (methods return new values) and are copied when assigned. Everything else, including arrays and functions, is an object, and assigning it shares a reference.',
    example: {
      code: `let a = 'Goku';
let b = a; // a copy
b = 'Vegeta';
a; // still 'Goku'`,
      lang: 'javascript',
    },
    related: ['wrapper-object', 'symbol', 'bigint', 'type-coercion'],
    lessons: ['/values-and-types/seven-primitives', '/values-and-types/primitives-vs-objects'],
  },
  {
    slug: 'private-field',
    term: 'Private field (#)',
    short:
      'A class member whose name starts with `#`, like `#balance`. Only code inside that class body can read or write it (ES2022).',
    body: "Private fields are invisible to `Object.keys`, JSON and spread, can't be added or deleted later, and aren't inherited by subclasses' code. `#field in obj` checks whether an object has one, which makes a reliable brand check.",
    related: ['class', 'class-field', 'closure'],
    lessons: ['/classes/private-fields', '/classes/private-in-check'],
  },
  {
    slug: 'promise',
    term: 'Promise',
    short:
      'An object that represents the eventual completion or failure of an async operation: pending, then fulfilled or rejected, once.',
    body: 'Attach handlers with `then`, `catch` and `finally`, which always run as [[microtask|microtasks]]. `async`/`await` is built on promises. Added in ES2015.',
    related: ['thenable', 'unhandled-rejection', 'microtask'],
    lessons: ['/promises/why-promises', '/promises/promise-states', '/promises/chaining'],
  },
  {
    slug: 'property-descriptor',
    term: 'Property descriptor',
    short:
      "The object that describes a property's attributes: `value` and `writable` (or `get` and `set`), plus `enumerable` and `configurable`.",
    body: 'Read it with `Object.getOwnPropertyDescriptor(obj, key)` and set it with `Object.defineProperty`. Assignment creates properties with every flag `true`; `defineProperty` defaults missing flags to `false`.',
    related: ['enumerable', 'accessor-property'],
    lessons: ['/property-descriptors/property-flags', '/property-descriptors/define-property'],
  },
  {
    slug: 'prototype',
    term: 'Prototype',
    short:
      'The object another object is linked to through its hidden `[[Prototype]]` slot. Properties the object doesn\u2019t have are looked up there.',
    body: 'Read it with `Object.getPrototypeOf(obj)`; set it with `Object.create(proto)`. Not to be confused with `Fn.prototype`, the object that becomes the prototype of `new Fn()` instances.',
    related: ['prototype-chain', 'own-property', 'constructor-function'],
    lessons: ['/prototypes/what-is-a-prototype', '/prototypes/proto-vs-prototype'],
  },
  {
    slug: 'prototype-chain',
    term: 'Prototype chain',
    short:
      'The series of prototype links from an object up to `null`. Reading a property walks it until the property is found.',
    body: 'Most chains end at `Object.prototype`, whose prototype is `null`. Writes don\u2019t walk the chain: they create an [[own-property|own property]]. `instanceof` also walks it.',
    related: ['prototype', 'own-property', 'shadowing'],
    lessons: ['/prototypes/prototype-chain', '/prototypes/instanceof'],
  },
  {
    slug: 'prototype-pollution',
    term: 'Prototype pollution',
    short:
      'A security bug where untrusted data with a `__proto__` (or `constructor`) key reaches `Object.prototype` and adds properties to every object.',
    body: 'It usually comes from a naive deep merge or copy. Defend by skipping those keys, using `Object.create(null)` or `Map` for lookups, and validating input.',
    related: ['prototype', 'prototype-chain'],
    lessons: ['/prototypes/native-prototypes'],
  },
  {
    slug: 'proxy',
    term: 'Proxy',
    short:
      'An object that wraps a target and intercepts operations on it (reading, writing, `in`, `delete`, calls) through handler functions called traps (ES2015).',
    body: '`new Proxy(target, handler)`. Missing traps pass through to the target. `set` must return `true`, invariants stop traps lying about locked properties, and objects with internal slots or `#private` fields need care. Used for validation, defaults, logging and reactivity.',
    related: ['reflect', 'reactivity'],
    lessons: ['/symbols-and-metaprogramming/proxy', '/symbols-and-metaprogramming/proxy-use-cases'],
  },
  {
    slug: 'pure-function',
    term: 'Pure function',
    short:
      'A function whose result depends only on its arguments and that has no [[side-effect|side effects]]: same input, same output, nothing outside changed.',
    body: 'Easy to test, cache and reason about. Real programs keep a pure core and do I/O at the edges.',
    related: ['side-effect', 'memoization'],
    lessons: ['/functional-patterns/pure-functions'],
  },
  {
    slug: 'reactivity',
    term: 'Reactivity',
    short:
      'A system where code that depends on some data re-runs automatically when that data changes.',
    body: 'Proxy-based libraries (Vue 3, MobX) track which effect read which property in the `get` trap and re-run those effects from the `set` trap. Angular signals and Solid track reads of signal functions instead.',
    related: ['proxy', 'closure'],
    lessons: ['/symbols-and-metaprogramming/reactivity-with-proxy'],
  },
  {
    slug: 'recursion',
    term: 'Recursion',
    short:
      'A function solving a problem by calling itself on a smaller version of it, until it reaches a [[base-case|base case]].',
    body: 'Natural for trees and nested data. Each call uses a stack frame, so very deep recursion overflows; loops (with an explicit stack) avoid that.',
    related: ['base-case', 'call-stack', 'tail-call'],
    lessons: [
      '/recursion/base-and-recursive-case',
      '/recursion/recursion-vs-iteration',
      '/recursion/recursive-data',
    ],
  },
  {
    slug: 'reference',
    term: 'Reference',
    short:
      'What an object variable actually holds: a pointer to the object, not the object itself. Assigning or passing an object copies the reference, so both names share one object.',
    body: 'Primitives are copied by value; objects are shared by reference. Mutating through any reference changes the one object; reassigning a variable only redirects that variable. Objects compare by reference with `===`.',
    related: ['primitive', 'shallow-copy'],
    lessons: [
      '/references-and-copying/value-vs-reference',
      '/references-and-copying/comparing-objects',
    ],
  },
  {
    slug: 'reflect',
    term: 'Reflect',
    short:
      'A built-in object with one function per Proxy trap (`Reflect.get`, `Reflect.set`, `Reflect.ownKeys`…) that performs the default behaviour of that operation (ES2015).',
    body: 'Use it to forward from traps, passing the `receiver` so getters see the right `this`. Unlike the classic operations, `Reflect.set`, `defineProperty` and `deleteProperty` return `false` instead of throwing.',
    related: ['proxy'],
    lessons: ['/symbols-and-metaprogramming/reflect'],
  },
  {
    slug: 'rest-parameter',
    term: 'Rest parameter',
    short:
      '`...name` as the last parameter (ES2015): collects the remaining arguments into a real array, empty if there are none.',
    body: 'The modern replacement for the array-like `arguments` object, and it works in arrow functions. The same `...` in a call spreads an array into arguments instead.',
    related: ['arrow-function'],
    lessons: [
      '/function-basics/rest-parameters',
      '/destructuring-spread-rest/rest-in-destructuring',
    ],
  },
  {
    slug: 'runtime',
    term: 'Runtime',
    short:
      'Where JavaScript runs: an engine plus the extra APIs that place provides, like a browser (DOM, `fetch`, timers) or Node.js (files, `process`).',
    related: ['javascript-engine', 'event-loop'],
    lessons: ['/how-javascript-runs/engines-and-runtimes'],
  },
  {
    slug: 'safe-integer',
    term: 'Safe integer',
    short:
      'A whole number between \u2212(2\u2075\u00b3 \u2212 1) and 2\u2075\u00b3 \u2212 1 (`Number.MAX_SAFE_INTEGER`), where every integer can be stored exactly.',
    body: 'Beyond it, integers are rounded silently. Check with `Number.isSafeInteger`; keep big IDs as strings, and use [[bigint|BigInt]] for exact big maths.',
    related: ['floating-point', 'bigint'],
    lessons: ['/numbers-and-math/safe-integers'],
  },
  {
    slug: 'same-value-zero',
    term: 'SameValueZero',
    short:
      'The equality rule used by `includes`, `Set` and `Map`: like `===`, except that `NaN` equals `NaN`.',
    body: "`+0` and `-0` still count as equal (unlike `Object.is`). That's why `[NaN].includes(NaN)` is `true` while `[NaN].indexOf(NaN)` is `-1`, and why a `Set` removes duplicate `NaN`s.",
    related: ['nan'],
    lessons: ['/arrays/finding-items'],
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
    lessons: [
      '/variables-and-scope/block-function-global-scope',
      '/closures/lexical-scope',
      '/closures/scope-chain',
    ],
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
    slug: 'set-collection',
    term: 'Set',
    short: 'A collection of unique values: adding a value that is already there changes nothing.',
    body: '`[...new Set(list)]` removes duplicates of simple values. Objects are compared by [[reference]]. Checking with `has` stays fast in big sets.',
    related: ['map-collection', 'same-value-zero'],
    lessons: ['/map-and-set/set'],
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
    lessons: [
      '/variables-and-scope/shadowing',
      '/closures/scope-chain',
      '/prototypes/shadowing-properties',
    ],
  },
  {
    slug: 'shallow-copy',
    term: 'Shallow copy',
    short:
      'A copy of only the top level of an object or array: a new outer object whose nested objects are still shared with the original.',
    body: 'Made with spread (`{ ...obj }`, `[...arr]`), `Object.assign({}, obj)` or `slice()`. Mutating nested data in the copy changes the original; replacing a nested property does not.',
    related: ['deep-copy', 'reference'],
    lessons: ['/references-and-copying/shallow-copy', '/references-and-copying/mutation-traps'],
  },
  {
    slug: 'short-circuit',
    term: 'Short-circuit evaluation',
    short:
      '`&&`, `||` and `??` stop as soon as the left side decides the result, and don\u2019t evaluate the right side at all.',
    body: 'So `user && user.save()` calls `save` only when `user` is [[truthy]]. The logical assignments `||=`, `&&=` and `??=` short-circuit too: no assignment, no right-side evaluation.',
    related: ['nullish-coalescing', 'truthy', 'falsy'],
    lessons: ['/operators/logical-operators', '/operators/logical-assignment'],
  },
  {
    slug: 'side-effect',
    term: 'Side effect',
    short:
      'Anything a function does besides returning a value: changing outside variables or its arguments, I/O (DOM, network, console, storage), or depending on time or randomness.',
    body: 'Side effects are necessary, but keeping them at the edges of a program makes the rest predictable.',
    related: ['pure-function'],
    lessons: ['/functional-patterns/pure-functions'],
  },
  {
    slug: 'sparse-array',
    term: 'Sparse array (holes)',
    short:
      'An array with missing indexes ("holes") below its `length`, like `[1, , 3]`. A hole doesn\'t exist at all, unlike an index that holds `undefined`.',
    body: 'Holes come from `new Array(n)`, double commas, writing past the end, growing `length` and `delete arr[i]`. Methods disagree about them: `forEach` and `filter` skip them, `map` keeps them, `for...of` reads `undefined`. Avoid creating them.',
    related: ['array-like'],
    lessons: ['/arrays/length-and-holes'],
  },
  {
    slug: 'spread-syntax',
    term: 'Spread syntax',
    short:
      "The `...` that expands a value: an iterable into array items or call arguments (`[...a]`, `f(...args)`), or an object's own enumerable properties into a new object (`{ ...obj }`).",
    body: 'Array and call spread are ES2015; object spread is ES2018, and later properties win. Spread makes shallow copies. The same `...` in a pattern or parameter list is rest, which collects instead of expanding.',
    related: ['destructuring', 'shallow-copy'],
    lessons: ['/destructuring-spread-rest/spread', '/destructuring-spread-rest/swap-and-tricks'],
  },
  {
    slug: 'stack-overflow',
    term: 'Stack overflow',
    short:
      'What happens when too many calls are nested without returning: the engine throws a `RangeError` (Chrome, Safari) or an `InternalError` (Firefox).',
    body: 'Usually a recursive function with a missing or unreachable base case. The depth limit varies by engine and device, so never depend on an exact number.',
    related: ['call-stack'],
    lessons: ['/execution-context/stack-overflow'],
  },
  {
    slug: 'strict-equality',
    term: 'Strict equality (===)',
    short:
      'Comparing with `===`: equal only when both values have the same type and the same value. No conversion.',
    body: 'Objects are strictly equal only when they are the same object. Two special cases: `NaN === NaN` is false and `0 === -0` is true; `Object.is` treats both the other way.',
    related: ['loose-equality'],
    lessons: ['/coercion-and-equality/strict-equality', '/coercion-and-equality/object-is'],
  },
  {
    slug: 'strict-mode',
    term: 'Strict mode',
    short:
      'A stricter way to run JavaScript (ES5): silent mistakes become errors, and a plain function call gets `this === undefined`.',
    body: "Turn it on with `'use strict';` at the top of a script or function. Modules and classes are always strict.",
    related: ['es-module', 'scope-chain'],
    lessons: [
      '/how-javascript-runs/strict-mode',
      '/how-javascript-runs/script-vs-module',
      '/this-keyword/default-binding',
    ],
  },
  {
    slug: 'surrogate-pair',
    term: 'Surrogate pair',
    short:
      'Two UTF-16 code units (a high one, 0xD800\u20130xDBFF, then a low one, 0xDC00\u20130xDFFF) that together store one character outside the Basic Multilingual Plane, like most emoji.',
    body: "That\u2019s why `'👍'.length` is 2. Cutting between the two leaves a lone surrogate, which breaks UTF-8 encoding; `isWellFormed()` detects it.",
    related: ['utf-16'],
    lessons: ['/strings/unicode-and-length', '/strings/well-formed-strings'],
  },
  {
    slug: 'symbol',
    term: 'Symbol',
    short:
      'A unique primitive value (ES2015), mostly used as an object key that can never clash with another key.',
    body: "`Symbol('id') !== Symbol('id')`: every call creates a new one. Symbol keys are skipped by `Object.keys`, `for...in` and `JSON.stringify`. `Symbol.for(key)` returns one shared symbol per key.",
    related: ['primitive'],
    lessons: ['/values-and-types/symbol-basics', '/symbols-and-metaprogramming/symbols-in-depth'],
  },
  {
    slug: 'tail-call',
    term: 'Tail call',
    short:
      'A call that is the last thing a function does (`return f(x)`), with nothing left to compute afterwards.',
    body: 'ES2015 specifies proper tail calls in strict code, which would let tail recursion run in constant stack space, but only Safari implements them. Use loops or a trampoline for portable deep recursion.',
    related: ['recursion', 'call-stack'],
    lessons: ['/recursion/tail-calls'],
  },
  {
    slug: 'tc39',
    term: 'TC39',
    short:
      'The committee at Ecma International that develops the JavaScript standard, [[ecmascript]].',
    body: 'Browser makers, companies and invited experts move each proposal through stages 0, 1, 2, 2.7, 3 and 4. A Stage 4 proposal joins the next yearly edition.',
    related: ['ecmascript'],
    lessons: ['/how-javascript-runs/ecmascript-and-tc39'],
  },
  {
    slug: 'template-literal',
    term: 'Template literal',
    short:
      'A string in backticks (ES2015) with `${expression}` placeholders and real line breaks: `` `Hello, ${name}!` ``.',
    body: 'Placeholder values are converted with `String()`. With a tag function in front (``tag`\u2026` ``) it becomes a tagged template, which receives the text parts and values separately.',
    related: ['utf-16'],
    lessons: ['/strings/template-literals', '/strings/tagged-templates'],
  },
  {
    slug: 'temporal-dead-zone',
    term: 'Temporal dead zone (TDZ)',
    short:
      'The time between the start of a scope and the line that declares a `let`, `const` or `class`. Using the name then throws a `ReferenceError`.',
    body: 'It\u2019s about time, not position: a function written above the declaration can use the variable if it is called after the declaration has run.',
    related: ['hoisting', 'scope'],
    lessons: ['/variables-and-scope/temporal-dead-zone', '/variables-and-scope/hoisting'],
  },
  {
    slug: 'thenable',
    term: 'Thenable',
    short:
      'Any object with a `then` method. Promises treat thenables like promises: resolving with one, returning one from `then`, or awaiting one follows it.',
    body: 'That\u2019s how promise libraries work together. It\u2019s also why resolving a promise with another promise doesn\u2019t fulfil it: it follows the other one.',
    related: ['promise'],
    lessons: ['/promises/promise-states', '/promises/creating-promises'],
  },
  {
    slug: 'this-keyword',
    term: 'this',
    short:
      'A value every regular function gets when it is called, decided by how it is called: plain call, `obj.method()`, `call`/`apply`/`bind`, or `new`.',
    body: 'In strict code, a plain call gives `undefined`. [[arrow-function|Arrow functions]] have no own `this` and use the one around them. Rule order: `new` > explicit > implicit > default.',
    related: ['arrow-function', 'bound-function', 'strict-mode'],
    lessons: ['/this-keyword/this-is-decided-at-call-time', '/this-keyword/this-precedence'],
  },
  {
    slug: 'transpiler',
    term: 'Transpiler',
    short:
      'A tool that rewrites code into another form of JavaScript, for example new syntax into code older browsers can run.',
    body: 'TypeScript, Babel and esbuild are transpilers. They handle syntax like `?.` that a [[polyfill]] can\u2019t add.',
    related: ['polyfill', 'baseline'],
    lessons: ['/how-javascript-runs/baseline-and-support'],
  },
  {
    slug: 'truthy',
    term: 'Truthy',
    short:
      'Any value that becomes `true` in a condition: everything except the 8 [[falsy]] values.',
    body: "Empty arrays and objects are truthy, and so are the strings `'0'` and `'false'`. Check `array.length` to test for an empty array.",
    related: ['falsy', 'type-coercion'],
    lessons: ['/coercion-and-equality/truthy-and-falsy'],
  },
  {
    slug: 'type-coercion',
    term: 'Type coercion',
    short:
      'JavaScript converting a value to another type on its own, because an operator needs it.',
    body: "`'5' * 2` is `10` because `*` needs numbers; `'5' + 2` is `'52'` because `+` with a string joins text. Convert on purpose with `Number()`, `String()` and `Boolean()` when you can.",
    related: ['primitive'],
    lessons: ['/coercion-and-equality/what-is-coercion', '/values-and-types/dynamic-typing'],
  },
  {
    slug: 'unhandled-rejection',
    term: 'Unhandled rejection',
    short:
      'A promise that rejects with no handler attached by the time the current microtasks finish. Browsers log "Uncaught (in promise)"; Node.js exits by default.',
    body: 'Usually a fire-and-forget call or a missing `return`. Return or `await` promises and end chains with `catch`; the `unhandledrejection` event is a safety net for logging.',
    related: ['promise'],
    lessons: ['/promises/unhandled-rejections'],
  },
  {
    slug: 'utf-16',
    term: 'UTF-16',
    short:
      'The encoding of JavaScript strings: each string is a sequence of 16-bit code units; characters beyond U+FFFF take two (a [[surrogate-pair|surrogate pair]]).',
    body: '`length`, indexes and `slice` count code units; `for...of` and spread iterate code points; `Intl.Segmenter` counts the characters people see.',
    related: ['surrogate-pair', 'template-literal'],
    lessons: ['/strings/unicode-and-length'],
  },
  {
    slug: 'weakmap',
    term: 'WeakMap',
    short:
      "A Map with objects as keys that doesn't keep those objects in memory. You can't loop over it, and it has no `size`.",
    body: 'When nothing else uses the key object, the entry can be removed by [[garbage-collection|garbage collection]]. Good for extra data about an object and for caches.',
    related: ['map-collection', 'garbage-collection'],
    lessons: ['/map-and-set/weakmap-and-weakset'],
  },
  {
    slug: 'weakref',
    term: 'WeakRef',
    short:
      "A pointer to an object that doesn't keep the object in memory. `deref()` gives the object, or `undefined` if it is gone.",
    body: 'Mostly for library authors. In normal code a [[weakmap|WeakMap]] is the simpler choice.',
    related: ['weakmap', 'garbage-collection'],
    lessons: ['/map-and-set/weakref-and-finalization'],
  },
  {
    slug: 'web-worker',
    term: 'Web Worker',
    short:
      'A background thread for JavaScript in the browser, with its own call stack and event loop, that talks to the page with messages.',
    body: 'The way to run heavy work without freezing the page. Workers have no DOM; dedicated workers belong to one page, shared workers to several.',
    related: ['event-loop'],
    lessons: ['/event-loop/single-thread', '/event-loop/starvation'],
  },
  {
    slug: 'well-known-symbol',
    term: 'Well-known symbol',
    short:
      'A built-in symbol such as `Symbol.iterator` or `Symbol.toPrimitive` that the language looks up on your objects to customise built-in behaviour.',
    body: 'Define a method under one of these keys and `for...of`, conversions, `instanceof`, `Object.prototype.toString` or array methods start using it. Symbols let the language add these hooks without clashing with existing string keys.',
    related: ['symbol'],
    lessons: ['/symbols-and-metaprogramming/well-known-symbols'],
  },
  {
    slug: 'wrapper-object',
    term: 'Wrapper object',
    short:
      "A temporary `String`, `Number`, `Boolean`, `BigInt` or `Symbol` object that lets a primitive use methods like `'hi'.toUpperCase()`.",
    body: 'The wrapper is thrown away right after the method call, so properties set on a primitive are lost. Never create one with `new String()`: you get an object, and `new Boolean(false)` is even truthy.',
    related: ['primitive'],
    lessons: ['/values-and-types/wrapper-objects'],
  },
];

/** Glossary URL for a term slug. */
export function glossaryUrl(slug: string): string {
  return `/glossary/${slug}`;
}

export function findTerm(slug: string): GlossaryTerm | undefined {
  return GLOSSARY.find((entry) => entry.slug === slug);
}
