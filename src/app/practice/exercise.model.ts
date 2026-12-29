// EXERCISE MODEL
// Every lesson ends with practice. Exercises live next to the lesson: <lesson>/exercises.ts
// (loaded only when the reader scrolls to Practice). The e2e "exercises" spec proves every one:
// the solution passes its tests, the starter does not, predict answers match what the engine prints.

import type { RunEnv, RunMode } from './runner/run-code';

/**
 * predict: read the code, type what it logs, then run it to see the truth.
 * write:   write code from a starter until the hidden tests pass.
 * fix:     the starter is broken; make the tests pass.
 * polyfill: rebuild a built-in (myMap, myBind, promiseAll). Tests also check edge cases.
 */
export type ExerciseKind = 'predict' | 'write' | 'fix' | 'polyfill';

export type ExerciseLevel = 'easy' | 'medium' | 'hard';

/** The HTML and CSS a UI build starts with. The reader writes only the JavaScript. */
export interface ExercisePage {
  html: string;
  css: string;
}

export interface Exercise {
  /** Unique in the lesson, kebab-case. Saved progress is keyed by `${topic}/${lesson}/${id}`. */
  id: string;
  kind: ExerciseKind;
  title: string;
  level: ExerciseLevel;
  /** The task in markdown: 1–3 short sentences, then examples. Glossary links work here too. */
  prompt: string;
  /** Code the editor starts with. For predict: the code to read. */
  starter: string;
  /** The reference answer. Shown only when the reader asks for it. */
  solution: string;
  /** Hidden tests (write, fix, polyfill), run in the same scope as the reader's code. */
  tests?: string;
  /** Up to 3 hints, from a gentle nudge to almost the answer. */
  hints: string[];
  /** One or two sentences shown after solving: why the solution works, or the trap. */
  explanation?: string;
  /** predict only: what the code logs, one entry per console line. The e2e spec checks it in 3 engines. */
  output?: string[];
  mode?: RunMode; // default 'module' (strict). 'script' for sloppy-mode lessons (this, var on window).
  env?: RunEnv; // default 'worker'. 'dom' when the code needs document/window.
  /** UI builds: the page the code works on. It gets a live preview, and needs env 'dom'. */
  page?: ExercisePage;
  /** Shown in /practice under "Interview classics". */
  interview?: boolean;
}

/** Progress for one exercise, kept in the browser (localStorage). */
export interface ExerciseProgress {
  status: 'new' | 'tried' | 'solved';
  /** The reader opened the solution before solving it. Shown honestly as "solved with help". */
  peeked: boolean;
  hintsUsed: number;
  attempts: number;
  /** The reader's latest code, saved as they type. */
  draft?: string;
  solvedAt?: string;
}
