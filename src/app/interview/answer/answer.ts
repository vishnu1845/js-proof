import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { RunExample } from '@practice/run-example/run-example';
import { findProblem } from '@problems/problem-list';
import { Markdown } from '@shared/ui/markdown/markdown';
import { Catalog } from '@topics/catalog';
import type { QuestionAnswer, QuestionInfo } from '../question.model';

/** A full interview answer: what to say, what to add, the proof, the trap and the follow-ups. */
@Component({
  imports: [Markdown, NgIcon, RouterLink, RunExample],
  selector: 'app-answer',
  styleUrl: './answer.scss',
  templateUrl: './answer.html',
})
export class Answer {
  readonly info = input.required<QuestionInfo>();
  readonly answer = input.required<QuestionAnswer>();

  private readonly catalog = inject(Catalog);

  protected readonly lessons = computed(() =>
    this.info().lessons.flatMap((url) => {
      const ref = this.catalog.lessonPath.find((item) => item.url === url);
      return ref ? [{ url, title: ref.lesson.title }] : [];
    }),
  );
  protected readonly problems = computed(() =>
    this.info().problems.flatMap((slug) => findProblem(slug) ?? []),
  );
}
