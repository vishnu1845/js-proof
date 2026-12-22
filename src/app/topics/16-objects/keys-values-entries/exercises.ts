import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'invert',
    kind: 'write',
    title: 'invert(obj)',
    level: 'easy',
    interview: true,
    prompt:
      "Write `invert(obj)` that swaps keys and values: `invert({ a: 'x', b: 'y' })` is `{ x: 'a', y: 'b' }`. If two keys share a value, the later key wins. Don\u2019t change `obj`.",
    starter: `function invert(obj) {
  const result = {};
  for (const key in obj) result[key] = obj[key];
  return result;
}
`,
    solution: `function invert(obj) {
  return Object.fromEntries(Object.entries(obj).map(([key, value]) => [value, key]));
}
`,
    tests: `test('swaps keys and values', () => {
  expect(invert({ a: 'x', b: 'y' })).toEqual({ x: 'a', y: 'b' });
});
test('values become string keys', () => {
  expect(invert({ one: 1, two: 2 })).toEqual({ 1: 'one', 2: 'two' });
});
test('later keys win on duplicate values', () => {
  expect(invert({ naruto: 'leaf', gaara: 'sand', sakura: 'leaf' })).toEqual({ leaf: 'sakura', sand: 'gaara' });
});
test('ignores inherited properties', () => {
  const obj = Object.create({ inherited: 'nope' });
  obj.own = 'yes';
  expect(invert(obj)).toEqual({ yes: 'own' });
});`,
    hints: [
      '`Object.entries` gives `[key, value]` pairs of own properties.',
      'Map each pair to `[value, key]` and rebuild with `Object.fromEntries`.',
    ],
    explanation:
      'Turning the object into pairs, swapping each pair and turning it back is a one-liner. Since `fromEntries` assigns in order, a later duplicate value overwrites the earlier one, and `entries` skips inherited keys.',
  },
  {
    id: 'map-values',
    kind: 'write',
    title: 'mapValues(obj, fn)',
    level: 'medium',
    prompt:
      'Write `mapValues(obj, fn)` that returns a new object with the same keys, where each value is `fn(value, key)`. Also write `filterObject(obj, predicate)` keeping only entries where `predicate(value, key)` is truthy.',
    starter: `function mapValues(obj, fn) {
  return obj.map(fn);
}

function filterObject(obj, predicate) {
  return obj.filter(predicate);
}
`,
    solution: `function mapValues(obj, fn) {
  return Object.fromEntries(Object.entries(obj).map(([key, value]) => [key, fn(value, key)]));
}

function filterObject(obj, predicate) {
  return Object.fromEntries(Object.entries(obj).filter(([key, value]) => predicate(value, key)));
}
`,
    tests: `const chakra = { Naruto: 100, Sasuke: 80, Sakura: 60 };
test('mapValues', () => {
  expect(mapValues(chakra, (v) => v / 10)).toEqual({ Naruto: 10, Sasuke: 8, Sakura: 6 });
  expect(mapValues(chakra, (v, k) => \`\${k}:\${v}\`)).toEqual({
    Naruto: 'Naruto:100',
    Sasuke: 'Sasuke:80',
    Sakura: 'Sakura:60',
  });
});
test('filterObject', () => {
  expect(filterObject(chakra, (v) => v >= 80)).toEqual({ Naruto: 100, Sasuke: 80 });
  expect(filterObject(chakra, (v, k) => k.startsWith('Sa'))).toEqual({ Sasuke: 80, Sakura: 60 });
});
test('original unchanged', () => {
  mapValues(chakra, () => 0);
  expect(chakra.Naruto).toBe(100);
});`,
    hints: [
      'Objects don\u2019t have `map` or `filter`; arrays do.',
      'Go through `Object.entries`, use the array method, come back with `Object.fromEntries`.',
    ],
    explanation:
      'The entries round trip gives objects the same transformation tools arrays have. Both helpers return new objects, so the input stays unchanged.',
  },
] satisfies Exercise[];
