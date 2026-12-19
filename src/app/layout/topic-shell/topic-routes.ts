import { Route, Routes } from '@angular/router';
import { Lesson, Topic, TopicContent } from '@core/models/topic.model';

/**
 * Builds one route per finished lesson:
 *   /closures                     → redirects to the first lesson
 *   /closures/what-is-a-closure   → TopicShell + the lesson
 *
 * Topics with no finished lessons get no route at all (the sidebar shows them as "Soon"),
 * so the site never has an empty page. The lesson routes come from the topic's lessons.ts,
 * loaded only when the topic opens.
 */
export function topicRoutes(topics: readonly Topic[]): Routes {
  return topics
    .filter((topic) => topic.lessons.length > 0)
    .map((topic) => ({
      path: topic.slug,
      loadComponent: () => import('./topic-shell'),
      data: { topic },
      loadChildren: async () => lessonRoutes(topic, (await loadContent(topic)).default),
    }));
}

function loadContent(topic: Topic): Promise<{ default: TopicContent }> {
  if (!topic.content) throw new Error(`Topic "${topic.slug}" has lessons but no lessons.ts`);
  return topic.content();
}

function lessonRoutes(topic: Topic, content: TopicContent): Routes {
  return [
    { path: '', pathMatch: 'full', redirectTo: topic.lessons[0].slug },
    ...topic.lessons.map((info) => lessonRoute(topic, { ...info, ...content[info.slug] })),
  ];
}

function lessonRoute(topic: Topic, lesson: Lesson): Route {
  return {
    path: lesson.slug,
    title: `${lesson.title} | ${topic.title}`,
    loadComponent: () => import('./lesson-body'),
    data: { lesson, topicSlug: topic.slug },
  };
}
