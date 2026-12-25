# Architecture

JSProof is an Angular 22 app built on NgMastery's shell: standalone components, signals, zoneless, OnPush, every route prerendered to static HTML. What's new is the content model (notes + exercises instead of demo components) and the Practice Lab. Read `docs/PRACTICE-LAB.md` for the engine.

## The four rules (same as NgMastery)

1. **1 syllabus topic = 1 topic folder.** `src/app/topics/01-how-javascript-runs` … `52-design-patterns`, generated from `syllabus/syllabus.mjs`.
2. **1 lesson = `notes.md` + `exercises.ts`** (+ a demo component only when a code block can't show the idea).
3. **One registry drives everything.** `topics/topic-registry.ts` lists the 52 topics; routes, sidebar, search, prev/next, the home map and the `/es` timeline come from it.
4. **Code lives where it's used.** One lesson → lesson folder; one topic → `_shared/`; across topics → `src/app/shared/` (UI), `src/app/core/` (services), `src/app/practice/` (the lab).

## Folder structure

```text
js-proof/
├── CLAUDE.md                 # start here
├── docs/                     # VISION, SYLLABUS (generated), ARCHITECTURE, PRACTICE-LAB, CONTENT-GUIDE, ROADMAP, SETUP, research/
├── syllabus/syllabus.mjs     # the syllabus: single source of truth
├── scripts/
│   ├── gen-syllabus.mjs      # syllabus → docs/SYLLABUS.md + topic.ts outlines
│   ├── check-exercises.mjs   # proves every exercise in real browsers
│   ├── check-problems.mjs    # proves every problem: solutions, examples, starter, "Watch it run"
│   ├── check-examples.mjs    # proves every runnable example, alone and while stepping
│   ├── sandbox-page.mjs      # shared by the check scripts: a browser page with the sandbox
│   └── sitemap.mjs · llms-txt.mjs · clean-urls.mjs   # after every build
├── prototype/                # one-file Practice Lab prototype (source, build, test)
├── public/
│   └── sandbox/              # runtime.js · worker.js · frame.html (served as static files)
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
        │   ├── code-editor/            # CodeMirror 6 wrapper (lazy)
        │   ├── run-example/            # runnable example block
        │   ├── steps/instrument.ts     # code → the same code that reports its steps (acorn, lazy)
        │   ├── step-through/           # <app-step-through>: plays the recorded steps
        │   ├── code-lab/               # one exercise card
        │   ├── practice-section/       # the Practice section of a lesson
        │   └── console-view/
        ├── interview/                  # 50 questions: question-list.ts, questions/*.md, review-store.ts, answer, rating
        ├── problems/                   # 40 problems: problem-list.ts, content/*.md, parse-problem.ts
        ├── layout/                     # app shell, sidebar, top bar, command palette, topic shell (from NgMastery)
        ├── shared/                     # markdown, code-block, badges
        ├── glossary/                   # glossary-terms.ts (from NgMastery, new terms)
        ├── pages/                      # home, about, glossary, playground, practice, es-timeline, not-found
        └── topics/
            ├── parts.ts · topic-registry.ts · catalog.ts
            └── NN-topic-slug/
                ├── topic.ts            # outline (planned) + lessons (finished): ships in the first download
                ├── lessons.ts          # notes/exercises loaders: loads when the topic opens
                └── lesson-slug/
                    ├── notes.md
                    └── exercises.ts
```

## From NgMastery: keep, change, drop

| Keep (copy, rename brand) | Change | Drop |
| --- | --- | --- |
| App shell, sidebar, top bar, command palette (search), topic shell, prev/next | `topic.model.ts`: parts, `level`, `hero`, `es`, `exercises` loader (file in `scaffold/`) | Every Angular topic folder (01–52) |
| Design system `styles/` (tokens, components, utilities), theme store, no-flash theme script | Accent: JavaScript yellow `#f7df1e` → amber `#ffb547` gradient; logo "JS**Proof**" | `core/interview/` and the `/interview` pages ("Say it like this" is removed) |
| Notes pipeline (markdown, Shiki, `.table-wrap`), glossary + hover cards + link script | Notes parser: ` ```js run ` → runnable example, ` ```output ` → expected output | `core/mock-api/` (fetch lessons use `public/demo-data/*.json` and the sandbox) |
| SEO (titles, descriptions, canonical, sitemap, robots), 404 page | Prerender to a **static** site (`outputMode: 'static'`), no Express server | `errors/` Angular error index (a JS error index per engine comes in Phase 3) |
| Progress store, SSR-safe storage | Home page: parts map + "Start practising" + ES timeline teaser | NgRx, Material, CDK theme, Zone.js lab, testing lab, schematics/whatsnew fact scripts |
| CI quality gates (lint, format, Vitest, build, Playwright at 360px) | Playwright projects: Chromium **+ Firefox + WebKit** | `check-error-snippets.mjs` |

## How a lesson renders

```text
TOPICS ──► topicRoutes() ──► /closures/what-is-a-closure
                                   │
                                   ▼
                              TopicShell (header: title, ES badge, level, Baseline, MDN, spec)
                                   │
              ┌────────────────────┼─────────────────────────────┐
              ▼                    ▼                             ▼
        notes.md → HTML      ```js run blocks →            exercises.ts →
        (prerendered)        <app-run-example>              <app-practice-section>
                             prerendered <pre>;             @defer (on viewport):
                             editor @defer (on interaction)  cards with editor, tests, hints, solution
```

- Notes, definitions and the static code of every example are in the prerendered HTML (fast first paint, good SEO, readable without JS).
- CodeMirror, the runner and the exercises load only when needed (`@defer`), so the first download stays small. Budget: the initial bundle must stay under NgMastery's (≈600 kB) and the lab chunk under ~250 kB.
- There is no Code tab: the example *is* the code, and it's editable.

## Routes

| Route | Page |
| --- | --- |
| `/` | Home: what JSProof is, parts map with progress, launch set, Playground link |
| `/:topic/:lesson` | A lesson |
| `/playground` | Full-page editor + console, code shared through the URL hash |
| `/interview`, `/interview/:slug` | The 50 questions, one page each |
| `/interview/mock`, `/interview/cheat-sheet` | A mock round; all lines to remember and short answers on one page |
| `/problems`, `/problems/:slug` | The 40 problems, one page each |
| `/practice` | Every exercise, filters (topic, kind, level, status, interview), review queue (Phase 3) |
| `/es` | ES5 → ES2027 timeline from the lessons' `es` tags, with a live "supported here?" check |
| `/glossary`, `/glossary/:term` | As NgMastery |
| `/about` | The project, the author (Software Developer), NgMastery link |
| `/404` | Not found |

## Coding conventions

As NgMastery: modern Angular only (standalone, signals, `inject()`, `@if`/`@for`/`@defer`, OnPush, zoneless), v20+ file naming (`practice-store.ts` → `PracticeStore`), path aliases (`@core/*`, `@practice/*`, `@topics/*`, `@shared/*`, `@layout/*`, `@glossary/*`), section comments `// SECTION NAME`, no `any`, strict TypeScript and templates.

## Quality gates

| Command | Checks |
| --- | --- |
| `npm run lint` | angular-eslint (TS + template accessibility) |
| `npm run format:check` | Prettier |
| `npm run test:ci` | Vitest: registry (outline order, unique slugs, ES tags valid), glossary links, notes parser (` ```js run ` / ` ```output ` pairs), `check-prediction`, the runtime's `inspect` |
| `npm run check:exercises -- --browser=all` | Every exercise proven in Chromium, Firefox, WebKit |
| `npm run check:problems -- --browser=all` | Every solution, example, starter and "Watch it run" of the 40 problems |
| `npm run check:examples -- --browser=all` | Every ` ```js run ` prints its ` ```output `, and prints the same while stepping |
| `npm run build` | Static prerender of every route, budgets |
| `npm run e2e` | Every page at 360px with no console errors and no sideways scroll; every ` ```js run ` prints its ` ```output ` (per engine); Practice Lab flows (run, hint, show/hide solution, compare, autosave) |

## Hosting

`npm run build` writes `dist/js-proof/browser`: one HTML file per route (`/about` → `about.html`, so Cloudflare serves it without a redirect to `/about/`). Deploy to **Cloudflare Pages** (build command `npm run build`, output `dist/js-proof/browser`, 404 page `404.html`, cache rules in `public/_headers`) or GitHub Pages. The sandbox needs no special headers; if a CSP is added later, it must allow `worker-src 'self'` and `script-src 'self' blob:` (the runtime loads reader code from a `blob:` URL inside the worker or frame).
