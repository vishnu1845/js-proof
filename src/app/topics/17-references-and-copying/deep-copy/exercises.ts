import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'deep-clone',
    kind: 'write',
    title: 'deepClone(value)',
    level: 'hard',
    interview: true,
    prompt:
      'Write your own `deepClone(value)` (without `structuredClone` or JSON) that handles primitives, arrays, plain objects, `Date` and `Map` (clone its keys and values too). Nested data must be fully independent. Bonus that the tests check: circular references must not crash, and must point to the copy.',
    starter: `function deepClone(value) {
  return { ...value };
}
`,
    solution: `function deepClone(value, seen = new WeakMap()) {
  if (value === null || typeof value !== 'object') return value; // primitives (and functions) as-is
  if (seen.has(value)) return seen.get(value); // already copied: reuse (handles cycles)

  if (value instanceof Date) return new Date(value.getTime());

  if (value instanceof Map) {
    const copy = new Map();
    seen.set(value, copy);
    for (const [key, item] of value) copy.set(deepClone(key, seen), deepClone(item, seen));
    return copy;
  }

  const copy = Array.isArray(value) ? [] : {};
  seen.set(value, copy); // register before recursing, so cycles find it
  for (const key of Object.keys(value)) copy[key] = deepClone(value[key], seen);
  return copy;
}
`,
    tests: `test('primitives come back as-is', () => {
  expect(deepClone(42)).toBe(42);
  expect(deepClone('Kakashi')).toBe('Kakashi');
  expect(deepClone(null)).toBeNull();
});
test('nested objects and arrays are independent', () => {
  const original = { team: { members: ['Naruto', 'Sakura'] }, scores: [[1], [2]] };
  const copy = deepClone(original);
  expect(copy).toEqual(original);
  copy.team.members.push('Sasuke');
  copy.scores[0].push(99);
  expect(original.team.members).toEqual(['Naruto', 'Sakura']);
  expect(original.scores[0]).toEqual([1]);
  expect(Array.isArray(copy.scores)).toBe(true);
});
test('dates are new Date objects', () => {
  const original = { joined: new Date(0) };
  const copy = deepClone(original);
  expect(copy.joined).toBeInstanceOf(Date);
  expect(copy.joined === original.joined).toBe(false);
  expect(copy.joined.getTime()).toBe(0);
});
test('maps are cloned deeply', () => {
  const original = new Map([['pakkun', { breed: 'pug' }]]);
  const copy = deepClone(original);
  expect(copy).toBeInstanceOf(Map);
  copy.get('pakkun').breed = 'changed';
  expect(original.get('pakkun').breed).toBe('pug');
});
test('circular references point to the copy', () => {
  const original = { name: 'loop' };
  original.self = original;
  const copy = deepClone(original);
  expect(copy.self === copy).toBe(true);
  expect(copy === original).toBe(false);
});`,
    hints: [
      'Return primitives directly. Check `Date` and `Map` with `instanceof` before treating something as a plain object.',
      'Recurse into every value, for arrays and objects alike.',
      'For cycles, keep a `WeakMap` from originals to copies, and store the copy before recursing.',
    ],
    explanation:
      'The recursion copies each level, special-casing types whose data isn\u2019t in their own keys (`Date`, `Map`). The `WeakMap` remembers what\u2019s already been copied, so a cycle resolves to the copy in progress instead of recursing forever. This is a small version of what `structuredClone` does.',
  },
  {
    id: 'structured-clone-puzzle',
    kind: 'predict',
    title: 'What survives structuredClone?',
    level: 'hard',
    prompt: 'What does this code log? (A caught error logs its name.)',
    starter: `class Hero {
  constructor(name) {
    this.name = name;
  }
}

const shared = { power: 'Sharingan' };
const original = {
  hero: new Hero('Itachi'),
  a: shared,
  b: shared,
  when: new Date(0),
  tags: new Set(['rogue']),
};

const copy = structuredClone(original);

console.log([copy.hero instanceof Hero, copy.hero.name]);
console.log([copy.a === copy.b, copy.a === shared]);
console.log([copy.when instanceof Date, copy.tags.has('rogue')]);

try {
  structuredClone({ ...original, speak() {} });
} catch (error) {
  console.log(error.name);
}`,
    solution: `// The class instance becomes a plain object: data kept, prototype lost.
// Two references to one object stay two references to one (new) object.
// Date and Set are supported. A method is a function: DataCloneError.`,
    output: ["[false, 'Itachi']", '[true, false]', '[true, true]', 'DataCloneError'],
    hints: [
      'structuredClone copies data, not prototypes.',
      'It keeps the shape of shared references in the copy.',
      'What happens when it meets a function?',
    ],
    explanation:
      'The algorithm recreates supported built-ins like `Date` and `Set`, turns other objects into plain objects, preserves shared and circular references, and refuses functions with a `DataCloneError`.',
  },
] satisfies Exercise[];
