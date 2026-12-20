## Definition

A **JavaScript engine** is the program that reads and runs JavaScript code: **V8** (Chrome, Edge, Node.js, Deno), **SpiderMonkey** (Firefox) and **JavaScriptCore** (Safari, Bun). A **runtime** is an engine plus the extra objects a place gives you: a browser adds `document`, `fetch` and `setTimeout`; Node.js adds files, `process` and servers. The language is the same everywhere; the runtime decides what else is available.

## Example

The language parts exist everywhere. Runtime parts depend on where the code runs. This example runs in a Web Worker, which has timers but no page:

```js run
console.log(typeof Array); // the language itself
console.log(typeof setTimeout); // from the runtime
console.log(typeof document); // only in a web page
console.log(typeof process); // only in Node.js
```

```output
function
function
undefined
undefined
```

## How it works

The engine handles the language: values, functions, objects, `Array`, `Promise`, `JSON`. Everything else comes from the host. In a browser, that's the Web APIs: the DOM (`document`), `fetch`, timers, storage. In Node.js, it's modules like `fs` and objects like `process`.

The same code in a sandboxed page (with a real `document`) gets the DOM too:

```js run dom
console.log(typeof document);
document.title = 'JSProof';
console.log(document.title);
```

```output
object
JSProof
```

Each runtime has its own name for the global object: `window` in a page, `self` in a worker, `global` in Node.js. `globalThis` (ES2020) works in all of them:

```js run
console.log(globalThis === self); // in a worker, self is the global object
```

```output
true
```

Every example on this site runs in **your** browser's engine. Look under a run: "Ran in Chrome … · V8", "Firefox … · SpiderMonkey" or "Safari … · JavaScriptCore".

## Key points

- **Engine = the language:** V8, SpiderMonkey, JavaScriptCore all follow the same [[ecmascript|ECMAScript]] standard.
- **Runtime = engine + APIs:** browsers (DOM, `fetch`, timers), Node.js (`fs`, `process`), Deno, Bun.
- **`setTimeout` and `fetch` aren't part of the language:** they are host APIs, standardised by WHATWG/W3C, not [[tc39|TC39]].
- **Feature-detect, don't sniff:** check `typeof document !== 'undefined'` instead of guessing from the browser's name.
- **Engines differ in details:** error messages and performance, rarely results. JSProof's CI runs every example in all three.

## Remember

- The engine runs the language; the runtime adds the APIs (DOM, timers, files).
- Use `globalThis` for the global object anywhere.
