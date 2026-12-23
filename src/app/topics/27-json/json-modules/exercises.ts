import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'load-config',
    kind: 'write',
    title: 'Defaults and settings',
    level: 'easy',
    prompt:
      '`defaults` comes from a JSON module, so it’s shared and must not change. Write `makeConfig(defaults, text)`. It returns a new object: the defaults, overwritten by the settings in the JSON `text`. If the text isn’t valid, or isn’t an object, use only the defaults.',
    starter: `function makeConfig(defaults, text) {
  return Object.assign(defaults, JSON.parse(text));
}
`,
    solution: `function makeConfig(defaults, text) {
  let settings = {};
  try {
    settings = JSON.parse(text);
  } catch {
    // not valid: use the defaults
  }
  const isObject = typeof settings === 'object' && settings !== null && !Array.isArray(settings);
  return { ...structuredClone(defaults), ...(isObject ? settings : {}) };
}
`,
    tests: `const defaults = Object.freeze({ theme: 'dark', size: 1, tags: Object.freeze(['a']) });
test('settings win', () => {
  expect(makeConfig(defaults, '{"size":2}')).toEqual({ theme: 'dark', size: 2, tags: ['a'] });
});
test('invalid text gives the defaults', () => {
  expect(makeConfig(defaults, 'oops')).toEqual(defaults);
  expect(makeConfig(defaults, null)).toEqual(defaults);
  expect(makeConfig(defaults, '[1,2]')).toEqual(defaults);
});
test('the result is a real copy', () => {
  const config = makeConfig(defaults, '{}');
  config.tags.push('b');
  expect(defaults.tags).toEqual(['a']);
});`,
    hints: [
      '`Object.assign(defaults, …)` changes `defaults`. Make a new object.',
      '`JSON.parse(null)` doesn’t throw, it gives `null`.',
    ],
    explanation:
      "Three things can go wrong with text from outside: it isn't JSON, it's JSON but no object, or you change a shared object. Each one has its own line here.",
  },
] satisfies Exercise[];
