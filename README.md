# JSProof

**JavaScript, proven. Learn it, run it, watch it think.**

A free, open-source JavaScript course where every example runs live in your browser, and every lesson ends with practice: you write real code, run it, and hidden tests tell you if it works. Stuck? Unlock a hint, or show the solution, compare it with yours, and hide it again. Then get ready for the interview with 50 questions and 40 problems.

**[Open JSProof →](https://js-proof.pages.dev)**

![JavaScript](https://img.shields.io/badge/JavaScript-ES5%20→%20ES2027-f7df1e?logo=javascript&logoColor=black)
![Angular](https://img.shields.io/badge/Built%20with-Angular%2022-dd0031?logo=angular&logoColor=white)
[![CI](https://github.com/vishnu1845/js-proof/actions/workflows/ci.yml/badge.svg)](https://github.com/vishnu1845/js-proof/actions/workflows/ci.yml)
![License](https://img.shields.io/badge/license-MIT-4ade80)

![Bubble sort running one step at a time: the current line, the variables and the array change with every step](docs/images/step-through.gif)

52 topics · 395 lessons · 657 exercises · 55 interview questions · 40 coding problems · 12 interfaces to build · a Playground

## Start here

| You want to… | Open |
| --- | --- |
| Learn JavaScript from the first variable | [How JavaScript runs](https://js-proof.pages.dev/how-javascript-runs/what-is-javascript) |
| Finally understand closures | [What a closure is](https://js-proof.pages.dev/closures/what-is-a-closure) |
| Get ready for an interview | [55 questions](https://js-proof.pages.dev/interview), then a [mock round](https://js-proof.pages.dev/interview/mock) |
| Practise logic | [40 problems](https://js-proof.pages.dev/problems) |
| Practise the UI round | [12 interfaces to build](https://js-proof.pages.dev/build) |
| Watch your own code run step by step | [Playground](https://js-proof.pages.dev/playground) |

## What makes it different

- **Watch code run.** Press Step on an example or a solution and see each line, every variable, array pointers and the call stack, forwards and backwards. It works with your own code in the Playground.
- **55 interview questions, not 500.** A 30-second answer, a runnable proof, the common trap and the follow-ups. Rate yourself, and what you missed comes back. Plus a timed mock round.
- **40 problems, not 400.** Each teaches a pattern. Solve it first, then compare the simple solution with the best one.
- **12 interfaces to build.** Tabs, modal, autocomplete and more: the UI round of a frontend interview. The HTML and CSS are given; you get a live preview, and hidden tests that also check the keyboard.
- **Practice on every lesson.** Predict the output, write the code, fix the bug, rebuild a built-in. Hidden tests, up to 3 hints, a solution you can show and hide, "compare with mine", and your code saved as you type.
- **Every example runs and edits.** Press Run to see what *your* browser prints. Press Edit to change it. No `// Expected output` comments.
- **Safe by design.** Your code runs in a separate Web Worker (or a locked-down iframe for DOM lessons). An infinite loop is stopped, never freezes the page.
- **Proven in three engines.** CI runs every example and every exercise in Chromium, Firefox and WebKit. When engines differ, the lesson tells you.
- **Correct about what's new.** Lessons about newer features carry the ES edition that brought them (up to ES2027), checked against TC39's finished proposals.

![An exercise: five of six hidden tests pass, and the failing one shows the expected and the received value](docs/images/practice.png)

## Syllabus

52 topics · 395 lessons · 10 parts. Full list: [docs/SYLLABUS.md](docs/SYLLABUS.md).

| Part | Topics |
| --- | --- |
| Getting Started | How JS runs, values & types, variables & scope, operators, coercion & equality, control flow, numbers, strings & Unicode |
| Functions & Scope | Functions, execution context & call stack, closures, `this`, call/apply/bind, functional patterns, recursion |
| Objects & Prototypes | Objects, references & copying, destructuring, property descriptors, prototypes, classes, Proxy & Reflect |
| Data & Collections | Arrays, array methods, Map & Set, iterators & generators, JSON, dates & Temporal, regex, binary data |
| Errors & Debugging | Errors, custom errors, `cause`, DevTools |
| Async JavaScript | Event loop, timers, promises, combinators, async/await, fetch & AbortController |
| Modules & Tooling | ESM vs CommonJS, dynamic import, bundlers, Node vs browser |
| The Browser | DOM, events, storage, observers & workers, page loading |
| Under the Hood | Memory & GC, performance, security |
| Modern JS & Interview | What's new ES2015 → ES2027, output puzzles, polyfills, problem-solving patterns, design patterns |

## Run it on your computer

You need [Node.js](https://nodejs.org) 24.

```bash
git clone https://github.com/vishnu1845/js-proof.git
cd js-proof
npm install
npm start        # http://localhost:4200
```

## Contribute

Found a mistake? Every lesson has a link at the end that opens its notes on GitHub. For anything bigger, [CONTRIBUTING.md](CONTRIBUTING.md) shows how the project is built and how every example is proven before it goes live.

## Also by the author

[NgMastery](https://github.com/vishnu1845/ng-mastery): Angular 22 in 52 topics, every lesson with a live demo.

## Author

Built by **Vishnu Bandgar**, Software Developer: [GitHub](https://github.com/vishnu1845) · [LinkedIn](https://www.linkedin.com/in/vishnu-bandgar)

MIT License.
