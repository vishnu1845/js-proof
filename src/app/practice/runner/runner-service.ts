import { Service } from '@angular/core';
import type { ExercisePage } from '../exercise.model';
import type { LogLine, RunEnv, RunMode, RunResult, Step } from './run-code';

export interface RunRequest {
  code: string;
  /** Hidden tests, run in the same scope as the code. */
  tests?: string;
  mode?: RunMode;
  env?: RunEnv;
  /** UI builds: the page the code works on. */
  page?: ExercisePage;
}

/** A run recorded step by step, for <app-step-through>. */
export interface Recording {
  steps: readonly Step[];
  /** The run went on for longer than we record. */
  truncated: boolean;
  logs: readonly LogLine[];
  error: string | null;
  /** Which variables index into which list: { nums: ['left', 'right'] }. */
  pointers: Readonly<Record<string, readonly string[]>>;
}

/**
 * The one place the site runs reader code. Every run gets a fresh Web Worker (or a sandboxed
 * iframe for DOM lessons), never the page itself. The engine loads on the first run, so pages
 * that are only read never download it. Limits live here, so they change in one place.
 */
@Service()
export class RunnerService {
  async run(request: RunRequest, onLog?: (line: LogLine) => void): Promise<RunResult> {
    const env = request.env ?? 'worker';
    try {
      const [{ runCode }, { siteSandbox }, { withPage }] = await Promise.all([
        import('./run-code'),
        import('./site-sandbox'),
        import('./with-page'),
      ]);
      // For Safari, see TEST FOCUS in public/sandbox/runtime.js
      const code = request.page
        ? withPage(`__jspRememberFocus();${request.code}`, request.page)
        : request.code;
      const factory = await siteSandbox(env, !!request.page);
      const focused = document.activeElement;
      const result = await runCode(
        factory,
        {
          code,
          tests: request.tests,
          mode: request.mode ?? 'module',
          env,
          // After the tests of a UI build there is nothing left to wait for: a clock ticks forever
          ...(request.page && { settleMs: 100 }),
        },
        (event) => {
          if (event.type === 'log') onLog?.(event.line);
        },
      );
      // The frame took the focus from the editor: give it back
      if (focused instanceof HTMLElement && document.activeElement === document.body)
        focused.focus();
      return result;
    } catch {
      // The engine itself failed to load (offline, a blocked worker): never leave Run spinning
      const text = "The sandbox couldn't start. Check your connection and press Run again.";
      const line: LogLine = { level: 'error', text, indent: 0 };
      onLog?.(line);
      return {
        ok: false,
        logs: [line],
        tests: [],
        error: { text, line: null, inTests: false },
        stopped: null,
        timersLeft: 0,
        ms: 0,
      };
    }
  }

  /** Runs a UI build in a visible frame inside `host`, and leaves it there for the reader to use. */
  async preview(host: HTMLElement, code: string, page: ExercisePage, label: string): Promise<void> {
    const [{ openPreview }, { protectLoops }, { withPage }] = await Promise.all([
      import('./site-sandbox'),
      import('./loop-protect'),
      import('./with-page'),
    ]);
    const frame = await openPreview(host, label);
    // null when a newer preview has replaced this one
    frame.contentWindow?.postMessage(
      { type: 'run', code: protectLoops(withPage(code, page), 1000), mode: 'module' },
      '*',
    );
  }

  /** Runs the code and records every step. Null when this code can't be stepped (see instrument.ts). */
  async record(code: string, mode: RunMode = 'module'): Promise<Recording | null> {
    const [{ runCode }, { siteSandbox }, { instrument }] = await Promise.all([
      import('./run-code'),
      import('./site-sandbox'),
      import('../steps/instrument'),
    ]);
    const copy = instrument(code, mode);
    if (!copy) return null;
    const factory = await siteSandbox('worker');
    const result = await runCode(factory, { code: copy.code, mode, steps: true });
    return {
      steps: result.steps ?? [],
      truncated: result.stepsTruncated ?? false,
      logs: result.logs,
      error: result.error?.text ?? null,
      pointers: copy.pointers,
    };
  }
}
