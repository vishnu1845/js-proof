import { afterNextRender, computed, inject, Service, signal } from '@angular/core';
import { BrowserStorage } from '@core/platform/browser-storage';
import { QUESTIONS } from './question-list';

/** How the reader judged their own answer. */
export type Rating = 'no' | 'almost' | 'yes';

export interface Review {
  rating: Rating;
  /** How many times in a row they knew it. */
  streak: number;
  /** When to ask again, as a time in milliseconds. */
  due: number;
}

const KEY = 'jsp-interview';
const DAY = 24 * 60 * 60 * 1000;
/** Days until the next review after knowing it once, twice, three times… */
const DAYS_AFTER_YES = [1, 3, 7, 21];

/** The next review: soon when it was hard, later and later when it was easy. */
export function nextReview(previous: Review | undefined, rating: Rating, now: number): Review {
  if (rating === 'no') return { rating, streak: 0, due: now };
  if (rating === 'almost') return { rating, streak: 0, due: now + DAY };
  const streak = (previous?.streak ?? 0) + 1;
  const days = DAYS_AFTER_YES[Math.min(streak, DAYS_AFTER_YES.length) - 1];
  return { rating, streak, due: now + days * DAY };
}

/**
 * Interview practice, kept in this browser: how well each question went and when to see it again.
 * It loads after the first render, so the server HTML and the first browser render match.
 */
@Service()
export class ReviewStore {
  private readonly storage = inject(BrowserStorage);
  private readonly reviews = signal<Readonly<Record<string, Review>>>({});
  private readonly now = signal(0);

  readonly readyCount = computed(
    () => QUESTIONS.filter(({ slug }) => this.reviews()[slug]?.rating === 'yes').length,
  );
  /** Seen before, and time to answer again. The weakest first. */
  readonly due = computed(() =>
    QUESTIONS.filter(({ slug }) => (this.reviews()[slug]?.due ?? Infinity) <= this.now()).sort(
      (a, b) => this.reviews()[a.slug].streak - this.reviews()[b.slug].streak,
    ),
  );
  readonly unseen = computed(() => QUESTIONS.filter(({ slug }) => !this.reviews()[slug]));
  /** Seen, but not known yet. */
  readonly weak = computed(() =>
    QUESTIONS.filter(({ slug }) => ['no', 'almost'].includes(this.reviews()[slug]?.rating)),
  );

  constructor() {
    afterNextRender(() => {
      this.reviews.set(readReviews(this.storage.get(KEY)));
      this.now.set(Date.now());
    });
  }

  get(slug: string): Review | undefined {
    return this.reviews()[slug];
  }

  rate(slug: string, rating: Rating): void {
    const review = nextReview(this.reviews()[slug], rating, Date.now());
    this.reviews.update((all) => ({ ...all, [slug]: review }));
    this.now.set(Date.now());
    this.storage.set(KEY, JSON.stringify(this.reviews()));
  }
}

function readReviews(raw: string | null): Record<string, Review> {
  try {
    const saved: unknown = JSON.parse(raw ?? '{}');
    if (typeof saved !== 'object' || saved === null) return {};
    return Object.fromEntries(Object.entries(saved).filter(([, review]) => isReview(review)));
  } catch {
    return {};
  }
}

function isReview(value: unknown): value is Review {
  const review = value as Partial<Review> | null;
  return (
    ['no', 'almost', 'yes'].includes(review?.rating ?? '') &&
    typeof review?.streak === 'number' &&
    typeof review.due === 'number'
  );
}
