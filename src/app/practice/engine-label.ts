// ENGINE LABEL
// "Chrome 158 · V8": shown under every run, so the reader knows which engine answered.

export type EngineId = 'chromium' | 'firefox' | 'webkit';

export interface Engine {
  id: EngineId | null;
  label: string;
}

/** Reads the browser and its JavaScript engine from a user agent string. */
export function engineFromUserAgent(ua: string): Engine {
  const match = (pattern: RegExp) => pattern.exec(ua)?.[1];
  const edge = match(/Edg\/(\d+)/);
  if (edge) return { id: 'chromium', label: `Edge ${edge} · V8` };
  const firefox = match(/Firefox\/(\d+)/);
  if (firefox) return { id: 'firefox', label: `Firefox ${firefox} · SpiderMonkey` };
  const chrome = match(/(?:Chrome|HeadlessChrome)\/(\d+)/);
  if (chrome) return { id: 'chromium', label: `Chrome ${chrome} · V8` };
  const safari = match(/Version\/([\d.]+).*Safari/);
  if (safari) return { id: 'webkit', label: `Safari ${safari} · JavaScriptCore` };
  if (/AppleWebKit/.test(ua)) return { id: 'webkit', label: 'WebKit · JavaScriptCore' };
  return { id: null, label: 'your browser' };
}
