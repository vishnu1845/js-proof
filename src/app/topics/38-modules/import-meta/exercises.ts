import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'resolve-asset',
    kind: 'write',
    title: 'Paths next to the module',
    level: 'easy',
    prompt:
      'Write `assetUrl(path, moduleUrl)`. It returns the full address of `path`, seen from the module. Addresses that are already complete stay as they are.',
    starter: `function assetUrl(path, moduleUrl) {
  return moduleUrl + path;
}
`,
    solution: `function assetUrl(path, moduleUrl) {
  return new URL(path, moduleUrl).href;
}
`,
    tests: `const base = 'https://site.dev/js/app/main.js';
test('next to the module', () => {
  expect(assetUrl('./logo.png', base)).toBe('https://site.dev/js/app/logo.png');
  expect(assetUrl('logo.png', base)).toBe('https://site.dev/js/app/logo.png');
});
test('one folder up and from the root', () => {
  expect(assetUrl('../a.css', base)).toBe('https://site.dev/js/a.css');
  expect(assetUrl('/a.css', base)).toBe('https://site.dev/a.css');
});
test('complete addresses', () => {
  expect(assetUrl('https://cdn.dev/x.js', base)).toBe('https://cdn.dev/x.js');
});`,
    hints: ['Don’t cut and join the text yourself. Which built-in class knows how addresses work?'],
    explanation:
      '`new URL(path, base)` follows the same rules as the browser for `./`, `../` and `/`. Joining texts by hand always misses a case.',
  },
] satisfies Exercise[];
