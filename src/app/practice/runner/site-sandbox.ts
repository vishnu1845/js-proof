// SITE SANDBOX
// The SandboxFactory the site uses: static files from public/sandbox, so workers and frames are cached
// and no blob: workers are needed. Loop protection (acorn, ~30 kB gzip) loads only for DOM runs.
import type { SandboxFactory } from './run-code';

/** How long a new frame may take to say "ready" before we give up on it. */
const FRAME_START_MS = 5000;

let protect: ((code: string, ms: number) => string) | undefined;

/** `focus`: the frame gets the focus, for code and tests that use focus() (UI builds). */
export async function siteSandbox(env: 'worker' | 'dom', focus = false): Promise<SandboxFactory> {
  if (env === 'dom' && !protect) protect = (await import('./loop-protect')).protectLoops;
  return {
    worker: () => new Worker('/sandbox/worker.js', { name: 'jsproof-sandbox' }),
    // A frame that doesn't start (seen once in Firefox) is replaced by a fresh one, once
    frame: async () => {
      const frame = await startFrame().catch(() => startFrame());
      // The page hands the focus over before the code runs, so it can't move in the middle of a test
      if (focus) frame.focus();
      return frame;
    },
    protectLoops: protect,
  };
}

/** An invisible frame for one run. */
function startFrame(): Promise<HTMLIFrameElement> {
  const frame = createFrame();
  frame.setAttribute('aria-hidden', 'true');
  // New Chrome versions ignore focus() in a frame nobody clicked in. Tests of tabs and menus need it
  frame.allow = 'focus-without-user-activation *';
  // As big as the page and see-through: browsers don't lay out or draw a frame of size 0,
  // and then requestAnimationFrame never runs in it
  frame.tabIndex = -1;
  frame.style.cssText =
    'position:fixed;inset:0;width:100%;height:100%;border:0;opacity:0;pointer-events:none;z-index:-1';
  return whenReady(frame, document.body);
}

/** A visible frame the reader can click and type in. It replaces the last one in `host`. */
export function openPreview(host: HTMLElement, label: string): Promise<HTMLIFrameElement> {
  const open = () => {
    const frame = createFrame();
    frame.title = label;
    frame.style.cssText = 'display:block;width:100%;height:100%;border:0';
    host.replaceChildren();
    return whenReady(frame, host);
  };
  // One more try, but not when a newer preview is already there
  return open().catch((error) => {
    if (host.childElementCount) throw error;
    return open();
  });
}

function createFrame(): HTMLIFrameElement {
  const frame = document.createElement('iframe');
  // Never add allow-same-origin. allow-forms: without it a form doesn't even fire "submit"
  frame.setAttribute('sandbox', 'allow-scripts allow-forms');
  frame.src = '/sandbox/frame.html';
  return frame;
}

/**
 * Adds the frame to the page and resolves when its runtime says "ready". Waiting for that message,
 * not the load event, means the frame is listening before we post the code.
 */
function whenReady(frame: HTMLIFrameElement, host: HTMLElement): Promise<HTMLIFrameElement> {
  return new Promise((resolve, reject) => {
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
    host.append(frame);
  });
}
