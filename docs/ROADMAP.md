# Roadmap

## Where we are

| | Done | Planned |
| --- | --- | --- |
| Topics | 52 (all) | 52 |
| Lessons | 395 | 395 |
| Exercises | 657 (proven) | 1–3 per lesson |
| Glossary terms | 99 | — |
| Interview questions | 50 (proven) | 50, on purpose |
| Coding problems | 40 (proven) | 40, on purpose |

**Phase 0 done** (not deployed yet). **Phase 1 done:** the Practice Lab and the Playground. **Phase 2 done:** all 52 topics are written (23 Dec 2026). All proven in Chromium, Firefox and WebKit by the GitHub check (24 Dec 2026). **Interview, Problems and the step-through player: done** (22 Dec 2026), the second release after the lessons. Updated: 23 Dec 2026.

## Target: 1 January 2027

Vishnu announces NgMastery and JSProof together on LinkedIn. JSProof launches **complete**: all 52 topics, the interview questions, the problems and the Playground (the first plan was early access with four topics).

## Phase 0 · Setup (1–2 sessions)

Follow `docs/SETUP.md`.

- [x] Copy NgMastery's shell into `js-proof` (no git history, no node_modules, no topics)
- [x] Rename to `js-proof` / JSProof everywhere; JS-yellow accent; new logo text; About page
- [x] Drop what's listed under "Drop" in `docs/ARCHITECTURE.md` (also `@angular/forms`, the boot timeline, the Code tab)
- [x] Move `scaffold/` into place (topic model, practice engine, sandbox files, 52 generated topics) and delete `scaffold/`
- [x] Static prerender (`outputMode: 'static'`), routes for empty topics hidden until they have lessons; `404.html` for static hosts
- [x] Add `check:exercises` script; CI: format, lint, test, check:exercises (3 engines), build, e2e (Chromium, Firefox, WebKit)
- [ ] Deploy to Cloudflare Pages (or GitHub Pages); live URL in README. `app-links.ts`, `robots.txt` and the SEO test assume `https://js-proof.pages.dev`: change all three if the URL is different
- **Gate:** the empty site builds, deploys, and passes e2e in three engines. Builds ✓, e2e in three engines ✓, deploy ✗.

**Phase 0 check log (19 Dec 2026):** run in a Linux workspace (Chromium) and again on Vishnu's Windows PC (all three engines).

| Check | Result |
| --- | --- |
| `npm start` | Shell runs; sidebar shows 10 parts and 52 topics, all "Soon"; no console errors |
| `npm run format:check` · `npm run lint` | Clean |
| `npm run test:ci` | 36 tests in 6 files pass (registry, notes parser, glossary, theme, page meta, app) |
| `npm run check:exercises -- --browser=all` | `✓ chromium`, `✓ firefox`, `✓ webkit`: 3 exercises in 1 file(s) proven (the closures sample). The first Firefox and WebKit run of the engine |
| `npm run build` | 4 pages prerendered (`/`, `/about`, `/glossary`, `/404`); initial bundle 371 kB (budget 600 kB) |
| `npm run e2e` | 30/30 pass: 10 tests each in Chromium, Firefox and WebKit, every page at 360px with no console errors |

## Phase 1 · Practice Lab (2–3 sessions)

Port `prototype/` into Angular components (list in `docs/PRACTICE-LAB.md`).

- [x] `<app-code-editor>` (CodeMirror 6, lazy) with the site theme
- [x] `RunnerService` + `siteSandbox()`; Vitest for `check-prediction`, the engine label, printed-output matching, share links and `PracticeStore`. The runtime's formatter is proven in the browsers instead (`e2e/sandbox.spec.ts`), where it really runs
- [x] Notes parser: ` ```js run [script|dom|error] ` → `<app-run-example>`; ` ```output [engine] ` pairs
- [x] `<app-run-example>`: prerendered code, Run / Edit / Reset / Open in Playground, console, engine label, expected vs actual
- [x] `<app-code-lab>` + `<app-practice-section>` + `PracticeStore` (autosave, status, peeked, hints used)
- [x] `/playground` with URL-hash sharing
- [x] e2e: every ` ```js run ` block prints its ` ```output ` in each engine; lab flows (run, hint, show/hide solution, compare, reload keeps progress)
- **Gate:** Topic 11 lesson "what-is-a-closure" works end to end on a 360px phone in all three engines. ✓

**Phase 1 check log (19 Dec 2026):** Linux workspace (Chromium), then Vishnu's Windows PC (all three engines).

| Check | Result |
| --- | --- |
| `npm run format:check` · `npm run lint` | Clean |
| `npm run test:ci` | 63 tests in 11 files pass (adds notes `js run` parsing, prediction check, engine label, printed output, share links, practice store) |
| `npm run check:exercises -- --browser=all` | `✓ chromium`, `✓ firefox`, `✓ webkit`: 3 exercises in 1 file(s) proven |
| `npm run build` | 10 pages prerendered (adds `/playground`, `/closures/what-is-a-closure`, 3 glossary terms, the `/closures` redirect); initial bundle 379 kB (budget 600 kB). CodeMirror (~137 kB gzip) loads only when an editor opens |
| `npm run e2e` | 90/90 pass (2.2 min): 30 tests each in Chromium, Firefox and WebKit. Every example prints its recorded output, every lab flow works, the sandbox is isolated, at 360px |

What the runs showed: the error example needs its own ` ```output webkit ` block (Safari says `Can't find variable: count`, V8 and Firefox say `count is not defined`); the sandbox maps the error to line 8 in every engine. WebKit also reported an error thrown in the DOM sandbox twice (fixed in `runtime.js`). Firefox on Windows sometimes stalls opening or closing a browser in tests, so e2e retries once; a retried pass is reported as "flaky".

