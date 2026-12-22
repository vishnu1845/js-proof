// RUN CODE
// Host side of the sandbox. Starts a fresh sandbox per run, streams console lines, enforces time limits.
// Framework-free on purpose: the Angular service, the prototype and the e2e checks all use this file.

export type RunMode = 'module' | 'script';
/** worker: pure JS lessons (default, can be killed at any time). dom: a sandboxed iframe with a real document. */
export type RunEnv = 'worker' | 'dom';

export interface RunOptions {
  code: string;
  /** Hidden tests, appended after the code in the same scope. Uses test() and expect(). */
  tests?: string;
  mode?: RunMode;
  env?: RunEnv;
  /** How long to wait for pending timers after the code ran. */
  settleMs?: number;
  /** Max time for the synchronous part (catches infinite loops). */
  syncLimitMs?: number;
  testTimeoutMs?: number;
  /** The code is instrumented (steps/instrument.ts): record its steps. Worker runs only. */
  steps?: boolean;
}

export interface LogLine {
  level: 'log' | 'info' | 'debug' | 'warn' | 'error' | 'table';
  text: string;
  indent: number;
}

export interface TestResult {
  name: string;
  pass: boolean;
  message?: string;
  expected?: string;
  received?: string;
}

export interface CodeError {
  text: string;
  /** 1-based line in the reader's code, when the engine reports one. */
  line: number | null;
  inTests: boolean;
}

/** A variable's value as data the step-through view can draw. */
export interface Snapshot {
  kind: 'value' | 'string' | 'array' | 'set' | 'map' | 'object' | 'tdz';
  /** The value as the console would print it. */
  text: string;
  /** array, set, string: one text per item. */
  items?: string[];
  /** map, object: [key, value] texts. */
  entries?: [string, string][];
  /** How many items were left out. */
  more?: number;
}

export interface StepVariable {
  name: string;
  /** It belongs to a function (or the file) around the one that's running: a closure variable. */
  outside: boolean;
  value: Snapshot;
}

/** One moment of a run: the line about to run (or the value being returned) and all variables. */
export interface Step {
  line: number;
  /** loop: a new round starts. return: `value` is on its way back. end: the main code is done. */
  kind: 'line' | 'loop' | 'return' | 'end';
  frame: number;
  stack: { id: number; name: string }[];
  vars: StepVariable[];
  /** How many console lines were printed before this step. */
  logs: number;
  value?: string;
}

export interface RunResult {
  ok: boolean;
  logs: LogLine[];
  tests: TestResult[];
  error: CodeError | null;
  /** The run was stopped: an infinite loop or a run longer than the limit. */
  stopped: 'sync-limit' | 'total-limit' | null;
  timersLeft: number;
  ms: number;
  /** Only for runs with `steps`. */
  steps?: Step[];
  /** The run took more steps than we record. */
  stepsTruncated?: boolean;
}

export type RunEvent = { type: 'log'; line: LogLine } | { type: 'clear' };

/** How the host creates sandboxes. The site serves them as static files; the prototype inlines them. */
export interface SandboxFactory {
  worker(): Worker;
  /** An <iframe sandbox="allow-scripts"> already in the page and loaded. */
  frame(): Promise<HTMLIFrameElement>;
  /** For dom runs: rewrites loops so an infinite loop throws instead of freezing the page. */
  protectLoops?(code: string, limitMs: number): string;
}

const DEFAULTS = {
  mode: 'module' as RunMode,
  env: 'worker' as RunEnv,
  settleMs: 2000,
  syncLimitMs: 2500,
  testTimeoutMs: 2000,
  steps: false,
};

export function runCode(
  factory: SandboxFactory,
  options: RunOptions,
  onEvent?: (e: RunEvent) => void,
): Promise<RunResult> {
  const o = { ...DEFAULTS, ...options };
  return o.env === 'dom' ? runInFrame(factory, o, onEvent) : runInWorker(factory, o, onEvent);
}

type Required2 = Required<Omit<RunOptions, 'tests'>> & { tests?: string };

function collector(onEvent?: (e: RunEvent) => void) {
  const logs: LogLine[] = [];
  return {
    logs,
    handle(msg: { type: string; level?: LogLine['level']; text?: string; indent?: number }) {
      if (msg.type === 'log') {
        const line = { level: msg.level!, text: msg.text!, indent: msg.indent ?? 0 };
        logs.push(line);
        onEvent?.({ type: 'log', line });
      } else if (msg.type === 'clear') {
        logs.length = 0;
        onEvent?.({ type: 'clear' });
      }
    },
  };
}

interface DoneMessage {
  type: 'done';
  ok: boolean;
  error: CodeError | null;
  tests: TestResult[];
  timersLeft: number;
  ms: number;
}

