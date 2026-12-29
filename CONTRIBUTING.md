# Contributing to JSProof

Thank you for helping. JSProof has one promise: **nothing is just claimed, everything runs.** Every example, exercise and problem is proven in real browsers before it goes live.

## Fix a mistake in a lesson

The easiest way: open the lesson and use the link "Found a mistake? Edit these notes on GitHub" at the end. GitHub does the rest. If you change an example, change its `output` block, too.

## Run the project

You need Node.js 24 (see `.nvmrc`).

```bash
npm install
npm start                      # http://localhost:4200
```

## Where things are

| What | Where |
| --- | --- |
| A lesson | `src/app/topics/NN-topic/lesson/`: `notes.md` and `exercises.ts` |
| An interview question | `src/app/interview/questions/*.md` |
| A coding problem | `src/app/problems/content/*.md` |
| A UI build | `src/app/builds/content/*.md` |
| A glossary word | `src/app/glossary/glossary-terms.ts` |
| The code that runs reader code | `src/app/practice/runner/` and `public/sandbox/` |

[docs/CONTENT-GUIDE.md](docs/CONTENT-GUIDE.md) shows the format of each file, and [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) shows how the app works.

## Writing style

- Simple English and short sentences. Explain why, not only what.
- Modern JavaScript first: `let` and `const`, arrow functions, modules, `?.` and `??`.
- Few but important: 55 questions, 40 problems and 12 builds. A new one replaces a weaker one.
- For "which ES version", check [TC39's finished proposals](https://github.com/tc39/proposals/blob/main/finished-proposals.md), not a blog post.

## Prove it

```bash
npx playwright install         # once: the three test browsers
npm run format                 # Prettier
npm run lint
npm run test:ci                # unit tests
npm run check                  # every exercise, problem, build and example, in Chromium
npm run build
npm run e2e                    # every page on a small phone, in three browsers (takes a while)
```

To check only what you changed, add a filter:

```bash
npm run check:exercises -- 11-closures
npm run check:problems -- two-sum
npm run check:builds -- counter
npm run check:examples -- closures --browser=all
```

GitHub runs all of it again for every pull request, in Chromium, Firefox and WebKit.

## Ideas and bugs

[Open an issue](https://github.com/vishnu1845/js-proof/issues). For a bug, add the page and your browser.
