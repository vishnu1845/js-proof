// GEN SYLLABUS
// syllabus/syllabus.mjs → docs/SYLLABUS.md + the topic files of the app.
//   node scripts/gen-syllabus.mjs            writes docs/SYLLABUS.md and scaffold/src/app/topics/**
//   node scripts/gen-syllabus.mjs --app      writes into src/app/topics/** instead (after SETUP), and
//                                            never overwrites a topic.ts that already has finished lessons
import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PARTS, TOPICS, HEROES, LAUNCH, BUILD_ORDER } from '../syllabus/syllabus.mjs';

const ROOT = process.cwd();
const toApp = process.argv.includes('--app');
const TOPICS_DIR = join(ROOT, toApp ? 'src/app/topics' : 'scaffold/src/app/topics');
const pad = (n) => String(n).padStart(2, '0');
const folder = (t) => `${pad(t.id)}-${t.slug}`;
const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const ES_LABEL = (es) =>
  !es
    ? ''
    : es === 'web'
      ? 'Web API'
      : es === 'node'
        ? 'Node'
        : es === 'es5'
          ? 'ES5'
          : 'ES' + es.slice(2);
const LEVEL = { basic: 'Basic', core: 'Core', advanced: 'Advanced' };
const lessonCount = TOPICS.reduce((n, t) => n + t.lessons.length, 0);

// DOCS/SYLLABUS.MD
let md = `# JSProof syllabus

> Generated from \`syllabus/syllabus.mjs\` by \`node scripts/gen-syllabus.mjs\`. Edit the source, not this file.

**${TOPICS.length} topics · ${lessonCount} lessons · ${PARTS.length} parts.** Learning order: the language first, then the browser, then the engine, then interview practice (the same split as javascript.info, so readers who know it feel at home). ⭐ marks the ${HEROES.length} hero topics, built first and to the highest standard.

## How to read this

- **ES column:** the newest ECMAScript edition the lesson needs. \`Web API\` = a browser standard (WHATWG/W3C, not ECMAScript), \`Node\` = Node-only. ES editions are checked against TC39's [finished proposals](https://github.com/tc39/proposals/blob/main/finished-proposals.md) (ES2026 approved June 2026; Temporal and \`using\` are **ES2027**, not ES2026).
- **Level:** Basic (first steps) · Core (every working developer) · Advanced (deep, or interview-heavy).
- **From your repo:** the folder of \`D:\\Code\\Javascript\` whose code is the first draft of the topic.
- **Practice:** the planned exercises. Every lesson ships with 1–3 (predict, write, fix or polyfill), proven by \`scripts/check-exercises.mjs\`.

## Build order

1. **Launch set (1 Jan 2027):** ${LAUNCH.map((id) => `${pad(id)} ${TOPICS[id - 1].title}`).join(' · ')}
2. **Remaining heroes:** ${HEROES.filter((id) => !LAUNCH.includes(id))
  .map((id) => `${pad(id)} ${TOPICS[id - 1].title}`)
  .join(' · ')}
3. **Then topics 04 to 23, what interviews ask most (24, 25, 35, 36, 33, 31, 38, 41), and the rest.** Full order: ${BUILD_ORDER.map(pad).join(', ')}

## Overview

| Part | Topics | Lessons |
| --- | --- | --- |
`;
for (const p of PARTS) {
  const ts = TOPICS.filter((t) => t.part === p.id);
  md += `| ${p.title} | ${ts.map((t) => `${pad(t.id)}${t.hero ? '⭐' : ''} ${t.title}`).join(' · ')} | ${ts.reduce((n, t) => n + t.lessons.length, 0)} |\n`;
}

