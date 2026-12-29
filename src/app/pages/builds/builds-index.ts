import { afterNextRender, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { BUILDS } from '@builds/build-list';
import { PracticeStore } from '@practice/practice-store';

/** /build: the UI round. What to build, in which order, and how to work in the interview. */
@Component({
  imports: [NgIcon, RouterLink],
  selector: 'app-builds-index',
  styleUrl: '../problems/problems-index.scss',
  templateUrl: './builds-index.html',
})
export default class BuildsIndex {
  private readonly store = inject(PracticeStore);
  /** Saved progress is read after the first render, so it matches the prerendered page. */
  private readonly ready = signal(false);

  protected readonly total = BUILDS.length;
  protected readonly builds = computed(() =>
    BUILDS.map((build) => ({
      ...build,
      solved: this.ready() && this.store.get(`build/${build.slug}`).status === 'solved',
    })),
  );
  protected readonly solvedCount = computed(
    () => this.builds().filter(({ solved }) => solved).length,
  );
  protected readonly nextUp = computed(
    () => this.builds().find(({ solved }) => !solved) ?? this.builds()[0],
  );

  constructor() {
    afterNextRender(() => this.ready.set(true));
  }
}
