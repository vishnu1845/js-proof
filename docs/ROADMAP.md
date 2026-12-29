# Roadmap

## Where we are

**Version 1.0.0: complete.** Everything below is proven in Chromium, Firefox and WebKit by the GitHub check on every push.

| | Done |
| --- | --- |
| Topics | 52 |
| Lessons | 395 |
| Exercises | 657 |
| Interview questions | 55, on purpose |
| Coding problems | 40, on purpose |
| Interfaces to build | 12 |
| Glossary terms | 99 |

## Launch: 1 January 2027

- [x] All lessons, questions and problems written and proven
- [x] Link preview image, sitemap, `robots.txt`, `llms.txt`, a real 404 page
- [x] Live at https://js-proof.pages.dev since 25 Dec 2026 (Cloudflare Pages: project `js-proof`, build `npm run build`, output `dist/js-proof/browser`). Every push to `main` goes live by itself
- [ ] The LinkedIn post

## Next

What readers report comes first. After that, in this order:

- [ ] `/practice`: every exercise with filters (topic, kind, level, status), and a review that brings back missed ones after 1, 3 and 7 days, as the interview questions already do
- [x] A browser coding round: `/build`, 12 interfaces with a live preview (29 Dec 2026). Later maybe: carousel, infinite scroll, data table
- [ ] The microtask and task queues in the step-through player, for the event loop lessons
- [ ] JavaScript error index: `x is not a function`, `Cannot access 'x' before initialization` and others, with the exact message of each engine
- [ ] Share images for single puzzles

## Later

- [ ] `/es`: a timeline from ES5 to ES2027 that checks support in the reader's browser
- [ ] Hindi translation (the content is already separate from the code)
- [ ] Links between JSProof and NgMastery lessons, both ways

## Decisions log

| Date | Decision |
| --- | --- |
| 18 Dec 2026 | R&D report: JSProof name, Angular 22 on NgMastery's shell, static hosting, hero topics first |
| 19 Dec 2026 | Practice Lab becomes the hero feature (runnable, editable examples + exercises with tests, hints, show/hide solution). "Say it like this" and `/interview` removed. 52-topic, 394-lesson syllabus fixed. CodeMirror 6; a fresh Web Worker per run; Vishnu commits and pushes himself |
| 22 Dec 2026 | `/interview` is back, on Vishnu's request: few but important questions, each with a runnable proof and self-rating instead of answers to memorise. 30 problems instead of hundreds. The step-through player moved up from Phase 4. Topic 51 became "Problem-Solving Patterns", because the problems now live in `/problems`. Every definition starts with one line to remember (30 words at most), taken from Vishnu's own old JavaScript notes where they were correct; the explanation comes after it. ES badges only on lessons about a newer feature |
| 24 Dec 2026 | Snow (a button in the top bar, by itself only on the home page in the holiday season) and code confetti when an exercise is solved. One canvas, no library, nothing for readers who want less motion |
| 25 Dec 2026 | Launch check: code colored at build time (phone lessons: Lighthouse performance 57 → 80 to 91, main content after 0.8 s instead of 5.1 s), share image, `about.html` URLs and cache rules for Cloudflare, accessibility fixes, README with the step player. Version 1.0.0 |
| 25 Dec 2026 | 10 more questions (callbacks, currying, IIFE, strict mode, freeze and seal, OOP pillars, polyfills, rendering, web workers, fetch errors) and 10 more problems (duplicates, anagram groups, product except self, linked list, tree levels, deep equal, list to tree, LRU cache, pipe, retry), on Vishnu's OK: 50 and 40 now, and still few on purpose |
| 25 Dec 2026 | Docs cleaned up for the public repo: CONTRIBUTING.md is new; the setup guide, the first prototype and the planning report are gone (they stay in the git history) |
| 29 Dec 2026 | After a look at NamasteDev, Chai aur Code, MDN, BigFrontEnd and GreatFrontEnd: `/build`, the UI round (12 interfaces, given HTML and CSS, live preview, hidden tests that also check the keyboard), and 5 more questions (CSRF, WebSocket and SSE, kinds of tests, SPA routing, page speed): 55 now |
