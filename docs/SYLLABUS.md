# JSProof syllabus

> Generated from `syllabus/syllabus.mjs` by `node scripts/gen-syllabus.mjs`. Edit the source, not this file.

**52 topics · 395 lessons · 10 parts.** Learning order: the language first, then the browser, then the engine, then interview practice (the same split as javascript.info, so readers who know it feel at home). ⭐ marks the 7 hero topics, built first and to the highest standard.

## How to read this

- **ES column:** the newest ECMAScript edition the lesson needs. `Web API` = a browser standard (WHATWG/W3C, not ECMAScript), `Node` = Node-only. ES editions are checked against TC39's [finished proposals](https://github.com/tc39/proposals/blob/main/finished-proposals.md) (ES2026 approved June 2026; Temporal and `using` are **ES2027**, not ES2026).
- **Level:** Basic (first steps) · Core (every working developer) · Advanced (deep, or interview-heavy).
- **From your repo:** the folder of `D:\Code\Javascript` whose code is the first draft of the topic.
- **Practice:** the planned exercises. Every lesson ships with 1–3 (predict, write, fix or polyfill), proven by `scripts/check-exercises.mjs`.

## Build order

1. **Launch set (1 Jan 2027):** 01 How JavaScript Runs · 02 Values & Types · 03 Variables & Scope · 11 Scope Chain & Closures
2. **Remaining heroes:** 05 Type Coercion & Equality · 10 Execution Context & Call Stack · 12 this in Every Context · 20 Prototypes & Inheritance · 32 The Event Loop · 34 Promises
3. **Then topics 04 to 23, what interviews ask most (24, 25, 35, 36, 33, 31, 38, 41), and the rest.** Full order: 01, 02, 03, 11, 05, 10, 12, 20, 32, 34, 04, 06, 07, 08, 09, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24, 25, 35, 36, 33, 31, 38, 41, 26, 27, 28, 29, 30, 37, 39, 40, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52

## Overview

| Part | Topics | Lessons |
| --- | --- | --- |
| Getting Started | 01 How JavaScript Runs · 02 Values & Types · 03 Variables & Scope · 04 Operators · 05⭐ Type Coercion & Equality · 06 Control Flow & Loops · 07 Numbers & Math · 08 Strings & Unicode | 67 |
| Functions & Scope | 09 Functions · 10⭐ Execution Context & Call Stack · 11⭐ Scope Chain & Closures · 12⭐ this in Every Context · 13 call, apply & bind · 14 Higher-Order Functions & Functional Patterns · 15 Recursion | 51 |
| Objects & Prototypes | 16 Objects · 17 References & Copying · 18 Destructuring, Spread & Rest · 19 Property Descriptors, Getters & Setters · 20⭐ Prototypes & Inheritance · 21 Classes · 22 Symbols, Proxy & Reflect | 53 |
| Data & Collections | 23 Arrays · 24 Array Methods · 25 Map, Set & Weak Collections · 26 Iterators & Generators · 27 JSON · 28 Dates, Intl & Temporal · 29 Regular Expressions · 30 Typed Arrays & Binary Data | 63 |
| Errors & Debugging | 31 Errors & Debugging | 11 |
| Async JavaScript | 32⭐ The Event Loop · 33 Callbacks & Timers · 34⭐ Promises · 35 Promise Combinators · 36 async / await · 37 fetch, AbortController & Networking | 47 |
| Modules & Tooling | 38 Modules · 39 Tooling & Runtimes | 15 |
| The Browser | 40 The DOM · 41 Events · 42 Browser Storage · 43 Observers & Workers · 44 Page Loading & Rendering | 35 |
| Under the Hood | 45 Memory & Garbage Collection · 46 Performance · 47 Security | 18 |
| Modern JS & Interview | 48 What's New: ES2015 → ES2027 · 49 Output Puzzles · 50 Polyfills · 51 Problem-Solving Patterns · 52 Design Patterns in JavaScript | 34 |

## Part 1 · Getting Started

### 01 · How JavaScript Runs

**Basic** · folder `src/app/topics/01-how-javascript-runs` · URL `/how-javascript-runs` · from your repo: `1_Intro`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | What JavaScript is (and is not) | `what-is-javascript` |  |
| 2 | Engines (V8, SpiderMonkey, JSC) & runtimes (browser, Node) | `engines-and-runtimes` |  |
| 3 | ECMAScript, TC39 & the proposal stages | `ecmascript-and-tc39` |  |
| 4 | ES5 → ES2027: how editions work | `es-versions` |  |
| 5 | Where code runs: console, Node, this site | `running-code` |  |
| 6 | Classic script vs module | `script-vs-module` |  |
| 7 | "use strict": what it changes | `strict-mode` | ES5 |
| 8 | Baseline: can I use this feature? | `baseline-and-support` | Web API |

**Practice:** write: log your first values with console.log/table · predict: sloppy vs strict assignment to an undeclared variable

### 02 · Values & Types

**Basic** · folder `src/app/topics/02-values-and-types` · URL `/values-and-types` · from your repo: `9_Primitive`, `10_NonPrimitive`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | Dynamic typing: values have types, variables don't | `dynamic-typing` |  |
| 2 | The 7 primitive types | `seven-primitives` |  |
| 3 | Primitives vs objects | `primitives-vs-objects` |  |
| 4 | typeof and its two famous quirks | `typeof` |  |
| 5 | null vs undefined | `null-vs-undefined` |  |
| 6 | Methods on primitives (wrapper objects) | `wrapper-objects` |  |
| 7 | Symbol basics | `symbol-basics` | ES2015 |
| 8 | BigInt basics | `bigint-basics` | ES2020 |

**Practice:** predict: typeof of 10 values incl. null, NaN, [], function · write: getType(value) that returns "null", "array", "date"…

### 03 · Variables & Scope

**Basic** · folder `src/app/topics/03-variables-and-scope` · URL `/variables-and-scope` · from your repo: `2_Variables`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | let, const and var | `let-const-var` | ES2015 |
| 2 | const is not immutable | `const-is-not-immutable` |  |
| 3 | Block, function and global scope | `block-function-global-scope` |  |
| 4 | The global object & globalThis | `global-object` | ES2020 |
| 5 | Shadowing | `shadowing` |  |
| 6 | Hoisting: what really moves | `hoisting` |  |
| 7 | The temporal dead zone (TDZ) | `temporal-dead-zone` | ES2015 |
| 8 | Naming and declaring well | `naming-and-style` |  |

**Practice:** predict: var vs let inside blocks · fix: a TDZ ReferenceError · predict: hoisting of var, let and function

### 04 · Operators

