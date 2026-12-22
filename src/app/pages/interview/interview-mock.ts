import { Component, computed, DestroyRef, inject, resource, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { Answer } from '@interview/answer/answer';
import { parseQuestion } from '@interview/parse-question';
import { QUESTION_CONTENT } from '@interview/question-content';
import { QUESTIONS } from '@interview/question-list';
import type { QuestionInfo } from '@interview/question.model';
import { RatingBar } from '@interview/rating/rating';
import { Rating, ReviewStore } from '@interview/review-store';
import { PROBLEMS } from '@problems/problem-list';

const QUESTIONS_PER_ROUND = 5;

/**
 * A mock round: five questions, one at a time, with a clock. What the reader didn't know last time
 * comes first, then questions they haven't seen. It ends with one problem to code.
 */
@Component({
  imports: [Answer, NgIcon, RatingBar, RouterLink],
  selector: 'app-interview-mock',
  styleUrl: './interview-mock.scss',
  templateUrl: './interview-mock.html',
})
export default class InterviewMock {
  private readonly reviews = inject(ReviewStore);

  protected readonly count = QUESTIONS_PER_ROUND;
  protected readonly round = signal<readonly QuestionInfo[]>([]);
  protected readonly index = signal(0);
  protected readonly ratings = signal<Readonly<Record<string, Rating>>>({});
  protected readonly problem = signal(PROBLEMS[0]);
  protected readonly open = signal(false);

  protected readonly current = computed<QuestionInfo | undefined>(() => this.round()[this.index()]);
  protected readonly finished = computed(
    () => this.round().length > 0 && this.index() >= this.round().length,
  );
  protected readonly known = computed(
    () => Object.values(this.ratings()).filter((rating) => rating === 'yes').length,
  );

  protected readonly answer = resource({
    params: () => this.current()?.slug,
    loader: async ({ params }) => parseQuestion((await QUESTION_CONTENT[params]()).default),
  });

  // CLOCK: counts up per question. Around two minutes is a good spoken answer.
  protected readonly seconds = signal(0);
  protected readonly clock = computed(() => {
    const seconds = this.seconds();
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  });
  private timer: ReturnType<typeof setInterval> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }

  protected start(): void {
    const first = shuffle([...this.reviews.weak(), ...this.reviews.unseen()]);
    const rest = shuffle(QUESTIONS.filter((question) => !first.includes(question)));
    this.round.set([...first, ...rest].slice(0, QUESTIONS_PER_ROUND));
    this.problem.set(shuffle(PROBLEMS)[0]);
    this.ratings.set({});
    this.index.set(0);
    this.ask();
  }

  protected next(): void {
    this.index.update((i) => i + 1);
    if (this.current()) this.ask();
  }

  protected reveal(): void {
    clearInterval(this.timer);
    this.open.set(true);
  }

  protected rate(slug: string, rating: Rating): void {
    this.ratings.update((all) => ({ ...all, [slug]: rating }));
  }

  private ask(): void {
    this.open.set(false);
    this.seconds.set(0);
    clearInterval(this.timer);
    this.timer = setInterval(() => this.seconds.update((s) => s + 1), 1000);
  }
}

/** A new array in random order (Fisher-Yates). */
function shuffle<T>(list: readonly T[]): T[] {
  const result = [...list];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
