import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { BUILDS } from '@builds/build-list';
import { interviewerPrompt } from '@interview/interviewer-prompt';
import { QUESTION_GROUPS, QUESTIONS } from '@interview/question-list';
import { ReviewStore } from '@interview/review-store';
import { PROBLEMS } from '@problems/problem-list';

const RATING_LABEL = { yes: 'Knew it', almost: 'Almost', no: 'Not yet' } as const;

/** /interview: the 55 questions by group, how ready the reader is, and what to do today. */
@Component({
  imports: [NgIcon, RouterLink],
  selector: 'app-interview-index',
  styleUrl: './interview-index.scss',
  templateUrl: './interview-index.html',
})
export default class InterviewIndex {
  protected readonly reviews = inject(ReviewStore);
  protected readonly groups = QUESTION_GROUPS;
  protected readonly total = QUESTIONS.length;
  protected readonly problemCount = PROBLEMS.length;
  protected readonly ratingLabel = RATING_LABEL;
  protected readonly copied = signal(false);

  protected readonly percent = computed(() =>
    Math.round((this.reviews.readyCount() / this.total) * 100),
  );
  /** Due today first, then the first one not seen yet. */
  protected readonly nextUp = computed(
    () => this.reviews.due()[0] ?? this.reviews.unseen()[0] ?? QUESTIONS[0],
  );

  /** One week before the interview, one to two hours a day. */
  protected readonly plan = [
    {
      day: 1,
      learn: 'The basics',
      solve: ['reverse-number', 'valid-palindrome', 'two-sum'],
      build: ['counter', 'accordion'],
    },
    {
      day: 2,
      learn: 'Functions and scope',
      solve: ['valid-anagram', 'debounce', 'memoize'],
      build: ['star-rating'],
    },
    {
      day: 3,
      learn: 'Objects and classes',
      solve: ['deep-clone', 'event-emitter'],
      build: ['todo-list'],
    },
    {
      day: 4,
      learn: 'Arrays and loops',
      solve: ['array-reduce', 'flatten-array', 'move-zeroes'],
      build: ['tic-tac-toe'],
    },
    {
      day: 5,
      learn: 'Async JavaScript',
      solve: ['promise-all', 'throttle'],
      build: ['stopwatch', 'autocomplete'],
    },
    {
      day: 6,
      learn: 'In the browser, going deeper',
      solve: ['valid-parentheses', 'async-pool'],
      build: ['tabs', 'modal'],
    },
    {
      day: 7,
      learn: 'Weak questions, then a mock round',
      solve: ['longest-unique-substring'],
      build: ['otp-input'],
    },
  ].map((item) => ({
    ...item,
    solve: PROBLEMS.filter(({ slug }) => item.solve.includes(slug)),
    build: BUILDS.filter(({ slug }) => item.build.includes(slug)),
  }));

  protected async copyPrompt(): Promise<void> {
    const weak = [...this.reviews.weak(), ...this.reviews.unseen()].slice(0, 8);
    const questions = weak.length ? weak : QUESTIONS.slice(0, 8);
    await navigator.clipboard.writeText(interviewerPrompt(questions, 'Two Sum'));
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2500);
  }
}
