import { ActivatedRouteSnapshot, Routes } from '@angular/router';
import { AppShell } from '@layout/app-shell/app-shell';
import { topicRoutes } from '@layout/topic-shell/topic-routes';
import { TOPICS } from '@topics/topic-registry';

export const routes: Routes = [
  {
    path: '',
    component: AppShell,
    children: [
      {
        path: '',
        title: 'JavaScript, proven in your browser',
        loadComponent: () => import('./pages/home/home'),
      },
      {
        path: 'glossary',
        title: 'Glossary',
        data: {
          description:
            'Every JavaScript word the lessons use, A to Z, each explained in a line or two with an example and the lessons that teach it.',
        },
        loadComponent: () => import('./pages/glossary/glossary-index'),
      },
      {
        path: 'glossary/:slug',
        title: glossaryTitle,
        data: { describe: describeTerm },
        loadComponent: () => import('./pages/glossary/glossary-term'),
      },
      {
        path: 'interview',
        loadChildren: () => import('./pages/interview/interview-routes'),
      },
      {
        path: 'problems',
        loadChildren: () => import('./pages/problems/problems-routes'),
      },
      {
        path: 'build',
        loadChildren: () => import('./pages/builds/builds-routes'),
      },
      {
        path: 'playground',
        title: 'JavaScript Playground',
        data: {
          description:
            'Write and run JavaScript in a sandbox in your browser, with a DevTools-style console. Share your code with a link: nothing is stored on a server.',
        },
        loadComponent: () => import('./pages/playground/playground'),
      },
      {
        path: 'about',
        title: 'About this project',
        data: {
          description:
            'How JSProof is built: one topic registry, prerendered static pages, and a sandbox that runs every example and exercise in your own browser.',
        },
        loadComponent: () => import('./pages/about/about'),
      },

      // One route per finished lesson, generated from the topic registry
      ...topicRoutes(TOPICS),

      // Prerendered as 404/index.html, so static hosts can answer unknown URLs with it
      {
        path: '404',
        title: 'Page not found',
        loadComponent: () => import('./pages/not-found/not-found'),
      },

      {
        path: '**',
        title: 'Page not found',
        loadComponent: () => import('./pages/not-found/not-found'),
      },
    ],
  },
];

// DESCRIPTIONS: for search results and share cards (see PageTitle)

function describeTerm(route: ActivatedRouteSnapshot): Promise<string> {
  return import('@glossary/glossary-terms').then(
    ({ findTerm }) => findTerm(route.paramMap.get('slug') ?? '')?.short ?? '',
  );
}

/** "Closure | Glossary". The glossary data loads lazily, only for glossary pages. */
function glossaryTitle(route: ActivatedRouteSnapshot): Promise<string> {
  const slug = route.paramMap.get('slug') ?? '';
  return import('@glossary/glossary-terms').then(
    ({ findTerm }) => `${findTerm(slug)?.term ?? 'Unknown term'} | Glossary`,
  );
}
