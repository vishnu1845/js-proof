// BUILD MODEL
// The UI round: build a small part of a page with plain JavaScript. The list is light (menus, routes);
// a build itself is its markdown file, content/<slug>.md. Format: docs/CONTENT-GUIDE.md.
import type { ExerciseLevel, ExercisePage } from '@practice/exercise.model';
import type { FollowUp } from '@problems/problem.model';

export interface BuildInfo {
  slug: string;
  title: string;
  /** What it really tests. */
  skill: string;
  level: ExerciseLevel;
  /** What an interview gives you for it. */
  minutes: number;
  /** One line for lists and search results. */
  summary: string;
}

export interface Build {
  /** The task, in markdown. */
  task: string;
  /** What the hidden tests check, as a list the reader can tick off. */
  rules: string;
  /** What to ask the interviewer before writing code. */
  askFirst: string;
  /** Given, so all the time goes into the JavaScript. */
  page: ExercisePage;
  hints: string[];
  starter: string;
  tests: string;
  solution: string;
  /** Why the solution looks like this. */
  why: string;
  remember: string;
  mistakes: string;
  followUps: FollowUp[];
}
