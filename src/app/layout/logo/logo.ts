import { Component } from '@angular/core';

/**
 * The JSProof mark: "JS" on the brand gradient, in a rounded square like the JavaScript logo.
 * Built with CSS so it follows the accent preset and needs no image.
 */
@Component({
  selector: 'app-logo',
  styles: `
    :host {
      display: inline-grid;
      place-items: end;
      flex-shrink: 0;
      width: 1.6rem;
      height: 1.6rem;
      padding: 0.1rem 0.16rem;
      border-radius: 0.35rem;
      background: var(--gradient);
      color: var(--on-gradient);
      font: 800 0.72rem/1 var(--font-sans);
      letter-spacing: -0.02em;
    }
  `,
  template: `<span aria-hidden="true">JS</span>`,
})
export class Logo {}
