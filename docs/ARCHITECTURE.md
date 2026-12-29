# Architecture

JSProof is an Angular 22 app: standalone components, signals, zoneless, OnPush, every route prerendered to static HTML. It shares its shell and design system with NgMastery. Read `docs/PRACTICE-LAB.md` for the engine.

## The four rules

1. **1 syllabus topic = 1 topic folder.** `src/app/topics/01-how-javascript-runs` … `52-design-patterns`, generated from `syllabus/syllabus.mjs`.
2. **1 lesson = `notes.md` + `exercises.ts`** (+ a demo component only when a code block can't show the idea).
3. **One registry drives everything.** `topics/topic-registry.ts` lists the 52 topics; routes, sidebar, search, prev/next and the home map come from it.
4. **Code lives where it's used.** One lesson → lesson folder; one topic → `_shared/`; across topics → `src/app/shared/` (UI), `src/app/core/` (services), `src/app/practice/` (the lab).

## Folder structure

```text
js-proof/
├── CONTRIBUTING.md           # start here: run it, change it, prove it
├── docs/                     # VISION, SYLLABUS (generated), ARCHITECTURE, PRACTICE-LAB, CONTENT-GUIDE, ROADMAP
├── syllabus/syllabus.mjs     # the syllabus: single source of truth
├── scripts/
│   ├── gen-syllabus.mjs      # syllabus → docs/SYLLABUS.md + topic.ts outlines
│   ├── check-exercises.mjs   # proves every exercise in real browsers
│   ├── check-problems.mjs    # proves every problem: solutions, examples, starter, "Watch it run"
│   ├── check-examples.mjs    # proves every runnable example, alone and while stepping
│   ├── sandbox-page.mjs      # shared by the check scripts: a browser page with the sandbox
│   └── sitemap.mjs · llms-txt.mjs · clean-urls.mjs   # after every build
├── public/
│   ├── sandbox/              # runtime.js · worker.js · frame.html (served as static files)
│   └── share.png · _headers  # the link preview, and the cache rules for Cloudflare
├── e2e/                      # Playwright: pages at 360px, runnable examples, the lab UI
└── src/
    ├── index.html · main.ts · main.server.ts · styles.scss · styles/
    └── app/
        ├── core/
        │   ├── models/topic.model.ts   # Topic, Lesson, EsTag, Level
        │   ├── content/                # notes parser: also turns ```js run fences into <app-run-example>
        │   ├── progress/               # lesson "done" marks (from NgMastery)
        │   ├── theme/ · seo/ · platform/
        │   └── app-links.ts
        ├── practice/                   # THE PRACTICE LAB
        │   ├── exercise.model.ts · check-prediction.ts · practice-store.ts
        │   ├── runner/                 # run-code.ts · site-sandbox.ts · loop-protect.ts · runner-service.ts
        │   ├── editor/                 # CodeMirror 6 wrapper (lazy)
        │   ├── run-example/            # runnable example block
        │   ├── steps/instrument.ts     # code → the same code that reports its steps (acorn, lazy)
        │   ├── step-through/           # <app-step-through>: plays the recorded steps
        │   ├── code-lab/               # one exercise card
        │   ├── live-preview/           # <app-live-preview>: a UI build in a visible frame
        │   ├── practice-section/       # the Practice section of a lesson
        │   └── console-view/
        ├── interview/                  # 55 questions: question-list.ts, questions/*.md, review-store.ts, answer, rating
        ├── problems/                   # 40 problems: problem-list.ts, content/*.md, parse-problem.ts
        ├── builds/                     # 12 UI builds: build-list.ts, content/*.md, parse-build.ts
        ├── layout/                     # app shell, sidebar, top bar, command palette, topic shell (from NgMastery)
        ├── shared/                     # markdown, code-block, badges
        ├── glossary/                   # glossary-terms.ts (from NgMastery, new terms)
        ├── pages/                      # home, about, glossary, interview, problems, builds, playground, not-found
        └── topics/
            ├── parts.ts · topic-registry.ts · catalog.ts
            └── NN-topic-slug/
                ├── topic.ts            # outline (planned) + lessons (finished): ships in the first download
                ├── lessons.ts          # notes/exercises loaders: loads when the topic opens
                └── lesson-slug/
                    ├── notes.md
                    └── exercises.ts
```

## How a lesson renders

```text
TOPICS ──► topicRoutes() ──► /closures/what-is-a-closure
                                   │
                                   ▼
                              TopicShell (header: title, ES badge, definition)
                                   │
              ┌────────────────────┼─────────────────────────────┐
              ▼                    ▼                             ▼
        notes.md → HTML      ```js run blocks →            exercises.ts →
        (prerendered)        <app-run-example>              <app-practice-section>
                             prerendered <pre>;             @defer (on viewport):
                             editor opens with Edit         cards with editor, tests, hints, solution
```

- Notes, definitions and the colored code of every example are in the prerendered HTML (fast first paint, good SEO, readable without JS).
- CodeMirror, the runner and the exercises load only when needed (`@defer`), so the first download stays small. Budget: the initial bundle must stay under 600 kB (437 kB now, 115 kB compressed) and the lab chunk under ~250 kB.
- There is no Code tab: the example *is* the code, and it's editable.

## Routes

| Route | Page |
| --- | --- |
| `/` | Home: what JSProof is, the step player, the syllabus with your progress |
| `/:topic/:lesson` | A lesson |
| `/playground` | Full-page editor + console, code shared through the URL hash |
| `/interview`, `/interview/:slug` | The 55 questions, one page each |
| `/interview/mock`, `/interview/cheat-sheet` | A mock round; all lines to remember and short answers on one page |
| `/problems`, `/problems/:slug` | The 40 problems, one page each |
| `/build`, `/build/:slug` | The 12 interfaces to build, one page each |
| `/glossary`, `/glossary/:term` | 99 words, each in a line or two, with an example and the lessons that teach it |
| `/about` | The project, the author (Software Developer), NgMastery link |
| `/404` | Not found |

## Coding conventions

Modern Angular only (standalone, signals, `inject()`, `@if`/`@for`/`@defer`, OnPush, zoneless), v20+ file naming (`practice-store.ts` → `PracticeStore`), path aliases (`@core/*`, `@practice/*`, `@topics/*`, `@shared/*`, `@layout/*`, `@glossary/*`, `@interview/*`, `@problems/*`, `@builds/*`), section comments `// SECTION NAME`, no `any`, strict TypeScript and templates.

## Quality gates

| Command | Checks |
| --- | --- |
| `npm run lint` | angular-eslint (TS + template accessibility) |
| `npm run format:check` | Prettier |
| `npm run test:ci` | Vitest: registry (outline order, unique slugs, ES tags valid), glossary links, notes parser (` ```js run ` / ` ```output ` pairs), `check-prediction`, the runtime's `inspect` |
| `npm run check:exercises -- --browser=all` | Every exercise proven in Chromium, Firefox, WebKit |
| `npm run check:problems -- --browser=all` | Every solution, example, starter and "Watch it run" of the 40 problems |
| `npm run check:builds -- --browser=all` | Every UI build: the solution passes its hidden tests, the starter doesn't |
| `npm run check:examples -- --browser=all` | Every ` ```js run ` prints its ` ```output `, and prints the same while stepping |
| `npm run build` | Static prerender of every route, budgets |
| `npm run e2e` | Every page at 360px with no console errors and no sideways scroll; every ` ```js run ` prints its ` ```output ` (per engine); Practice Lab flows (run, hint, show/hide solution, compare, autosave) |

## Hosting

`npm run build` writes `dist/js-proof/browser`: one HTML file per route (`/about` → `about.html`, so Cloudflare serves it without a redirect to `/about/`). Deploy to **Cloudflare Pages** (build command `npm run build`, output `dist/js-proof/browser`, 404 page `404.html`, cache rules in `public/_headers`) or GitHub Pages. The sandbox needs no special headers; if a CSP is added later, it must allow `worker-src 'self'` and `script-src 'self' blob:` (the runtime loads reader code from a `blob:` URL inside the worker or frame).