for (const p of PARTS) {
  md += `\n## Part ${PARTS.indexOf(p) + 1} · ${p.title}\n`;
  for (const t of TOPICS.filter((x) => x.part === p.id)) {
    md += `\n### ${pad(t.id)} · ${t.title}${t.hero ? ' ⭐' : ''}\n\n`;
    md += `**${LEVEL[t.level]}** · folder \`src/app/topics/${folder(t)}\` · URL \`/${t.slug}\`${t.legacy.length ? ` · from your repo: ${t.legacy.map((l) => '`' + l + '`').join(', ')}` : ''}\n\n`;
    md += `| # | Lesson | Slug | ES |\n| --- | --- | --- | --- |\n`;
    t.lessons.forEach(([slug, title, es], i) => {
      md += `| ${i + 1} | ${title.replace(/\|/g, '\\|')} | \`${slug}\` | ${ES_LABEL(es)} |\n`;
    });
    md += `\n**Practice:** ${t.practice.join(' · ')}\n`;
  }
}

// ES feature map: where each edition is taught
md += `\n## ES feature map\n\nEvery lesson tagged with an edition, newest first. The site's \`/es\` page is generated from the same tags, with a live "supported in your browser?" check.\n\n`;
const byEs = {};
for (const t of TOPICS)
  for (const [slug, title, es] of t.lessons)
    if (es) (byEs[es] ??= []).push(`${title} (${pad(t.id)}/${slug})`);
const order = [
  'es2027',
  'es2026',
  'es2025',
  'es2024',
  'es2023',
  'es2022',
  'es2021',
  'es2020',
  'es2019',
  'es2018',
  'es2017',
  'es2016',
  'es2015',
  'es5',
  'web',
  'node',
];
for (const es of order) if (byEs[es]) md += `- **${ES_LABEL(es)}:** ${byEs[es].join(' · ')}\n`;

mkdirSync(join(ROOT, 'docs'), { recursive: true });
writeFileSync(join(ROOT, 'docs/SYLLABUS.md'), md);

// A string literal the way Prettier writes it: single quotes, or double when the text has an apostrophe
const quote = (text) => (text.includes("'") ? JSON.stringify(text) : `'${text}'`);

// TOPIC FILES
mkdirSync(TOPICS_DIR, { recursive: true });
let skipped = 0;
for (const t of TOPICS) {
  const dir = join(TOPICS_DIR, folder(t));
  const file = join(dir, 'topic.ts');
  if (existsSync(file) && /lessons:\s*\[\s*\{/.test(readFileSync(file, 'utf8'))) {
    skipped++; // has finished lessons: never overwrite real work
    continue;
  }
  mkdirSync(dir, { recursive: true });
  // One space before the comment: the same layout Prettier gives, so format:check stays green
  const outline = t.lessons
    .map(([slug, title, es]) => `    '${slug}', // ${title}${es ? ' · ' + ES_LABEL(es) : ''}`)
    .join('\n');
  writeFileSync(
    file,
    `import { Topic } from '@core/models/topic.model';

export const ${camel(t.slug)}Topic: Topic = {
  id: ${t.id},
  slug: '${t.slug}',
  title: ${quote(t.title)},
  part: '${t.part}',
  level: '${t.level}',${t.hero ? '\n  hero: true,' : ''}
  outline: [
${outline}
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and \`content: () => import('./lessons')\` with the first one.
  lessons: [],
};
`,
  );
}

writeFileSync(
  join(TOPICS_DIR, 'parts.ts'),
  `import { Part } from '@core/models/topic.model';

/** The ${PARTS.length} parts of the syllabus, in learning order. */
export const PARTS: readonly Part[] = [
${PARTS.map((p) => `  { id: '${p.id}', title: ${quote(p.title)} },`).join('\n')}
];
`,
);

writeFileSync(
  join(TOPICS_DIR, 'topic-registry.ts'),
  `import { Topic } from '@core/models/topic.model';
${TOPICS.map((t) => `import { ${camel(t.slug)}Topic } from './${folder(t)}/topic';`).join('\n')}

/** All ${TOPICS.length} topics, in learning order. Routes, sidebar, search and prev/next come from this list. */
export const TOPICS: readonly Topic[] = [
${TOPICS.map((t) => `  ${camel(t.slug)}Topic,`).join('\n')}
];
`,
);

console.log(
  `docs/SYLLABUS.md: ${TOPICS.length} topics, ${lessonCount} lessons · topic files in ${TOPICS_DIR}${skipped ? ` (${skipped} with finished lessons left alone)` : ''}`,
);
