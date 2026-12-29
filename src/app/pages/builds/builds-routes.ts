import type { ActivatedRouteSnapshot, Routes } from '@angular/router';
import { BUILD_CONTENT } from '@builds/build-content';
import { BUILDS, findBuild } from '@builds/build-list';
import { parseBuild } from '@builds/parse-build';

// /build: the list, and one page per build
export default [
  {
    path: '',
    title: 'JavaScript UI Coding Challenges',
    data: {
      description: `${BUILDS.length} small interfaces that frontend interviews ask you to build: tabs, modal, autocomplete and more. Plain JavaScript, a live preview and hidden tests.`,
    },
    loadComponent: () => import('./builds-index'),
  },
  {
    path: ':slug',
    title: (route) => {
      const build = findBuild(slugOf(route));
      return build ? `Build: ${build.title} in JavaScript` : 'Unknown build';
    },
    data: {
      describe: async (route: ActivatedRouteSnapshot) => findBuild(slugOf(route))?.summary ?? '',
    },
    resolve: { build: loadBuild },
    loadComponent: () => import('./build-page'),
  },
] satisfies Routes;

function slugOf(route: ActivatedRouteSnapshot): string {
  return route.paramMap.get('slug') ?? '';
}

async function loadBuild(route: ActivatedRouteSnapshot) {
  const load = BUILD_CONTENT[slugOf(route)];
  return parseBuild(load ? (await load()).default : '');
}