**Basic** · folder `src/app/topics/04-operators` · URL `/operators` · from your repo: `3_Operators`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | Arithmetic, % and ** (exponent) | `arithmetic` | ES2016 |
| 2 | Assignment, ++ and -- | `assignment-and-increment` |  |
| 3 | Comparison operators | `comparison-operators` |  |
| 4 | &&, \|\| and ! return values, not booleans | `logical-operators` |  |
| 5 | ?? vs \|\| | `nullish-coalescing` | ES2020 |
| 6 | \|\|=, &&= and ??= | `logical-assignment` | ES2021 |
| 7 | Ternary and comma operators | `ternary-and-comma` |  |
| 8 | Bitwise operators (just enough) | `bitwise-basics` |  |
| 9 | Precedence & associativity | `precedence` |  |

**Practice:** predict: 0 || "a", 0 ?? "a", "" && 1 · write: withDefaults(options) using ??= so 0 and "" survive

### 05 · Type Coercion & Equality ⭐

**Core** · folder `src/app/topics/05-coercion-and-equality` · URL `/coercion-and-equality` · from your repo: `3_Operators`, `20_Fun`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | Implicit vs explicit conversion | `what-is-coercion` |  |
| 2 | ToString, ToNumber, ToBoolean | `to-string-number-boolean` |  |
| 3 | The 8 falsy values | `truthy-and-falsy` |  |
| 4 | Objects to primitives: valueOf, toString, Symbol.toPrimitive | `to-primitive` | ES2015 |
| 5 | The + operator: strings win | `plus-operator` |  |
| 6 | == step by step | `loose-equality` |  |
| 7 | === and why we default to it | `strict-equality` |  |
| 8 | Object.is, NaN and -0 | `object-is` | ES2015 |
| 9 | [] + {}, [] == ![] and other classics | `coercion-puzzles` |  |

**Practice:** predict: 12 coercion classics · write: looseEquals(a, b) following the == algorithm for primitives · write: an object that prints "Naruto" in a string and 9000 in math

### 06 · Control Flow & Loops

**Basic** · folder `src/app/topics/06-control-flow` · URL `/control-flow` · from your repo: `4_cStatements`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | if / else if / else | `if-else` |  |
| 2 | switch: strict compare and fall-through | `switch` |  |
| 3 | for, while, do…while | `for-while-do` |  |
| 4 | break, continue and labels | `break-continue-labels` |  |
| 5 | for…in vs for…of | `for-in-vs-for-of` | ES2015 |
| 6 | Guard clauses & early return | `guard-clauses` |  |
| 7 | Which loop when | `loop-choice` |  |

**Practice:** write: FizzBuzz returning an array · write: find the first duplicate with an early exit · fix: an off-by-one loop

### 07 · Numbers & Math

**Core** · folder `src/app/topics/07-numbers-and-math` · URL `/numbers-and-math` · from your repo: `9_Primitive`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | One number type: 64-bit floats | `ieee-754` |  |
| 2 | 0.1 + 0.2 and Number.EPSILON | `point-one-plus-point-two` | ES2015 |
| 3 | MAX_SAFE_INTEGER and isSafeInteger | `safe-integers` | ES2015 |
| 4 | NaN, Infinity, isNaN vs Number.isNaN | `nan-and-infinity` | ES2015 |
| 5 | Number(), parseInt (radix!) and parseFloat | `parsing-numbers` |  |
| 6 | Rounding, toFixed and Intl.NumberFormat | `rounding-and-formatting` |  |
| 7 | Numeric separators 1_000_000 | `numeric-separators` | ES2021 |
| 8 | BigInt in depth | `bigint-in-depth` | ES2020 |
| 9 | Math.sumPrecise | `math-sum-precise` | ES2026 |

**Practice:** predict: parseInt("08"), parseInt(0.0000005) · write: roundTo(n, digits) that rounds 1.005 correctly · write: formatINR(n) with Intl

### 08 · Strings & Unicode

**Core** · folder `src/app/topics/08-strings` · URL `/strings` · from your repo: `9_Primitive`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | Quotes, escapes and immutability | `string-basics` |  |
| 2 | Template literals | `template-literals` | ES2015 |
| 3 | Tagged templates & String.raw | `tagged-templates` | ES2015 |
| 4 | includes, startsWith, indexOf | `searching-strings` | ES2015 |
| 5 | slice vs substring vs at() | `slicing-strings` | ES2022 |
| 6 | padStart, trim*, replaceAll, split/join | `changing-strings` | ES2021 |
| 7 | Comparing & sorting: localeCompare | `comparing-strings` |  |
| 8 | Unicode: code units, code points, emoji length | `unicode-and-length` |  |
| 9 | isWellFormed & toWellFormed | `well-formed-strings` | ES2024 |

**Practice:** write: capitalize, truncate, isPalindrome · predict: "👍".length and [..."👍"].length · write: a tagged template that escapes HTML

## Part 2 · Functions & Scope

### 09 · Functions

**Basic** · folder `src/app/topics/09-functions` · URL `/functions` · from your repo: `5_Function`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | Declaration vs expression | `declaration-vs-expression` |  |
| 2 | Parameters, arguments and return | `parameters-and-arguments` |  |
| 3 | Default parameters | `default-parameters` | ES2015 |
| 4 | Rest parameters vs the arguments object | `rest-parameters` | ES2015 |
| 5 | Arrow functions | `arrow-functions` | ES2015 |
| 6 | First-class functions & callbacks | `first-class-functions` |  |
| 7 | IIFE: run once, keep private | `iife` |  |
| 8 | Functions are objects: name, length, properties | `function-object` |  |

**Practice:** write: sum(...numbers) with rest params · predict: default params evaluated at call time · write: applyTwice(fn, value)

### 10 · Execution Context & Call Stack ⭐

**Core** · folder `src/app/topics/10-execution-context` · URL `/execution-context` · from your repo: `26_ExecutionContext`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | What an execution context is | `what-is-execution-context` |  |
| 2 | Creation phase vs execution phase | `creation-vs-execution-phase` |  |
| 3 | The global execution context | `global-execution-context` |  |
| 4 | Function execution contexts | `function-execution-context` |  |
| 5 | The call stack | `call-stack` |  |
| 6 | Stack overflow & RangeError | `stack-overflow` |  |
| 7 | Lexical environments | `lexical-environment` |  |
| 8 | Hoisting, explained by the creation phase | `hoisting-explained` |  |

**Practice:** predict: order of logs across nested calls · predict: function vs var hoisting with the same name · write: measure maximum recursion depth

### 11 · Scope Chain & Closures ⭐

**Core** · folder `src/app/topics/11-closures` · URL `/closures` · from your repo: `16_CoreConcepts`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | Lexical scope | `lexical-scope` |  |
| 2 | The scope chain | `scope-chain` |  |
| 3 | What a closure is | `what-is-a-closure` |  |
| 4 | Private state with closures | `private-state` |  |
| 5 | Closures in loops: var vs let | `closures-in-loops` |  |
| 6 | The module pattern | `module-pattern` |  |
| 7 | Real uses: once, memoize, counters, config | `closure-use-cases` |  |
| 8 | Closures and memory | `closures-and-memory` |  |

