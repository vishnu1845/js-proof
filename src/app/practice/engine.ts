import { isPlatformBrowser } from '@angular/common';
import { afterNextRender, inject, PLATFORM_ID, signal, Signal } from '@angular/core';
import { Engine, engineFromUserAgent } from './engine-label';

/**
 * The reader's engine ("Chrome 158 · V8"), read after the first render so the prerendered HTML and
 * the first browser render match. Call it in a component's constructor (injection context).
 */
export function injectEngine(): Signal<Engine | null> {
  const engine = signal<Engine | null>(null);
  if (isPlatformBrowser(inject(PLATFORM_ID))) {
    afterNextRender(() => engine.set(engineFromUserAgent(navigator.userAgent)));
  }
  return engine.asReadonly();
}
