// INTERVIEW MODEL
// 50 questions that cover what JavaScript interviews really ask.
import type { NoteBlock } from '@core/content/notes';

export interface QuestionInfo {
  slug: string;
  question: string;
  /** Lesson URLs that teach it. Only finished lessons. */
  lessons: string[];
  /** Slugs of problems that use it. */
  problems: string[];
}

export interface QuestionGroup {
  id: string;
  title: string;
  questions: QuestionInfo[];
}

export interface QuestionAnswer {
  /** One line to learn by heart. The rest of the answer grows from it. */
  remember: string;
  /** What to say out loud, in about 30 seconds. */
  answer: string;
  /** Points that lift the answer above the others. */
  addThis: string;
  /** A runnable example that proves the answer. */
  proof: NoteBlock[];
  /** The common wrong answer. */
  trap: string;
  followUps: { question: string; answer: string }[];
}
