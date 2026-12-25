# JSProof: guide for Claude

JSProof is a JavaScript learning site by Vishnu (sibling of NgMastery, his Angular 22 site). **Read this file first**, then `docs/VISION.md` (why and what), `docs/ARCHITECTURE.md` (how the code works), `docs/PRACTICE-LAB.md` (the hero feature), `docs/CONTENT-GUIDE.md` (how to write a lesson and its exercises) and `docs/ROADMAP.md` (status and plan). The syllabus is `docs/SYLLABUS.md`, generated from `syllabus/syllabus.mjs`.

**One line:** every example runs live in the reader's browser and can be watched step by step, every lesson ends with practice, and 50 questions plus 40 problems get the reader through a JavaScript interview.

## Status

**Version 1.0.0, complete (25 Dec 2026).** All 52 topics are written: 395 lessons, 657 exercises, 99 glossary terms. `/interview` has 50 questions, `/problems` has 40 problems, and the step-through player works on examples, solutions and in the `/playground`. Everything is proven in Chromium, Firefox and WebKit by the GitHub check. Topic 11 is the reference topic. **Live since 25 Dec 2026: https://js-proof.pages.dev** (Cloudflare Pages builds every push to `main`). **Next: improve what readers report** (`docs/ROADMAP.md`).

## Working with Vishnu

- Replies are casual and brief. He often writes "bro", "dude", Hinglish. Lessons, notes and exercises are always in **simple English**.
- **Never commit or push.** Vishnu does every git commit and push himself. When work is done and every check is green, stop and tell him it's ready, with a one-line suggested commit message.
- **"next"** means: take the next open item in `docs/ROADMAP.md`, end to end, then reply in 4–6 short lines. For a new lesson, follow the checklist below.
- Code: the simplest, cleanest approach; section comments as `// SECTION NAME` (no `// ===== =====` banners). No line without a reason.
- **Names in examples:** classic anime names (Naruto, Goku, Mikasa, Sasuke, Itachi, Kakashi, Luffy, Zoro) or classic modern names (Alex, Alice, Sarah). Never old-style names, and not his own name.
- In public text about him (README, About page) he is a **"Software Developer"**, not "Angular developer".

## Definition of done for a new topic or lesson

