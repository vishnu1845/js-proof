# Practice Lab

The hero feature. Readers don't only read code: they **run every example, edit it, and solve exercises** with tests, hints and a solution they can show and hide, on the same page as the lesson.

- **Try it:** any lesson, for example `/closures/what-is-a-closure`, or `/playground`.
- **Engine source:** `src/app/practice/` and `public/sandbox/`.
- **Proven by:** `e2e/examples.spec.ts`, `e2e/practice.spec.ts` and `e2e/sandbox.spec.ts` in Chromium, Firefox and WebKit.

## What the reader gets

### 1. Runnable examples (every ` ```js run ` block in the notes)

| Control | What it does |
| --- | --- |
| **Run** (Ctrl/⌘ + Enter) | Runs the code in the sandbox; console output appears under it, formatted like DevTools |
| **Edit** | The read-only block becomes an editor. Change anything, run again |
| **Step** | Plays the run line by line: variables, array pointers, call stack, console. Not for DOM examples |
| **Reset** | Back to the original code |
| **Open in Playground** | The full-page editor with this code |
| Footer | "Ran in Chrome 158 · V8 · 4 ms", so the reader knows which engine answered |

Before the first run, the block shows the ` ```output ` the author recorded (proven in CI), labelled "Expected output". After a run it shows what *this* browser printed.

### 2. Exercises (the Practice section at the end of each lesson)

| Kind | The reader… | Checked by |
| --- | --- | --- |
| **Predict** | reads code and types what it logs, then runs it | comparing the guess with the real console output (forgiving about spaces and quote style, strict about order and values) |
| **Write** | writes code from a starter | hidden tests |
| **Fix** | repairs broken code | hidden tests |
| **Polyfill** | rebuilds a built-in (`myMap`, `myBind`, `promiseAll`) | hidden tests with edge cases |

Every exercise card has:

- **Run** (Ctrl/⌘ + Enter): runs the code *and* the hidden tests in the same scope. Tabs: **Console** and **Tests N/M**. A failing test shows *Expected* and *Received*.
- **Hint (n/3)**: hints unlock one at a time, from a nudge to almost the answer.
- **Show solution / Hide solution**: the reference answer, read-only, with a short explanation. Showing it before solving marks the exercise "Solved with help" (honest, not punishing).
- **⇄ Compare with mine**: a unified diff of the reader's code against the solution.
- **↺ Reset**: back to the starter.
- **Status chip**: Not started · In progress · Solved · Solved with help.
- **Autosave**: the reader's code and progress are saved in `localStorage` as they type.
- After a predict reveal, the code becomes editable ("change `var` to `let` and run it again").

### 3. Playground (`/playground`)

A full-page editor with console, any example opens there, and the code is shared by URL (compressed into the `#hash` with lz-string, so nothing is stored on a server).

### 4. Practice index (planned, `/practice`)

Every exercise on the site, filterable by topic, kind, level, status and "interview classics". Plus a review queue: missed predictions come back after 1, 3 and 7 days.

## Step through ("Watch it run")

`<app-step-through [code] [mode] [call]>` shows real code running, one step at a time, forwards and backwards.

1. `practice/steps/instrument.ts` parses the code with acorn and inserts calls to `__jsp` on the same lines: before every statement, at every new round of a loop, when a function starts and when it returns. The getters it passes read the variables of that place (own ones, and the outer ones the function uses).
2. The copy runs once in the normal worker sandbox with `steps: true`. The runtime (`STEPS` in `runtime.js`) records the line, the variables as plain data, the call stack and how many console lines were printed: at most 400 steps. An endless loop still gives its first 400.
3. The component plays the recording. `arr[i]` in the code makes `i` a pointer below the array.

With `call`, the code is a function and the reader can change the input. Code with a syntax error or a `Proxy` can't be stepped, and DOM examples have no Step button. `npm run check:examples` proves that stepping never changes what an example prints.

## How the engine works

```text
lesson page ──runCode(factory, { code, tests, mode, env })──► SandboxFactory
                                                              │
                         env: 'worker' (default)              │            env: 'dom'
              new Worker('/sandbox/worker.js') ◄──────────────┴──────────► <iframe sandbox="allow-scripts allow-forms"
                     │  importScripts('runtime.js')                          src="/sandbox/frame.html">
                     ▼                                                        + loop protection (acorn)
            runtime: console capture · timer tracking · test()/expect() · run code+tests as module/script
                     │
                     └──► postMessage: log lines (streamed) … then { done, tests, error, timersLeft, ms }
```

