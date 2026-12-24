import {
  afterNextRender,
  computed,
  DestroyRef,
  DOCUMENT,
  inject,
  Service,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { BrowserStorage } from '../platform/browser-storage';

const SNOW_KEY = 'jsp-snow';

/** Where on the screen the confetti starts. */
export interface Burst {
  x: number;
  y: number;
}

/**
 * The fun part: snow and confetti. This store decides when, layout/effects draws it.
 * Snow starts by itself only on the home page in the holiday season, so lessons stay calm.
 * The button in the top bar turns it on or off everywhere, and that choice is saved.
 */
@Service()
export class EffectsStore {
  private readonly storage = inject(BrowserStorage);
  private readonly window = inject(DOCUMENT).defaultView;

  private readonly choice = signal<string | null>(null);
  private readonly season = signal(false);
  private readonly onHome = signal(false);

  readonly snowing = computed(() => {
    const choice = this.choice();
    return choice ? choice === 'on' : this.season() && this.onHome();
  });
  readonly burst = signal<Burst | null>(null);

  constructor() {
    const router = inject(Router);
    router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(inject(DestroyRef)),
      )
      .subscribe((event) => this.onHome.set(isHome(event.urlAfterRedirects)));

    // After the first render, so the server HTML and the first browser render match
    afterNextRender(() => {
      this.onHome.set(isHome(router.url));
      this.season.set(isSnowSeason(new Date()) && !this.prefersCalm());
      this.choice.set(this.storage.get(SNOW_KEY));
    });
  }

  toggleSnow(): void {
    this.choice.set(this.snowing() ? 'off' : 'on');
    this.storage.set(SNOW_KEY, this.choice()!);
  }

  /** Confetti from the middle of an element. Readers who ask for less motion get none. */
  celebrate(element: Element): void {
    if (this.prefersCalm()) return;
    const box = element.getBoundingClientRect();
    this.burst.set({ x: box.left + box.width / 2, y: box.top + box.height / 2 });
  }

  private prefersCalm(): boolean {
    return !!this.window?.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  }
}

/** 1 December to 15 January. */
export function isSnowSeason(date: Date): boolean {
  const month = date.getMonth();
  return month === 11 || (month === 0 && date.getDate() <= 15);
}

function isHome(url: string): boolean {
  return /^\/?([?#]|$)/.test(url);
}
