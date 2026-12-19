import { Component, computed, input } from '@angular/core';
import type { Lesson } from '@core/models/topic.model';
import { PracticeSection } from '@practice/practice-section/practice-section';

/**
 * The routed part of a lesson, under the notes that TopicShell renders: the Practice section.
 * Exercises, the editor and the sandbox load only when the reader scrolls to Practice.
 */
@Component({
  imports: [PracticeSection],
  selector: 'app-lesson-body',
  template: `
    @if (lesson().exercises; as exercises) {
      <section class="practice" id="practice" aria-labelledby="practice-title">
        <h3 class="practice-title" id="practice-title">Practice</h3>
        <p class="lead">
          Write and run real code. Tests check your answer, hints unlock one at a time, and the
          solution stays hidden until you ask for it. Your code and progress are saved in this
          browser.
        </p>
        @defer (on viewport) {
          <app-practice-section [load]="exercises" [lessonKey]="lessonKey()" />
        } @placeholder {
          <p class="placeholder">Loading exercises…</p>
        }
      </section>
    }
  `,
  styles: `
    :host {
      display: block;
    }

    .practice {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: var(--space-3);
      scroll-margin-top: calc(var(--topbar-height) + var(--space-4));
    }

    .practice-title {
      font-size: var(--fs-md);
    }

    .lead,
    .placeholder {
      margin: 0;
      color: var(--text-muted);
    }

    .placeholder {
      min-height: 20rem; // about one card, so the page doesn't jump when the cards arrive
      color: var(--text-faint);
    }
  `,
})
export default class LessonBody {
  /** Bound from route data by withComponentInputBinding(). */
  readonly lesson = input.required<Lesson>();
  readonly topicSlug = input.required<string>();

  protected readonly lessonKey = computed(() => `${this.topicSlug()}/${this.lesson().slug}`);
}