**Practice:** write: makeCounter() with increment/decrement/reset · predict: setTimeout in a var loop · write: once(fn) · write: memoize(fn)

### 12 · this in Every Context ⭐

**Core** · folder `src/app/topics/12-this-keyword` · URL `/this-keyword` · from your repo: `16_CoreConcepts`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | this is decided at call time | `this-is-decided-at-call-time` |  |
| 2 | Default binding: strict vs sloppy | `default-binding` |  |
| 3 | Implicit binding: obj.method() | `implicit-binding` |  |
| 4 | Losing this in callbacks | `lost-this` |  |
| 5 | Explicit binding: call, apply, bind | `explicit-binding` |  |
| 6 | new binding | `new-binding` |  |
| 7 | Arrow functions keep the outer this | `arrow-this` |  |
| 8 | this in classes and event handlers | `this-in-classes-and-events` |  |
| 9 | The 4 rules in order of priority | `this-precedence` |  |

**Practice:** predict: 10 calls of the same method in different ways · fix: a lost this in setTimeout · predict: arrow vs regular method in an object

### 13 · call, apply & bind

**Core** · folder `src/app/topics/13-call-apply-bind` · URL `/call-apply-bind` · from your repo: `17_CallBindApply`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | call | `call` |  |
| 2 | apply (and spread today) | `apply` |  |
| 3 | bind and bound functions | `bind` |  |
| 4 | Borrowing methods | `method-borrowing` |  |
| 5 | Partial application with bind | `partial-application` |  |
| 6 | Write your own bind | `bind-polyfill` |  |

**Practice:** polyfill: Function.prototype.myCall · polyfill: Function.prototype.myBind (with new support) · write: borrow Array methods for arguments

### 14 · Higher-Order Functions & Functional Patterns

**Core** · folder `src/app/topics/14-functional-patterns` · URL `/functional-patterns` · from your repo: `15_FunConcepts`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | Higher-order functions | `higher-order-functions` |  |
| 2 | Pure functions & side effects | `pure-functions` |  |
| 3 | Immutability in practice | `immutability` |  |
| 4 | Currying | `currying` |  |
| 5 | compose and pipe | `compose-and-pipe` |  |
| 6 | Memoization | `memoization` |  |
| 7 | Declarative vs imperative | `declarative-vs-imperative` |  |

**Practice:** write: curry(fn) for any arity · write: pipe(...fns) · write: memoize with a cache key function

### 15 · Recursion

**Core** · folder `src/app/topics/15-recursion` · URL `/recursion` · from your repo: `23_Logical`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | Base case & recursive case | `base-and-recursive-case` |  |
| 2 | Recursion and the call stack | `recursion-and-the-stack` |  |
| 3 | Recursion vs loops | `recursion-vs-iteration` |  |
| 4 | Walking trees and nested data | `recursive-data` |  |
| 5 | Tail calls (and why engines skip them) | `tail-calls` |  |

**Practice:** write: factorial and fibonacci (then memoized) · write: flatten(nestedArray) without .flat · write: sumDeep(object)

## Part 3 · Objects & Prototypes

### 16 · Objects

**Basic** · folder `src/app/topics/16-objects` · URL `/objects` · from your repo: `10_NonPrimitive`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | Object literals, shorthand & computed keys | `object-literals` | ES2015 |
| 2 | Dot vs bracket access | `property-access` |  |
| 3 | in, hasOwnProperty and Object.hasOwn | `checking-properties` | ES2022 |
| 4 | delete and its traps | `deleting-properties` |  |
| 5 | Property order rules | `property-order` |  |
| 6 | Object.keys, values, entries, fromEntries | `keys-values-entries` | ES2017 |
| 7 | Optional chaining ?. | `optional-chaining` | ES2020 |
| 8 | Methods & method shorthand | `object-methods` | ES2015 |

**Practice:** write: invert(obj) · write: pick(obj, keys) and omit(obj, keys) · predict: key order of {b, 2, a, 1}

### 17 · References & Copying

**Core** · folder `src/app/topics/17-references-and-copying` · URL `/references-and-copying` · from your repo: `10_NonPrimitive`, `19_Memory`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | Copy by value vs by reference | `value-vs-reference` |  |
| 2 | Mutation through shared references | `mutation-traps` |  |
| 3 | Comparing objects | `comparing-objects` |  |
| 4 | Shallow copy: spread & Object.assign | `shallow-copy` | ES2018 |
| 5 | Deep copy: structuredClone | `deep-copy` | Web API |
| 6 | Why JSON copying loses data | `json-copy-trap` |  |

**Practice:** predict: mutate a nested object after a spread copy · write: deepClone(value) for objects, arrays, Date, Map · write: deepEqual(a, b)

### 18 · Destructuring, Spread & Rest

**Basic** · folder `src/app/topics/18-destructuring-spread-rest` · URL `/destructuring-spread-rest` · from your repo: `14_ES6`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | Array destructuring | `array-destructuring` | ES2015 |
| 2 | Object destructuring: rename & defaults | `object-destructuring` | ES2015 |
| 3 | Nested destructuring | `nested-destructuring` |  |
| 4 | Destructuring in parameters | `destructuring-parameters` |  |
| 5 | Spread in arrays, objects and calls | `spread` | ES2018 |
| 6 | Rest in destructuring | `rest-in-destructuring` | ES2018 |
| 7 | Swapping and other everyday tricks | `swap-and-tricks` |  |

**Practice:** write: swap without a temp variable · write: parse a nested API response with defaults · predict: spread order overriding keys

### 19 · Property Descriptors, Getters & Setters

**Advanced** · folder `src/app/topics/19-property-descriptors` · URL `/property-descriptors` · from your repo: `10_NonPrimitive`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | writable, enumerable, configurable | `property-flags` | ES5 |
| 2 | Object.defineProperty | `define-property` | ES5 |
| 3 | Getters and setters | `getters-and-setters` | ES5 |
| 4 | freeze, seal, preventExtensions | `freeze-seal-prevent` | ES5 |
| 5 | Shallow freeze & deepFreeze | `deep-freeze` |  |
| 6 | Enumerability and ownership | `enumerability-and-ownership` |  |

**Practice:** write: deepFreeze(obj) · write: a temperature object with celsius/fahrenheit accessors · predict: writing to a frozen object in strict mode

### 20 · Prototypes & Inheritance ⭐

**Core** · folder `src/app/topics/20-prototypes` · URL `/prototypes` · from your repo: `17_OOPs`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | [[Prototype]]: the hidden link | `what-is-a-prototype` |  |
| 2 | The prototype chain lookup | `prototype-chain` |  |
| 3 | __proto__ vs .prototype | `proto-vs-prototype` |  |
| 4 | Constructor functions | `constructor-functions` |  |
| 5 | What new does, step by step | `what-new-does` |  |
| 6 | Object.create and Object.create(null) | `object-create` | ES5 |
| 7 | Native prototypes (and why not to extend them) | `native-prototypes` |  |
| 8 | How instanceof works | `instanceof` |  |
| 9 | Shadowing and own vs inherited | `shadowing-properties` |  |

