import { Component, input, resource } from '@angular/core';
import type { LazyDefault } from '@core/models/topic.model';
import { CodeLab } from '../code-lab/code-lab';
import type { Exercise } from '../exercise.model';

/** The exercises of one lesson, loaded from its exercises.ts when the reader scrolls here. */
@Component({
  imports: [CodeLab],
  selector: 'app-practice-section',
  template: `
    @if (exercises.value(); as list) {
      @for (exercise of list; track exercise.id; let i = $index) {
        <app-code-lab [exercise]="exercise" [index]="i" [lessonKey]="lessonKey()" />
      }
    } @else if (exercises.error()) {
      <p class="error">The exercises didn't load. Check your connection and reload the page.</p>
    } @else {
      <p class="loading">Loading exercises…</p>
    }
  `,
  styles: `
    :host {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: var(--space-5);
    }

    .loading,
    .error {
      margin: 0;
      color: var(--text-faint);
    }
  `,
})
export class PracticeSection {
  readonly load = input.required<LazyDefault<Exercise[]>>();
  readonly lessonKey = input.required<string>();

  protected readonly exercises = resource({
    params: () => this.load(),
    loader: async ({ params }) => (await params()).default,
  });
}
