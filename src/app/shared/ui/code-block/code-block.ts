import { Component, input, signal } from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { CodeLang, injectHighlighted } from '@core/content/code-highlighter';
import { Html } from '@shared/html/html';

/** A highlighted, copyable code block. */
@Component({
  imports: [Html, NgIcon],
  selector: 'app-code-block',
  styleUrl: './code-block.scss',
  templateUrl: './code-block.html',
})
export class CodeBlock {
  readonly code = input.required<string>();
  readonly lang = input<CodeLang>('javascript');
  /** Shown in the header, e.g. a file path. */
  readonly label = input<string>();

  protected readonly highlighted = injectHighlighted(() => ({
    code: this.code(),
    lang: this.lang(),
  }));

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await navigator.clipboard.writeText(this.code());
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 1500);
  }
}
