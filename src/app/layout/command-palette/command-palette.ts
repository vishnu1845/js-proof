import { Component, computed, ElementRef, inject, signal, viewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { BUILDS } from '@builds/build-list';
import { QUESTIONS } from '@interview/question-list';
import { PROBLEMS } from '@problems/problem-list';
import { Catalog, SearchResult, topicNumber } from '@topics/catalog';
import type { GlossaryTerm } from '@glossary/glossary-terms';

/** Everything to practise, as search results. */
const PRACTICE: readonly SearchResult[] = [
  ...QUESTIONS.map(({ question, slug }) => ({
    label: question,
    context: 'Interview',
    url: `/interview/${slug}`,
  })),
  ...PROBLEMS.map(({ title, slug }) => ({
    label: title,
    context: 'Problem',
    url: `/problems/${slug}`,
  })),
  ...BUILDS.map(({ title, slug }) => ({ label: title, context: 'Build', url: `/build/${slug}` })),
];

/**
 * Quick search (Ctrl/Cmd + K or "/"), built on the native <dialog> element:
 * focus trapping, Esc to close and the backdrop come from the browser.
 */
@Component({
  imports: [RouterLink, NgIcon],
  selector: 'app-command-palette',
  styleUrl: './command-palette.scss',
  templateUrl: './command-palette.html',
})
export class CommandPalette {
  private readonly catalog = inject(Catalog);
  private readonly router = inject(Router);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected readonly query = signal('');
  protected readonly activeIndex = signal(0);

  /** Glossary terms, loaded the first time the palette opens. */
  private readonly terms = signal<readonly GlossaryTerm[]>([]);

  /** Search results, or the first lessons as suggestions when the box is empty. */
  protected readonly results = computed<SearchResult[]>(() => {
    const query = this.query();
    if (query.trim())
      return [
        ...this.catalog.search(query, 6),
        ...this.searchPractice(query).slice(0, 6),
        ...this.searchTerms(query),
      ].slice(0, 12);
    return this.catalog.lessonPath.slice(0, 6).map(({ topic, lesson, url }) => ({
      label: lesson.title,
      context: `${topicNumber(topic)} ${topic.title}`,
      url,
    }));
  });

  open(): void {
    const dialog = this.dialog().nativeElement;
    if (!dialog.open) dialog.showModal();
    if (!this.terms().length) {
      import('@glossary/glossary-terms').then(({ GLOSSARY }) => this.terms.set(GLOSSARY));
    }
  }

  close(): void {
    this.dialog().nativeElement.close();
  }

  protected onInput(value: string): void {
    this.query.set(value);
    this.activeIndex.set(0);
  }

  protected onClosed(): void {
    this.query.set('');
    this.activeIndex.set(0);
  }

  protected onKeydown(event: KeyboardEvent): void {
    const count = this.results().length;
    if (!count) return;

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      this.activeIndex.update((index) => (index + step + count) % count);
    }

    if (event.key === 'Enter') {
      event.preventDefault();
      this.router.navigateByUrl(this.results()[this.activeIndex()].url);
      this.close();
    }
  }

  private searchPractice(query: string): SearchResult[] {
    const term = query.trim().toLowerCase();
    return PRACTICE.filter(({ label }) => label.toLowerCase().includes(term));
  }

  private searchTerms(query: string): SearchResult[] {
    const term = query.trim().toLowerCase();
    return this.terms()
      .filter((entry) => entry.term.toLowerCase().includes(term))
      .map((entry) => ({ label: entry.term, context: 'Glossary', url: `/glossary/${entry.slug}` }));
  }
}
