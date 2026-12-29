# Content guide: how to write a lesson

Every lesson has the same shape, so readers always know where they are. Simple English, short sentences, modern JavaScript first.

## The lesson page, top to bottom

1. **Header:** title, and an ES badge (`ES2015`, `ES2026`, `Web API`) only when the lesson is about a newer feature. Both come from `topic.ts`.
2. **Definition:** two paragraphs. First **one line to remember**: 30 words at most (a unit test counts them), simple words, bold key term, correct enough to say in an interview. Then 1–3 sentences that explain it. Lists, history and exceptions go to "How it works".
3. **Example:** one small, realistic ` ```js run ` block with its ` ```output `. The reader runs and edits it.
4. **How it works:** step by step, as short paragraphs, a table, or more runnable blocks. Every claim gets a block that proves it.
5. **Key points:** 4–7 bullets: rules, gotchas, old vs new, what interviewers ask.
6. **Remember:** 2–3 one-line takeaways (the lesson in one breath).
7. **Practice:** rendered from `exercises.ts`, 1–3 exercises.

## notes.md format

````md
## Definition

A **closure** is a function that remembers the variables from the place where it was created, even after the outer function has returned.

In JavaScript, every function is a closure: … (glossary links go here; don't link the lesson's own term)

## Example

```js run
function makeGreeter(greeting) {
  return (name) => `${greeting}, ${name}!`;
}
const hello = makeGreeter('Hello');
console.log(hello('Naruto'));
```

```output
Hello, Naruto!
```

## How it works

Short text, then more ` ```js run ` blocks, each followed by its ` ```output `.

## Key points

- **Each call makes new variables:** two greeters don't share `greeting`.
- Old vs new: before `let`, closures in loops needed an IIFE.

## Remember

- A function remembers where it was **created**, not where it's called.
- Closures give private state without classes.
````

### Code block rules

| Fence | Renders as | CI checks |
| --- | --- | --- |
| ` ```js run ` | Runnable, editable example (worker, module mode) | Its output equals the next ` ```output ` block, in 3 engines |
| ` ```js run script ` | Same, classic script (sloppy mode: `this`, `var` on the global object) | Same |
| ` ```js run dom ` | Same, in the sandboxed frame with a real `document` | Same |
| ` ```js run error ` | An example that throws on purpose; the output block holds the error line | The run throws with exactly that message |
| ` ```output ` | Hidden until Run; then "Expected" vs this browser's output | Must match |
| ` ```output firefox ` / ` ```output webkit ` | An engine-specific output (different error message, unsupported feature) | Must match in that engine; shown as "Firefox prints…" |
| ` ```js ` | Static, highlighted code (snippets that can't run alone, like a fragment of a class) | Nothing: use rarely |
| ` ```html ` ` ```bash ` ` ```text ` | Static code | Nothing |

- **Error messages are engine-specific.** Write the V8 message in ` ```output ` and add ` ```output firefox ` / ` ```output webkit ` blocks with theirs. CI tells you when they differ.
- **Values that change per run** (`Math.random()`, `Date.now()`, timings): don't log them raw; log a check (`console.log(typeof id === 'string')`).
- Keep examples under ~15 lines. One idea per block.

## Writing rules

- **Simple English.** "We", short words, one idea per sentence. Explain the *why*, not only the *what*.
- **Exact first, friendly second.** The definition must be correct by the spec; the explanation can be informal.
- **Modern first.** `let`/`const`, arrows, modules, `?.`, `??`. Old syntax (`var`, `arguments`, `function` constructors) only when the lesson is about it or interviewers still ask.
- **Names:** anime (Naruto, Goku, Mikasa, Luffy, Zoro, Itachi, Kakashi) or modern (Alex, Alice, Sarah). Never old-style names.
- **Money and places:** ₹ prices and Indian context are welcome (`formatINR`), but keep examples universal.
- **No `// Expected output:` comments.** The ` ```output ` block replaces them, and it is proven.
- **ES years:** only from TC39's finished-proposals table. When unsure, say "added in ES2022" only after checking.
- **Glossary:** link the first mention of a term with `[[term]]` (not in headings, code or the definition of the term itself).

## exercises.ts format

