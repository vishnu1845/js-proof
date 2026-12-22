import type { ActivatedRouteSnapshot, Routes } from '@angular/router';
import { parseProblem } from '@problems/parse-problem';
import { PROBLEM_CONTENT } from '@problems/problem-content';
import { findProblem, PROBLEMS } from '@problems/problem-list';

// /problems: the list, and one page per problem
export default [
  {
    path: '',
    title: 'JavaScript Coding Problems',
    data: {
      description: `${PROBLEMS.length} coding problems that teach the patterns behind the rest. Solve them in your browser, then watch every solution run step by step.`,
    },
    loadComponent: () => import('./problems-index'),
  },
  {
    path: ':slug',
    title: (route) => {
      const problem = findProblem(slugOf(route));
      return problem ? `${problem.title} in JavaScript` : 'Unknown problem';
    },
    data: {
      describe: async (route: ActivatedRouteSnapshot) => findProblem(slugOf(route))?.summary ?? '',
    },
    resolve: { problem: loadProblem },
    loadComponent: () => import('./problem-page'),
  },
] satisfies Routes;

function slugOf(route: ActivatedRouteSnapshot): string {
  return route.paramMap.get('slug') ?? '';
}

async function loadProblem(route: ActivatedRouteSnapshot) {
  const load = PROBLEM_CONTENT[slugOf(route)];
  return parseProblem(load ? (await load()).default : '');
}
