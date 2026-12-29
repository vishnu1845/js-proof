// LLMS.TXT: written after every build (npm "postbuild"), from the pages the build prerendered.
// AI assistants read /llms.txt to find the right page, like search engines read sitemap.xml.
// Titles and descriptions come from the built HTML, so this file is never out of date.
import { readFileSync, writeFileSync } from 'node:fs';

const DIST = 'dist/js-proof';
const site = /site: '([^']+)'/.exec(readFileSync('src/app/core/app-links.ts', 'utf8'))?.[1];
const { routes } = JSON.parse(readFileSync(`${DIST}/prerendered-routes.json`, 'utf8'));
const paths = Object.keys(routes);

const decode = (text = '') =>
  text
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&amp;', '&');

function line(path) {
  const html = readFileSync(`${DIST}/browser${path}/index.html`, 'utf8');
  const title = decode(/<title>([^<]*)<\/title>/.exec(html)?.[1]).replace(/ \| JSProof$/, '');
  const text = decode(/<meta name="description" content="([^"]*)"/.exec(html)?.[1]);
  return `- [${title}](${site}${path}): ${text}`;
}

const inside = (folder) => paths.filter((path) => path.startsWith(`/${folder}/`));
const questions = inside('interview').filter((path) => !/\/(mock|cheat-sheet)$/.test(path));
const folders = ['interview', 'problems', 'build', 'glossary'];
const lessons = paths.filter(
  (path) => path.split('/').length === 3 && !folders.includes(path.split('/')[1]),
);

const text = `# JSProof

> Learn JavaScript topic by topic, with runnable examples, ${questions.length} interview questions, ${inside('problems').length} coding problems and ${inside('build').length} interfaces to build. Every example is checked in real browser engines.

## Interview questions

${inside('interview').map(line).join('\n')}

## Coding problems

${inside('problems').map(line).join('\n')}

## Interfaces to build

${inside('build').map(line).join('\n')}

## Lessons

${lessons.map(line).join('\n')}

## Glossary

${inside('glossary').map(line).join('\n')}
`;

writeFileSync(`${DIST}/browser/llms.txt`, text);
console.log(`llms.txt: ${text.split('\n- ').length - 1} pages`);
