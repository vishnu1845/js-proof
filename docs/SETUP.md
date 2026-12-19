# Setup: creating the app (Phase 0, first session)

The repo starts as plans + tested engine code. This turns it into a running Angular 22 app on NgMastery's shell. Work in `D:\dark\js-proof` (or `~/dark/js-proof` on the company laptop). **No commits or pushes**: Vishnu does those.

## 1. Copy the shell from NgMastery

Copy everything from `D:\dark\ng-mastery` into `D:\dark\js-proof` **except**:

- `.git/`, `node_modules/`, `dist/`, `.angular/`, `test-results/`, `awp.png`
- `src/app/topics/*/` (all 52 Angular topic folders; keep `parts.ts`, `topic-registry.ts`, `catalog.ts`, `topic-registry.spec.ts` for now, they get replaced in step 3)
- `src/app/core/interview/`, `src/app/pages/interview*`, `src/app/core/mock-api/`, `src/app/errors/`
- `scripts/` except `sitemap.mjs` and `scripts/authoring/link-terms.py`
- `e2e/facts/`, `e2e/errors*`
- NgMastery's `CLAUDE.md`, `README.md`, `docs/` (JSProof has its own)

PowerShell (run from `D:\dark`):

```powershell
robocopy ng-mastery js-proof /E /XD .git node_modules dist .angular test-results docs topics interview mock-api errors facts /XF CLAUDE.md README.md awp.png
# then copy back the 4 registry files robocopy skipped with the "topics" folder:
mkdir js-proof\src\app\topics -Force
copy ng-mastery\src\app\topics\catalog.ts js-proof\src\app\topics\
copy ng-mastery\src\app\topics\topic-registry.spec.ts js-proof\src\app\topics\
```

(`robocopy /XD` skips folders by name anywhere in the tree; check that nothing else called `facts`, `errors` or `interview` was needed.)

## 2. Rename and rebrand

- `package.json` → `"name": "js-proof"`; `angular.json` project `ng-mastery` → `js-proof` (and `dist/ng-mastery` paths)
- Remove dependencies the site no longer uses: `@ngrx/*`, `@angular/material`, `@angular/cdk` (unless a component still imports it), `@angular/aria`, `@angular/elements`, `@angular/animations`, `@angular/service-worker`, `@angular/localize` (and its polyfill + i18n config), `zone.js`, `express`, `@angular/ssr` server entry if going fully static
- Add: `codemirror`, `@codemirror/lang-javascript`, `@codemirror/merge`, `@codemirror/state`, `@codemirror/view`, `@codemirror/language`, `@codemirror/commands`, `@codemirror/autocomplete`, `@lezer/highlight`, `acorn`, `acorn-walk`, `lz-string`; dev: `esbuild`, `playwright` (same version as `@playwright/test`)
- `src/styles/_tokens.scss`: accent → `#f7df1e`, gradient → `#f7df1e` → `#ffb547` (see `prototype/src/index.html` `:root` for the full palette that was tested)
- Logo component: "JS" + gradient "Proof"; `core/app-links.ts`: repo `github.com/vishnu1845/js-proof`, site URL; `src/index.html` title/description/og tags; `public/robots.txt`
- About page: JSProof story, link to NgMastery; author line "Software Developer"

## 3. Put the scaffold in place

```powershell
robocopy scaffold\src src /E      # topic model, practice engine, 52 topic folders, parts, registry, sample exercises
robocopy scaffold\public public /E # sandbox runtime, worker, frame
rmdir /S /Q scaffold
```

- `tsconfig.json` paths: add `"@practice/*": ["src/app/practice/*"]`
- Update `catalog.ts`, the sidebar and the home map for the new `PartId`s and the new topic fields (`level`, `hero`, lesson `es`)
- Update `topic-registry.spec.ts`: outline order = lessons order, unique slugs, every `es` tag valid, topic folders match the registry
- Topics with no finished lessons stay in the sidebar as "coming soon" (greyed, not links) so the launch shows the whole syllabus, but **no route is generated for them** (no empty pages, no 404s in e2e)

## 4. Static build

- `angular.json` → `"outputMode": "static"`, prerender every route (topic/lesson routes from the registry, `/playground`, `/practice`, `/es`, `/glossary/*`)
- Delete `src/server.ts` and the server config if nothing needs it; keep `main.server.ts` for prerendering
- `postbuild`: `scripts/sitemap.mjs` with the new routes
- `public/_redirects` or a 404 page at `404/index.html` for Cloudflare Pages

## 5. Scripts and CI

`package.json` scripts:

```json
"check:exercises": "node scripts/check-exercises.mjs",
"gen:syllabus": "node scripts/gen-syllabus.mjs --app"
```

`playwright.config.ts`: projects `chromium`, `firefox`, `webkit`, each at a 360×780 phone viewport for the pages spec.

`.github/workflows/ci.yml`: `npm ci` → `npx playwright install --with-deps` → format:check → lint → test:ci → `check:exercises -- --browser=all` → build → e2e.

## 6. Check

- `npm start`: the shell runs, sidebar shows 10 parts and 52 topics as "coming soon"
- `npm run check:exercises`: `✓ chromium: 3 exercises in 1 file(s) proven` (the closures sample)
- `npm run build` then the e2e pages spec: green in three engines
- Open `prototype/dist/practice-lab.html` side by side: that's what Phase 1 builds in Angular

Then tell Vishnu Phase 0 is ready to commit, update `docs/ROADMAP.md`, and start Phase 1.
