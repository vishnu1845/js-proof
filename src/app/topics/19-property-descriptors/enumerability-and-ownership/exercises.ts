import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'who-sees-what',
    kind: 'predict',
    title: 'Who sees which keys?',
    level: 'hard',
    interview: true,
    prompt: 'What does this code log?',
    starter: `class Ninja {
  clan = 'Hyuga';
  constructor(name) {
    this.name = name;
  }
  gentleFist() {
    return 'Eight Trigrams';
  }
}

const neji = new Ninja('Neji');
const tag = Symbol('tag');
neji[tag] = 'prodigy';
Object.defineProperty(neji, 'cursed', { value: true });

const forIn = [];
for (const key in neji) forIn.push(key);

console.log(forIn, Object.keys({ ...neji }).length, Object.getOwnPropertySymbols({ ...neji }).length);
console.log(Object.getOwnPropertyNames(neji), 'gentleFist' in neji, Object.hasOwn(neji, 'gentleFist'));
console.log(JSON.stringify(neji));`,
    solution: `// The class field clan and name are own enumerable keys (clan first: fields run before the constructor body).
// The method lives on the prototype and is non-enumerable: for...in skips it.
// Spread copies own enumerable string keys and symbols, not the hidden cursed.
// getOwnPropertyNames includes the non-enumerable cursed. in finds the inherited method.`,
    output: [
      "['clan', 'name'] 2 1",
      "['clan', 'name', 'cursed'] true false",
      '{"clan":"Hyuga","name":"Neji"}',
    ],
    hints: [
      'Class fields are set before the constructor body runs.',
      'Class methods are non-enumerable properties of the prototype.',
      'Spread copies symbol keys; JSON skips them.',
    ],
    explanation:
      'Each API answers a different question. `for...in`, `Object.keys` and JSON list enumerable string keys (for...in also checks the prototype, but the method there is hidden). Spread also copies symbols. `getOwnPropertyNames` includes hidden own keys, and `in` searches the whole chain.',
  },
  {
    id: 'hidden-keys',
    kind: 'write',
    title: 'hiddenKeys(obj)',
    level: 'medium',
    prompt:
      'Write `hiddenKeys(obj)` that returns an array of the object\u2019s **own string keys that are not enumerable**, in property order. Symbol keys and inherited keys don\u2019t count.',
    starter: `function hiddenKeys(obj) {
  return Object.keys(obj);
}
`,
    solution: `function hiddenKeys(obj) {
  return Object.getOwnPropertyNames(obj).filter((key) => !Object.prototype.propertyIsEnumerable.call(obj, key));
}
`,
    tests: `test('arrays hide length', () => {
  expect(hiddenKeys(['Hinata', 'Neji'])).toEqual(['length']);
});
test('defined properties', () => {
  const obj = { visible: 1 };
  Object.defineProperty(obj, 'secret', { value: 2 });
  Object.defineProperty(obj, Symbol('s'), { value: 3 });
  expect(hiddenKeys(obj)).toEqual(['secret']);
});
test('inherited keys do not count', () => {
  const child = Object.create(Object.defineProperty({}, 'parentSecret', { value: 1 }));
  expect(hiddenKeys(child)).toEqual([]);
});
test('works without a prototype', () => {
  const bare = Object.create(null);
  Object.defineProperty(bare, 'hidden', { value: 1 });
  bare.shown = 2;
  expect(hiddenKeys(bare)).toEqual(['hidden']);
});`,
    hints: [
      '`Object.getOwnPropertyNames` lists own string keys, hidden ones included.',
      'Filter out the enumerable ones with `propertyIsEnumerable` (borrowed, so null-prototype objects work).',
    ],
    explanation:
      '`getOwnPropertyNames` gives every own string key regardless of enumerability, and `propertyIsEnumerable` tells them apart. Calling it through `Object.prototype` works even on objects that don\u2019t inherit it.',
  },
] satisfies Exercise[];
