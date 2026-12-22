import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  PLATFORM_ID,
  resource,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { CodeHighlighter } from '@core/content/code-highlighter';
import type { RunExample as Example } from '@core/content/notes';
import { ConsoleView } from '../console-view/console-view';
import { CodeEditor } from '../editor/code-editor';
import { injectEngine } from '../engine';
import { expectedOutput, printedLines, sameOutput } from '../printed-output';
import type { LogLine, RunResult } from '../runner/run-code';
import { RunnerService } from '../runner/runner-service';
import { StepThrough } from '../step-through/step-through';

/**
 * A ```js run block of the notes. The server renders plain code and the recorded output (SEO, no
 * layout shift). Run executes it in a sandbox; Edit swaps in the editor (lazy, CodeMirror) so the
 * reader can change anything and run their own version. Step plays the run line by line.
 */
@Component({
  imports: [ConsoleView, CodeEditor, NgIcon, StepThrough],
  selector: 'app-run-example',
  styleUrl: './run-example.scss',
  templateUrl: './run-example.html',
})
export class RunExample {
  readonly example = input.required<Example>();

  private readonly runner = inject(RunnerService);
  private readonly router = inject(Router);
  private readonly highlighter = inject(CodeHighlighter);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  protected readonly engine = injectEngine();

  /** The code on screen: the original until the reader edits it. */
  protected readonly code = linkedSignal(() => this.example().code);
  protected readonly editing = signal(false);
  protected readonly stepping = signal(false);
  protected readonly running = signal(false);
  protected readonly logs = signal<readonly LogLine[]>([]);
  protected readonly result = signal<RunResult | null>(null);
  protected readonly copied = signal(false);

  protected readonly changed = computed(() => this.code() !== this.example().code);
  protected readonly expected = computed(
    () => expectedOutput(this.example().outputs, this.engine()?.id ?? null) ?? null,
  );

  /** After a run of the original code: does this browser print what the author recorded? */
  protected readonly matches = computed(() => {
    const result = this.result();
    const expected = this.expected();
    if (!result || !expected || this.changed()) return null;
    return sameOutput(expected, printedLines(result.logs));
  });

  protected readonly highlighted = resource({
    params: () => (this.isBrowser ? this.code() : undefined),
    loader: ({ params }) => this.highlighter.toHtml(params, 'javascript'),
  });

  protected async run(): Promise<void> {
    if (this.running()) return;
    this.stepping.set(false);
    this.running.set(true);
    this.logs.set([]);
    this.result.set(null);
    const { mode, env } = this.example();
    const result = await this.runner.run({ code: this.code(), mode, env }, (line) =>
      this.logs.update((lines) => [...lines, line]),
    );
    this.logs.set(result.logs);
    this.result.set(result);
    this.running.set(false);
  }

  protected toggleEdit(): void {
    this.stepping.set(false);
    this.editing.update((on) => !on);
  }

  protected toggleSteps(): void {
    this.editing.set(false);
    this.stepping.update((on) => !on);
  }

  protected reset(): void {
    this.code.set(this.example().code);
    this.result.set(null);
    this.logs.set([]);
  }

  protected async copy(): Promise<void> {
    await navigator.clipboard.writeText(this.code());
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 1500);
  }

  protected async openInPlayground(): Promise<void> {
    const { toFragment } = await import('../share');
    const { mode, env } = this.example();
    await this.router.navigate(['/playground'], {
      fragment: toFragment({ code: this.code(), mode, env }),
    });
  }
}
