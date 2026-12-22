import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { notFoundStatus } from '@core/seo/not-found-status';
import { Answer } from '@interview/answer/answer';
import { QUESTION_GROUPS, QUESTIONS } from '@interview/question-list';
import type { QuestionAnswer } from '@interview/question.model';
import { RatingBar } from '@interview/rating/rating';
import { ReviewStore } from '@interview/review-store';

/** One interview question: answer it yourself first, then compare and rate yourself. */
@Component({
  imports: [Answer, NgIcon, RatingBar, RouterLink],
  selector: 'app-interview-question',
  styleUrl: './interview-question.scss',
  templateUrl: './interview-question.html',
})
export default class InterviewQuestion {
  /** From the URL and the route's resolver (withComponentInputBinding). */
  readonly slug = input.required<string>();
  readonly answer = input.required<QuestionAnswer>();

  private readonly reviews = inject(ReviewStore);

  protected readonly total = QUESTIONS.length;
  protected readonly index = computed(() =>
    QUESTIONS.findIndex((question) => question.slug === this.slug()),
  );
  protected readonly info = computed(() => QUESTIONS[this.index()]);
  protected readonly group = computed(
    () => QUESTION_GROUPS.find(({ questions }) => questions.includes(this.info()))?.title,
  );
  protected readonly previous = computed(() => QUESTIONS[this.index() - 1]);
  protected readonly next = computed(() => QUESTIONS[this.index() + 1]);
  /** While reviewing, go to the next one that is due instead of the next in the list. */
  protected readonly nextDue = computed(() =>
    this.reviews.due().find(({ slug }) => slug !== this.slug()),
  );
  /** Closed again for every question. */
  protected readonly open = linkedSignal({ source: this.slug, computation: () => false });

  constructor() {
    notFoundStatus(() => !this.info());
  }
}