function stoppedResult(
  logs: LogLine[],
  stopped: RunResult['stopped'],
  started: number,
  limit: number,
  onEvent?: (e: RunEvent) => void,
): RunResult {
  const text =
    stopped === 'sync-limit'
      ? `Stopped after ${limit / 1000} s: the code never finished. Is there an infinite loop?`
      : `Stopped after ${limit / 1000} s: the code was still running.`;
  const line: LogLine = { level: 'error', text, indent: 0 };
  onEvent?.({ type: 'log', line }); // the console shows why the run ended
  return {
    ok: false,
    logs: [...logs, line],
    tests: [],
    error: { text, line: null, inTests: false },
    stopped,
    timersLeft: 0,
    ms: Math.round(performance.now() - started),
  };
}

function runInWorker(
  factory: SandboxFactory,
  o: Required2,
  onEvent?: (e: RunEvent) => void,
): Promise<RunResult> {
  return new Promise((resolve) => {
    const started = performance.now();
    const worker = factory.worker();
    const out = collector(onEvent);
    // the whole run may take: sync part + tests + settle time, with some slack
    const totalLimit = o.syncLimitMs + o.settleMs + o.testTimeoutMs * 4 + 1000;
    let syncTimer = setTimeout(
      () => finish(stoppedResult(out.logs, 'sync-limit', started, o.syncLimitMs, onEvent)),
      o.syncLimitMs,
    );
    const totalTimer = setTimeout(
      () => finish(stoppedResult(out.logs, 'total-limit', started, totalLimit, onEvent)),
      totalLimit,
    );

    let recorded: Pick<RunResult, 'steps' | 'stepsTruncated'> = {};
    function finish(result: RunResult) {
      clearTimeout(syncTimer);
      clearTimeout(totalTimer);
      worker.terminate(); // a stuck worker dies here, the page never freezes
      resolve({ ...recorded, ...result });
    }

    worker.onmessage = (e: MessageEvent) => {
      const msg = e.data;
      if (msg.type === 'phase') {
        clearTimeout(syncTimer);
        syncTimer = 0 as unknown as ReturnType<typeof setTimeout>;
      } else if (msg.type === 'steps') {
        recorded = { steps: msg.steps, stepsTruncated: msg.truncated };
      } else if (msg.type === 'done') {
        const done = msg as DoneMessage;
        finish({
          ok: done.ok,
          logs: out.logs,
          tests: done.tests,
          error: done.error,
          stopped: null,
          timersLeft: done.timersLeft,
          ms: done.ms,
        });
      } else {
        out.handle(msg);
      }
    };
    worker.onerror = (e) => {
      e.preventDefault();
      finish({
        ok: false,
        logs: out.logs,
        tests: [],
        error: { text: e.message || 'The sandbox failed to start', line: null, inTests: false },
        stopped: null,
        timersLeft: 0,
        ms: 0,
      });
    };
    worker.postMessage({
      type: 'run',
      code: o.code,
      tests: o.tests ?? '',
      mode: o.mode,
      settleMs: o.settleMs,
      testTimeoutMs: o.testTimeoutMs,
      steps: o.steps,
    });
  });
}

async function runInFrame(
  factory: SandboxFactory,
  o: Required2,
  onEvent?: (e: RunEvent) => void,
): Promise<RunResult> {
  const started = performance.now();
  const out = collector(onEvent);
  let frame: HTMLIFrameElement;
  try {
    frame = await factory.frame();
  } catch (error) {
    // The sandbox never started: say so, instead of a Run button that waits forever
    const text = error instanceof Error ? error.message : 'The sandbox did not start.';
    const line: LogLine = { level: 'error', text, indent: 0 };
    onEvent?.({ type: 'log', line });
    return {
      ok: false,
      logs: [line],
      tests: [],
      error: { text, line: null, inTests: false },
      stopped: null,
      timersLeft: 0,
      ms: Math.round(performance.now() - started),
    };
  }
  // the frame shares the page's thread in some browsers: loops must stop themselves
  const code = factory.protectLoops ? factory.protectLoops(o.code, o.syncLimitMs) : o.code;
  const totalLimit = o.syncLimitMs + o.settleMs + o.testTimeoutMs * 4 + 1000;

  return new Promise((resolve) => {
    const timer = setTimeout(
      () => finish(stoppedResult(out.logs, 'total-limit', started, totalLimit, onEvent)),
      totalLimit,
    );
    function onMessage(e: MessageEvent) {
      if (e.source !== frame.contentWindow || !e.data?.__jsp) return;
      const msg = e.data;
      if (msg.type === 'done') {
        const done = msg as DoneMessage;
        finish({
          ok: done.ok,
          logs: out.logs,
          tests: done.tests,
          error: done.error,
          stopped: null,
          timersLeft: done.timersLeft,
          ms: done.ms,
        });
      } else if (msg.type !== 'phase' && msg.type !== 'ready') {
        out.handle(msg);
      }
    }
    function finish(result: RunResult) {
      clearTimeout(timer);
      window.removeEventListener('message', onMessage);
      frame.remove(); // a new frame next time: no state leaks between runs
      resolve(result);
    }
    window.addEventListener('message', onMessage);
    frame.contentWindow!.postMessage(
      {
        type: 'run',
        code,
        tests: o.tests ?? '',
        mode: o.mode,
        settleMs: o.settleMs,
        testTimeoutMs: o.testTimeoutMs,
      },
      '*',
    );
  });
}
