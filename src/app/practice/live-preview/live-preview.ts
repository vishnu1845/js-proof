import {
  afterRenderEffect,
  Component,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { ConsoleView } from '../console-view/console-view';
import type { ExercisePage } from '../exercise.model';
import type { LogLine } from '../runner/run-code';
import { RunnerService } from '../runner/runner-service';

const MAX_LINES = 50;

/** A UI build, running in a sandboxed frame the reader can click and type in. */
@Component({
  imports: [ConsoleView, NgIcon],
  selector: 'app-live-preview',
  host: { '(window:message)': 'onMessage($event)' },
  styleUrl: './live-preview.scss',
  templateUrl: './live-preview.html',
})
export class LivePreview {
  readonly code = input.required<string>();
  readonly page = input.required<ExercisePage>();
  readonly label = input.required<string>();

  private readonly runner = inject(RunnerService);
  private readonly stage = viewChild.required<ElementRef<HTMLElement>>('stage');
  /** Counts the presses of "Start again". */
  protected readonly round = signal(0);
  /** What the code logs while the reader plays with it, errors included. */
  protected readonly lines = signal<readonly LogLine[]>([]);

  constructor() {
    afterRenderEffect(() => {
      this.round();
      this.show(this.code(), this.page(), this.label());
    });
  }

  private async show(code: string, page: ExercisePage, label: string): Promise<void> {
    this.lines.set([]);
    try {
      await this.runner.preview(this.stage().nativeElement, code, page, label);
    } catch {
      // Nothing to show: "Start again" is right there
    }
  }

  protected onMessage(event: MessageEvent): void {
    const frame = this.stage().nativeElement.querySelector('iframe');
    if (!frame || event.source !== frame.contentWindow || event.data?.type !== 'log') return;
    const { level, text, indent } = event.data as LogLine;
    this.lines.update((lines) => [...lines, { level, text, indent }].slice(-MAX_LINES));
  }

  protected restart(): void {
    this.round.update((round) => round + 1);
  }
}
