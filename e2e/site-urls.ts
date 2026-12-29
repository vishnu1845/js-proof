import { readFileSync } from 'node:fs';

// EVERY PAGE THE BUILD PRERENDERED
const { routes } = JSON.parse(readFileSync('dist/js-proof/prerendered-routes.json', 'utf8'));
export const urls = Object.keys(routes as Record<string, unknown>);

/** Pages made from a list, with one template each: /glossary/closure, /interview/this… */
const COLLECTIONS = ['build', 'glossary', 'interview', 'problems'];

const isDeep = (url: string) => url.split('/').length === 3;
export const inCollection = (url: string) => isDeep(url) && COLLECTIONS.includes(url.split('/')[1]);

/** /closures/what-is-a-closure */
export const lessonUrls = urls.filter((url) => isDeep(url) && !inCollection(url));
