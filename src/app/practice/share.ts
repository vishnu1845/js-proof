// SHARE LINKS
// The Playground keeps code in the URL #hash, compressed with lz-string: links work without a
// server, and the code never leaves the reader's browser until they share the link themselves.
import { compressToEncodedURIComponent, decompressFromEncodedURIComponent } from 'lz-string';
import type { RunEnv, RunMode } from './runner/run-code';

export interface SharedCode {
  code: string;
  mode: RunMode;
  env: RunEnv;
}

/** { code, mode, env } → "code=…&mode=script" (the defaults are left out). */
export function toFragment({ code, mode, env }: SharedCode): string {
  const params = new URLSearchParams();
  params.set('code', compressToEncodedURIComponent(code));
  if (mode !== 'module') params.set('mode', mode);
  if (env !== 'worker') params.set('env', env);
  return params.toString();
}

/** The reverse of toFragment. null when the fragment has no readable code. */
export function fromFragment(fragment: string | null | undefined): SharedCode | null {
  if (!fragment) return null;
  const params = new URLSearchParams(fragment.replace(/^#/, ''));
  const packed = params.get('code');
  const code = packed ? decompressFromEncodedURIComponent(packed) : null;
  if (code === null || code === undefined) return null;
  return {
    code,
    mode: params.get('mode') === 'script' ? 'script' : 'module',
    env: params.get('env') === 'dom' ? 'dom' : 'worker',
  };
}
