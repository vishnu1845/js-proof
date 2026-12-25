import {
  Directive,
  DOCUMENT,
  effect,
  ElementRef,
  inject,
  input,
  SecurityContext,
} from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

/**
 * Like binding [innerHTML] on this component or directive, but it leaves the element alone when
 * the server already rendered the same HTML. Writing it again makes the browser paint the text
 * twice, which phones feel. Strings are sanitized, as [innerHTML] does.
 */
export function writeHtml(source: () => string | SafeHtml): void {
  const host: HTMLElement = inject(ElementRef).nativeElement;
  const sanitizer = inject(DomSanitizer);
  const document = inject(DOCUMENT);

  effect(() => {
    const html = sanitizer.sanitize(SecurityContext.HTML, source()) ?? '';
    if (host.innerHTML && host.innerHTML === asBrowserHtml(html, document)) return;
    host.innerHTML = html;
  });
}

/** writeHtml() for a plain element in a template: <div [appHtml]="html"></div> */
@Directive({ selector: '[appHtml]' })
export class Html {
  readonly appHtml = input.required<string | SafeHtml>();

  constructor() {
    writeHtml(this.appHtml);
  }
}

/** The same HTML the way the browser writes it back: &#39; becomes ', and so on. */
function asBrowserHtml(html: string, document: Document): string {
  const template = document.createElement('template');
  template.innerHTML = html;
  return template.innerHTML;
}
