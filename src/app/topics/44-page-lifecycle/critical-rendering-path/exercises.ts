import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'blocking-puzzle',
    kind: 'write',
    title: 'What blocks the first paint?',
    level: 'medium',
    interview: true,
    prompt:
      "Write `blockers(resources)`. Each is `{ url, kind, attributes }`, with `kind` `'style'`, `'script'` or `'image'`, and `attributes` a list like `['defer']`. Return the URLs that block the first paint: styles (except with the attribute `print`), and scripts without `defer`, `async` or `module`.",
    starter: `function blockers(resources) {
  return resources.filter((resource) => resource.kind === 'script').map((resource) => resource.url);
}
`,
    solution: `const FREE = { style: ['print'], script: ['defer', 'async', 'module'] };

function blockers(resources) {
  return resources
    .filter(({ kind, attributes = [] }) => {
      const free = FREE[kind];
      return free !== undefined && !attributes.some((name) => free.includes(name));
    })
    .map(({ url }) => url);
}
`,
    tests: `test('styles and normal scripts block', () => {
  expect(blockers([
    { url: 'main.css', kind: 'style', attributes: [] },
    { url: 'old.js', kind: 'script' },
    { url: 'hero.jpg', kind: 'image', attributes: [] },
  ])).toEqual(['main.css', 'old.js']);
});
test('these do not', () => {
  expect(blockers([
    { url: 'print.css', kind: 'style', attributes: ['print'] },
    { url: 'app.js', kind: 'script', attributes: ['module'] },
    { url: 'lib.js', kind: 'script', attributes: ['defer'] },
    { url: 'stats.js', kind: 'script', attributes: ['async', 'nomodule'] },
  ])).toEqual([]);
});`,
    hints: [
      "For each kind there's a list of attributes that make it harmless. Images never block.",
      '`attributes` can be missing.',
    ],
    explanation:
      "That's a tiny Lighthouse. Real pages often get faster by nothing more than adding `defer` to two or three scripts.",
  },
] satisfies Exercise[];
