import { isPlatformBrowser } from '@angular/common';
import { afterNextRender, Component, effect, inject, PLATFORM_ID, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { BrowserStorage } from '@core/platform/browser-storage';
import { ConsoleView } from '@practice/console-view/console-view';
import { CodeEditor } from '@practice/editor/code-editor';
import { injectEngine } from '@practice/engine';
import type { LogLine, RunEnv, RunMode, RunResult } from '@practice/runner/run-code';
import { RunnerService } from '@practice/runner/runner-service';
import { fromFragment, toFragment } from '@practice/share';
import { StepThrough } from '@practice/step-through/step-through';

const DRAFT_KEY = 'jsp-playground';

const STARTER = `// Write any JavaScript and press Run (Ctrl/⌘ + Enter).
// It runs in a sandbox in your browser. Try while (true) {}: it gets stopped.
const heroes = ['Naruto', 'Goku', 'Luffy'];

console.log(heroes.map((name) => name.toUpperCase()));
console.table(heroes.map((name, i) => ({ name, rank: i + 1 })));
`;

/**
 * A full-page editor and console. Any example opens here with "Open in Playground", and Share
 * puts the code in the link (#code=…, compressed): nothing is stored on a server.
 */
@Component({
  imports: [CodeEditor, ConsoleView, NgIcon, StepThrough],
  selector: 'app-playground',
  styleUrl: './playground.scss',
  templateUrl: './playground.html',
})
export default class Playground {
  private readonly runner = inject(RunnerService);
  private readonly storage = inject(BrowserStorage);
  private readonly fragment = toSignal(inject(ActivatedRoute).fragment);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  protected readonly engine = injectEngine();

  protected readonly code = signal(STARTER);
  protected readonly mode = signal<RunMode>('module');
  protected readonly env = signal<RunEnv>('worker');
  protected readonly stepping = signal(false);
  protected readonly running = signal(false);
  protected readonly logs = signal<readonly LogLine[]>([]);
  protected readonly result = signal<RunResult | null>(null);
  protected readonly shared = signal<'idle' | 'copied' | 'failed'>('idle');
  protected readonly ready = signal(false);

  constructor() {
    // A shared link wins; else the reader's last code; else the starter
    afterNextRender(() => {
      if (!this.loadFragment(this.fragment())) {
        const draft = this.storage.get(DRAFT_KEY);
        if (draft) this.code.set(draft);
      }
      this.ready.set(true);
    });

    // "Open in Playground" from another example while this page is open
    effect(() => {
      const fragment = this.fragment();
      if (this.isBrowser && this.ready()) this.loadFragment(fragment);
    });
  }

  private loadFragment(fragment: string | null | undefined): boolean {
    const shared = fromFragment(fragment);
    if (!shared) return false;
    this.code.set(shared.code);
    this.mode.set(shared.mode);
    this.env.set(shared.env);
    this.result.set(null);
    this.logs.set([]);
    return true;
  }

  protected onCodeChange(code: string): void {
    this.code.set(code);
    this.storage.set(DRAFT_KEY, code);
  }

  protected async run(): Promise<void> {
    if (this.running()) return;
    this.stepping.set(false);
    this.running.set(true);
    this.logs.set([]);
    this.result.set(null);
    const result = await this.runner.run(
      { code: this.code(), mode: this.mode(), env: this.env() },
      (line) => this.logs.update((lines) => [...lines, line]),
    );
    this.logs.set(result.logs);
    this.result.set(result);
    this.running.set(false);
  }

  protected async share(): Promise<void> {
    const url = new URL(location.href);
    url.hash = toFragment({ code: this.code(), mode: this.mode(), env: this.env() });
    history.replaceState(history.state, '', url); // the address bar shows the link too
    try {
      await navigator.clipboard.writeText(url.href);
      this.shared.set('copied');
    } catch {
      this.shared.set('failed'); // the link is still in the address bar
    }
    setTimeout(() => this.shared.set('idle'), 2500);
  }

  protected clear(): void {
    this.code.set('');
    this.storage.set(DRAFT_KEY, '');
    this.result.set(null);
    this.logs.set([]);
  }
}