1. **Read the outline** in the topic's `topic.ts` (generated from `syllabus/syllabus.mjs`). Keep its slugs and order; if a lesson should change, change `syllabus.mjs` and regenerate (`node scripts/gen-syllabus.mjs --app`).
2. **Check every fact against a primary source:** MDN, the ECMAScript spec (tc39.es/ecma262), TC39's finished-proposals list for ES years. Never trust memory or blog posts for "which ES year" or "which browsers". Then **run it**: every claim in the notes must be shown by a runnable example.
3. **Build each lesson** in `src/app/topics/NN-topic/<slug>/`:
   - `notes.md` (format in `docs/CONTENT-GUIDE.md`): definition, runnable examples (` ```js run ` with an ` ```output ` block under each), how it works, key points, remember.
   - `exercises.ts`: 1–3 exercises (`Exercise[]` from `@practice/exercise.model`); the reference is `11-closures/what-is-a-closure/exercises.ts`.
   - A custom `demo` component only when a code block can't show it (an animation of the event loop, a DOM sandbox).
   - Register the lesson in `lessons.ts` and add `{ slug, title, es }` to `topic.ts` → `lessons`.
   - `es` only when the lesson is about a newer feature (it's the version that brought it). Not on "What a closure is".
   - If an interview question fits the topic, add the lesson to its `lessons` in `src/app/interview/question-list.ts`.
4. **Glossary:** new terms in `src/app/glossary/glossary-terms.ts` (A–Z), link first mentions with `[[term]]`, run the link script (same workflow as NgMastery).
5. **Prove it, in this order, all green:** `npm run format`, `npm run lint`, `npm run test:ci`, `npm run check:exercises` (every solution passes, every starter fails, every predicted output matches, in Chromium, Firefox and WebKit), `npm run check:examples` (every ` ```js run ` prints its ` ```output `, also while stepping), `npm run build`, `npm run e2e` (every page at 360px, no console errors, every ` ```js run ` block prints its ` ```output `).
6. **Docs:** update the counters in `docs/ROADMAP.md` and the Status line above.
7. **Notion** (if the connector is available): fill the topic's page under "JavaScript" (format below).
8. **Stop.** Reply in 4–6 short lines: what's ready, the surprising facts the runs showed, any engine differences, the suggested commit message, what's next.

## Commands

```bash
npm start                                    # dev server on :4200
npm run build                                # production build, every route prerendered (static site)
npm run check:exercises -- 11-closures       # prove one topic's exercises (add --browser=all for 3 engines)
npm run check:problems -- two-sum            # prove a problem: every solution, example, starter and "Watch it run"
npm run check:examples -- closures           # prove runnable examples (lessons and interview), also while stepping
node scripts/gen-syllabus.mjs --app          # regenerate topic.ts outlines from syllabus/syllabus.mjs
```

## Rules that keep the site honest

- **The browser is the source of truth.** If a run disagrees with MDN or with what you expected, the run wins; find out why and say it in the notes.
- **Every ES-year claim** matches TC39's finished-proposals table. ES2026 = upsert (`Map.prototype.getOrInsert`), `Iterator.concat`, JSON.parse source text, Uint8Array Base64/hex, `Array.fromAsync`, `Error.isError`, `Math.sumPrecise`. Temporal and `using` are **ES2027**.
- **Engine differences are content, not bugs.** When Firefox or Safari prints a different error message or doesn't support a feature yet, record it (` ```output firefox `) and show it on the page.
- **Few but important.** 50 questions and 40 problems is the promise. To add one, replace a weaker one.
- **The sandbox is the only place reader code runs.** Never `eval` reader code on the site's page; never add `allow-same-origin` to the frame.

## Notion page format

Each topic has a page under Vishnu's "JavaScript" page (https://app.notion.com/p/43bb4674b643813e9cadda574ee6f0f9), named like `11 · Scope Chain & Closures`. It starts with the lesson checklist (from the syllabus). When the topic is built, replace the content with:

1. The checklist, every item ticked (`- [x]`).
2. `---`, then per lesson: `## 1️⃣ Title`, a blue callout `<callout icon="📌" color="blue_bg">` with the definition, a short code block with its output, a key-points list, and one green callout `<callout icon="🧪" color="green_bg">` naming the lesson's exercises.
3. `## ⚡ Rapid-fire`: 10–15 bullets, `- <b>question?</b> → short answer`.

## Lessons learned

- **Inlining a big bundle into one HTML file:** escape `<script`, `</script` and `<!--` as `\x3C…`. A `<!--` inside a regex in a library (acorn has one) plus a `<script` string puts the HTML parser in "script data double escaped" state and the page silently never runs.
- **The sandbox frame has an opaque origin**, so the real `localStorage` throws `SecurityError` there. The runtime installs an in-memory Storage in the frame; storage lessons run with `env: 'dom'`.
- **Only Chromium is available in Claude's cloud workspace** (its firewall blocks Playwright's Firefox and WebKit downloads). Run three-engine checks on Vishnu's PC or in CI. The first three-engine run (19 Dec 2026, Windows) passed: the closures exercises and every page, in Chromium, Firefox and WebKit.
- **Generated files must already be Prettier-clean.** `gen-syllabus.mjs` writes `topic.ts` with one space before `//` and double quotes around titles with an apostrophe, so regenerating never breaks `format:check`.
- **Unit tests can't use `node:fs`**: the Angular Vitest runner bundles specs for a browser-like environment. To check files by name, use a dynamic import with a template literal (`import(\`./${folder}/topic.ts\`)`): esbuild bundles every match, and a wrong name fails the test.
- **Static hosts need a top-level `404.html`.** Without one, Cloudflare Pages treats the site as a single-page app and answers every unknown URL with the home page. `postbuild` puts the prerendered `/404` page there; `scripts/serve-static.mjs` serves the build the same way for e2e.
- **e2e: assert results, not "done" labels.** A run's "· 4 ms" label from the previous run can still be on screen for a moment after the next Run is pressed. Clear the old result when a run starts, and in tests wait for the exact output with an auto-retrying `expect(...).toHaveText([...])`.
- **Error messages differ by engine, line numbers don't.** For ` ```js run error ` blocks write the V8 text in ` ```output ` and add ` ```output webkit ` (Safari says `Can't find variable: x` where V8 and Firefox say `x is not defined`). The runtime maps the line to the reader's code in all three engines.
- **Don't run Prettier on `angular.json`**: `format:check` doesn't cover it, and Prettier rewrites the whole file. Edit it by hand.
- **WebKit fires a frame's `error` event again** for an error the sandbox loader already reported. `runtime.js` skips that one repeat, so the error prints once in every engine.
- **Don't build while e2e runs.** `npm run build` rewrites `dist/`, which the e2e server is serving.
- **A DOM sandbox frame can fail to start** (seen once in Firefox: the frame never loaded its runtime). The frame now posts `ready`, the site waits for it with a 5 s limit and one fresh retry, and every failure ends as a console message. A Run button must never wait forever.
- **When Firefox fails only in the full e2e run, test it alone before blaming the app.** `D:\dark\jsp-diag.mjs` runs every example of a lesson in Firefox, one browser at a time, and logs the time of each run. For Topic 11 that was about 250 runs, all correct, so the failures were Firefox stalling under parallel test load. Example pages now get 30 s per example.
- **Don't run Prettier on `public/sandbox/`** either: `format:check` doesn't cover it, and Prettier rewrites the whole runtime. Edit those files by hand.
- **The sandbox must behave like the real browser APIs it wraps.** Its `setTimeout` once called callbacks with `this = undefined`; the real one passes the global object (HTML spec). Fixed in Topic 12, with an e2e test. When a lesson leans on an API detail, check the wrapper too. `npm run e2e` serves `dist/`, so rebuild after changing `public/sandbox/`.
- **`check:exercises` also runs each starter and needs it to finish.** A naive starter must stay fast (e.g. test `fib(30)`, not `fib(50)`).
- **Snow and confetti:** `core/effects/effects-store.ts` decides when, `layout/effects/effects.ts` draws both on one canvas. Snow starts by itself only on the home page from 1 December to 15 January, never for readers who ask for less motion. Keep it off lessons by default.
- **Code colors are in the prerendered HTML** (`injectHighlighted()` in `core/content/code-highlighter.ts`, `[appHtml]`). The browser loads Shiki only for new code (an edit, an in-app navigation). Markdown and code are written with `writeHtml()` (`shared/html/html.ts`), not `[innerHTML]`: that paints prerendered text a second time, which made phones slow.
- **Pages are `about.html`, not `about/index.html`** (`scripts/clean-urls.mjs`, the last postbuild step), so Cloudflare serves `/about` without a redirect.
- **No URL may start with `/functions/`.** Cloudflare Pages reserves that folder for its own server code and silently leaves it out, so topic 09 was a 404 on launch day. Its slug is `function-basics` now, and `clean-urls.mjs` stops a build that brings the folder back. After a deploy, open every URL of the live sitemap once.
- **Punctuation after `</a>`, `</strong>` or `</code>` in a template** ends up on its own line (Prettier) and shows as "word ,". Reword so the tag isn't followed by a comma or a full stop.
- **`public/share.png` (1200×630) is the LinkedIn/WhatsApp preview.** It shows "52 topics · 657 exercises": make a new one if those change.
- **WebKit surprises (24 Dec 2026):** `return f()` in strict code is a proper tail call, so an endless recursion never overflows (write `1 + f()`); `response.json()` rejects with an error that only has the *name* `SyntaxError`; `import(url, { with: { type: 'json' } })` ran a JavaScript `data:` URL.
- **`link-terms.py` matches plain English too** ("currency symbols" → the `symbol` term). Read the dry run and unlink wrong matches before committing.
- **Event-loop examples:** only assert orders the specs guarantee. Never compare a timer with a message, an event or `requestAnimationFrame` (different task sources), and remember `scheduler.yield()` resumes ahead of other tasks. `requestAnimationFrame` doesn't run in the hidden sandbox frame, so show it as static code.
- **Spec notation like `[[Prototype]]` is fine inside backticks:** the renderer, the glossary link check and the meta description all leave code spans alone. Outside backticks, `[[x]]` is always a glossary link.
- **Stepping runs an instrumented copy of the code** (`practice/steps/instrument.ts`). It must never change what the code does: `check:examples` compares both runs on every example. It reads variables while the code runs, so code with a `Proxy` can't be stepped (its traps would fire).
- **Hidden tests of a problem run inside a `{ }` block**, so the reader can use names like `wait` or `numbers` too.
- **"Topic 26" in the notes becomes a link** with the topic's title as tooltip (`core/content/notes.ts`). Check the number: seven were wrong before 22 Dec 2026.