## Phase 2 · Content

Build order (from `docs/SYLLABUS.md`):

1. **Launch set:** ~~01 How JavaScript Runs~~ ✓ · ~~02 Values & Types~~ ✓ · ~~03 Variables & Scope~~ ✓ · ~~11 ⭐ Scope Chain & Closures~~ ✓
2. **Heroes:** ~~05 ⭐ Coercion & Equality~~ · ~~10 ⭐ Execution Context~~ · ~~12 ⭐ `this`~~ · ~~20 ⭐ Prototypes~~ · ~~32 ⭐ Event Loop~~ · ~~34 ⭐ Promises~~
3. **Then in order:** ~~04~~, ~~06~~, ~~07~~, ~~08~~, ~~09~~, ~~13~~, ~~14~~, ~~15~~, ~~16~~, ~~17~~, ~~18~~, ~~19~~, ~~21~~, ~~22~~, ~~23~~, ~~24~~, ~~25~~
4. **What interviews ask most, next:** ~~24 Array Methods~~, ~~25 Map & Set~~, ~~35 Promise Combinators~~, ~~36 async/await~~, ~~33 Callbacks & Timers~~, ~~31 Errors~~, ~~38 Modules~~, ~~41 Events~~. When one is done, add its lessons to `lessons` of the matching questions in `src/app/interview/question-list.ts`
5. **Then the rest in order:** ~~26–30~~, ~~37~~, ~~39~~, ~~40~~, ~~42–52~~

Rhythm after launch: one topic every 2–3 days, each with three LinkedIn posts (a "What's the output?" puzzle from a predict exercise, a short screen recording of solving a write exercise, a one-page cheat sheet from the "Remember" lines). Link in the first comment, not the post.

## Phase 2b · Interview and Problems (22 Dec 2026)

- [x] `/interview`: 50 questions in 7 groups. Each: a 30-second answer, points to add, a runnable proof, the trap, follow-ups, links to lessons and problems
- [x] Self-rating with review after 1, 3, 7 and 21 days; `/interview/mock` (5 questions with a clock, then a problem); `/interview/cheat-sheet`; a one-week plan; a prompt that turns any AI chat into an interviewer
- [x] `/problems`: 40 problems (25 logic, 15 JavaScript round). Each: examples, what to ask first, the Practice Lab card, approaches from simple to best with their cost, mistakes, follow-ups
- [x] The step-through player (`<app-step-through>`): on solutions, runnable examples, the Playground and the home page
- [x] `check:problems` and `check:examples`; `llms.txt` after every build
- [ ] First run of `check:problems` and `check:examples` in Firefox and WebKit (Vishnu's PC or CI)
- [ ] Later: a browser machine-coding round (todo list, star rating, accordion, autocomplete, modal, infinite scroll) with `env: 'dom'`, once topics 40 and 41 are done

## Phase 3 · Site features

- [ ] `/practice`: every exercise with filters (topic, kind, level, status, interview classics)
- [ ] Review queue for exercises (interview questions have one): missed predictions and "solved with help" exercises come back after 1, 3, 7 days ("4 due today")
- [ ] `/es` timeline with live feature detection per lesson tag
- [ ] Baseline badges from `web-features` at build time
- [ ] Share cards: a prerendered image per predict exercise for LinkedIn and search results
- [ ] JS error index: common errors (`x is not a function`, `Cannot access 'x' before initialization`…) with the exact message in V8, SpiderMonkey and JavaScriptCore, captured by Playwright
- [x] `llms.txt`, so AI answers can find and link JSProof
- [ ] Clean markdown per lesson for the same reason

## Phase 4 · Later

- [x] Step through a lesson's own code from a real recorded run (Acorn instrumentation), 22 Dec 2026
- [ ] Show the microtask and task queues in the player, for the event loop lessons
- [ ] Hindi translation (content is already separate from code)
- [ ] Cross-links with NgMastery lessons both ways

## Decisions log

| Date | Decision |
| --- | --- |
| 18 Dec 2026 | R&D report: JSProof name, Angular 22 on NgMastery's shell, static hosting, hero topics first |
| 19 Dec 2026 | Practice Lab becomes the hero feature (runnable, editable examples + exercises with tests, hints, show/hide solution). "Say it like this" and `/interview` removed. 52-topic, 394-lesson syllabus fixed. CodeMirror 6; a fresh Web Worker per run; Vishnu commits and pushes himself |
| 22 Dec 2026 | `/interview` is back, on Vishnu's request: few but important questions, each with a runnable proof and self-rating instead of answers to memorise. 30 problems instead of hundreds. The step-through player moved up from Phase 4. Topic 51 became "Problem-Solving Patterns", because the problems now live in `/problems`. Every definition starts with one line to remember (30 words at most), taken from Vishnu's own old JavaScript notes where they were correct; the explanation comes after it. ES badges only on lessons about a newer feature |
| 24 Dec 2026 | Snow (a button in the top bar, by itself only on the home page in the holiday season) and code confetti when an exercise is solved. One canvas, no library, nothing for readers who want less motion |
| 25 Dec 2026 | Launch check: code colored at build time (phone lessons: Lighthouse performance 57 → 80 to 91, main content after 0.8 s instead of 5.1 s), share image, `about.html` URLs and cache rules for Cloudflare, accessibility fixes, README with the step player. Version 1.0.0 |
| 25 Dec 2026 | 10 more questions (callbacks, currying, IIFE, strict mode, freeze and seal, OOP pillars, polyfills, rendering, web workers, fetch errors) and 10 more problems (duplicates, anagram groups, product except self, linked list, tree levels, deep equal, list to tree, LRU cache, pipe, retry), on Vishnu's OK: 50 and 40 now, and still few on purpose |
