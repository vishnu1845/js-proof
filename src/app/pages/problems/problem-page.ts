import {
  afterNextRender,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { notFoundStatus } from '@core/seo/not-found-status';
import { CodeLab } from '@practice/code-lab/code-lab';
import type { Exercise } from '@practice/exercise.model';
import { PracticeStore } from '@practice/practice-store';
import { StepThrough } from '@practice/step-through/step-through';
import { PROBLEMS } from '@problems/problem-list';
import type { Problem } from '@problems/problem.model';
import { oneLine } from '@problems/watch-program';
import { CodeBlock } from '@shared/ui/code-block/code-block';
import { Markdown } from '@shared/ui/markdown/markdown';

/**
 * One problem, in the order a good interview answer has: understand it, try it, compare the
 * approaches from simple to best, watch them run, and keep the one line worth remembering.
 */
@Component({
  imports: [CodeBlock, CodeLab, Markdown, NgIcon, RouterLink, StepThrough],
  selector: 'app-problem-page',
  styleUrl: './problem-page.scss',
  templateUrl: './problem-page.html',
})
export default class ProblemPage {
  /** From the URL and the route's resolver (withComponentInputBinding). */
  readonly slug = input.required<string>();
  readonly problem = input.required<Problem>();

  private readonly store = inject(PracticeStore);
  /** Saved progress is read after the first render, so it matches the prerendered page. */
  private readonly ready = signal(false);

  protected readonly total = PROBLEMS.length;
  protected readonly index = computed(() =>
    PROBLEMS.findIndex((problem) => problem.slug === this.slug()),
  );
  protected readonly info = computed(() => PROBLEMS[this.index()]);
  protected readonly previous = computed(() => PROBLEMS[this.index() - 1]);
  protected readonly next = computed(() => PROBLEMS[this.index() + 1]);
  protected readonly solved = computed(
    () => this.ready() && this.store.get(`problems/${this.slug()}`).status === 'solved',
  );
  protected readonly watchCall = computed(() =>
    this.info().track === 'logic' ? oneLine(this.problem().watch) : undefined,
  );

  /** The approach whose player is open. One at a time, and closed again for the next problem. */
  protected readonly watching = linkedSignal<string, string | null>({
    source: this.slug,
    computation: () => null,
  });

  /** The practice card: the same one the lessons use. */
  protected readonly exercise = computed<Exercise>(() => {
    const { starter, tests, hints, approaches, remember } = this.problem();
    return {
      id: this.slug(),
      kind: 'write',
      title: 'Your solution',
      level: this.info().level,
      prompt:
        'Any approach that passes the tests is fine. Make it work first, then make it better.',
      starter,
      tests,
      hints,
      solution: `${approaches.at(-1)?.code}\n`,
      explanation: remember,
    };
  });

  constructor() {
    notFoundStatus(() => !this.info());
    afterNextRender(() => this.ready.set(true));
  }

  protected toggleWatch(name: string): void {
    this.watching.update((open) => (open === name ? null : name));
  }

  /** The code to play for the js track, where "Watch" is a few lines that use the helper. */
  protected watchCode(code: string): string {
    return this.watchCall() ? code : `${code}\n\n${this.problem().watch}`;
  }
}
