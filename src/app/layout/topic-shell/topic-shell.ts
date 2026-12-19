import { ViewportScroller } from '@angular/common';
import {
  afterNextRender,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  Injector,
  input,
  resource,
  signal,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { parseNotes } from '@core/content/notes';
import { EsTag, Lesson, Topic } from '@core/models/topic.model';
import { ProgressStore } from '@core/progress/progress-store';
import { CodeBlock } from '@shared/ui/code-block/code-block';
import { Markdown } from '@shared/ui/markdown/markdown';
import { RunExample } from '@practice/run-example/run-example';
import { APP_LINKS } from '@core/app-links';
import { termSlug } from '@core/content/notes';
import { Catalog, lessonUrl, topicFolder, topicNumber } from '@topics/catalog';

/**
 * The page frame for every lesson:
 * topic header → lesson links → definition → notes → practice → previous / next.
 * The practice section and demos are the routed child, rendered in the <router-outlet>.
 */
@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgIcon, Markdown, CodeBlock, RunExample],
  selector: 'app-topic-shell',
  host: { '(document:keydown)': 'onKeydown($event)' },
  styleUrl: './topic-shell.scss',
  templateUrl: './topic-shell.html',
})
export default class TopicShell {
  private readonly catalog = inject(Catalog);
  private readonly router = inject(Router);
  private readonly injector = inject(Injector);
  private readonly lessonNav = viewChild<ElementRef<HTMLElement>>('lessonNav');
  protected readonly progress = inject(ProgressStore);

  /** Bound from route data by withComponentInputBinding(). */
  readonly topic = input.required<Topic>();

  protected readonly lesson = signal<Lesson | undefined>(undefined);

  protected readonly number = computed(() => topicNumber(this.topic()));
  protected readonly part = computed(() => this.catalog.partOf(this.topic()));

  protected readonly neighbours = computed(() => {
    const lesson = this.lesson();
    return lesson ? this.catalog.neighbours(this.topic(), lesson) : {};
  });

  /** The lesson's notes.md on GitHub, opened in the web editor. */
  protected readonly editUrl = computed(() => {
    const lesson = this.lesson();
    if (!lesson || !APP_LINKS.repoIsPublic) return null;
    const path = `src/app/topics/${topicFolder(this.topic())}/${lesson.slug}/notes.md`;
    return `${APP_LINKS.repo}/edit/main/${path}`;
  });

  /** 'es2015' → "ES2015", 'web' → "Web API": the badge in the lesson header. */
  protected esLabel(tag: EsTag): string {
    if (tag === 'web') return 'Web API';
    if (tag === 'node') return 'Node.js';
    return tag.toUpperCase();
  }

  /** "Key points" → "key-points", the #link of a notes section. */
  protected sectionId(title: string): string {
    return termSlug(title);
  }

  protected readonly notes = resource({
    params: () => this.lesson(),
    loader: async ({ params }) => parseNotes((await params.notes()).default),
  });

  // SHARED #LINKS: the router scrolls before the notes load, so scroll again once they render
  private readonly scrollToSection = effect(() => {
    if (!this.notes.value()) return;
    const fragment = this.router.parseUrl(this.router.url).fragment;
    if (!fragment) return;
    const scroller = this.injector.get(ViewportScroller);
    afterNextRender(() => scroller.scrollToAnchor(fragment), { injector: this.injector });
  });

  protected readonly isDone = computed(() => {
    const lesson = this.lesson();
    return !!lesson && this.progress.isDone(this.topic().slug, lesson.slug);
  });

  /** Called by <router-outlet (activate)> whenever a lesson route opens. */
  protected onLessonOpen(data: Record<string, unknown>): void {
    const lesson = data['lesson'] as Lesson;
    this.lesson.set(lesson);
    this.progress.rememberLesson(lessonUrl(this.topic(), lesson));
    afterNextRender(() => this.revealActiveLesson(), { injector: this.injector });
  }

  // KEYBOARD: ← and → open the previous and next lesson, only when nothing is focused,
  // so arrow keys inside an editor, an input or a demo keep working
  protected onKeydown(event: KeyboardEvent): void {
    const modified = event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;
    if (modified || event.defaultPrevented || event.target !== document.body) return;

    const { previous, next } = this.neighbours();
    const target = event.key === 'ArrowLeft' ? previous : event.key === 'ArrowRight' ? next : null;
    if (!target) return;
    event.preventDefault();
    this.router.navigateByUrl(target.url);
  }

  // PHONES: the lesson list scrolls sideways, so bring the open lesson into view
  private revealActiveLesson(): void {
    // By position, not by .is-active: routerLinkActive updates a moment later
    const index = this.topic().lessons.findIndex((item) => item.slug === this.lesson()?.slug);
    const nav = this.lessonNav()?.nativeElement;
    const active = nav?.querySelectorAll<HTMLElement>('.lesson-link')[index];
    if (!nav || !active || nav.scrollWidth <= nav.clientWidth) return;
    nav.scrollLeft = active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2;
  }

  protected finishLesson(): void {
    const lesson = this.lesson();
    if (!lesson) return;
    this.progress.markDone(this.topic().slug, lesson.slug);
    const next = this.neighbours().next;
    if (next) this.router.navigateByUrl(next.url);
  }

  protected toggleDone(): void {
    const lesson = this.lesson();
    if (lesson) this.progress.toggle(this.topic().slug, lesson.slug);
  }
}
