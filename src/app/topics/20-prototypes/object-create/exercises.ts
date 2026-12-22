import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-word-counter',
    kind: 'fix',
    title: 'Fix the word counter',
    level: 'medium',
    interview: true,
    prompt:
      '`countWords(text)` counts how often each word appears (words are separated by single spaces). It gives wrong results for words like `constructor` and `toString`. Fix it so every word starts from zero.',
    starter: `function countWords(text) {
  const counts = {};
  for (const word of text.split(' ')) {
    counts[word] = (counts[word] || 0) + 1;
  }
  return counts;
}
`,
    solution: `function countWords(text) {
  const counts = Object.create(null); // no inherited keys like constructor or toString
  for (const word of text.split(' ')) {
    counts[word] = (counts[word] || 0) + 1;
  }
  return counts;
}
`,
    tests: `test('counts normal words', () => {
  const counts = countWords('fire water fire');
  expect(counts.fire).toBe(2);
  expect(counts.water).toBe(1);
});
test('counts constructor and toString', () => {
  const counts = countWords('toString constructor toString');
  expect(counts.toString).toBe(2);
  expect(counts.constructor).toBe(1);
});
test('has only the counted words as keys', () => {
  expect(Object.keys(countWords('a b a')).sort()).toEqual(['a', 'b']);
});`,
    hints: [
      '`counts.constructor` already exists on a `{}` object: it\u2019s inherited from `Object.prototype`.',
      'Start from an object with no prototype: `Object.create(null)`.',
    ],
    explanation:
      "With `{}`, `counts['constructor']` starts as the `Object` function, so `fn + 1` becomes a string. `Object.create(null)` has no inherited keys, so every word really starts at `undefined`. A `Map` would also fix it.",
  },
  {
    id: 'create-with-descriptors',
    kind: 'predict',
    title: 'Object.create with property descriptors',
    level: 'hard',
    prompt:
      'What does this code log? (It runs as a module, so it\u2019s strict mode. A caught error logs its name.)',
    starter: `const base = { rank: 'Genin' };

const lee = Object.create(base, {
  name: { value: 'Rock Lee', enumerable: true },
  chakra: { value: 0 },
});

console.log(Object.keys(lee));
console.log(lee.rank, lee.chakra);

try {
  lee.name = 'Guy';
} catch (error) {
  console.log(error.name);
}
console.log(lee.name);`,
    solution: `// name is enumerable, chakra isn't: Object.keys shows only name.
// rank is inherited from base; chakra is an own, hidden property: 0.
// writable defaults to false, and strict mode throws on writing a read-only property.`,
    output: ["['name']", 'Genin 0', 'TypeError', 'Rock Lee'],
    hints: [
      'Flags you don\u2019t set in a descriptor default to `false`.',
      'In strict mode, assigning to a non-writable property throws.',
    ],
    explanation:
      'The descriptors create two own properties, both read-only, and only `name` is enumerable. `rank` comes through the prototype. Writing to the read-only `name` throws a `TypeError` in strict code and leaves it unchanged.',
  },
] satisfies Exercise[];
