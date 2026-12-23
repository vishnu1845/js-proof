import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'feature-check',
    kind: 'write',
    title: 'Is it supported?',
    level: 'medium',
    prompt:
      'Write `supports(features)`. `features` is an object: name → a function that returns `true` if the feature is there. Return `{ yes, no }`, two sorted lists of names. A function that throws, or returns something falsy, means "no".',
    starter: `function supports(features) {
  return { yes: Object.keys(features), no: [] };
}
`,
    solution: `function supports(features) {
  const works = (test) => {
    try {
      return Boolean(test());
    } catch {
      return false;
    }
  };

  const names = Object.keys(features).sort();
  const yes = names.filter((name) => works(features[name]));
  return { yes, no: names.filter((name) => !yes.includes(name)) };
}
`,
    tests: `test('sorts into two lists', () => {
  const result = supports({ b: () => true, a: () => 1, c: () => undefined });
  expect(result).toEqual({ yes: ['a', 'b'], no: ['c'] });
});
test('an error means no', () => {
  expect(supports({ x: () => notDefined.y })).toEqual({ yes: [], no: ['x'] });
});
test('real features', () => {
  const result = supports({ at: () => 'at' in Array.prototype, magic: () => 'magic' in Array.prototype });
  expect(result).toEqual({ yes: ['at'], no: ['magic'] });
});`,
    hints: ['A `try`/`catch` around the call, with `false` in the `catch`.'],
    explanation:
      "Ask for the feature, not for the browser: `'getOrInsert' in Map.prototype` is always right, a list of browser names is outdated next month.",
  },
] satisfies Exercise[];
