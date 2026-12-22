import { Component, computed, inject, input, output } from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { Rating, ReviewStore } from '../review-store';

const CHOICES: { rating: Rating; label: string }[] = [
  { rating: 'no', label: 'Not yet' },
  { rating: 'almost', label: 'Almost' },
  { rating: 'yes', label: 'Knew it' },
];

const DAY = 24 * 60 * 60 * 1000;

/** "How did it go?" The answer decides when the question comes back (ReviewStore). */
@Component({
  imports: [NgIcon],
  selector: 'app-rating',
  template: `
    <p class="ask" id="rating-label">How was your own answer?</p>
    <div class="choices" role="group" aria-labelledby="rating-label">
      @for (choice of choices; track choice.rating) {
        <button
          type="button"
          [class]="'is-' + choice.rating"
          [attr.aria-pressed]="review()?.rating === choice.rating"
          (click)="rate(choice.rating)"
        >
          @if (review()?.rating === choice.rating) {
            <ng-icon name="lucideCheck" aria-hidden="true" />
          }
          {{ choice.label }}
        </button>
      }
    </div>
    <p class="when" role="status">{{ when() }}</p>
  `,
  styleUrl: './rating.scss',
})
export class RatingBar {
  readonly slug = input.required<string>();
  readonly rated = output<Rating>();

  private readonly store = inject(ReviewStore);
  protected readonly choices = CHOICES;
  protected readonly review = computed(() => this.store.get(this.slug()));

  protected readonly when = computed(() => {
    const review = this.review();
    if (!review) return '';
    const days = Math.round((review.due - Date.now()) / DAY);
    if (days < 1) return 'It stays in today’s review.';
    return `You’ll see it again in ${days === 1 ? '1 day' : `${days} days`}.`;
  });

  protected rate(rating: Rating): void {
    this.store.rate(this.slug(), rating);
    this.rated.emit(rating);
  }
}