```ts
import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'make-counter',              // unique in the lesson, kebab-case
    kind: 'write',                   // predict | write | fix | polyfill
    title: 'A private counter',
    level: 'easy',                   // easy | medium | hard
    interview: true,                 // shows under "Interview classics"
    prompt: 'Write `makeCounter(start = 0)`. It returns …',
    starter: `function makeCounter(start = 0) {\n  // …\n}\n`,
    solution: `…`,
    tests: `test('starts at 0 by default', () => {\n  expect(makeCounter().value()).toBe(0);\n});`,
    hints: ['A nudge', 'A bigger nudge', 'Almost the answer'],
    explanation: 'Why the solution works, in one or two sentences.',
  },
] satisfies Exercise[];
```

The full reference is `src/app/topics/11-closures/what-is-a-closure/exercises.ts` (a predict, a write and a fix exercise).

## Exercise rules

- **1–3 per lesson.** Topics in the Interview part have more. Mix kinds across a topic: at least one write or fix per topic; predict for "how does the engine behave" lessons.
- **Prompt:** 1–3 sentences. Name the function and its inputs and outputs. Inline code in backticks.
- **Starter:** must run without throwing at the top level (so the reader sees failing tests, not a crash). Commented "try it" lines are welcome.
- **Tests:** 3–8 per exercise, named as plain-English facts ("returns 0 for an empty array"). Cover the normal case, the edge cases (empty, zero, negative, `NaN`, nested), and the trap the lesson teaches. Tests must not depend on timing.
- **Hints:** 1–3, ordered from a nudge to almost the answer. Never the full solution in hint 1.
- **Solution:** the clean, modern answer a senior would write, with at most 2–3 short comments. No clever one-liners that hide the idea.
- **Explanation:** 1–2 sentences: why it works, or what the trap was.
- **Predict:** `output` is one string per console line, exactly as the runtime prints it (strings unquoted at top level, `[1, 2]`, `{a: 1}`, `Map(1) {'a' => 1}`). Run it once to copy the real output; CI proves it in three engines.
- **The checker is the definition of done:** `npm run check:exercises -- <topic> --browser=all` must be green.

## Interview questions (`src/app/interview/questions/<slug>.md`)

Exactly 55. To add one, replace a weaker one. Register it in `question-list.ts` and `question-content.ts`.

| Heading | What it holds |
| --- | --- |
| `## Remember` | One line to learn by heart: 25 words at most |
| `## Answer` | What to say after that line. It goes on, it doesn't repeat it: together 85 words at most (a unit test counts them) |
| `## Add this` | Two points that lift the answer above the others |
| `## Proof` | One ` ```js run ` with its ` ```output ` |
| `## Trap` | The common wrong answer, and what to say instead |
| `## Follow-ups` | At least two `### question`s with a short answer |

## Problems (`src/app/problems/content/<slug>.md`)

Exactly 40. Each teaches a pattern or is asked all the time. Register it in `problem-list.ts` and `problem-content.ts`; the reference is `two-sum.md`.

| Heading | What it holds |
| --- | --- |
| `## Problem` | The task in 1–3 sentences |
| `## Examples` | One per line: ``- `call` → `result`: why``. Proven against every approach |
| `## Usage` | js track: a ` ```js ` block that shows the helper in use |
| `## Ask first` | What to ask the interviewer, with the answer for this version |
| `## Hints` | 2–3, numbered, from a nudge to almost the answer |
| `## Starter`, `## Tests` | ` ```js ` blocks. The starter must run and fail |
| `## Approach: Name` | First line `Time O(n), space O(1)`, then the idea, then the code. From simple to best; the last one is the solution the site shows. ` ```js partial ` for one that doesn't pass everything |
| `## Watch` | What the player shows: one call (logic) or a few lines (js). Small input: at most 400 steps |
| `## Remember` | The clue in the question and the idea it points to |
| `## Mistakes`, `## Follow-ups` | As people really make them, and as interviewers really ask |

`npm run check:problems` must be green.

## Builds (`src/app/builds/content/<slug>.md`)

Exactly 12, in learning order. Each is a small interface that interviews really ask for. Register it in `build-list.ts` and `build-content.ts`; the reference is `counter.md`.

| Heading | What it holds |
| --- | --- |
| `## Task` | The function to write, in 1–3 sentences. It gets a `root`, so two of them can live on one page |
| `## Rules` | A list of everything the hidden tests check, and nothing they don't |
| `## Ask first` | What to ask the interviewer, with the answer for this version |
| `## HTML`, `## CSS` | Given to the reader. The CSS is small; a base style comes from `with-page.ts` |
| `## Hints` | 2–4, numbered, from a nudge to almost the answer |
| `## Starter`, `## Tests`, `## Solution` | ` ```js ` blocks. Starter and solution end with the call that starts the interface. A test begins with a clean page: `document.body.innerHTML = pageHtml`. Test what a user does and sees, not how the code is written |
| `## Why` | Why the solution looks like this |
| `## Remember`, `## Mistakes`, `## Follow-ups` | As for problems |

`npm run check:builds` must be green.
