import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

/** Shown for any URL the router can't match: an old link, or a lesson that isn't live yet. */
@Component({
  imports: [RouterLink],
  selector: 'app-not-found',
  styles: `
    :host {
      display: grid;
      gap: var(--space-5);
      justify-items: start;
      max-width: 40rem;
      padding-top: var(--space-7);
    }

    .console {
      max-width: 100%;
      margin: 0;
      padding: var(--space-3) var(--space-4);
      border: 1px solid var(--border);
      border-left: 3px solid var(--danger);
      border-radius: var(--radius-sm);
      background: var(--code-bg);
      font-family: var(--font-mono);
      font-size: var(--fs-sm);
      overflow-wrap: anywhere;
      white-space: pre-wrap;
    }

    p {
      color: var(--text-muted);
      font-size: var(--fs-md);
    }
  `,
  template: `
    <pre class="console">ReferenceError: {{ segment() || 'page' }} is not defined</pre>
    <h1>This page doesn't exist</h1>
    <p>
      The link may be old, or the lesson isn't live yet. Every topic in the syllabus is listed on
      the home page, with the ones that are ready.
    </p>
    <a class="btn btn-primary" routerLink="/">Open the syllabus</a>
  `,
})
export default class NotFound {
  private readonly router = inject(Router);

  /** "/old/lesson?x=1" → "old/lesson" */
  protected readonly segment = computed(() => this.router.url.split(/[?#]/)[0].slice(1));
}
