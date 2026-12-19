# JSProof

**JavaScript, proven. Read it, run it, write it.**

A free, open-source JavaScript course where every example runs live in your browser, and every lesson ends with practice: you write real code, run it, and hidden tests tell you if it works. Stuck? Unlock a hint, or show the solution, compare it with yours, and hide it again.

![JavaScript](https://img.shields.io/badge/JavaScript-ES5%20→%20ES2027-f7df1e?logo=javascript&logoColor=black)
![Angular](https://img.shields.io/badge/Built%20with-Angular%2022-dd0031?logo=angular&logoColor=white)
![Status](https://img.shields.io/badge/status-in%20build-ffb547)

> **Status:** the Practice Lab works: runnable examples, exercises with tests, hints and solutions, and a Playground with share links. The first lesson (closures) is live; the rest of the syllabus comes next. See [docs/ROADMAP.md](docs/ROADMAP.md).

## What makes it different

- **Practice on every lesson.** Predict the output, write the code, fix the bug, rebuild a built-in. Hidden tests, up to 3 hints, a solution you can show and hide, "compare with mine", and your code saved as you type.
- **Every example runs and edits.** Press Run to see what *your* browser prints. Press Edit to change it. No `// Expected output` comments.
- **Safe by design.** Your code runs in a separate Web Worker (or a locked-down iframe for DOM lessons). An infinite loop is stopped, never freezes the page.
- **Proven in three engines.** CI runs every example and every exercise in Chromium, Firefox and WebKit. When engines differ, the lesson tells you.
- **Correct about what's new.** Every lesson is tagged with the ES edition it needs (ES5 → ES2027), checked against TC39's finished proposals.
- **Interview-ready by practice.** Output puzzles, polyfills, machine-coding problems and design patterns, all runnable.

## Syllabus

52 topics · 394 lessons · 10 parts. Full list: [docs/SYLLABUS.md](docs/SYLLABUS.md).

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
| Modern JS & Interview | What's new ES2015 → ES2027, output puzzles, polyfills, machine coding, design patterns |

## Try the Practice Lab now

Open [`prototype/dist/practice-lab.html`](prototype/dist/practice-lab.html) in a browser: one lesson ("What a closure is") with a runnable example and three exercises, built on the same engine the site will use.

## For contributors (and Claude)

Start with [CLAUDE.md](CLAUDE.md), then [docs/VISION.md](docs/VISION.md), [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/PRACTICE-LAB.md](docs/PRACTICE-LAB.md), [docs/CONTENT-GUIDE.md](docs/CONTENT-GUIDE.md) and [docs/SETUP.md](docs/SETUP.md).

```bash
npm install
npx playwright install                    # Chromium, Firefox and WebKit for the checks
npm start                                 # dev server on http://localhost:4200
npm run build                             # static site in dist/js-proof/browser, every route prerendered
npm run e2e                               # every page in 3 engines at 360px (after a build)
npm run check:exercises -- --browser=all  # prove every exercise in Chromium, Firefox and WebKit
npm run gen:syllabus                      # syllabus/syllabus.mjs → docs/SYLLABUS.md + topic files
cd prototype && npm install && node build.mjs   # rebuild the prototype
```

## Also by the author

[NgMastery](https://github.com/vishnu1845/ng-mastery): Angular 22 in 52 topics, every lesson with a live demo.

## Author

Built by **Vishnu Bandgar**, Software Developer: [GitHub](https://github.com/vishnu1845) · [LinkedIn](https://www.linkedin.com/in/vishnu-bandgar)

MIT License.
