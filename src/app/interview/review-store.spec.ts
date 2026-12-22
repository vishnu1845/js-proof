import { nextReview } from './review-store';

const DAY = 24 * 60 * 60 * 1000;

describe('nextReview', () => {
  it('asks again today when the reader did not know it', () => {
    expect(nextReview(undefined, 'no', 1000)).toEqual({ rating: 'no', streak: 0, due: 1000 });
  });

  it('asks again tomorrow after "almost", and starts the streak over', () => {
    const known = { rating: 'yes', streak: 3, due: 0 } as const;
    expect(nextReview(known, 'almost', 0)).toEqual({ rating: 'almost', streak: 0, due: DAY });
  });

  it('waits longer each time the reader knew it: 1, 3, 7, then 21 days', () => {
    const days: number[] = [];
    let review = nextReview(undefined, 'yes', 0);
    for (let i = 0; i < 5; i++) {
      days.push(review.due / DAY);
      review = nextReview(review, 'yes', 0);
    }
    expect(days).toEqual([1, 3, 7, 21, 21]);
  });
});