**Practice:** polyfill: myNew(Constructor, ...args) · polyfill: myInstanceOf(obj, Ctor) · predict: prototype chain lookups after changes

### 21 · Classes

**Core** · folder `src/app/topics/21-classes` · URL `/classes` · from your repo: `17_OOPs`, `22_OOPs`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | Class syntax is (mostly) sugar | `class-syntax` | ES2015 |
| 2 | constructor and methods | `constructor-and-methods` |  |
| 3 | Public class fields | `class-fields` | ES2022 |
| 4 | Private #fields and #methods | `private-fields` | ES2022 |
| 5 | #field in obj brand checks | `private-in-check` | ES2022 |
| 6 | static members and static blocks | `static-members` | ES2022 |
| 7 | get / set in classes | `accessors-in-classes` |  |
| 8 | extends and super | `extends-and-super` |  |
| 9 | Extending Array, Error and other built-ins | `extending-built-ins` |  |
| 10 | Mixins | `mixins` |  |
| 11 | Class vs constructor function: the real differences | `class-vs-function` |  |
| 12 | The four pillars of OOP | `four-pillars` |  |

**Practice:** write: BankAccount with a private balance · write: Stack and Queue classes · write: a ValidationError extends Error

### 22 · Symbols, Proxy & Reflect

**Advanced** · folder `src/app/topics/22-symbols-and-metaprogramming` · URL `/symbols-and-metaprogramming` · from your repo: `14_ES6`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | Symbols in depth | `symbols-in-depth` | ES2015 |
| 2 | Well-known symbols | `well-known-symbols` | ES2015 |
| 3 | Proxy and traps | `proxy` | ES2015 |
| 4 | Reflect | `reflect` | ES2015 |
| 5 | Validation, defaults, negative indexes, logging | `proxy-use-cases` |  |
| 6 | Build tiny reactivity with Proxy | `reactivity-with-proxy` |  |

**Practice:** write: a Proxy that allows arr[-1] · write: a validating Proxy for a user object · write: observe(obj, onChange)

## Part 4 · Data & Collections

### 23 · Arrays

**Basic** · folder `src/app/topics/23-arrays` · URL `/arrays` · from your repo: `10_NonPrimitive`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | Creating arrays: literal, Array.from, Array.of | `creating-arrays` | ES2015 |
| 2 | length and sparse arrays | `length-and-holes` |  |
| 3 | push, pop, shift, unshift | `add-and-remove` |  |
| 4 | slice vs splice | `slice-vs-splice` |  |
| 5 | indexOf vs includes (NaN!) | `finding-items` | ES2016 |
| 6 | at() and negative indexes | `at-method` | ES2022 |
| 7 | flat and flatMap | `flat-and-flatmap` | ES2019 |
| 8 | Array-likes vs iterables | `array-like-and-iterables` |  |

**Practice:** write: chunk(arr, size) · write: unique(arr) · predict: [1, , 3].length and map over holes

### 24 · Array Methods

