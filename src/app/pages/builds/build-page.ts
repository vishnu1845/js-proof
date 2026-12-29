import { afterNextRender, Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { BUILDS } from '@builds/build-list';
import type { Build } from '@builds/build.model';
import { notFoundStatus } from '@core/seo/not-found-status';
import { CodeLab } from '@practice/code-lab/code-lab';
import type { Exercise } from '@practice/exercise.model';
import { LivePreview } from '@practice/live-preview/live-preview';
import { PracticeStore } from '@practice/practice-store';
import { CodeBlock } from '@shared/ui/code-block/code-block';
import { Markdown } from '@shared/ui/markdown/markdown';

/** One UI build: use the finished one, build your own next to a live preview, then compare. */
@Component({
  imports: [CodeBlock, CodeLab, LivePreview, Markdown, NgIcon, RouterLink],
  selector: 'app-build-page',
  styleUrl: '../problems/problem-page.scss',
  templateUrl: './build-page.html',
})
export default class BuildPage {
  /** From the URL and the route's resolver (withComponentInputBinding). */
  readonly slug = input.required<string>();
  readonly build = input.required<Build>();

  private readonly store = inject(PracticeStore);
  /** Saved progress is read after the first render, so it matches the prerendered page. */
  private readonly ready = signal(false);

  protected readonly total = BUILDS.length;
  protected readonly index = computed(() => BUILDS.findIndex(({ slug }) => slug === this.slug()));
  protected readonly info = computed(() => BUILDS[this.index()]);
  protected readonly previous = computed(() => BUILDS[this.index() - 1]);
  protected readonly next = computed(() => BUILDS[this.index() + 1]);
  protected readonly solved = computed(
    () => this.ready() && this.store.get(`build/${this.slug()}`).status === 'solved',
  );

  /** The practice card: the same one the lessons use, with a page to work on. */
  protected readonly exercise = computed<Exercise>(() => {
    const { starter, tests, hints, page, solution, remember } = this.build();
    return {
      id: this.slug(),
      kind: 'write',
      title: 'Your version',
      level: this.info().level,
      prompt:
        'Press **Run** to see your code in the preview and to run the hidden tests. `console.log` works too.',
      env: 'dom',
      page,
      starter,
      tests,
      hints,
      solution,
      explanation: remember,
    };
  });

  constructor() {
    notFoundStatus(() => !this.info());
    afterNextRender(() => this.ready.set(true));
  }
}
