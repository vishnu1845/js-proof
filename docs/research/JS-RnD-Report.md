# JavaScript learning site: R&D report and owner’s plan

Dec 18, 2026 · @luxtenebris

## TL;DR

**Build the JavaScript site that proves every claim by running it in the reader’s own browser, then turns each lesson into interview practice.** No major JavaScript resource does both. MDN is the reference, javascript.info is the tutorial, Lydia Hallie owns the visual explainers, and GreatFrontEnd and BFE.dev own paid interview drills. Nobody combines measured proof, a real engine visualizer and free interview practice in one place.

The timing suits this. AI tutors now answer the easy “how do I…” questions, so plain written tutorials are losing readers. What AI can’t give a learner is proof they can run, a picture of the engine as it works, and a record of what they’ve mastered. Those three things are this project.

**One-line pitch:** *JavaScript, proven. Every concept runs live in your browser, shows you what the engine did, and ends with the answer to say in an interview.*

Three decisions to make before we start:

1. **The name.** Don’t use “JS Mastery”: JavaScript Mastery is a YouTube brand with about 1.3M subscribers. My pick is **JSProof**.
2. **Reuse NgMastery’s shell, but switch the source of truth.** Facts get checked against the ECMAScript spec and the browser running the page, not against Angular source.
3. **Launch with 7 “hero” topics** finished to a very high standard, not all 45 at once. Execution context, closures, `this`, coercion, prototypes, the event loop and promises are where interviews and LinkedIn attention both are.

## MDN deep-dive

**MDN is the best reference on the web, but it is written for people who already understand the model.** We should match its accuracy and fill the gap it leaves for learners.

