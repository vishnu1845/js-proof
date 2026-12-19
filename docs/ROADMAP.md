# Roadmap

## Where we are

| | Done | Planned |
| --- | --- | --- |
| Topics | 0 | 52 |
| Lessons | 0 | 394 |
| Exercises | 3 (sample, proven) | ~800 (1–3 per lesson) |
| Glossary terms | 0 | — |

**Phase 0 done** (not deployed yet). **Phase 1 next:** the Practice Lab. Updated: 19 Dec 2026.

## Target: 1 January 2027

Vishnu announces NgMastery and JSProof together on LinkedIn. JSProof launches as **early access**: the platform, the Practice Lab, the Playground and the **launch set** (topics 01, 02, 03 and 11 ⭐ Closures, about 32 lessons), with the full syllabus visible on the home page as "coming next". Weekly topics after that are the build-in-public story.

If the launch set isn't ready, ship the Playground + Topic 11 only: one perfect topic beats four rushed ones.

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

- [ ] `<app-code-editor>` (CodeMirror 6, lazy) with the site theme
- [ ] `RunnerService` + `siteSandbox()`; Vitest for `check-prediction` and the runtime's formatter
- [ ] Notes parser: ` ```js run [script|dom|error] ` → `<app-run-example>`; ` ```output [engine] ` pairs
- [ ] `<app-run-example>`: prerendered code, Run / Edit / Reset / Open in Playground, console, engine label, expected vs actual
- [ ] `<app-code-lab>` + `<app-practice-section>` + `PracticeStore` (autosave, status, peeked, hints used)
- [ ] `/playground` with URL-hash sharing
- [ ] e2e: every ` ```js run ` block prints its ` ```output ` in each engine; lab flows (run, hint, show/hide solution, compare, reload keeps progress)
- **Gate:** Topic 11 lesson "what-is-a-closure" works end to end on a 360px phone in all three engines.

## Phase 2 · Content

Build order (from `docs/SYLLABUS.md`):

1. **Launch set:** 01 How JavaScript Runs · 02 Values & Types · 03 Variables & Scope · 11 ⭐ Scope Chain & Closures
2. **Heroes:** 05 ⭐ Coercion & Equality · 10 ⭐ Execution Context · 12 ⭐ `this` · 20 ⭐ Prototypes · 32 ⭐ Event Loop · 34 ⭐ Promises
3. **Then in order:** 04, 06, 07, 08, 09, 13–19, 21–31, 33, 35–52

Rhythm after launch: one topic every 2–3 days, each with three LinkedIn posts (a "What's the output?" puzzle from a predict exercise, a short screen recording of solving a write exercise, a one-page cheat sheet from the "Remember" lines). Link in the first comment, not the post.

## Phase 3 · Site features

- [ ] `/practice`: every exercise with filters (topic, kind, level, status, interview classics)
- [ ] Review queue: missed predictions and "solved with help" exercises come back after 1, 3, 7 days ("4 due today")
- [ ] `/es` timeline with live feature detection per lesson tag
- [ ] Baseline badges from `web-features` at build time
- [ ] Share cards: a prerendered image per predict exercise for LinkedIn and search results
- [ ] JS error index: common errors (`x is not a function`, `Cannot access 'x' before initialization`…) with the exact message in V8, SpiderMonkey and JavaScriptCore, captured by Playwright
- [ ] `llms.txt` + clean markdown per lesson, so AI answers can quote and link JSProof

## Phase 4 · Later

- [ ] Engine X-ray: step through a lesson's own code (call stack, scopes, queues) from a real recorded run (Acorn instrumentation; see the R&D report)
- [ ] Hindi translation (content is already separate from code)
- [ ] Cross-links with NgMastery lessons both ways

## Decisions log

| Date | Decision |
| --- | --- |
| 18 Dec 2026 | R&D report: JSProof name, Angular 22 on NgMastery's shell, static hosting, hero topics first |
| 19 Dec 2026 | Practice Lab becomes the hero feature (runnable, editable examples + exercises with tests, hints, show/hide solution). "Say it like this" and `/interview` removed. 52-topic, 394-lesson syllabus fixed. CodeMirror 6; a fresh Web Worker per run; Vishnu commits and pushes himself |
