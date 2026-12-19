import { Service } from '@angular/core';
import type { LogLine, RunEnv, RunMode, RunResult } from './run-code';

export interface RunRequest {
  code: string;
  /** Hidden tests, run in the same scope as the code. */
  tests?: string;
  mode?: RunMode;
  env?: RunEnv;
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
    const [{ runCode }, { siteSandbox }] = await Promise.all([
      import('./run-code'),
      import('./site-sandbox'),
    ]);
    const factory = await siteSandbox(env);
    return runCode(
      factory,
      { code: request.code, tests: request.tests, mode: request.mode ?? 'module', env },
      (event) => {
        if (event.type === 'log') onLog?.(event.line);
      },
    );
  }
}