| File | Role |
| --- | --- |
| `public/sandbox/runtime.js` | Runs **inside** the sandbox. No imports. Captures `console.*` (log, info, warn, error, table, group, count, time, assert, dir), formats values like DevTools (`[1, empty, 3]`, `Map(1) {'a' => 1}`, `-0`, `10n`, class instances, circular refs), tracks timers so "done" means really done, provides `test()`, `expect()` and `logs()`, maps error stack traces back to the reader's line. In the frame it installs an in-memory `localStorage`/`sessionStorage` (the real ones throw on an opaque origin) |
| `public/sandbox/worker.js`, `frame.html` | The two sandbox shells. Static files: cached, no `blob:` workers needed |
| `practice/runner/run-code.ts` | Host side, framework-free: starts a fresh sandbox per run, streams logs, enforces limits, terminates or removes the sandbox when done |
| `practice/runner/site-sandbox.ts` | The site's factory; lazy-loads loop protection only for DOM runs |
| `public/sandbox/runtime.js`, TEST FOCUS | Safari ignores `focus()` in a frame nobody clicked in. For the hidden tests of a UI build, the frame remembers it instead |
| `practice/runner/with-page.ts` | UI builds: puts the given HTML and CSS into the frame before the code, on the first line |
| `practice/runner/loop-protect.ts` | For the frame (it may share the page's thread): a loop that keeps the page busy for longer than the limit throws. The clock starts again for every event, so click handlers of a live preview work however old the page is. Inserts code on the same line so error line numbers stay right |
| `practice/check-prediction.ts` | Compares a predicted output with the real one, line by line |
| `practice/exercise.model.ts` | The `Exercise` and `ExerciseProgress` types |
| `scripts/check-exercises.mjs` | CI proof for every `exercises.ts` (see below) |

### Limits and modes

| Option | Default | Meaning |
| --- | --- | --- |
| `mode` | `'module'` | Strict mode, top-level `await`, `import()`. Use `'script'` for sloppy-mode lessons (`this` in a plain function, `var` on the global object) |
| `env` | `'worker'` | `'dom'` for code that needs `document`/`window` (DOM, events, storage, rendering) |
| `syncLimitMs` | 2500 | The synchronous part must finish in this time, or the worker is killed ("Is there an infinite loop?") |
| `settleMs` | 2000 | After the code runs, wait up to this long for pending timers, so `setTimeout` output is complete |
| `testTimeoutMs` | 2000 | Per test |

### Test API (inside tests)

```js
test('name in plain English', () => { /* or async () => {} */ });
expect(x).toBe(y)            // Object.is
expect(x).toEqual(y)         // deep: arrays, objects, Map, Set, Date, NaN
expect(fn).toThrow()         // also toThrow('message part'), toThrow(/regex/), toThrow(TypeError)
expect(x).toBeTruthy() · toBeFalsy() · toBeNull() · toBeUndefined() · toBeNaN()
expect(x).toBeCloseTo(0.3) · toBeGreaterThan(n) · toBeLessThan(n) · toContain(v) · toHaveLength(n) · toBeInstanceOf(C)
expect(x).not.toBe(y)        // .not works with every matcher
await expect(promise).resolves.toBe(v) · await expect(promise).rejects.toThrow('msg')
logs()                       // console lines printed so far: expect(logs()).toEqual(['0', '1'])
```

### Security

- Reader code **never** runs on the site's page. Workers have no DOM and are terminated after each run. The frame is `sandbox="allow-scripts allow-forms"` **without** `allow-same-origin`, so it has an opaque origin: no access to the site's DOM, cookies or storage (tested: reading `parent.document` throws `SecurityError`).
- Messages from the frame are accepted only when `e.source` is that frame.
- Each run uses a new worker or frame: no state leaks between runs or between exercises.

## Proving exercises (CI)

`node scripts/check-exercises.mjs [filter] [--browser=chromium|firefox|webkit|all]` bundles every `exercises.ts` with esbuild and runs it through the same runtime and runner in real browsers:

- write / fix / polyfill: the **solution passes every test**, and the **starter fails at least one** (otherwise the exercise teaches nothing).
- predict: the code logs **exactly** `output`, and typing that output is accepted.
- ids are unique, there are 1–3 hints, nothing hangs.

Run it with `npm run check:exercises`. CI runs it with `--browser=all`.

## Angular components

| Component | File | Job |
| --- | --- | --- |
| `<app-code-editor>` | `practice/editor/code-editor.ts` | CodeMirror 6 wrapper: `value` model, `readonly`, `errorLine` (red line where the code threw), `compareWith` (unified diff), `runRequested` (Ctrl/⌘ + Enter). Colors from CSS variables (`editor-theme.ts`). Only used inside `@defer`, so CodeMirror loads when an editor opens |
| `<app-run-example>` | `practice/run-example/` | A ` ```js run ` block: Shiki-highlighted code and the recorded output prerendered; Run needs no editor; Edit swaps in the editor. Compares this browser's output with the engine's ` ```output ` block ("Same as expected") |
| `<app-code-lab>` | `practice/code-lab/` | One exercise card: everything in "Exercises" above |
| `<app-practice-section>` | `practice/practice-section/` | Loads a lesson's `exercises.ts` and lists the cards. `LessonBody` wraps it in `@defer (on viewport)` |
| `<app-console-view>` | `practice/console-view/` | Log lines: levels, group indent, `console.table` as aligned text |
| `PracticeStore` | `practice/practice-store.ts` | `localStorage` progress per `topic/lesson/exercise` (`jsp-practice:` keys) |
| `RunnerService` | `practice/runner/runner-service.ts` | Wraps `runCode` + `siteSandbox()`, lazy-loads both on the first run |
| `/playground` | `pages/playground/` | Full-page editor and console, Module/Script and Worker/DOM switches, Share (`practice/share.ts`, lz-string in the `#hash`) |

Shared helpers: `engine-label.ts` ("Chrome 158 · V8"), `printed-output.ts` (log lines → the text an ` ```output ` block holds; the same rule in the page and in e2e).
