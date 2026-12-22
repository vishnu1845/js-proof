import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'json-round-trip',
    kind: 'predict',
    title: 'What does JSON keep?',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log? (A caught error logs its name.)',
    starter: `const crew = {
  captain: 'Luffy',
  doctor: undefined,
  scores: [1, NaN, undefined, -0],
  joined: new Date(0),
  greet() {
    return 'Yo!';
  },
};

const copy = JSON.parse(JSON.stringify(crew));
console.log(Object.keys(copy));
console.log(copy.scores, typeof copy.joined);

try {
  JSON.stringify({ bounty: 3000000000n });
} catch (error) {
  console.log(error.name);
}`,
    solution: `// doctor (undefined) and greet (a function) are dropped from the object.
// In an array: NaN and undefined become null, -0 becomes 0. The Date becomes a string.
// BigInt can't be serialized: TypeError.`,
    output: ["['captain', 'scores', 'joined']", '[1, null, null, 0] string', 'TypeError'],
    hints: [
      'Values JSON can\u2019t represent are dropped from objects but become `null` in arrays.',
      '`Date` has a `toJSON` method.',
    ],
    explanation:
      'JSON only has strings, numbers, booleans, null, arrays and objects. Unrepresentable values vanish from objects, turn into `null` in arrays, Dates become ISO strings, `-0` loses its sign, and BigInt throws.',
  },
  {
    id: 'revive-dates',
    kind: 'fix',
    title: 'Bring the dates back',
    level: 'medium',
    prompt:
      '`loadLog(text)` parses a saved log. Every entry has an `at` field that was a `Date` before saving, but after loading it\u2019s a string, so `entry.at.getTime()` crashes. Fix `loadLog` so every `at` field is a `Date` again. Other fields must stay as they are.',
    starter: `function saveLog(entries) {
  return JSON.stringify(entries);
}

function loadLog(text) {
  return JSON.parse(text);
}
`,
    solution: `function saveLog(entries) {
  return JSON.stringify(entries);
}

function loadLog(text) {
  // the reviver runs for every key/value pair while parsing
  return JSON.parse(text, (key, value) => (key === 'at' ? new Date(value) : value));
}
`,
    tests: `const entries = [
  { event: 'set sail', at: new Date('2026-01-01T09:00:00Z') },
  { event: 'found treasure', at: new Date('2026-02-14T18:30:00Z'), note: 'at last' },
];
test('at fields are Dates again', () => {
  const loaded = loadLog(saveLog(entries));
  expect(loaded[0].at).toBeInstanceOf(Date);
  expect(loaded[1].at.getTime()).toBe(entries[1].at.getTime());
});
test('other fields are untouched', () => {
  const loaded = loadLog(saveLog(entries));
  expect(loaded[0].event).toBe('set sail');
  expect(loaded[1].note).toBe('at last');
  expect(loaded).toHaveLength(2);
});`,
    hints: [
      '`JSON.parse` takes a second argument: a reviver function `(key, value) => newValue`.',
      "Return `new Date(value)` when `key === 'at'`, and `value` otherwise.",
    ],
    explanation:
      'JSON stores a Date as its ISO string and can\u2019t know it was a Date. The reviver sees every key while parsing, so it can turn the `at` strings back into Date objects and pass everything else through unchanged.',
  },
] satisfies Exercise[];
