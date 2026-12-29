import { RenderMode, ServerRoute } from '@angular/ssr';

// STATIC SITE: every route is prerendered to its own HTML file at build time
export const serverRoutes: ServerRoute[] = [
  {
    path: 'glossary/:slug',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      const { GLOSSARY } = await import('@glossary/glossary-terms');
      return GLOSSARY.map(({ slug }) => ({ slug }));
    },
  },
  {
    path: 'interview/:slug',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      const { QUESTIONS } = await import('@interview/question-list');
      return QUESTIONS.map(({ slug }) => ({ slug }));
    },
  },
  {
    path: 'problems/:slug',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      const { PROBLEMS } = await import('@problems/problem-list');
      return PROBLEMS.map(({ slug }) => ({ slug }));
    },
  },
  {
    path: 'build/:slug',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      const { BUILDS } = await import('@builds/build-list');
      return BUILDS.map(({ slug }) => ({ slug }));
    },
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