**How it is built** ([JavaScript landing page](https://developer.mozilla.org/en-US/docs/Web/JavaScript)):

- Three layers: beginner tutorials, guides (fundamental, intermediate, advanced), and the reference.
- The reference covers standard objects, operators, statements, functions, classes, regex and an error list of about 130 messages.
- The intermediate guides include closures, equality and sameness, and enumerability. The advanced guides cover the prototype chain, memory management, and agents.
- The learning path is the MDN Curriculum, which links to Scrimba as its paid video partner ([curriculum](https://developer.mozilla.org/en-US/curriculum/)).

**Anatomy of a reference page** ([Array.prototype.map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map)):

| Part | What MDN does | What we take from it |
| --- | --- | --- |
| Baseline badge | “Widely available, since July 2015” plus a link to the compat table | Show a Baseline badge on every lesson, from the same open data |
| Try it | A short snippet with the expected output written in a comment | Run it for real and show the measured output, not a comment |
| Syntax, parameters, return value | Precise and complete | Keep it short, then link to MDN for the full detail |
| Examples | Eight titled examples, including traps like `map(parseInt)` and sparse arrays | Turn each trap into a “predict the output” card |
| Specifications | A link to the exact spec section | Link to the spec section on every lesson |
| See also | Polyfills, related methods | Link to related lessons and a “write the polyfill” exercise |

**Where it leaves learners** (the [event loop page](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop) shows this well):

- The page says it assumes you already know execution models from languages like C and Java.
- It has one static diagram and no interactive or step-by-step view.
- Tasks vs microtasks gets a single sentence. Nothing compares `setTimeout` with promise callbacks, which is the classic interview question.
- The error reference is one flat list, and the index doesn’t say which engine prints which message.

**What we copy:** spec links, Baseline badges, “Edit on GitHub”, and precise wording.

**What we beat:** a picture of the engine as it runs, measured output, worked ordering puzzles, error messages per engine, and an interview answer on every page.

## The landscape

**Each leader wins at exactly one thing, and none of them proves what it says by running it.** Star counts are GitHub stars from the linked pages.

| Resource | What it wins at | Where it stops |
| --- | --- | --- |
| [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript) | Accuracy, spec links, compat data, about 130 error pages | Assumes prior knowledge; static diagrams; no practice |
| [javascript.info](https://javascript.info) | The best written tutorial: 3 parts (language, browser, extra articles), tasks, 15 translations | Text and static code; nothing measured; no interview layer |
| [33-js-concepts](https://www.star-history.com/leonardomso/33-js-concepts) (66.3k stars) | A famous checklist of the concepts every developer should know | A list of links to other people’s articles, not lessons |
| [javascript-questions](https://www.star-history.com/lydiahallie/javascript-questions/) (65.3k stars) | “What’s the output?” quiz questions with explanations | One long README; no runner, no visuals, no progress |
| [Lydia Hallie, JavaScript Visualized](https://dev.to/lydiahallie/javascript-visualized-event-loop-3dif) | Animated explainers that made the event loop click for many people | Hand-made animations (exported from Keynote), so you can’t change the code and watch it again |
| Event loop visualizers ([JSV9000](https://www.github.com/Hopding/js-visualizer-9000-client), Loupe and many new ones on Product Hunt) | Step-through call stack and queues | A crowded space; [one tool’s own docs](https://www.pkgstats.com/pkg:event-loop-visualizer) note that they only run toy snippets; every one is standalone, with no lesson around it |
| [roadmap.sh](https://roadmap.sh/javascript) (373k stars) | Shows the path and tracks progress through it | Sends you elsewhere for the actual learning |
| [GreatFrontEnd](https://www.greatfrontend.com/interviews/pricing) | 500+ interview questions, polyfills, in-browser tests, front-end system design | Paid (lifetime plan from $180); a drill bank, not a way to learn the concepts |
| [BFE.dev](https://bigfrontend.dev/problem) | Free coding problems: curry, debounce, `Promise.all`, `JSON.stringify` | Problems only; little teaching |
| [Josh Comeau](https://courses.joshwcomeau.com/joy-for-js) | The gold standard for interactive widgets you poke at to build a mental model | Paid courses that take years to make; mostly CSS and React |

**Lessons from the winners:**

- **Free and open wins stars.** All three repos in the table with 65k+ stars are free, and the two concept repos grew through community translations.
- **“What’s the output?” is the most shareable format** in JavaScript education. Lydia’s repo proves it.
- **Visuals are what people remember.** The event loop gets explained with animation every time, and nobody has wired that animation to real execution inside a full curriculum.
- **Interview prep is where people pay.** GreatFrontEnd charges for exactly the layer NgMastery already gives away free.

## Market reality in 2026

**AI now answers the simple questions, so a site wins on what a chat can’t give: proof you can run, the engine made visible, and practice that remembers you.**

**AI changed how developers learn:**

- Stack Overflow questions dropped nearly 80% in one year ([DevClass, Jan 2026](https://devclass.com/ai-ml/2026/01/05/dramatic-drop-in-stack-overflow-questions-as-devs-look-elsewhere-for-help/4079575)). Its own team says chatbots now cover what people used to come there for ([LeadDev](https://leaddev.com/software-quality/the-end-of-stack-overflow-as-you-know-it)).
- Josh Comeau’s third course is on track for about a third of his usual launch sales. He names AI as the biggest reason, as both job worry and LLMs acting as tutors, and says other course makers report revenue down 50% or more ([Simon Willison’s notes, July 2026](https://feeds.simonwillison.net/tags/josh-comeau/)).
- **What this means for us:** never compete with a chatbot on explanations alone. Compete on things that need a real page: running code, measured results, visuals of the engine, and tracked progress. Being free and open source also helps, because learners stop paying first.

**What JavaScript developers say is hard** ([State of JS 2025](https://2025.stateofjs.com/en-US/features/), 13,002 responses, published Feb 2026):

- The top language pain points are static typing, cognitive overload and date/time handling.
- Most respondents say they can’t keep up with new features. A “What’s new, proven in your browser” track fills that gap directly.

**What the language just added** (TC39’s [finished proposals](https://github.com/tc39/proposals/blob/main/finished-proposals.md)):

- **ES2026** (approved June 30, 2026) has 7 features: Upsert (`Map.getOrInsert`), JSON.parse source text access, Iterator Sequencing, Uint8Array to/from Base64, `Math.sumPrecise`, `Error.isError`, `Array.fromAsync`.
- **ES2027** will include **Temporal** and **Explicit Resource Management** (`using`). Many blogs wrongly list them as ES2026, so getting this right is an easy credibility win.
- **Measured in my workspace:** Node 22.23 has none of the ES2026 features above. The same code gives different results in different runtimes, so every lesson must say which engine produced its output.

**What interviews still ask:** the same core keeps coming up. Scope and hoisting, closures, `this`, the event loop with promises, prototypes, coercion, debounce and throttle, and polyfills ([Hyring](https://hyring.com/jobseeker-toolkit/interview-questions/technical/javascript), [Masai](https://www.masaischool.com/blog/javascript-interview-questions-2027/), [BFE.dev](https://bigfrontend.dev/problem)). Output-prediction puzzles like `[10, 10, 10].map(parseInt)` are a staple.

**What works on LinkedIn now:**

- Ranking rewards depth: dwell time, saves, thoughtful comments ([Sendible](https://www.sendible.com/insights/linkedin-algorithm?hs_amp=true), [Hootsuite](https://blog.hootsuite.com/how-the-linkedin-algorithm-works-hacks/amp/)).
- Document (PDF carousel) posts and short native video lead on engagement ([Dataslayer](https://dataslayer.ai/blog/linkedin-algorithm-february-2026-whats-working-now)). Carousels padded with filler are punished, while dense ones still do well ([DEV](https://dev.to/synergistdigitalmedia/linkedins-algorithm-in-2025-why-engagement-pods-are-dead-and-what-works-now-1f6h)).
- Posts with an external link get less reach, so the link goes in the first comment. Questions and polls bring comments, which are among the strongest signals.
- **What this means for us:** every lesson should produce its own native LinkedIn post. That could be a “What’s the output?” puzzle, a 30-second screen capture of the visualizer, or a dense one-page cheat sheet.

## The gaps nobody fills

**Six gaps, and NgMastery already has working machinery for four of them (1, 3, 4 and 6): measured cases, the error index, interview practice, and “Checked on version” notes.**

1. **Proof instead of claims.** Every tutorial writes `// Expected output: …` in a comment. None runs the code in the reader’s engine and shows what came back, or tests in CI that the page still tells the truth.
2. **A visualizer that’s part of the lessons.** Event loop visualizers sit alone and run toy snippets. None is wired into a curriculum, with each lesson’s own code ready to step through.
3. **Engine honesty.** Error messages and new features differ across V8 (Chrome, Node), SpiderMonkey (Firefox) and JavaScriptCore (Safari). MDN’s error index doesn’t say which engine prints what. A lesson that says “your browser printed this; Firefox prints that” is new.
4. **Concepts and interview practice in one place.** You learn on javascript.info and drill on GreatFrontEnd or BFE.dev. Nothing joins learning a concept, saying its answer, predicting outputs and writing the polyfill.
5. **Remembering what you learnt.** No free JavaScript site schedules reviews of what you got wrong. Spaced repetition on output puzzles and interview cards is cheap to build and keeps people coming back.
6. **Up to date and correct about it.** Blogs still mix up ES2026 and ES2027. A “What’s new” track that checks support live in your browser and uses Baseline data is something nobody else does.

## Positioning and name

**Position: the only JavaScript resource that proves every claim live and turns it into interview practice, free and open source.**

The four promises from NgMastery carry over, with one change for JavaScript:

| Promise | NgMastery (Angular) | The JavaScript site |
| --- | --- | --- |
| Simple English | Definition, code, key points | The same |
| Proof, not claims | Demo measures Angular’s behaviour | Each case runs in *your* engine and shows its name and version |
| Interview ready | “Say it like this” | The same, plus output puzzles and polyfills to write |
| Verified | Checked against Angular source and compiler | Checked against the ECMAScript spec, run in Chromium, Firefox and WebKit in CI, with Baseline data per feature |

**Name options** (check the domain, GitHub org and npm name before deciding):

| Name | Why it works | Risk |
| --- | --- | --- |
| **JSProof** (my pick) | Says the difference in one word; “JavaScript, proven.” works as a tagline; short handle | None found in a quick search |
| JS Unboxed | Fits “look inside the engine”; friendly | Sounds like a newsletter; doesn’t say proof |
| EngineRoom JS | Fits the visualizer story | Longer; sounds like an engine-internals site only |
| JS Mastery / JsMastery | Matches NgMastery | **Don’t use it:** JavaScript Mastery is Adrian Hajdin’s brand, with about [1.3M YouTube subscribers](https://developereducators.com/channel/javascriptmastery/) |

**Brand link to NgMastery:** keep the same design system and author. Cross-link the two (“Learn Angular next: NgMastery”) so each site sends readers to the other.

## Signature features

**Two features make the site worth sharing: the Engine X-ray and “predict, then prove”.** The rest is NgMastery machinery used again, plus small features that bring people back and get them posting.

**1. Engine X-ray (the hero feature).** Each lesson’s own code runs for real in a sandboxed iframe. We use Acorn to parse it and add tracing hooks that record every function call and return, scope and closure values, `this`, and every task and microtask queued. The reader then steps through that recording frame by frame. It differs from other visualizers in two ways. It records real execution instead of simulating it, and it lives inside the lesson, so the code you read is the code you step through.

**2. Predict, then prove.** Before a case runs, the reader picks or types what they expect. Then it runs in their engine and shows guess against result. Accuracy is tracked per topic. Every wrong guess goes into the review queue, and every puzzle can be shared as a card.

| Feature | What the reader gets | Built from | Ships |
| --- | --- | --- | --- |
| Engine X-ray | Step through the real call stack, scopes, closures and queues of each lesson’s code | New (Acorn tracing + replay UI) | Launch |
| Predict, then prove | Guess the output, run it, see the truth, keep a score | New, on top of `CaseList` | Launch |
| Live proof cases | Every “Measured” case runs in your browser and shows the engine name and version | `CaseList` | Launch |
| Say it like this + /interview | A spoken answer per lesson, “knew it / revise” marks, voice recording | NgMastery as is | Launch |
| Error index per engine | Each error’s exact message in V8, SpiderMonkey and JavaScriptCore, plus broken and fixed code | NgMastery error index, captured by Playwright in 3 browsers | Launch |
| Baseline badge + “works here?” | Each feature’s Baseline status and a live check of your own browser | `web-features` data + feature detection | Launch |
| Share as post | One click makes a LinkedIn-ready image of a puzzle or result, with the text and link ready to copy | New (prerendered OG images) | Launch |
| Polyfill gym | Write `map`, `bind`, `Promise.all`, debounce or curry in the browser; hidden tests run in a worker | New | Next |
| Review queue | Missed puzzles and “revise” cards come back on a spaced schedule; “6 cards due today” | New, stored in the browser | Next |
| Edit and re-run | Change any snippet and run it again, with Engine X-ray on | New | Next |
| What’s new track | ES2024 to ES2027, each feature checked live in your browser | New lessons + feature detection | Next |
| Cheat sheet per topic | One printable page per topic that also works as a LinkedIn document post | Notes, already structured | Next |
| AI-readable site | `llms.txt` and clean markdown per lesson, so AI answers quote and link the site | Build script | Later |
| Translations | Hindi first, then community languages | Content split from code | Later |

**Not building:** user accounts, a backend database, paid tiers, or an AI chat tutor. They would make a free, static, fast site heavier, and they compete with what chatbots already do.

## Lesson anatomy

**Every lesson follows the same nine-part page, top to bottom.** It’s NgMastery’s format plus three JavaScript-only parts: predict first, the X-ray, and the engine strip.

1. **Header strip:** the title, a Baseline badge, a spec section link, and “Checked on: Chrome 14x, Firefox 14x, Safari 2x” from the last CI run.
2. **Predict first:** one short puzzle shown *before* the explanation, so the reader commits to a guess (“What does this log?”).
3. **Definition:** two or three sentences in simple English, with key terms bolded and glossary links.
4. **Live proof:** the measured cases (`CaseList`). Each one runs in the reader’s engine and shows the result next to the engine’s name.
5. **Engine X-ray:** the same code, stepped through one frame at a time (call stack, scopes, queues). It’s switched on for lessons where the model matters, like the event loop, closures and `this`.
6. **Key points:** a “Measured” table, the gotchas, and the old way vs the new way.
7. **Engine differences** (when any exist): what V8, SpiderMonkey and JavaScriptCore each print or do, captured in CI.
8. **Practice:** two or three more output puzzles, plus a polyfill to write where it fits (`map`, `bind`, `Promise.all`).
9. **Say it like this:** the 35–55 word interview answer, with record and replay, then “Share this puzzle” and links to the next lesson.

The word limit for “Say it like this” should match NgMastery’s unit test (35–55 words). NgMastery’s ROADMAP still says 80–90, so fix that line in both repos.

## Syllabus draft

**45 topics in 10 parts, in learning order, with 7 hero topics finished first for launch.** The last column maps each topic to a folder in your `D:\Code\Javascript` repo, so your existing code is the first draft of each demo. Topics marked **(hero)** are the launch set.

| # | Topic | Part | From your JS repo |
| --- | --- | --- | --- |
| 01 | How JavaScript runs: engines, runtimes, the spec, Baseline | Foundations | 1\_Intro |
| 02 | Values and types: primitives, `typeof`, `null` vs `undefined`, Symbol, BigInt | Foundations | 9\_Primitive |
| 03 | Variables and scope: `var`/`let`/`const`, block scope, hoisting, TDZ | Foundations | 2\_Variables |
| 04 | **(hero)** Operators and coercion: `==` vs `===`, `Object.is`, truthiness, ToPrimitive | Foundations | 3\_Operators |
| 05 | Control flow and loops: `for…of` vs `for…in`, labels, guard clauses | Foundations | 4\_cStatements |
| 06 | Numbers: IEEE 754, `0.1 + 0.2`, `Math.sumPrecise`, BigInt | Foundations | 9\_Primitive |
| 07 | Functions: declarations, expressions, arrows, default and rest parameters | Functions | 5\_Function |
| 08 | **(hero)** Execution context and the call stack | Functions | 26\_ExecutionContext |
| 09 | **(hero)** Closures | Functions | 16\_CoreConcepts |
| 10 | **(hero)** `this` in every context | Functions | 16\_CoreConcepts |
| 11 | `call`, `apply`, `bind` | Functions | 17\_CallBindApply |
| 12 | Functional patterns: pure functions, currying, composition, memoize | Functions | 15\_FunConcepts |
| 13 | Objects: references, shallow vs deep copy, `structuredClone` | Objects | 10\_NonPrimitive |
| 14 | Property descriptors, getters and setters, freezing | Objects | 10\_NonPrimitive |
| 15 | **(hero)** Prototypes and the prototype chain | Objects | 17\_OOPs |
| 16 | Classes: private `#` fields, static, inheritance, `super` | Objects | 22\_OOPs |
| 17 | Proxy and Reflect | Objects | 14\_ES6 |
| 18 | Arrays: mutating vs copying methods, `toSorted`, sparse arrays | Data | 10\_NonPrimitive |
| 19 | Strings and Unicode | Data | 9\_Primitive |
| 20 | Map, Set, WeakMap, WeakRef, `getOrInsert` | Data | 14\_ES6 |
| 21 | Iterators, generators and iterator helpers | Data | 14\_ES6 |
| 22 | JSON: `stringify` and `parse` edge cases, source text access | Data | 10\_NonPrimitive |
| 23 | Dates, and Temporal (ES2027) | Data | 11\_Dates |
| 24 | Regular expressions | Data | 12\_RegularExpressions |
| 25 | **(hero)** The event loop: tasks, microtasks, rendering | Async | 13\_Async |
| 26 | Callbacks and timers | Async | 13\_Async |
| 27 | **(hero)** Promises and the combinators | Async | 13\_Async |
| 28 | `async`/`await` | Async | 13\_Async |
| 29 | `fetch`, `AbortController`, retries and timeouts | Async | 13\_Async |
| 30 | Async iteration, `Array.fromAsync`, streams | Async | 13\_Async |
| 31 | Modules: ESM vs CommonJS, dynamic `import()`, top-level `await` | Modules | 14\_ES6 |
| 32 | Strict mode, and `using` for resource management (ES2027) | Modules | (new) |
| 33 | The DOM: selecting, creating, reflow | Browser | 6\_Dom |
| 34 | Events: bubbling, capture, delegation, passive listeners | Browser | 6\_Dom |
| 35 | Storage: localStorage, sessionStorage, cookies, IndexedDB | Browser | 7\_Storage |
| 36 | Observers and workers | Browser | (new) |
| 37 | Errors: types, `cause`, `Error.isError`, `AggregateError`, debugging | Reliability | 18\_Errors |
| 38 | Memory and garbage collection: leaks and how to find them | Reliability | 19\_Memory |
| 39 | Performance: debounce, throttle, `requestAnimationFrame`, long tasks | Reliability | 6\_Dom |
| 40 | Security: XSS, `eval`, prototype pollution | Reliability | (new) |
| 41 | What’s new: ES2020 to ES2027, checked live in your browser | Modern JS | 14\_ES6 |
| 42 | Output puzzles: the classics, explained by Engine X-ray | Interview | 20\_Fun |
| 43 | Polyfills: `map`, `reduce`, `bind`, `Promise.all`, `flat` | Interview | 25\_Practice |
| 44 | Machine coding: event emitter, deep clone, LRU cache, retry | Interview | 23\_Logical, 25\_Practice |
| 45 | Design patterns in JavaScript | Interview | 22\_OOPs |

The split is close to javascript.info’s (language first, then the browser), so learners who know that site feel at home. It also follows the interview topics from the market section. Before anything is built, every outline gets checked against the spec, as NgMastery’s outlines were checked against Angular.

## Tech plan

**Build it in Angular 22 on NgMastery’s shell. Most of the platform already exists; the new work is the sandbox, the X-ray and testing in three engines.** Building a JavaScript site in Angular also shows off both projects.

**Reuse as is, or nearly:**

| Part | From NgMastery | Change for JavaScript |
| --- | --- | --- |
| Topic registry, routes, sidebar, search, previous/next | `topic-registry.ts`, `topic-shell` | New topics; add `spec`, `baselineFeature` and `xray` fields to each lesson |
| Notes pipeline, glossary, hover cards | `notes.md` + `glossary-terms.ts` | New terms; the same link script |
| Measured cases | `CaseList` | Run cases in the sandbox; show the engine name |
| Interview practice and recording | `/interview` pages | As is |
| Error index | `angular-errors.ts`, `/errors` | Store a message per engine; capture them in CI instead of from the compiler |
| Design system, themes, SSR prerender, SEO, sitemap | `styles/`, `core/seo`, build scripts | New brand colour |
| CI quality gates | lint, format, Vitest, build, Playwright at 360px | Add Firefox and WebKit projects |

**Build new:**

1. **Sandbox runner.** Each case runs in a sandboxed iframe (`sandbox="allow-scripts"`, a separate origin), so lesson code can’t touch the site. A watchdog kills runaway loops. Event-loop and DOM cases run on the iframe’s main thread, because workers have no rendering step.
2. **Engine X-ray.** Parse with Acorn, add the tracing hooks, run it in the sandbox, record a trace, then replay it in a signals-based UI. It loads lazily, only on lessons that turn it on, so it doesn’t grow the first download.
3. **Engine facts in CI.** Playwright runs every case in Chromium, Firefox and WebKit and writes `engine-facts.json`. The page shows what the other engines printed, and CI fails when a lesson’s claim stops being true in any of them.
4. **Baseline data.** The `web-features` npm package at build time gives each lesson its Baseline status.
5. **Share cards.** At build time, render an image per puzzle for share cards and LinkedIn posts.
6. **Polyfill gym and review queue.** A test runner in a worker for code the reader writes, and a spaced-review schedule saved in the browser.

**Leave behind:** the Zone.js lab, NgRx, Material, the Angular compiler snippet checker, and the mock API (`fetch` lessons can use static JSON files).

**Hosting:** NgMastery’s README says the free Render plan sleeps after 15 minutes, so the first visit waits about a minute. A visitor arriving from a viral LinkedIn post may leave before that. The JavaScript site needs no server code, so serve the prerendered build from a static host that never sleeps (Cloudflare Pages or GitHub Pages). It’s worth moving NgMastery’s traffic onto a static host too.

## Launch and LinkedIn plan

**Build in public from the first week, launch once the 7 hero topics are perfect, then ship one topic a week with three posts per topic.** The phase lengths below are my proposal, not commitments.

**Launch only after the hero topics pass in three engines** (proposed timing):

| Phase | When | What ships |
| --- | --- | --- |
| Foundation | Weeks 1 to 2 | Fork the NgMastery shell, build the sandbox runner, add Firefox and WebKit to CI |
| *Gate* | | One case runs green in all three engines |
| Hero topics, built in public | Weeks 3 to 8 | 7 hero topics with Engine X-ray, predict then prove and share cards; weekly progress posts |
| *Gate* | | 10 testers finish a hero lesson without help |
| **Public launch** | **Week 9** | LinkedIn X-ray video, Show HN, r/javascript, a dev.to article, Product Hunt |
| Weekly rhythm | Week 10 onward | One topic a week, three posts per topic: puzzle, X-ray video, cheat sheet |
| Complete | After topic 45 | Polyfill gym, review queue, What's new track, Hindi translation |

The two gates keep the launch honest: nothing goes public until the hero lessons work in all three engines and real learners can finish them.

**A three-post routine for every topic:**

| Day | Post | Format | Why it ranks |
| --- | --- | --- | --- |
| Monday | “What’s the output?” puzzle from the lesson | Native image; answer in the comments the next day | Guesses bring comments, the strongest signal |
| Wednesday | Engine X-ray stepping through that puzzle | 30–60 s native screen recording | Short native video is growing; it shows something chat can’t |
| Friday | The topic’s cheat sheet | Document (PDF) post, dense and one page | Long dwell time and saves; dense carousels still win |

- **The link goes in the first comment**, never in the post, because posts with external links get less reach.
- **Engine differences make the best build-in-public posts.** Something like “I ran this in 3 engines and Safari said something different” is new to most readers. It also shows off the CI work behind it.
- **Launch week:** a LinkedIn post with the X-ray video, Show HN, r/javascript, a dev.to article (“I built a JavaScript site that proves every claim”), and Product Hunt. The GitHub README leads with a 10-second GIF of the X-ray.
- **Each puzzle gets its own prerendered URL and share image,** so posts, search results and AI answers can all link straight to it.
- **Cross-promotion:** each NgMastery lesson that relies on a JavaScript concept links to it (“Signals need closures: see Closures”), and the reverse. Both sites gain traffic.

## Risks

**The biggest risk is scope: 45 topics, each with an X-ray, is a lot. The hero-first launch is the guard against it.**

| Risk | Why it matters | How we handle it |
| --- | --- | --- |
| Scope grows past what one person can ship | NgMastery’s 52 topics were already a long build, and the X-ray adds work to every lesson | Launch with 7 heroes; turn the X-ray on only where the model matters; ship one topic a week |
| The X-ray traces a subset of JavaScript | Instrumenting `with`, `eval` or tricky generator cases is hard | Trace only the code we write for lessons; mark the X-ray “teaching view”; the real run is always the source of truth |
| The three engines disagree, or browser updates break facts | CI turns red after a Firefox or Safari release | Treat it as content: record the difference, show it on the page, and post about it |
| Lesson code escapes the sandbox, or freezes the page | Infinite loops and unsafe code | Cross-origin sandboxed iframe, a watchdog timeout, no access to cookies or storage |
| AI tutors make tutorials less needed | Traffic to tutorial content is falling (see market section) | Lead with what chat can’t do: real runs, visuals, practice, progress |
| Puzzle posts feel like engagement bait | LinkedIn punishes filler | Each post teaches one real rule and links to the proof |
| Naming clash | “JS Mastery” belongs to a big existing brand | Pick a different name (see Positioning) |

## Decisions for Vishnu

**Five choices unblock the build. The first two are needed before any code.**

- [ ] **Name:** JSProof (my pick), or another from the Positioning list, after checking the domain, the GitHub org and npm.
- [ ] **Framework:** Angular 22 on NgMastery’s shell (my pick, fastest and a showcase), or a lighter static stack.
- [ ] **Hosting:** a static host that never sleeps (my pick), or Render as today.
- [ ] **Hero set:** the 7 marked in the syllabus, or swap some (for example, Arrays instead of Execution context).
- [ ] **Interview answer length:** 35–55 words, as NgMastery’s unit test enforces, with ROADMAP.md fixed to match.

## Sources

MDN, TC39, javascript.info and the course and quote sources were opened in full. The market, interview and LinkedIn figures come from search excerpts of the linked pages. The last item was measured in my workspace.

- MDN: [JavaScript landing page](https://developer.mozilla.org/en-US/docs/Web/JavaScript), [Array.prototype.map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map), [Event loop / execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop), [Error reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors), [MDN Curriculum](https://developer.mozilla.org/en-US/curriculum/)
- Baseline: [web.dev Baseline](https://web.dev/baseline), [Baseline 2026](https://web.dev/baseline/2026.md.txt)
- TC39: [Finished proposals](https://github.com/tc39/proposals/blob/main/finished-proposals.md), [Test262](https://github.com/tc39/test262)
- Learning sites: [javascript.info](https://javascript.info), [roadmap.sh JavaScript](https://roadmap.sh/javascript), [GreatFrontEnd pricing](https://www.greatfrontend.com/interviews/pricing), [BFE.dev problems](https://bigfrontend.dev/problem), [Josh Comeau: Joy for JS](https://courses.joshwcomeau.com/joy-for-js)
- Repos and visuals: [33-js-concepts stars](https://www.star-history.com/leonardomso/33-js-concepts), [javascript-questions stars](https://www.star-history.com/lydiahallie/javascript-questions/), [JavaScript Visualized: Event Loop](https://dev.to/lydiahallie/javascript-visualized-event-loop-3dif), [JS Visualizer 9000](https://www.github.com/Hopding/js-visualizer-9000-client), [event-loop-visualizer (elv)](https://www.pkgstats.com/pkg:event-loop-visualizer)
- Market: [DevClass on Stack Overflow questions](https://devclass.com/ai-ml/2026/01/05/dramatic-drop-in-stack-overflow-questions-as-devs-look-elsewhere-for-help/4079575), [LeadDev](https://leaddev.com/software-quality/the-end-of-stack-overflow-as-you-know-it), [Simon Willison on Josh Comeau’s launch](https://feeds.simonwillison.net/tags/josh-comeau/), [State of JS 2025 features](https://2025.stateofjs.com/en-US/features/), [State of JS 2025 about](https://2025.stateofjs.com/en-US/about/)
- Interviews: [Hyring top 65](https://hyring.com/jobseeker-toolkit/interview-questions/technical/javascript), [Masai 2027](https://www.masaischool.com/blog/javascript-interview-questions-2027/)
- LinkedIn: [Sendible](https://www.sendible.com/insights/linkedin-algorithm?hs_amp=true), [Hootsuite](https://blog.hootsuite.com/how-the-linkedin-algorithm-works-hacks/amp/), [Dataslayer](https://dataslayer.ai/blog/linkedin-algorithm-february-2026-whats-working-now), [DEV on carousels](https://dev.to/synergistdigitalmedia/linkedins-algorithm-in-2025-why-engagement-pods-are-dead-and-what-works-now-1f6h)
- Naming: [JavaScript Mastery channel stats](https://developereducators.com/channel/javascriptmastery/)
- Measured: Node 22.23.5 in my workspace has none of `Math.sumPrecise`, `Error.isError`, `Map.prototype.getOrInsert`, `Iterator.concat` or `Temporal`. It printed `Cannot access 'x' before initialization` for TDZ, and logged sync → promise → microtask → timeout.
