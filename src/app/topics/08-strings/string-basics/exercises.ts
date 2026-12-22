import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'capitalize',
    kind: 'write',
    title: 'Capitalize a word',
    level: 'easy',
    interview: true,
    prompt:
      "Write `capitalize(word)` that returns the word with its first letter upper case and the rest lower case: `capitalize('sASUKE')` is `'Sasuke'`. An empty string stays empty.",
    starter: `function capitalize(word) {
  word[0] = word[0].toUpperCase();
  return word;
}
`,
    solution: `function capitalize(word) {
  if (word === '') return '';
  return word[0].toUpperCase() + word.slice(1).toLowerCase(); // build a new string
}
`,
    tests: `test('capitalizes', () => {
  expect(capitalize('naruto')).toBe('Naruto');
  expect(capitalize('sASUKE')).toBe('Sasuke');
});
test('one letter', () => {
  expect(capitalize('a')).toBe('A');
});
test('empty string', () => {
  expect(capitalize('')).toBe('');
});`,
    hints: [
      'Strings are immutable: `word[0] = ...` can\u2019t change them.',
      'Combine `word[0].toUpperCase()` with `word.slice(1).toLowerCase()`.',
    ],
    explanation:
      'You can\u2019t edit a string, so you build a new one from parts. Handling the empty string first avoids calling `toUpperCase` on `undefined`.',
  },
  {
    id: 'immutable-puzzle',
    kind: 'predict',
    title: 'Strings don\u2019t change',
    level: 'medium',
    prompt:
      'What does this code log? (It runs as a module, so it\u2019s strict mode. A caught error logs its name.)',
    starter: `let jutsu = 'rasengan';
jutsu.toUpperCase();
console.log(jutsu);

const copy = jutsu;
jutsu += '!';
console.log([jutsu, copy]);

try {
  jutsu[0] = 'R';
} catch (error) {
  console.log(error.name);
}
console.log(jutsu.length, 'ab' === 'a' + 'b');`,
    solution: `// toUpperCase returns a new string, which is thrown away.
// += makes a new string for jutsu; copy still holds the old one.
// Writing to an index of a string throws in strict mode.`,
    output: ['rasengan', "['rasengan!', 'rasengan']", 'TypeError', '9 true'],
    hints: [
      'A method\u2019s result must be stored to be kept.',
      'Index positions of a string are read-only.',
    ],
    explanation:
      'Every string operation produces a new string. `+=` reassigns the variable to that new string, so `copy` still points to the old one. Assigning to an index fails, loudly in strict code.',
  },
] satisfies Exercise[];
