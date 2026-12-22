import { Service } from '@angular/core';
import { LessonInfo, LessonRef, Part, Topic } from '@core/models/topic.model';
import { PARTS } from './parts';
import { TOPICS } from './topic-registry';

export interface PartWithTopics extends Part {
  topics: Topic[];
}

export interface SearchResult {
  label: string;
  context: string;
  url: string;
}

/**
 * Read-only view over the topic registry: grouping, lookups, prev/next and search.
 * Everything the layout needs to know about topics comes from here.
 */
@Service()
export class Catalog {
  readonly topics = TOPICS;

  readonly parts: PartWithTopics[] = PARTS.map((part) => ({
    ...part,
    topics: TOPICS.filter((topic) => topic.part === part.id),
  }));

  /** Every finished lesson in learning order. */
  readonly lessonPath: LessonRef[] = TOPICS.flatMap((topic) =>
    topic.lessons.map((lesson) => ({ topic, lesson, url: lessonUrl(topic, lesson) })),
  );

  readonly plannedLessonCount = TOPICS.reduce((sum, topic) => sum + topic.outline.length, 0);

  partOf(topic: Topic): Part {
    return PARTS.find((part) => part.id === topic.part) ?? PARTS[0];
  }

  neighbours(topic: Topic, lesson: LessonInfo): { previous?: LessonRef; next?: LessonRef } {
    const index = this.lessonPath.findIndex(
      (ref) => ref.topic === topic && ref.lesson.slug === lesson.slug,
    );
    return {
      previous: index > 0 ? this.lessonPath[index - 1] : undefined,
      next: index >= 0 ? this.lessonPath[index + 1] : undefined,
    };
  }

  search(query: string, limit = 10): SearchResult[] {
    const term = query.trim().toLowerCase();
    if (!term) return [];

    const lessons = this.lessonPath
      .filter(({ topic, lesson }) => `${lesson.title} ${topic.title}`.toLowerCase().includes(term))
      .map(({ topic, lesson, url }) => ({
        label: lesson.title,
        context: `${topicNumber(topic)} ${topic.title}`,
        url,
      }));

    const topics = TOPICS.filter(isLive)
      .filter((topic) => topic.title.toLowerCase().includes(term))
      .map((topic) => ({
        label: topic.title,
        context: `Topic ${topicNumber(topic)}`,
        url: `/${topic.slug}`,
      }));

    const pages = SITE_PAGES.filter((page) =>
      `${page.label} ${page.keywords}`.toLowerCase().includes(term),
    ).map(({ label, url }) => ({ label, context: 'Page', url }));

    return [...pages, ...topics, ...lessons].slice(0, limit);
  }
}

// SITE PAGES: found by search too, so "terms" or "github" leads somewhere
const SITE_PAGES = [
  { label: 'Interview questions', url: '/interview', keywords: 'prepare job questions answers' },
  { label: 'Mock interview', url: '/interview/mock', keywords: 'practice round timer' },
  { label: 'Interview cheat sheet', url: '/interview/cheat-sheet', keywords: 'revision summary' },
  { label: 'Coding problems', url: '/problems', keywords: 'logic dsa algorithms patterns solve' },
  { label: 'Playground', url: '/playground', keywords: 'editor run code console repl sandbox' },
  { label: 'Glossary', url: '/glossary', keywords: 'terms dictionary' },
  { label: 'About this project', url: '/about', keywords: 'github author' },
];

// HELPERS

export function isLive(topic: Topic): boolean {
  return topic.lessons.length > 0;
}

/** "07" for topic 7. */
export function topicNumber(topic: Topic): string {
  return String(topic.id).padStart(2, '0');
}

/** Folder name under src/app/topics, e.g. "11-closures". */
export function topicFolder(topic: Topic): string {
  return `${topicNumber(topic)}-${topic.slug}`;
}

export function lessonUrl(topic: Topic, lesson: LessonInfo): string {
  return `/${topic.slug}/${lesson.slug}`;
}
