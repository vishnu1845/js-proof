# Vision: why JSProof wins

**JavaScript, proven. Read it, run it, write it.**

JSProof is a free, open-source JavaScript course where every example runs live in your browser and every lesson ends with practice: you write real code, run it, and tests tell you if it works. Hints unlock one at a time, and the solution stays hidden until you ask for it, and can be hidden again. Then 40 interview questions and 30 coding problems get you ready for the interview, and a player shows any of that code running step by step.

The market research behind this is in `docs/research/JS-RnD-Report.md` (18 Dec 2026). This file is the short version plus the decisions made since.

## The gap

| Resource | Great at | Where it stops |
| --- | --- | --- |
| MDN | The most accurate reference | Written for people who already know the model; examples are read-only or a small "Try it" box; no practice |
| javascript.info | The best written tutorial, with tasks | Task solutions are text you open; no tests on *your* code; nothing proves what the page says in your browser |
| Lydia Hallie's javascript-questions (65k★) | "What's the output?" puzzles | One long README: no runner, no progress |
| GreatFrontEnd / BFE.dev | Interview drills with in-browser tests | Paid (GreatFrontEnd) or problems only, with little teaching |
| freeCodeCamp / Exercism | Practice with tests | Separate from deep explanations of *how the engine works* |

**Nobody joins all four:** deep, modern explanations + examples that run in your engine + practice with tests, hints and solutions on the same page + free and open source.

AI chat now answers "how do I…" questions, so plain written tutorials are losing readers. What a chat window can't give a learner is a place to **practise**, with feedback that is checked, not guessed, and a record of what they've mastered. That is JSProof.

## What makes it different

1. **Practice Lab on every lesson (the hero feature).** Predict-the-output cards, write-the-code tasks, fix-the-bug tasks and polyfills. Hidden tests, up to 3 progressive hints, a solution you can show and hide, "compare with mine", progress saved in the browser. See `docs/PRACTICE-LAB.md`.
2. **Every example is runnable and editable.** No more `// Expected output: …` comments: press Run to see what *your* browser prints, press Edit to change it. Any example opens in the full Playground.
3. **Proven in three engines.** CI runs every example and every exercise in Chromium (V8), Firefox (SpiderMonkey) and WebKit (JavaScriptCore). When they differ, the page says so.
4. **Correct about what's new.** Every lesson carries the ES edition it needs, checked against TC39's finished-proposals table. A generated `/es` timeline (ES5 → ES2027) checks support live in your browser. (Many blogs still call Temporal and `using` ES2026; they are ES2027.)
5. **Watch it run.** Press Step on an example or a solution and see the next line, every variable, array pointers and the call stack, forwards and backwards, with your own input. It is a recording of the real run, not a drawing.
6. **Built for how people actually get hired.** 40 questions, not 400: a 30-second answer to say out loud, a runnable proof, the trap, the follow-ups, and a review that brings back what you missed. 30 problems, not 500: one per pattern or classic, from the simple solution to the best one.

## Decisions (Dec 2026)

| Decision | Choice | Why |
| --- | --- | --- |
| Name | **JSProof** (working name; folder `js-proof`) | Says the difference; "JS Mastery" belongs to a 1.3M-subscriber YouTube brand. A quick search found no clash; check the domain and GitHub name before launch |
| Framework | **Angular 22, on NgMastery's shell** | Most of the platform exists (registry, sidebar, search, glossary, notes pipeline, SSR, design system, CI). Also shows Vishnu's Angular in a second project |
| Interview answers | **40 questions, each with a runnable proof** (changed on 22 Dec 2026; first they were left out) | Readers want to clear interviews. Trying first, rating yourself and running the proof keeps it from being memorising |
| Editor | **CodeMirror 6** | Small and modular (~50–200 kB vs Monaco's MB), real touch support; Monaco officially has no mobile support |
| Where code runs | **A fresh Web Worker per run** (DOM lessons: a sandboxed iframe with loop protection) | A stuck worker is killed with `terminate()`, so `while (true) {}` never freezes the page |
| Hosting | **A static host that never sleeps** (Cloudflare Pages or GitHub Pages) | The site needs no server. Render's free plan sleeps after 15 minutes, which loses visitors from a LinkedIn post |
| Step-through player ("Engine X-ray" in the R&D report) | **Built** (22 Dec 2026) | It is what no free interview site does with the reader's own code. The queues of the event loop come later |
| Accounts, backend, paid tiers, AI tutor | **Not building** | Keeps the site free, static and fast; progress lives in the browser |

## Brand link to NgMastery

Same author, same design system with a different accent (JavaScript yellow `#f7df1e` instead of Angular red). Lessons cross-link: NgMastery's signals lessons link to JSProof's closures; JSProof's Proxy lesson links to NgMastery's reactivity. Both are announced together on LinkedIn on 1 Jan 2027.

## Success looks like

- A learner can open any lesson on a phone, run the example, and solve the first exercise without leaving the page.
- Every fact on the site is either run in the reader's browser or proven in CI in three engines.
- Vishnu can share one link per topic on LinkedIn: a puzzle, its proof, and practice behind it.
