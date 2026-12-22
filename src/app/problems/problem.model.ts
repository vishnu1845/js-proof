// PROBLEM MODEL
// 30 problems, few on purpose: each one teaches a pattern or is asked again and again.
// The list below is light (menus, search, routes). The heavy part of a problem is its markdown
// file, content/<slug>.md, loaded only on its page. Format: docs/CONTENT-GUIDE.md.
import type { ExerciseLevel } from '@practice/exercise.model';

/** logic: numbers, strings and arrays. js: the helpers JavaScript rounds ask you to build. */
export type ProblemTrack = 'logic' | 'js';

export interface ProblemInfo {
  slug: string;
  title: string;
  track: ProblemTrack;
  /** The idea that solves it, and many others like it. */
  pattern: string;
  level: ExerciseLevel;
  /** One line for lists and search results. */
  summary: string;
}

export interface ProblemExample {
  /** "twoSum([2, 7, 11, 15], 9)" */
  call: string;
  /** "[0, 1]" */
  returns: string;
  why?: string;
}

/** One way to solve it. The first is the simple one, the last is the one to finish with. */
export interface Approach {
  name: string;
  time: string;
  space: string;
  /** The idea in plain words (markdown), before the code. */
  idea: string;
  code: string;
  /** ```js partial: worth knowing, but it doesn't pass every test (JSON for a deep clone). */
  partial: boolean;
}

export interface FollowUp {
  question: string;
  answer: string;
}

export interface Problem {
  /** The task, in markdown. */
  statement: string;
  examples: ProblemExample[];
  /** js track: how the finished helper is used. */
  usage: string;
  /** What to ask the interviewer before writing code. */
  askFirst: string;
  hints: string[];
  starter: string;
  tests: string;
  approaches: Approach[];
  /** What the step-through plays: a call (logic), or a few lines that use the helper (js). */
  watch: string;
  remember: string;
  mistakes: string;
  followUps: FollowUp[];
}
