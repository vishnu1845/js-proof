import { Type } from '@angular/core';
import type { Exercise } from '@practice/exercise.model';
import type { RunEnv, RunMode } from '@practice/runner/run-code';

// JSProof version of NgMastery's topic model. Differences: parts, `level`, `hero`, `es` tags,
// and every lesson's content is notes + optional exercises (+ an optional custom demo).

export type PartId =
  | 'start'
  | 'functions'
  | 'objects'
  | 'data'
  | 'errors'
  | 'async'
  | 'modules'
  | 'browser'
  | 'internals'
  | 'interview';

/** The newest ECMAScript edition a lesson needs, or a web/Node standard. Drives the ES badge and the /es timeline. */
export type EsTag =
  | 'es5'
  | 'es2015'
  | 'es2016'
  | 'es2017'
  | 'es2018'
  | 'es2019'
  | 'es2020'
  | 'es2021'
  | 'es2022'
  | 'es2023'
  | 'es2024'
  | 'es2025'
  | 'es2026'
  | 'es2027'
  | 'web'
  | 'node';

export type Level = 'basic' | 'core' | 'advanced';

export interface Part {
  id: PartId;
  title: string;
}

export type LazyDefault<T> = () => Promise<{ default: T }>;

/** What the sidebar, search and prev/next need. Ships in the first download, so keep it small. */
export interface LessonInfo {
  slug: string;
  title: string;
  es?: EsTag;
}

/** The heavy part of a lesson, in the topic's lessons.ts (loaded when the topic opens). */
export interface LessonContent {
  /** notes.md as text. Fenced ```js run blocks become runnable, editable examples. */
  notes: LazyDefault<string>;
  /** exercises.ts: the Practice section. Loaded when the reader scrolls to it. */
  exercises?: LazyDefault<Exercise[]>;
  /** Optional custom Angular demo for things a code block can't show (an animation, a DOM sandbox). */
  demo?: LazyDefault<Type<unknown>>;
  /** Defaults for this lesson's runnable examples. */
  run?: { mode?: RunMode; env?: RunEnv };
  /** MDN page for the header link. */
  mdn?: string;
  /** web-features id for the Baseline badge (https://github.com/web-platform-dx/web-features). */
  baseline?: string;
  /** ECMAScript spec section for the header link, e.g. 'sec-function-definitions'. */
  spec?: string;
}

export type Lesson = LessonInfo & LessonContent;

export type TopicContent = Record<string, LessonContent>;

export interface Topic {
  id: number;
  slug: string;
  title: string;
  part: PartId;
  level: Level;
  /** Launch-quality topics (finished first, with the most practice). */
  hero?: boolean;
  /** Every planned lesson slug, in order: the syllabus of the topic (docs/SYLLABUS.md). */
  outline: string[];
  /** Finished lessons only, so the site never shows an empty page. Same order as outline. */
  lessons: LessonInfo[];
  content?: LazyDefault<TopicContent>;
}

export interface LessonRef {
  topic: Topic;
  lesson: LessonInfo;
  url: string;
}
