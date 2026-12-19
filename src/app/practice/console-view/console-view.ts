import { Component, input } from '@angular/core';
import type { LogLine } from '../runner/run-code';

/** Console output, styled like DevTools: errors red, warnings amber, groups indented. */
@Component({
  selector: 'app-console-view',
  host: { role: 'log', 'aria-live': 'polite', '[attr.aria-label]': 'label()' },
  template: `
    @for (line of lines(); track $index) {
      <div class="log" [class]="'log-' + line.level" [style.padding-left.rem]="0.75 + line.indent">
        @if (line.level === 'error') {
          <span class="icon" aria-hidden="true">✕</span>
        } @else if (line.level === 'warn') {
          <span class="icon" aria-hidden="true">⚠</span>
        }
        <span class="text">{{ line.text }}</span>
      </div>
    } @empty {
      @if (empty(); as message) {
        <div class="log log-muted">{{ message }}</div>
      }
    }
  `,
  styleUrl: './console-view.scss',
})
export class ConsoleView {
  readonly lines = input.required<readonly LogLine[]>();
  /** Shown when nothing was printed. */
  readonly empty = input<string>('');
  readonly label = input('Console output');
}
