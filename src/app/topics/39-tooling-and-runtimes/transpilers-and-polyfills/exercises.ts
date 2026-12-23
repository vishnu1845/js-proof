import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'syntax-or-api',
    kind: 'write',
    title: 'Transpiler or polyfill?',
    level: 'easy',
    interview: true,
    prompt:
      "Write `whatIsNeeded(features, browser)`. Each feature is `{ name, kind }` with `kind` `'syntax'` or `'api'`. `browser` is a list of the names that it already supports. Return `{ transpile, polyfill }`, two lists with the names of what’s missing.",
    starter: `function whatIsNeeded(features, browser) {
  return { transpile: features.map((feature) => feature.name), polyfill: [] };
}
`,
    solution: `function whatIsNeeded(features, browser) {
  const missing = features.filter(({ name }) => !browser.includes(name));
  const names = (wanted) => missing.filter(({ kind }) => kind === wanted).map(({ name }) => name);
  return { transpile: names('syntax'), polyfill: names('api') };
}
`,
    tests: `const features = [
  { name: '?.', kind: 'syntax' },
  { name: 'array.at', kind: 'api' },
  { name: '#private', kind: 'syntax' },
  { name: 'fetch', kind: 'api' },
];
test('sorts what is missing', () => {
  expect(whatIsNeeded(features, ['?.', 'fetch'])).toEqual({ transpile: ['#private'], polyfill: ['array.at'] });
});
test('an old and a new browser', () => {
  expect(whatIsNeeded(features, [])).toEqual({ transpile: ['?.', '#private'], polyfill: ['array.at', 'fetch'] });
  expect(whatIsNeeded(features, features.map((f) => f.name))).toEqual({ transpile: [], polyfill: [] });
});`,
    hints: ["First filter what's missing. Then sort it by `kind`."],
    explanation:
      "That's in short what `@babel/preset-env` does with your `browserslist`: only what's missing, and each thing in the right way.",
  },
] satisfies Exercise[];
