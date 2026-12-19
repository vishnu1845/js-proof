// SITE SANDBOX
// The SandboxFactory the site uses: static files from public/sandbox, so workers and frames are cached
// and no blob: workers are needed. Loop protection (acorn, ~30 kB gzip) loads only for DOM runs.
import type { SandboxFactory } from './run-code';

let protect: ((code: string, ms: number) => string) | undefined;

export async function siteSandbox(env: 'worker' | 'dom'): Promise<SandboxFactory> {
  if (env === 'dom' && !protect) protect = (await import('./loop-protect')).protectLoops;
  return {
    worker: () => new Worker('/sandbox/worker.js', { name: 'jsproof-sandbox' }),
    frame: () =>
      new Promise((resolve) => {
        const frame = document.createElement('iframe');
        frame.setAttribute('sandbox', 'allow-scripts'); // never add allow-same-origin
        frame.setAttribute('aria-hidden', 'true');
        frame.style.cssText = 'position:absolute;width:0;height:0;border:0;visibility:hidden';
        frame.src = '/sandbox/frame.html';
        frame.onload = () => resolve(frame);
        document.body.appendChild(frame);
      }),
    protectLoops: protect,
  };
}
