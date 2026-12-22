import { Service } from '@angular/core';
import type { LogLine, RunEnv, RunMode, RunResult, Step } from './run-code';

export interface RunRequest {
  code: string;
  /** Hidden tests, run in the same scope as the code. */
  tests?: string;
  mode?: RunMode;
  env?: RunEnv;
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
      const [{ runCode }, { siteSandbox }] = await Promise.all([
        import('./run-code'),
        import('./site-sandbox'),
      ]);
      const factory = await siteSandbox(env);
      return await runCode(
        factory,
        { code: request.code, tests: request.tests, mode: request.mode ?? 'module', env },
        (event) => {
          if (event.type === 'log') onLog?.(event.line);
        },
      );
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
