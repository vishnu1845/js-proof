import { parseNotes } from '@core/content/notes';
import { EsTag } from '@core/models/topic.model';
import { topicFolder } from './catalog';
import { PARTS } from './parts';
import { TOPICS } from './topic-registry';

const ES_TAGS: readonly EsTag[] = [
  'es5',
  'es2015',
  'es2016',
  'es2017',
  'es2018',
  'es2019',
  'es2020',
  'es2021',
  'es2022',
  'es2023',
  'es2024',
  'es2025',
  'es2026',
  'es2027',
  'web',
  'node',
];
const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// These tests guard the structure: if a topic or lesson is added the wrong way, CI fails.
describe('Topic registry', () => {
  it('lists topics 1 to 52 in order', () => {
    expect(TOPICS.map((topic) => topic.id)).toEqual(Array.from({ length: 52 }, (_, i) => i + 1));
  });

  it('uses unique, kebab-case topic slugs', () => {
    const slugs = TOPICS.map((topic) => topic.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    slugs.forEach((slug) => expect(slug).toMatch(KEBAB));
  });

  it('puts every topic in a known part, and every part has topics', () => {
    const partIds = PARTS.map((part) => part.id);
    TOPICS.forEach((topic) => expect(partIds).toContain(topic.part));
    partIds.forEach((id) =>
      expect(
        TOPICS.some((topic) => topic.part === id),
        id,
      ).toBe(true),
    );
  });

  it('keeps every topic in a folder named NN-slug', async () => {
    for (const topic of TOPICS) {
      // esbuild bundles every ./*/topic.ts for this pattern, so a wrong folder name fails here
      const module: Record<string, unknown> = await import(`./${topicFolder(topic)}/topic.ts`);
      expect(Object.values(module), topicFolder(topic)).toContain(topic);
    }
  });

  it('plans unique, kebab-case lesson slugs in every outline', () => {
    for (const topic of TOPICS) {
      expect(topic.outline.length, topic.slug).toBeGreaterThan(0);
      expect(new Set(topic.outline).size, topic.slug).toBe(topic.outline.length);
      topic.outline.forEach((slug) => expect(slug).toMatch(KEBAB));
    }
  });

  it('only lists lessons that are in the topic outline, in the same order', () => {
    for (const topic of TOPICS) {
      const lessonSlugs = topic.lessons.map((lesson) => lesson.slug);
      const outlineOrder = topic.outline.filter((slug) => lessonSlugs.includes(slug));

      lessonSlugs.forEach((slug) => expect(topic.outline).toContain(slug));
      expect(lessonSlugs).toEqual(outlineOrder);
    }
  });

  it('tags lessons with a known ES edition', () => {
    for (const topic of TOPICS) {
      for (const lesson of topic.lessons) {
        if (lesson.es) expect(ES_TAGS, `${topic.slug}/${lesson.slug}`).toContain(lesson.es);
      }
    }
  });

  it('has content in lessons.ts for exactly the finished lessons', async () => {
    for (const topic of TOPICS) {
      if (!topic.lessons.length) {
        expect(topic.content, `${topic.slug} has no lessons, so no lessons.ts`).toBeUndefined();
        continue;
      }
      expect(topic.content, `${topic.slug} lessons.ts`).toBeDefined();
      const content = (await topic.content!()).default;
      expect(Object.keys(content)).toEqual(topic.lessons.map((lesson) => lesson.slug));
    }
  }, 20_000); // imports every topic's lessons.ts

  it('loads notes in the lesson format for every finished lesson', async () => {
    for (const topic of TOPICS.filter((topic) => topic.content)) {
      const content = (await topic.content!()).default;
      for (const [slug, lesson] of Object.entries(content)) {
        const notes = (await lesson.notes()).default;
        expect(notes, `${slug} notes`).toContain('## Definition');
        expect(notes, `${slug} notes`).toContain('## Remember');
      }
    }
  }, 20_000); // reads the notes of every lesson

  it('starts every definition with one short line to remember', async () => {
    for (const topic of TOPICS) {
      const content = (await topic.content?.())?.default ?? {};
      for (const { slug } of topic.lessons) {
        const { definition } = parseNotes((await content[slug].notes()).default);
        const [line] = definition.split('\n\n');
        expect(line.split(/\s+/).length, `${topic.slug}/${slug}: words`).toBeLessThanOrEqual(30);
      }
    }
  });
});
