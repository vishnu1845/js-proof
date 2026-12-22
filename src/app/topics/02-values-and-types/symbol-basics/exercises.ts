import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'symbol-keys',
    kind: 'predict',
    title: 'Where do symbol keys show up?',
    level: 'easy',
    prompt: 'What does this code log?',
    starter: `const POWER = Symbol('power');
const hero = { name: 'Goku', [POWER]: 9001 };

console.log(Object.keys(hero).length);
console.log(hero[POWER]);
console.log(Symbol('power') === POWER);`,
    solution: `// Object.keys skips symbol keys: only 'name' counts.
// With the symbol itself, you can read the property: 9001.
// A new Symbol('power') is a different symbol: false.`,
    output: ['1', '9001', 'false'],
    hints: [
      '`Object.keys` lists string keys only.',
      'Every `Symbol()` call creates a brand-new symbol.',
    ],
    explanation:
      'Symbol keys are left out of `Object.keys`, but reading with the same symbol works. Creating another symbol with the same description gives a different, unequal value.',
  },
  {
    id: 'tag-with-id',
    kind: 'write',
    title: 'Tag objects without touching their keys',
    level: 'medium',
    prompt:
      'Write `tag(obj, id)`, which stores `id` on `obj` under the symbol `TAG`, and `getTag(obj)`, which reads it back (or returns `undefined`). The tag must not appear in `Object.keys` or in `JSON.stringify`.',
    starter: `const TAG = Symbol('tag');

function tag(obj, id) {
  obj.tag = id;
}

function getTag(obj) {
  return obj.tag;
}
`,
    solution: `const TAG = Symbol('tag');

function tag(obj, id) {
  obj[TAG] = id; // a symbol key: invisible to keys(), loops and JSON
}

function getTag(obj) {
  return obj[TAG];
}
`,
    tests: `test('getTag reads back what tag stored', () => {
  const hero = { name: 'Zoro' };
  tag(hero, 42);
  expect(getTag(hero)).toBe(42);
});
test('an untagged object gives undefined', () => {
  expect(getTag({})).toBeUndefined();
});
test('the tag is not in Object.keys', () => {
  const hero = { name: 'Zoro' };
  tag(hero, 42);
  expect(Object.keys(hero)).toEqual(['name']);
});
test('the tag is not in the JSON', () => {
  const hero = { name: 'Zoro' };
  tag(hero, 42);
  expect(JSON.stringify(hero)).toBe('{"name":"Zoro"}');
});
test('an existing "tag" property is left alone', () => {
  const post = { tag: 'news' };
  tag(post, 7);
  expect(post.tag).toBe('news');
  expect(getTag(post)).toBe(7);
});`,
    hints: [
      '`obj.tag` creates a normal string key called `"tag"`. Use the symbol as the key instead.',
      'Square brackets: `obj[TAG] = id` and `obj[TAG]`.',
    ],
    explanation:
      'A symbol key can\u2019t clash with any string key, even one called `"tag"`, and `Object.keys` and `JSON.stringify` skip it, so the object looks unchanged to other code.',
  },
] satisfies Exercise[];
