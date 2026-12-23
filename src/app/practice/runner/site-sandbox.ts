// SITE SANDBOX
// The SandboxFactory the site uses: static files from public/sandbox, so workers and frames are cached
// and no blob: workers are needed. Loop protection (acorn, ~30 kB gzip) loads only for DOM runs.
import type { SandboxFactory } from './run-code';

/** How long a new frame may take to say "ready" before we give up on it. */
const FRAME_START_MS = 5000;

let protect: ((code: string, ms: number) => string) | undefined;

export async function siteSandbox(env: 'worker' | 'dom'): Promise<SandboxFactory> {
  if (env === 'dom' && !protect) protect = (await import('./loop-protect')).protectLoops;
  return {
    worker: () => new Worker('/sandbox/worker.js', { name: 'jsproof-sandbox' }),
    // A frame that doesn't start (seen once in Firefox) is replaced by a fresh one, once
    frame: () => startFrame().catch(() => startFrame()),
    protectLoops: protect,
  };
}

/**
 * Adds an invisible <iframe sandbox="allow-scripts"> and resolves when its runtime says "ready".
 * Waiting for that message, not the load event, means the frame is listening before we post the code.
 */
function startFrame(): Promise<HTMLIFrameElement> {
  return new Promise((resolve, reject) => {
    const frame = document.createElement('iframe');
    frame.setAttribute('sandbox', 'allow-scripts'); // never add allow-same-origin
    frame.setAttribute('aria-hidden', 'true');
    // As big as the page and see-through: browsers don't lay out or draw a frame of size 0,
    // and then requestAnimationFrame never runs in it
    frame.tabIndex = -1;
    frame.style.cssText =
      'position:fixed;inset:0;width:100%;height:100%;border:0;opacity:0;pointer-events:none;z-index:-1';
    frame.src = '/sandbox/frame.html';

    const timer = setTimeout(() => {
      stop();
      frame.remove();
      reject(new Error('The sandbox did not start. Press Run again.'));
    }, FRAME_START_MS);

    function onMessage(event: MessageEvent) {
      if (event.source !== frame.contentWindow || event.data?.type !== 'ready') return;
      stop();
      resolve(frame);
    }

    function stop() {
      clearTimeout(timer);
      window.removeEventListener('message', onMessage);
    }

    window.addEventListener('message', onMessage);
    document.body.appendChild(frame);
  });
}