**Core** · folder `src/app/topics/24-array-methods` · URL `/array-methods` · from your repo: `10_NonPrimitive`, `25_Practice`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | forEach (and why it can't break) | `for-each` | ES5 |
| 2 | map | `map` | ES5 |
| 3 | filter | `filter` | ES5 |
| 4 | reduce in depth | `reduce` | ES5 |
| 5 | find, findIndex, findLast | `find-and-find-last` | ES2023 |
| 6 | some and every | `some-and-every` | ES5 |
| 7 | sort: default string order, comparators, stability | `sort` | ES2019 |
| 8 | toSorted, toReversed, toSpliced, with | `copying-methods` | ES2023 |
| 9 | Object.groupBy and Map.groupBy | `group-by` | ES2024 |
| 10 | Chaining & choosing the right method | `chaining-methods` |  |
| 11 | The ["1","2","3"].map(parseInt) puzzle | `map-parse-int` |  |

**Practice:** polyfill: myMap, myFilter, myReduce · write: groupBy without Object.groupBy · predict: [10, 1, 2].sort() · write: total of a cart with reduce

### 25 · Map, Set & Weak Collections

**Core** · folder `src/app/topics/25-map-and-set` · URL `/map-and-set` · from your repo: `14_ES6`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | Map vs plain objects | `map` | ES2015 |
| 2 | Set | `set` | ES2015 |
| 3 | union, intersection, difference… | `set-methods` | ES2025 |
| 4 | getOrInsert & getOrInsertComputed | `map-upsert` | ES2026 |
| 5 | WeakMap and WeakSet | `weakmap-and-weakset` | ES2015 |
| 6 | WeakRef & FinalizationRegistry | `weakref-and-finalization` | ES2021 |
| 7 | Which collection when | `choosing-a-collection` |  |

**Practice:** write: wordFrequency(text) with a Map · write: intersect(a, b) with and without Set methods · write: private data with a WeakMap

### 26 · Iterators & Generators

**Advanced** · folder `src/app/topics/26-iterators-and-generators` · URL `/iterators-and-generators` · from your repo: `14_ES6`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | The iterable & iterator protocols | `iteration-protocols` | ES2015 |
| 2 | Making your own iterable | `custom-iterables` |  |
| 3 | Generator functions & yield | `generators` | ES2015 |
| 4 | Lazy & infinite sequences | `infinite-sequences` |  |
| 5 | next(value), return and throw | `generator-two-way` |  |
| 6 | yield* delegation | `yield-delegation` |  |
| 7 | Iterator helpers: map, filter, take, drop | `iterator-helpers` | ES2025 |
| 8 | Iterator.concat | `iterator-concat` | ES2026 |

**Practice:** write: range(start, end, step) as an iterable · write: a fibonacci generator + take(n) · write: idGenerator()

### 27 · JSON

**Core** · folder `src/app/topics/27-json` · URL `/json` · from your repo: `10_NonPrimitive`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | JSON is a text format, not an object | `json-format` |  |
| 2 | JSON.stringify: what gets dropped | `stringify` | ES5 |
| 3 | Replacer, space and toJSON | `replacer-and-space` |  |
| 4 | JSON.parse and revivers | `parse-and-reviver` |  |
| 5 | BigInt, cycles, Dates and NaN | `json-edge-cases` |  |
| 6 | Reviver source text & JSON.rawJSON | `json-source-text` | ES2026 |
| 7 | Importing JSON modules | `json-modules` | ES2025 |

**Practice:** predict: JSON.stringify({ a: undefined, b: () => 1, c: NaN }) · write: a reviver that turns ISO strings into Dates · write: safeStringify that handles cycles

### 28 · Dates, Intl & Temporal

**Core** · folder `src/app/topics/28-dates-and-temporal` · URL `/dates-and-temporal` · from your repo: `11_Dates`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | Date: a timestamp in disguise | `date-basics` |  |
| 2 | Months from 0, parsing and mutation | `date-pitfalls` |  |
| 3 | Time zones and UTC | `time-zones` |  |
| 4 | Adding days, comparing, differences | `date-math` |  |
| 5 | Intl.DateTimeFormat & RelativeTimeFormat | `intl-date-time-format` | Web API |
| 6 | Temporal: the modern date API | `temporal-intro` | ES2027 |
| 7 | PlainDate, ZonedDateTime, Instant, Duration | `temporal-types` | ES2027 |

**Practice:** write: daysBetween(a, b) · write: timeAgo(date) with RelativeTimeFormat · fix: a bug from 0-based months

### 29 · Regular Expressions

**Core** · folder `src/app/topics/29-regular-expressions` · URL `/regular-expressions` · from your repo: `12_RegularExpressions`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | Literal vs RegExp(), test and exec | `regex-basics` |  |
| 2 | Flags: g i m s u y d v | `flags` | ES2024 |
| 3 | Character classes & Unicode properties | `character-classes` | ES2018 |
| 4 | Quantifiers: greedy vs lazy | `quantifiers` |  |
| 5 | Groups, named groups & backreferences | `groups` | ES2018 |
| 6 | Lookahead & lookbehind | `lookaround` | ES2018 |
| 7 | match, matchAll, replace, split | `string-methods-with-regex` | ES2020 |
| 8 | RegExp.escape | `regexp-escape` | ES2025 |
| 9 | Catastrophic backtracking (ReDoS) | `catastrophic-backtracking` |  |

**Practice:** write: isValidEmail (simple, honest) · write: extract all hashtags · write: format a number with commas using lookahead

### 30 · Typed Arrays & Binary Data

**Advanced** · folder `src/app/topics/30-binary-data` · URL `/binary-data`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | ArrayBuffer and views | `array-buffer` | ES2015 |
| 2 | Typed arrays | `typed-arrays` | ES2015 |
| 3 | DataView and byte order | `data-view` | ES2015 |
| 4 | TextEncoder & TextDecoder | `text-encoder` | Web API |
| 5 | Uint8Array to/from Base64 and hex | `base64-and-hex` | ES2026 |
| 6 | Blob, File and object URLs | `blob-and-file` | Web API |

**Practice:** write: byteLength of a UTF-8 string · write: toHex(bytes) without toHex()

## Part 5 · Errors & Debugging

### 31 · Errors & Debugging

**Core** · folder `src/app/topics/31-errors-and-debugging` · URL `/errors-and-debugging` · from your repo: `18_Errors`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | try, catch, finally | `try-catch-finally` |  |
| 2 | Optional catch binding | `optional-catch-binding` | ES2019 |
| 3 | Built-in error types | `built-in-errors` |  |
| 4 | throw: what you can throw and what you should | `throwing` |  |
| 5 | Custom error classes | `custom-errors` |  |
| 6 | Error cause: wrapping errors | `error-cause` | ES2022 |
| 7 | AggregateError | `aggregate-error` | ES2021 |
| 8 | Error.isError | `error-is-error` | ES2026 |
| 9 | Reading stack traces | `stack-traces` |  |
| 10 | console beyond log: table, group, time, assert | `console-power` |  |
| 11 | Breakpoints, debugger and stepping | `devtools-debugging` |  |

**Practice:** write: parseJSONSafe returning { ok, value, error } · fix: finally overriding a return value · write: an HttpError with a cause

## Part 6 · Async JavaScript

### 32 · The Event Loop ⭐

**Core** · folder `src/app/topics/32-event-loop` · URL `/event-loop` · from your repo: `13_Async`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | One thread, one call stack | `single-thread` |  |
| 2 | Who runs the timer? Browser & Node APIs | `host-apis` |  |
| 3 | Tasks (macrotasks) | `task-queue` |  |
| 4 | Microtasks: promises & queueMicrotask | `microtask-queue` | Web API |
| 5 | Where rendering fits | `rendering-step` |  |
| 6 | sync → microtasks → tasks: ordering puzzles | `ordering-puzzles` |  |
| 7 | Blocking & microtask starvation | `starvation` |  |
| 8 | Node: nextTick, setImmediate and phases | `node-event-loop` | Node |

**Practice:** predict: 6 ordering puzzles · fix: a frozen UI from a long loop · write: yieldToBrowser() with setTimeout/scheduler

### 33 · Callbacks & Timers

**Core** · folder `src/app/topics/33-callbacks-and-timers` · URL `/callbacks-and-timers` · from your repo: `13_Async`, `6_Dom`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | Sync vs async callbacks | `sync-vs-async-callbacks` |  |
| 2 | Callback hell & inversion of control | `callback-hell` |  |
| 3 | Error-first callbacks | `error-first-callbacks` | Node |
| 4 | setTimeout: minimum delay and clamping | `set-timeout` | Web API |
| 5 | setInterval vs recursive setTimeout | `set-interval` | Web API |
| 6 | Debounce | `debounce` |  |
| 7 | Throttle | `throttle` |  |
| 8 | requestAnimationFrame | `request-animation-frame` | Web API |

**Practice:** write: debounce(fn, ms) with cancel() · write: throttle(fn, ms) · write: sleep(ms) with a promise

### 34 · Promises ⭐

**Core** · folder `src/app/topics/34-promises` · URL `/promises` · from your repo: `13_Async`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | Why promises | `why-promises` |  |
| 2 | States: pending, fulfilled, rejected | `promise-states` | ES2015 |
| 3 | new Promise and the executor | `creating-promises` |  |
| 4 | then, catch, finally | `then-catch-finally` | ES2018 |
| 5 | Chaining: return values and nested promises | `chaining` |  |
| 6 | Error propagation | `error-propagation` |  |
| 7 | Unhandled rejections | `unhandled-rejections` |  |
| 8 | Promisifying callback APIs | `promisify` |  |
| 9 | Promise.withResolvers | `with-resolvers` | ES2024 |
| 10 | Promise.try | `promise-try` | ES2025 |

**Practice:** write: delay(ms, value) · predict: then chains with throws and returns · write: promisify(fn)

### 35 · Promise Combinators

**Core** · folder `src/app/topics/35-promise-combinators` · URL `/promise-combinators` · from your repo: `13_Async`, `25_Practice`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | Promise.all | `promise-all` | ES2015 |
| 2 | Promise.allSettled | `promise-all-settled` | ES2020 |
| 3 | Promise.any & AggregateError | `promise-any` | ES2021 |
| 4 | Promise.race and timeouts | `promise-race` | ES2015 |
| 5 | Which combinator when | `choosing-a-combinator` |  |
| 6 | Running N at a time | `concurrency-limit` |  |

**Practice:** polyfill: promiseAll, promiseAllSettled, promiseAny, promiseRace · write: withTimeout(promise, ms) · write: promisePool(tasks, limit)

### 36 · async / await

**Core** · folder `src/app/topics/36-async-await` · URL `/async-await` · from your repo: `13_Async`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | async functions always return a promise | `async-functions` | ES2017 |
| 2 | What await really does | `await` |  |
| 3 | try/catch with await | `error-handling-async` |  |
| 4 | Sequential vs parallel awaits | `sequential-vs-parallel` |  |
| 5 | await in loops (and forEach) | `await-in-loops` |  |
| 6 | Top-level await | `top-level-await` | ES2022 |
| 7 | for await…of & async generators | `async-iteration` | ES2018 |
| 8 | Array.fromAsync | `array-from-async` | ES2026 |

**Practice:** fix: slow sequential awaits → parallel · predict: async function ordering with logs · write: retry(fn, times, delay)

### 37 · fetch, AbortController & Networking

**Core** · folder `src/app/topics/37-fetch-and-abort` · URL `/fetch-and-abort` · from your repo: `13_Async`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | fetch basics | `fetch-basics` | Web API |
| 2 | 404 doesn't reject: checking response.ok | `response-ok` |  |
| 3 | POST, headers and JSON bodies | `sending-data` |  |
| 4 | AbortController & AbortSignal.timeout | `abort-controller` | Web API |
| 5 | Race conditions in search boxes | `race-conditions` |  |
| 6 | Retries with exponential backoff | `retries-and-backoff` |  |
| 7 | CORS in plain words | `cors-basics` |  |

**Practice:** write: getJSON(url) that throws on !ok · write: fetchWithTimeout · fix: stale search results with abort

## Part 7 · Modules & Tooling

### 38 · Modules

**Core** · folder `src/app/topics/38-modules` · URL `/modules` · from your repo: `14_ES6`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | Why modules | `why-modules` |  |
| 2 | Named vs default exports | `named-and-default` | ES2015 |
| 3 | Imports are live bindings | `live-bindings` |  |
| 4 | Module scope, strict mode and this | `module-scope` |  |
| 5 | Dynamic import() | `dynamic-import` | ES2020 |
| 6 | import.meta | `import-meta` | ES2020 |
| 7 | Import attributes | `import-attributes` | ES2025 |
| 8 | ESM vs CommonJS | `esm-vs-commonjs` | Node |
| 9 | Circular imports | `circular-imports` |  |

**Practice:** predict: live binding after a counter changes · predict: circular import order

### 39 · Tooling & Runtimes

**Core** · folder `src/app/topics/39-tooling-and-runtimes` · URL `/tooling-and-runtimes`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | npm & package.json | `npm-and-package-json` |  |
| 2 | Bundlers & tree shaking | `bundlers` |  |
| 3 | Transpilers vs polyfills | `transpilers-and-polyfills` |  |
| 4 | ESLint & Prettier | `lint-and-format` |  |
| 5 | Node vs browser: globals and APIs | `node-vs-browser` | Node |
| 6 | Where TypeScript fits | `typescript-in-one-page` |  |

**Practice:** predict: which globals exist in Node vs the browser

## Part 8 · The Browser

### 40 · The DOM

**Core** · folder `src/app/topics/40-dom` · URL `/dom` · from your repo: `6_Dom`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | The DOM tree | `dom-tree` | Web API |
| 2 | querySelector & friends; live vs static lists | `selecting-elements` |  |
| 3 | Walking the DOM | `walking-the-dom` |  |
| 4 | Creating, inserting, removing | `creating-and-inserting` |  |
| 5 | Attributes vs properties | `attributes-vs-properties` |  |
| 6 | classList, style and dataset | `classes-styles-dataset` |  |
| 7 | textContent vs innerHTML (and XSS) | `text-vs-html` |  |
| 8 | DocumentFragment & <template> | `fragments-and-templates` |  |
| 9 | Reflow, repaint and layout thrashing | `reflow-and-repaint` |  |

**Practice:** write: render a list of users into a <ul> · write: toggle a theme class · fix: layout thrashing in a loop

### 41 · Events

**Core** · folder `src/app/topics/41-events` · URL `/events` · from your repo: `6_Dom`, `8_DilogBox`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | addEventListener & its options | `add-event-listener` | Web API |
| 2 | The event object | `event-object` |  |
| 3 | Bubbling & capturing | `bubbling-and-capturing` |  |
| 4 | target vs currentTarget | `target-vs-current-target` |  |
| 5 | Event delegation | `event-delegation` |  |
| 6 | preventDefault vs stopPropagation | `default-actions` |  |
| 7 | Custom events | `custom-events` |  |
| 8 | Keyboard & pointer events | `keyboard-and-pointer` |  |
| 9 | Forms: input, change, submit | `forms-and-input` |  |
| 10 | Removing listeners & AbortSignal | `removing-listeners` | Web API |

**Practice:** write: a todo list with one delegated listener · predict: capture/bubble log order · write: an accessible modal close on Escape

### 42 · Browser Storage

**Core** · folder `src/app/topics/42-browser-storage` · URL `/browser-storage` · from your repo: `7_Storage`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | localStorage vs sessionStorage | `local-and-session-storage` | Web API |
| 2 | Storing objects safely | `storing-objects` |  |
| 3 | The storage event across tabs | `storage-event` |  |
| 4 | Cookies & their attributes | `cookies` |  |
| 5 | IndexedDB basics | `indexeddb` |  |
| 6 | Where to keep what (tokens included) | `what-to-store-where` |  |

**Practice:** write: a storage wrapper with JSON and expiry · write: parseCookies(document.cookie)

### 43 · Observers & Workers

**Advanced** · folder `src/app/topics/43-observers-and-workers` · URL `/observers-and-workers`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | IntersectionObserver & lazy loading | `intersection-observer` | Web API |
| 2 | MutationObserver | `mutation-observer` | Web API |
| 3 | ResizeObserver | `resize-observer` | Web API |
| 4 | Web Workers | `web-workers` | Web API |
| 5 | postMessage & structured clone | `structured-clone-and-messages` |  |

**Practice:** write: lazy-load images with IntersectionObserver · write: move a heavy loop into a worker

### 44 · Page Loading & Rendering

**Core** · folder `src/app/topics/44-page-lifecycle` · URL `/page-lifecycle` · from your repo: `6_Dom`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | Scripts: async, defer and type="module" | `script-loading` | Web API |
| 2 | DOMContentLoaded vs load | `dom-content-loaded` |  |
| 3 | The critical rendering path | `critical-rendering-path` |  |
| 4 | Long tasks & keeping the page responsive | `long-tasks` |  |
| 5 | visibilitychange & pagehide | `visibility-and-unload` |  |

**Practice:** predict: log order of defer, async and module scripts · fix: a script that reads the DOM too early

## Part 9 · Under the Hood

### 45 · Memory & Garbage Collection

**Advanced** · folder `src/app/topics/45-memory` · URL `/memory` · from your repo: `19_Memory`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | Stack vs heap | `stack-and-heap` |  |
| 2 | Reachability | `reachability` |  |
| 3 | Mark and sweep | `mark-and-sweep` |  |
| 4 | Common leaks: globals, timers, listeners, closures | `common-leaks` |  |
| 5 | Detached DOM nodes | `detached-dom` |  |
| 6 | Finding leaks in DevTools | `finding-leaks` |  |

**Practice:** fix: a leaking interval · fix: a cache that never forgets (WeakMap)

### 46 · Performance

**Advanced** · folder `src/app/topics/46-performance` · URL `/performance` · from your repo: `6_Dom`, `25_Practice`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | Measure first: performance.now & marks | `measuring` | Web API |
| 2 | Big-O for everyday JS | `big-o-for-js` |  |
| 3 | Engines: hidden classes & inline caches | `hidden-classes` |  |
| 4 | Memoize, debounce, delegate | `avoiding-work` |  |
| 5 | Lazy loading code with import() | `lazy-loading-code` |  |
| 6 | Offloading work: workers and yielding | `offloading-work` |  |

**Practice:** fix: O(n²) duplicate check → O(n) · write: measure(fn, runs)

### 47 · Security

**Advanced** · folder `src/app/topics/47-security` · URL `/security`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | XSS and safe DOM updates | `xss` |  |
| 2 | eval & new Function | `eval-and-new-function` |  |
| 3 | Prototype pollution | `prototype-pollution` |  |
| 4 | Content Security Policy in short | `csp` |  |
| 5 | Storing tokens safely | `tokens-and-storage` |  |
| 6 | Regex denial of service | `regex-dos` |  |

**Practice:** fix: an XSS bug with textContent · fix: a merge() open to prototype pollution

## Part 10 · Modern JS & Interview

### 48 · What's New: ES2015 → ES2027

**Core** · folder `src/app/topics/48-whats-new` · URL `/whats-new` · from your repo: `14_ES6`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | ES2015: the big one | `es2015` | ES2015 |
| 2 | ES2016 → ES2019 | `es2016-to-es2019` | ES2019 |
| 3 | ES2020 → ES2022 | `es2020-to-es2022` | ES2022 |
| 4 | ES2023 → ES2025 | `es2023-to-es2025` | ES2025 |
| 5 | ES2026: upsert, Math.sumPrecise, Error.isError… | `es2026` | ES2026 |
| 6 | ES2027: using & await using | `using-declarations` | ES2027 |
| 7 | ES2027: Temporal, Iterator.zip, chunking | `es2027-iterators-and-more` | ES2027 |
| 8 | Stage 3 proposals to watch | `proposals-to-watch` |  |

**Practice:** predict: which features this browser supports (live check) · write: rewrite ES5 code with modern features

### 49 · Output Puzzles

**Advanced** · folder `src/app/topics/49-output-puzzles` · URL `/output-puzzles` · from your repo: `20_Fun`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | Hoisting & TDZ puzzles | `hoisting-puzzles` |  |
| 2 | Closure & loop puzzles | `closure-puzzles` |  |
| 3 | this puzzles | `this-puzzles` |  |
| 4 | Event loop ordering puzzles | `async-ordering-puzzles` |  |
| 5 | Coercion puzzles | `coercion-puzzles` |  |
| 6 | Object & array puzzles | `object-and-array-puzzles` |  |

**Practice:** predict: 10 puzzles per lesson, each runs to prove the answer

### 50 · Polyfills

**Advanced** · folder `src/app/topics/50-polyfills` · URL `/polyfills` · from your repo: `25_Practice`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | map, filter, reduce, forEach, flat | `array-polyfills` |  |
| 2 | call, apply, bind | `function-polyfills` |  |
| 3 | Object.create, new, instanceof, Object.assign | `object-polyfills` |  |
| 4 | Promise.all, allSettled, any, race | `promise-polyfills` |  |
| 5 | debounce, throttle, once, memoize | `timing-utilities` |  |
| 6 | deepClone, deepEqual, flattenObject | `deep-utilities` |  |

**Practice:** polyfill: every item, each with hidden tests and edge cases

### 51 · Problem-Solving Patterns

**Advanced** · folder `src/app/topics/51-problem-patterns` · URL `/problem-patterns` · from your repo: `23_Logical`, `25_Practice`, `27_Snippet`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | Solve any problem in five steps | `solve-in-five-steps` |  |
| 2 | Big O without math | `big-o` |  |
| 3 | Counting with a Map | `counting-with-a-map` |  |
| 4 | Two pointers | `two-pointers` |  |
| 5 | The sliding window | `sliding-window` |  |
| 6 | Stack & binary search | `stack-and-binary-search` |  |
| 7 | From recursion to dynamic programming | `recursion-to-dp` |  |

**Practice:** the patterns behind the 40 problems of /problems: each lesson links to its problems and adds 2 new ones

### 52 · Design Patterns in JavaScript

**Advanced** · folder `src/app/topics/52-design-patterns` · URL `/design-patterns` · from your repo: `22_OOPs`

| # | Lesson | Slug | ES |
| --- | --- | --- | --- |
| 1 | Module & singleton | `module-and-singleton` |  |
| 2 | Factory | `factory` |  |
| 3 | Observer & pub/sub | `observer-pub-sub` |  |
| 4 | Strategy | `strategy` |  |
| 5 | Decorator (the pattern) | `decorator` |  |
| 6 | Proxy pattern | `proxy-pattern` |  |
| 7 | SOLID in JavaScript, briefly | `solid-in-js` |  |

**Practice:** write: a pub/sub store · write: a payment strategy switcher

## ES feature map

Every lesson tagged with an edition, newest first. The site's `/es` page is generated from the same tags, with a live "supported in your browser?" check.

- **ES2027:** Temporal: the modern date API (28/temporal-intro) · PlainDate, ZonedDateTime, Instant, Duration (28/temporal-types) · ES2027: using & await using (48/using-declarations) · ES2027: Temporal, Iterator.zip, chunking (48/es2027-iterators-and-more)
- **ES2026:** Math.sumPrecise (07/math-sum-precise) · getOrInsert & getOrInsertComputed (25/map-upsert) · Iterator.concat (26/iterator-concat) · Reviver source text & JSON.rawJSON (27/json-source-text) · Uint8Array to/from Base64 and hex (30/base64-and-hex) · Error.isError (31/error-is-error) · Array.fromAsync (36/array-from-async) · ES2026: upsert, Math.sumPrecise, Error.isError… (48/es2026)
- **ES2025:** union, intersection, difference… (25/set-methods) · Iterator helpers: map, filter, take, drop (26/iterator-helpers) · Importing JSON modules (27/json-modules) · RegExp.escape (29/regexp-escape) · Promise.try (34/promise-try) · Import attributes (38/import-attributes) · ES2023 → ES2025 (48/es2023-to-es2025)
- **ES2024:** isWellFormed & toWellFormed (08/well-formed-strings) · Object.groupBy and Map.groupBy (24/group-by) · Flags: g i m s u y d v (29/flags) · Promise.withResolvers (34/with-resolvers)
- **ES2023:** find, findIndex, findLast (24/find-and-find-last) · toSorted, toReversed, toSpliced, with (24/copying-methods)
- **ES2022:** slice vs substring vs at() (08/slicing-strings) · in, hasOwnProperty and Object.hasOwn (16/checking-properties) · Public class fields (21/class-fields) · Private #fields and #methods (21/private-fields) · #field in obj brand checks (21/private-in-check) · static members and static blocks (21/static-members) · at() and negative indexes (23/at-method) · Error cause: wrapping errors (31/error-cause) · Top-level await (36/top-level-await) · ES2020 → ES2022 (48/es2020-to-es2022)
- **ES2021:** ||=, &&= and ??= (04/logical-assignment) · Numeric separators 1_000_000 (07/numeric-separators) · padStart, trim*, replaceAll, split/join (08/changing-strings) · WeakRef & FinalizationRegistry (25/weakref-and-finalization) · AggregateError (31/aggregate-error) · Promise.any & AggregateError (35/promise-any)
- **ES2020:** BigInt basics (02/bigint-basics) · The global object & globalThis (03/global-object) · ?? vs || (04/nullish-coalescing) · BigInt in depth (07/bigint-in-depth) · Optional chaining ?. (16/optional-chaining) · match, matchAll, replace, split (29/string-methods-with-regex) · Promise.allSettled (35/promise-all-settled) · Dynamic import() (38/dynamic-import) · import.meta (38/import-meta)
- **ES2019:** flat and flatMap (23/flat-and-flatmap) · sort: default string order, comparators, stability (24/sort) · Optional catch binding (31/optional-catch-binding) · ES2016 → ES2019 (48/es2016-to-es2019)
- **ES2018:** Shallow copy: spread & Object.assign (17/shallow-copy) · Spread in arrays, objects and calls (18/spread) · Rest in destructuring (18/rest-in-destructuring) · Character classes & Unicode properties (29/character-classes) · Groups, named groups & backreferences (29/groups) · Lookahead & lookbehind (29/lookaround) · then, catch, finally (34/then-catch-finally) · for await…of & async generators (36/async-iteration)
- **ES2017:** Object.keys, values, entries, fromEntries (16/keys-values-entries) · async functions always return a promise (36/async-functions)
- **ES2016:** Arithmetic, % and ** (exponent) (04/arithmetic) · indexOf vs includes (NaN!) (23/finding-items)
- **ES2015:** Symbol basics (02/symbol-basics) · let, const and var (03/let-const-var) · The temporal dead zone (TDZ) (03/temporal-dead-zone) · Objects to primitives: valueOf, toString, Symbol.toPrimitive (05/to-primitive) · Object.is, NaN and -0 (05/object-is) · for…in vs for…of (06/for-in-vs-for-of) · 0.1 + 0.2 and Number.EPSILON (07/point-one-plus-point-two) · MAX_SAFE_INTEGER and isSafeInteger (07/safe-integers) · NaN, Infinity, isNaN vs Number.isNaN (07/nan-and-infinity) · Template literals (08/template-literals) · Tagged templates & String.raw (08/tagged-templates) · includes, startsWith, indexOf (08/searching-strings) · Default parameters (09/default-parameters) · Rest parameters vs the arguments object (09/rest-parameters) · Arrow functions (09/arrow-functions) · Object literals, shorthand & computed keys (16/object-literals) · Methods & method shorthand (16/object-methods) · Array destructuring (18/array-destructuring) · Object destructuring: rename & defaults (18/object-destructuring) · Class syntax is (mostly) sugar (21/class-syntax) · Symbols in depth (22/symbols-in-depth) · Well-known symbols (22/well-known-symbols) · Proxy and traps (22/proxy) · Reflect (22/reflect) · Creating arrays: literal, Array.from, Array.of (23/creating-arrays) · Map vs plain objects (25/map) · Set (25/set) · WeakMap and WeakSet (25/weakmap-and-weakset) · The iterable & iterator protocols (26/iteration-protocols) · Generator functions & yield (26/generators) · ArrayBuffer and views (30/array-buffer) · Typed arrays (30/typed-arrays) · DataView and byte order (30/data-view) · States: pending, fulfilled, rejected (34/promise-states) · Promise.all (35/promise-all) · Promise.race and timeouts (35/promise-race) · Named vs default exports (38/named-and-default) · ES2015: the big one (48/es2015)
- **ES5:** "use strict": what it changes (01/strict-mode) · writable, enumerable, configurable (19/property-flags) · Object.defineProperty (19/define-property) · Getters and setters (19/getters-and-setters) · freeze, seal, preventExtensions (19/freeze-seal-prevent) · Object.create and Object.create(null) (20/object-create) · forEach (and why it can't break) (24/for-each) · map (24/map) · filter (24/filter) · reduce in depth (24/reduce) · some and every (24/some-and-every) · JSON.stringify: what gets dropped (27/stringify)
- **Web API:** Baseline: can I use this feature? (01/baseline-and-support) · Deep copy: structuredClone (17/deep-copy) · Intl.DateTimeFormat & RelativeTimeFormat (28/intl-date-time-format) · TextEncoder & TextDecoder (30/text-encoder) · Blob, File and object URLs (30/blob-and-file) · Microtasks: promises & queueMicrotask (32/microtask-queue) · setTimeout: minimum delay and clamping (33/set-timeout) · setInterval vs recursive setTimeout (33/set-interval) · requestAnimationFrame (33/request-animation-frame) · fetch basics (37/fetch-basics) · AbortController & AbortSignal.timeout (37/abort-controller) · The DOM tree (40/dom-tree) · addEventListener & its options (41/add-event-listener) · Removing listeners & AbortSignal (41/removing-listeners) · localStorage vs sessionStorage (42/local-and-session-storage) · IntersectionObserver & lazy loading (43/intersection-observer) · MutationObserver (43/mutation-observer) · ResizeObserver (43/resize-observer) · Web Workers (43/web-workers) · Scripts: async, defer and type="module" (44/script-loading) · Measure first: performance.now & marks (46/measuring)
- **Node:** Node: nextTick, setImmediate and phases (32/node-event-loop) · Error-first callbacks (33/error-first-callbacks) · ESM vs CommonJS (38/esm-vs-commonjs) · Node vs browser: globals and APIs (39/node-vs-browser)
