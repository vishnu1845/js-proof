// SANDBOX RUNTIME
// Runs inside the sandbox (a Web Worker, or a sandboxed iframe for DOM lessons), never on the site's page.
// No imports: the runner inlines this file as text. It:
//   1. captures console.* and streams each line to the host, formatted like DevTools
//   2. tracks timers, so we know when the reader's code has really finished
//   3. runs the reader's code (+ hidden tests in the same scope) as a module or classic script
//   4. runs test() blocks and reports pass/fail with readable expected/received values
//   5. records every step of instrumented code (steps: true), for the step-through view
//
// Host → sandbox: { type: 'run', code, tests, mode: 'module' | 'script', settleMs, testTimeoutMs, steps }
// Sandbox → host: { type: 'log', level, text, indent } · { type: 'phase', phase: 'loaded' } · { type: 'clear' }
//                 { type: 'steps', steps, truncated } · { type: 'done', ok, error, tests, timersLeft, ms }
(function () {
  'use strict';
  const G = globalThis;
  const IS_WORKER = typeof G.importScripts === 'function';
  const post = IS_WORKER ? (m) => G.postMessage(m) : (m) => G.parent.postMessage({ __jsp: true, ...m }, '*');
  const now = () => G.performance.now();

  // True while running instrumented code (see STEPS)
  let stepsOn = false;

  // INSPECT
  // Formats any value the way Chrome DevTools prints it in console.log, so learners see familiar output.
  const MAX_ITEMS = 100;
  const MAX_DEPTH = 3;

  function quote(s) {
    return "'" + s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n') + "'";
  }

  function keyText(k) {
    if (typeof k === 'symbol') return '[' + k.toString() + ']';
    return /^[A-Za-z_$][\w$]*$/.test(k) ? k : quote(k);
  }

  function fnText(f) {
    const src = Function.prototype.toString.call(f);
    if (/^class[\s{]/.test(src)) return 'class ' + (f.name || '(anonymous)');
    const name = f.name || '(anonymous)';
    if (stepsOn) return 'ƒ ' + name; // its source has our step calls in it
    const params = (src.match(/^[^(]*\(([^)]*)\)/) || [, ''])[1].replace(/\s+/g, ' ').trim();
    if (/^(async\s*)?\(?[\w$\s,]*\)?\s*=>/.test(src) && !/^function/.test(src)) return src.length < 40 ? src : name + ' => {…}';
    const prefix = /^async/.test(src) ? 'async ƒ ' : /^function\s*\*|^\*/.test(src) ? 'ƒ* ' : 'ƒ ';
    return prefix + name + '(' + params + ')';
  }

  function ctorName(o) {
    const proto = Object.getPrototypeOf(o);
    if (proto === null) return '[Object: null prototype]';
    const c = proto.constructor;
    return c && typeof c === 'function' && c.name && c !== Object ? c.name : '';
  }

  // String / Number / Boolean / BigInt / Symbol wrapper objects → { name, value } (else null)
  function wrapperValue(v) {
    const kinds = [
      ['String', String],
      ['Number', Number],
      ['Boolean', Boolean],
      ['BigInt', typeof BigInt === 'function' ? BigInt : null],
      ['Symbol', typeof Symbol === 'function' ? Symbol : null],
    ];
    const tag = Object.prototype.toString.call(v).slice(8, -1);
    for (const [name, ctor] of kinds) {
      if (tag !== name || !ctor) continue;
      try {
        return { name, value: ctor.prototype.valueOf.call(v) }; // throws if v isn't a real wrapper
      } catch {
        return null;
      }
    }
    return null;
  }

  function inspect(v, depth, seen, nested) {
    switch (typeof v) {
      case 'string': return nested ? quote(v) : v;
      case 'number': return Object.is(v, -0) ? '-0' : String(v);
      case 'bigint': return v + 'n';
      case 'boolean': return String(v);
      case 'undefined': return 'undefined';
      case 'symbol': return v.toString();
      case 'function': return fnText(v);
    }
    if (v === null) return 'null';
    if (seen.includes(v)) return '[Circular]';
    if (depth > MAX_DEPTH) return Array.isArray(v) ? '[Array]' : '{…}';
    const next = seen.concat([v]);
    const sub = (x) => inspect(x, depth + 1, next, true);

    if (v instanceof Error || Object.prototype.toString.call(v) === '[object Error]') {
      const head = (v.name || 'Error') + (v.message ? ': ' + v.message : '');
      return nested ? head : head + (v.cause !== undefined ? ' { cause: ' + sub(v.cause) + ' }' : '');
    }
    if (v instanceof Date) return isNaN(v) ? 'Invalid Date' : v.toISOString();
    if (v instanceof RegExp) return String(v);
    // Wrapper objects (new String('a'), Object(1n)…): show the primitive inside, like DevTools
    const wrapped = wrapperValue(v);
    if (wrapped) return wrapped.name + ' {' + inspect(wrapped.value, depth + 1, next, true) + '}';
    if (typeof Promise !== 'undefined' && v instanceof Promise) return 'Promise {…}';
    if (v instanceof WeakMap) return 'WeakMap {}';
    if (v instanceof WeakSet) return 'WeakSet {}';
    if (v instanceof Map) {
      const items = [...v].slice(0, MAX_ITEMS).map(([k, val]) => sub(k) + ' => ' + sub(val));
      return 'Map(' + v.size + ') {' + items.join(', ') + (v.size > MAX_ITEMS ? ', …' : '') + '}';
    }
    if (v instanceof Set) {
      const items = [...v].slice(0, MAX_ITEMS).map(sub);
      return 'Set(' + v.size + ') {' + items.join(', ') + (v.size > MAX_ITEMS ? ', …' : '') + '}';
    }
    if (ArrayBuffer.isView(v) && !(v instanceof DataView)) {
      return v.constructor.name + '(' + v.length + ') [' + Array.from(v.slice(0, MAX_ITEMS)).join(', ') + ']';
    }
    if (Array.isArray(v)) {
      const out = [];
      let holes = 0;
      const flush = () => { if (holes) { out.push(holes === 1 ? 'empty' : 'empty × ' + holes); holes = 0; } };
      for (let i = 0; i < Math.min(v.length, MAX_ITEMS); i++) {
        if (!(i in v)) { holes++; continue; }
        flush();
        out.push(sub(v[i]));
      }
      flush();
      if (v.length > MAX_ITEMS) out.push('… ' + (v.length - MAX_ITEMS) + ' more');
      const extra = Object.keys(v).filter((k) => !/^\d+$/.test(k)).map((k) => keyText(k) + ': ' + sub(v[k]));
      return '[' + out.concat(extra).join(', ') + ']';
    }
    // plain objects and class instances
    const name = ctorName(v);
    const keys = Reflect.ownKeys(v).filter((k) => Object.getOwnPropertyDescriptor(v, k).enumerable);
    const parts = keys.slice(0, MAX_ITEMS).map((k) => {
      const d = Object.getOwnPropertyDescriptor(v, k);
      const val = 'value' in d ? sub(d.value) : d.get && d.set ? '[Getter/Setter]' : d.get ? '[Getter]' : '[Setter]';
      return keyText(k) + ': ' + val;
    });
    if (keys.length > MAX_ITEMS) parts.push('…');
    return (name ? name + ' ' : '') + '{' + parts.join(', ') + '}';
  }

  const show = (v) => inspect(v, 0, [], false);
  const showNested = (v) => inspect(v, 0, [], true);

  // CONSOLE
  // Supports %s %d %i %f %o %O %c substitutions like browsers do.
  function formatArgs(args) {
    if (typeof args[0] === 'string' && /%[sdifoOc%]/.test(args[0])) {
      let i = 1;
      const head = args[0].replace(/%([sdifoOc%])/g, (m, t) => {
        if (t === '%') return '%';
        if (i >= args.length) return m;
        const a = args[i++];
        if (t === 's') return typeof a === 'string' ? a : show(a);
        if (t === 'd' || t === 'i') return String(parseInt(a, 10));
        if (t === 'f') return String(parseFloat(a));
        if (t === 'c') return '';
        return showNested(a);
      });
      return [head].concat(args.slice(i).map(show)).join(' ');
    }
    return args.map(show).join(' ');
  }

  let indent = 0;
  const counts = new Map();
  const timers = new Map();
  let logCount = 0;
  const emit = (level, text) => {
    logCount++;
    post({ type: 'log', level, text, indent });
  };

  const fakeConsole = {
    log: (...a) => emit('log', formatArgs(a)),
    info: (...a) => emit('info', formatArgs(a)),
    debug: (...a) => emit('debug', formatArgs(a)),
    warn: (...a) => emit('warn', formatArgs(a)),
    error: (...a) => emit('error', formatArgs(a)),
    dir: (v) => emit('log', showNested(v)),
    trace: (...a) => emit('log', 'Trace: ' + formatArgs(a)),
    assert: (cond, ...a) => { if (!cond) emit('error', 'Assertion failed' + (a.length ? ': ' + formatArgs(a) : '')); },
    group: (...a) => { if (a.length) emit('log', formatArgs(a)); indent++; },
    groupCollapsed: (...a) => { if (a.length) emit('log', formatArgs(a)); indent++; },
    groupEnd: () => { indent = Math.max(0, indent - 1); },
    count: (label = 'default') => { const n = (counts.get(label) || 0) + 1; counts.set(label, n); emit('log', label + ': ' + n); },
    countReset: (label = 'default') => counts.delete(label),
    time: (label = 'default') => timers.set(label, now()),
    timeLog: (label = 'default') => emit('log', label + ': ' + (now() - (timers.get(label) ?? now())).toFixed(3) + ' ms'),
    timeEnd: (label = 'default') => { emit('log', label + ': ' + (now() - (timers.get(label) ?? now())).toFixed(3) + ' ms'); timers.delete(label); },
    clear: () => post({ type: 'clear' }),
    table: (data) => emit('table', tableText(data)),
  };

  function tableText(data) {
    if (data === null || typeof data !== 'object') return show(data);
    const rows = Object.entries(data);
    const cols = [];
    for (const [, r] of rows) if (r && typeof r === 'object') for (const k of Object.keys(r)) if (!cols.includes(k)) cols.push(k);
    const head = ['(index)'].concat(cols.length ? cols : ['Value']);
    const body = rows.map(([i, r]) => [i].concat(cols.length ? cols.map((c) => (r && c in r ? showNested(r[c]) : '')) : [showNested(r)]));
    const widths = head.map((h, c) => Math.max(h.length, ...body.map((row) => String(row[c]).length)));
    const line = (cells) => cells.map((x, c) => String(x).padEnd(widths[c])).join(' │ ');
    return [line(head), widths.map((w) => '─'.repeat(w)).join('─┼─'), ...body.map(line)].join('\n');
  }

  Object.defineProperty(G, 'console', { value: fakeConsole, configurable: true, writable: true });

  // STORAGE (frame only)
  // The frame has an opaque origin, so the real localStorage throws a SecurityError. Lessons about storage
  // get an in-memory Storage with the same API instead (it starts empty on every run).
  if (!IS_WORKER) {
    class MemoryStorage {
      #data = new Map();
      get length() { return this.#data.size; }
      key(i) { return [...this.#data.keys()][i] ?? null; }
      getItem(k) { return this.#data.has(String(k)) ? this.#data.get(String(k)) : null; }
      setItem(k, v) { this.#data.set(String(k), String(v)); }
      removeItem(k) { this.#data.delete(String(k)); }
      clear() { this.#data.clear(); }
    }
    for (const name of ['localStorage', 'sessionStorage']) {
      let works = true;
      try { void G[name]; } catch { works = false; }
      if (!works) Object.defineProperty(G, name, { value: new MemoryStorage(), configurable: true });
    }
  }

  // TIMERS
  // Track pending timers so "done" means the code really finished, not just its first sync part.
  const pending = new Set();
  const realSetTimeout = G.setTimeout.bind(G);
  const realClearTimeout = G.clearTimeout.bind(G);
  const realSetInterval = G.setInterval.bind(G);
  const realClearInterval = G.clearInterval.bind(G);

  G.setTimeout = function (fn, ms, ...args) {
    // Like the real timer, call fn with `this` = the global object (HTML spec), even in strict code.
    const id = realSetTimeout(() => { pending.delete(id); typeof fn === 'function' ? Reflect.apply(fn, G, args) : (0, eval)(fn); }, ms);
    pending.add(id);
    return id;
  };
  G.clearTimeout = (id) => { pending.delete(id); realClearTimeout(id); };
  G.setInterval = function (fn, ms, ...args) {
    const id = realSetInterval(fn, ms, ...args);
    pending.add(id);
    return id;
  };
  G.clearInterval = (id) => { pending.delete(id); realClearInterval(id); };

  // Animation frames count as pending too
  if (!IS_WORKER) {
    const realFrame = G.requestAnimationFrame.bind(G);
    const realCancelFrame = G.cancelAnimationFrame.bind(G);
    G.requestAnimationFrame = function (fn) {
      const id = realFrame((time) => { pending.delete(`frame ${id}`); fn(time); });
      pending.add(`frame ${id}`);
      return id;
    };
    G.cancelAnimationFrame = (id) => { pending.delete(`frame ${id}`); realCancelFrame(id); };
  }

  // ERRORS
  // Map a stack trace back to a line of the reader's code.
  let programUrl = '';
  let userLines = 0;

  function lineOf(err) {
    const stack = (err && err.stack) || '';
    const at = stack.indexOf(programUrl);
    if (!programUrl || at < 0) return null;
    const m = stack.slice(at + programUrl.length).match(/^:(\d+)(?::(\d+))?/);
    return m ? Number(m[1]) : null;
  }

  function describe(err, where) {
    const isErr = err instanceof Error || Object.prototype.toString.call(err) === '[object Error]';
    const text = isErr ? (err.name || 'Error') + ': ' + err.message : 'Uncaught ' + showNested(err);
    const line = isErr ? lineOf(err) : null;
    return { text, line: line && line <= userLines ? line : null, inTests: !!(line && line > userLines), where };
  }

  const uncaught = [];
  function reportUncaught(err, where) {
    const d = describe(err, where);
    uncaught.push(d);
    emit('error', (where === 'promise' ? 'Uncaught (in promise) ' : 'Uncaught ') + d.text + (d.line ? '  (line ' + d.line + ')' : ''));
  }
  // while the program loads, load() reports its error itself (once). WebKit can fire the frame's
  // 'error' event for that same error again after load() has finished: skip it, so it prints once.
  let loading = false;
  let loadError = null;
  const sameError = (err) => {
    if (!loadError) return false;
    if (err === loadError) return true;
    const a = describe(err, 'error');
    const b = describe(loadError, 'run');
    return a.text === b.text && a.line === b.line;
  };
  G.addEventListener('error', (e) => {
    e.preventDefault();
    const err = e.error ?? e.message;
    if (loading) return;
    if (sameError(err)) {
      loadError = null; // skip the repeat once; a later, real error still prints
      return;
    }
    reportUncaught(err, 'error');
  });
  G.addEventListener('unhandledrejection', (e) => { e.preventDefault(); reportUncaught(e.reason, 'promise'); });

  // TESTS
  const tests = [];
  G.test = (name, fn) => tests.push({ name, fn });
  G.it = G.test;

  function deepEqual(a, b, seen = []) {
    if (Object.is(a, b)) return true;
    if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false;
    if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) return false;
    if (seen.some(([x, y]) => x === a && y === b)) return true;
    seen = seen.concat([[a, b]]);
    if (a instanceof Date) return a.getTime() === b.getTime();
    if (a instanceof RegExp) return String(a) === String(b);
    if (a instanceof Map) {
      if (a.size !== b.size) return false;
      for (const [k, v] of a) if (!b.has(k) || !deepEqual(v, b.get(k), seen)) return false;
      return true;
    }
    if (a instanceof Set) {
      if (a.size !== b.size) return false;
      for (const v of a) if (!b.has(v)) return false;
      return true;
    }
    if (Array.isArray(a) && a.length !== b.length) return false;
    const ka = Reflect.ownKeys(a);
    const kb = Reflect.ownKeys(b);
    if (ka.length !== kb.length) return false;
    return ka.every((k) => Object.prototype.hasOwnProperty.call(b, k) && deepEqual(a[k], b[k], seen));
  }

  class AssertionError extends Error {
    constructor(message, expected, received) {
      super(message);
      this.name = 'AssertionError';
      this.expected = expected;
      this.received = received;
    }
  }

  G.expect = function expect(received) {
    const make = (negate) => {
      const check = (pass, what, expected, showExpected = true) => {
        if (pass !== negate) return;
        throw new AssertionError(
          'expected ' + showNested(received) + (negate ? ' not ' : ' ') + what + (showExpected ? ' ' + showNested(expected) : ''),
          showExpected ? showNested(expected) : undefined,
          showNested(received),
        );
      };
      return {
        toBe: (exp) => check(Object.is(received, exp), 'to be', exp),
        toEqual: (exp) => check(deepEqual(received, exp), 'to equal', exp),
        toBeTruthy: () => check(!!received, 'to be truthy', null, false),
        toBeFalsy: () => check(!received, 'to be falsy', null, false),
        toBeNull: () => check(received === null, 'to be', null),
        toBeUndefined: () => check(received === undefined, 'to be', undefined),
        toBeNaN: () => check(Number.isNaN(received), 'to be', NaN),
        toBeCloseTo: (exp, digits = 2) => check(Math.abs(received - exp) < 10 ** -digits / 2, 'to be close to', exp),
        toBeGreaterThan: (exp) => check(received > exp, 'to be greater than', exp),
        toBeLessThan: (exp) => check(received < exp, 'to be less than', exp),
        toContain: (exp) => check(received != null && received.includes(exp), 'to contain', exp),
        toHaveLength: (exp) => check(received != null && received.length === exp, 'to have length', exp),
        toBeInstanceOf: (C) => check(received instanceof C, 'to be an instance of', C),
        toThrow: (exp) => {
          if (typeof received !== 'function') throw new AssertionError('toThrow() needs a function: expect(() => …).toThrow()');
          let thrown = null;
          let didThrow = false;
          try { received(); } catch (e) { didThrow = true; thrown = e; }
          const msg = thrown && thrown.message;
          const matches = !didThrow ? false
            : exp === undefined ? true
            : exp instanceof RegExp ? exp.test(msg)
            : typeof exp === 'function' ? thrown instanceof exp
            : String(msg).includes(exp);
          if (matches !== negate) return;
          throw new AssertionError(
            negate ? 'expected the function not to throw, but it threw ' + showNested(thrown)
              : didThrow ? 'expected it to throw ' + showNested(exp) + ' but it threw ' + showNested(thrown)
              : 'expected the function to throw' + (exp === undefined ? '' : ' ' + showNested(exp)) + ', but it did not throw',
          );
        },
      };
    };
    const api = make(false);
    api.not = make(true);
    api.resolves = { toBe: async (e) => expect(await received).toBe(e), toEqual: async (e) => expect(await received).toEqual(e) };
    api.rejects = {
      toThrow: async (e) => {
        try { await received; } catch (err) { return expect(() => { throw err; }).toThrow(e); }
        throw new AssertionError('expected the promise to reject, but it resolved');
      },
    };
    return api;
  };

  // Logs of the run, for exercises that check output: expect(logs()).toEqual(['0', '1', '2'])
  const logLines = [];
  G.logs = () => logLines.slice();
  for (const level of ['log', 'info']) {
    fakeConsole[level] = (...a) => {
      const text = formatArgs(a);
      logLines.push(text);
      emit(level, text);
    };
  }

  // wait for a promise, but give up after ms
  function within(promise, ms, label) {
    return new Promise((resolve, reject) => {
      const t = realSetTimeout(() => reject(new Error(label + ' did not finish in ' + ms + ' ms')), ms);
      Promise.resolve(promise).then((v) => { realClearTimeout(t); resolve(v); }, (e) => { realClearTimeout(t); reject(e); });
    });
  }

  const tick = () => new Promise((r) => realSetTimeout(r, 0));

  // STEPS
  // The host inserts calls to __jsp into the code (src/app/practice/steps/instrument.ts). Each one
  // records the line, the variables at that moment and the call stack. Only used when `steps` is on.
  const MAX_STEPS = 400;
  const MAX_CELLS = 40;
  const steps = [];
  let truncated = false;
  let frameId = 0;
  const TOP = { id: 0, name: '', parent: null };
  let current = TOP;

  // A value as plain data the host can draw: arrays as cells, objects and Maps as key → value
  function snapshot(v) {
    const text = (x) => inspect(x, 1, [v], true);
    if (typeof v === 'string') return { kind: 'string', text: showNested(v), items: [...v].slice(0, MAX_CELLS), more: Math.max(0, v.length - MAX_CELLS) };
    if (v === G) return { kind: 'value', text: 'globalThis' };
    if (typeof v === 'function') return { kind: 'function', text: fnText(v) };
    if (Array.isArray(v)) {
      const items = Array.from({ length: Math.min(v.length, MAX_CELLS) }, (_, i) => (i in v ? text(v[i]) : 'empty'));
      return { kind: 'array', text: showNested(v), items, more: Math.max(0, v.length - MAX_CELLS) };
    }
    if (v instanceof Set) return { kind: 'set', text: showNested(v), items: [...v].slice(0, MAX_CELLS).map(text), more: Math.max(0, v.size - MAX_CELLS) };
    if (v instanceof Map) return { kind: 'map', text: showNested(v), entries: [...v].slice(0, MAX_CELLS).map(([k, x]) => [text(k), text(x)]), more: Math.max(0, v.size - MAX_CELLS) };
    if (v !== null && typeof v === 'object' && (Object.getPrototypeOf(v) === Object.prototype || Object.getPrototypeOf(v) === null)) {
      const keys = Object.keys(v);
      return { kind: 'object', text: showNested(v), entries: keys.slice(0, MAX_CELLS).map((k) => [k, text(v[k])]), more: Math.max(0, keys.length - MAX_CELLS) };
    }
    return { kind: 'value', text: showNested(v) };
  }

  function readAll(getters, outside) {
    const list = [];
    for (const name of Object.keys(getters)) {
      let value;
      try {
        value = snapshot(getters[name]());
      } catch {
        value = { kind: 'tdz', text: '' }; // let, const or this, read before it exists
      }
      if (value.kind !== 'function') list.push({ name, outside, value });
    }
    return list;
  }

  function record(line, frame, local, outside, kind, extra) {
    if (steps.length >= MAX_STEPS) {
      if (!truncated) post({ type: 'steps', steps, truncated: true }); // now: an endless loop never gets to the end
      truncated = true;
      return;
    }
    const stack = [];
    for (let f = frame; f && f.id; f = f.parent) stack.unshift({ id: f.id, name: f.name });
    steps.push({ line, kind, frame: frame.id, stack, vars: [...readAll(local, false), ...readAll(outside, true)], logs: logCount, ...extra });
  }

  const recorder = {
    enter(name) {
      current = { id: ++frameId, name, parent: current };
      return current;
    },
    step(line, frame, local, outside, kind) {
      current = frame || TOP;
      record(line, current, local, outside, kind);
    },
    ret(line, frame, local, outside, value) {
      record(line, frame || TOP, local, outside, 'return', { value: showNested(value) });
      current = (frame || TOP).parent || TOP;
      return value;
    },
    begin(line, name, local, outside, first) {
      const frame = recorder.enter(name);
      if (first) record(line, frame, local, outside, 'line');
      return { frame, local, outside };
    },
    arrow(call, line, value) {
      return recorder.ret(line, call.frame, call.local, call.outside, value);
    },
  };

  // RUN
  let programDone = null;

  async function load(code, mode) {
    const blob = new Blob([code], { type: 'text/javascript' });
    programUrl = URL.createObjectURL(blob);
    if (IS_WORKER) {
      if (mode === 'module') await import(programUrl);
      else G.importScripts(programUrl);
      return;
    }
    // iframe: a real <script>, so DOM lessons behave like a normal page
    await new Promise((resolve, reject) => {
      const s = document.createElement('script');
      if (mode === 'module') s.type = 'module';
      s.src = programUrl;
      const onError = (e) => { G.removeEventListener('error', onError, true); reject(e.error || new Error(e.message)); };
      G.addEventListener('error', onError, true);
      s.onload = () => { G.removeEventListener('error', onError, true); resolve(); };
      document.body.appendChild(s);
    });
    // onload doesn't wait for top-level await. Importing the same URL gives the same module, and that does.
    if (mode === 'module') programDone = import(programUrl).catch(() => {});
  }

  async function start({ code, tests: testCode = '', mode = 'module', settleMs = 2000, testTimeoutMs = 2000, steps: withSteps = false }) {
    const t0 = now();
    if (withSteps) {
      stepsOn = true;
      G.__jsp = recorder;
    }
    userLines = code.split('\n').length;
    // tests share the reader's scope: same module (or same global scope for scripts)
    const program = testCode ? code + '\n;\n' + testCode : code;
    let error = null;

    try {
      loading = true;
      await load(program, mode);
    } catch (e) {
      loadError = e;
      const d = describe(e, 'run');
      error = d;
      emit('error', 'Uncaught ' + d.text + (d.line ? '  (line ' + d.line + ')' : ''));
    }

    loading = false;
    // the synchronous part finished: the host stops its "infinite loop" watchdog
    post({ type: 'phase', phase: 'loaded' });

    // let microtasks of the main code finish before tests run
    await tick();
    if (programDone && !error) await Promise.race([programDone, new Promise((r) => realSetTimeout(r, settleMs))]);

    const results = [];
    if (!error) {
      for (const t of tests) {
        try {
          await within(t.fn(), testTimeoutMs, 'The test');
          results.push({ name: t.name, pass: true });
        } catch (e) {
          const isAssertion = e && e.name === 'AssertionError';
          results.push({
            name: t.name,
            pass: false,
            message: isAssertion ? e.message : describe(e, 'test').text,
            expected: isAssertion ? e.expected : undefined,
            received: isAssertion ? e.received : undefined,
          });
        }
      }
    }

    // wait until no timers are pending (or settleMs passes), so setTimeout output is complete
    const deadline = now() + settleMs;
    while (pending.size && now() < deadline) await new Promise((r) => realSetTimeout(r, 15));
    await tick();

    if (withSteps && !truncated) post({ type: 'steps', steps, truncated });
    post({
      type: 'done',
      ok: !error && uncaught.length === 0 && results.every((r) => r.pass),
      error,
      uncaught: uncaught.length,
      tests: results,
      timersLeft: pending.size,
      ms: Math.round(now() - t0),
    });
  }

  // TEST FOCUS
  // Safari ignores focus() in a frame nobody clicked in, and the hidden tests of a UI build run in such
  // a frame. There, a focus() the browser ignored is remembered, and document.activeElement answers
  // with it. Not in the live preview: the reader clicks in it, so its focus is real.
  function rememberFocus() {
    const focus = HTMLElement.prototype.focus;
    const active = Object.getOwnPropertyDescriptor(Document.prototype, 'activeElement').get;
    let remembered = null;

    HTMLElement.prototype.focus = function (options) {
      focus.call(this, options);
      if (active.call(document) === this) {
        remembered = null;
        return;
      }
      const canFocus = this.tabIndex >= 0 || this.hasAttribute('tabindex');
      const isVisible = this.getClientRects().length > 0;
      if (canFocus && isVisible && !this.matches(':disabled')) remembered = this;
    };
    Object.defineProperty(document, 'activeElement', {
      get: () => (remembered && remembered.isConnected ? remembered : active.call(document)),
    });
  }

  G.__jspStart = start;
  G.__jspRememberFocus = rememberFocus;
})();
