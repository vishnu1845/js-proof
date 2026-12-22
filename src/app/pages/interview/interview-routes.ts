import type { ActivatedRouteSnapshot, Routes } from '@angular/router';
import { parseQuestion, spokenAnswer } from '@interview/parse-question';
import { QUESTION_CONTENT } from '@interview/question-content';
import { findQuestion, QUESTIONS } from '@interview/question-list';
import type { QuestionAnswer } from '@interview/question.model';

// /interview: the list, one page per question, a mock round and a cheat sheet
export default [
  {
    path: '',
    title: 'JavaScript Interview Questions',
    data: {
      description: `The ${QUESTIONS.length} JavaScript interview questions that matter, each with an answer you can say out loud, a live example, the common trap and the follow-ups.`,
    },
    loadComponent: () => import('./interview-index'),
  },
  {
    path: 'mock',
    title: 'Mock JavaScript Interview',
    data: {
      description:
        'A 15-minute mock JavaScript interview: five questions, picked from the ones you still have to learn, and one coding problem.',
    },
    loadComponent: () => import('./interview-mock'),
  },
  {
    path: 'cheat-sheet',
    title: 'JavaScript Interview Cheat Sheet',
    data: {
      description: `All ${QUESTIONS.length} JavaScript interview answers on one page, for the evening before the interview.`,
    },
    resolve: { answers: allAnswers },
    loadComponent: () => import('./interview-cheat-sheet'),
  },
  {
    path: ':slug',
    title: (route) => findQuestion(slugOf(route))?.question ?? 'Unknown question',
    data: { describe: async (route: ActivatedRouteSnapshot) => spokenAnswer(await textOf(route)) },
    resolve: {
      answer: async (route: ActivatedRouteSnapshot) => parseQuestion(await textOf(route)),
    },
    loadComponent: () => import('./interview-question'),
  },
] satisfies Routes;

function slugOf(route: ActivatedRouteSnapshot): string {
  return route.paramMap.get('slug') ?? '';
}

async function textOf(route: ActivatedRouteSnapshot): Promise<string> {
  const load = QUESTION_CONTENT[slugOf(route)];
  return load ? (await load()).default : '';
}

async function allAnswers(): Promise<Record<string, QuestionAnswer>> {
  const entries = await Promise.all(
    QUESTIONS.map(async ({ slug }) => {
      const text = (await QUESTION_CONTENT[slug]()).default;
      return [slug, parseQuestion(text)] as const;
    }),
  );
  return Object.fromEntries(entries);
}
