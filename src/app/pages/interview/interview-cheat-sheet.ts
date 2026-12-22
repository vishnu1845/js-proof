import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { QUESTION_GROUPS, QUESTIONS } from '@interview/question-list';
import type { QuestionAnswer } from '@interview/question.model';
import { Markdown } from '@shared/ui/markdown/markdown';

/** Every short answer on one page: for the evening before, or to print. */
@Component({
  imports: [Markdown, NgIcon, RouterLink],
  selector: 'app-interview-cheat-sheet',
  template: `
    <nav class="crumbs" aria-label="Breadcrumb">
      <a routerLink="/interview">Interview</a>
      <ng-icon name="lucideChevronRight" aria-hidden="true" />
      <span>Cheat sheet</span>
    </nav>
    <header>
      <h1>Cheat sheet</h1>
      <p>
        Learn the first line of each by heart. The text below it is what to say next. If one is not
        clear, open it.
      </p>
    </header>
    @for (group of groups; track group.id) {
      <section [attr.aria-labelledby]="group.id">
        <h2 [id]="group.id">{{ group.title }}</h2>
        @for (item of group.questions; track item.slug) {
          <article>
            <h3>
              <a [routerLink]="['/interview', item.slug]">{{ item.question }}</a>
            </h3>
            <app-markdown class="remember" [content]="answers()[item.slug].remember" />
            <app-markdown [content]="answers()[item.slug].answer" />
          </article>
        }
      </section>
    }
  `,
  styleUrl: './interview-cheat-sheet.scss',
})
export default class InterviewCheatSheet {
  readonly answers = input.required<Record<string, QuestionAnswer>>();
  protected readonly groups = QUESTION_GROUPS;
  protected readonly total = QUESTIONS.length;
}
