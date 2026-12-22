import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'var-let-blocks',
    kind: 'predict',
    title: 'var vs let inside blocks',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `function mission() {
  for (var i = 0; i < 3; i++) {
    let step = i * 2;
  }

  console.log(i);
  console.log(typeof step);

  if (true) {
    var leader = 'Kakashi';
  }
  console.log(leader);
}

mission();`,
    solution: `// var i belongs to the whole function, so it survives the loop with its last value: 3.
// let step lived only inside the loop body: typeof gives 'undefined'.
// var leader escapes the if block too: 'Kakashi'.`,
    output: ['3', 'undefined', 'Kakashi'],
    hints: ['`var` ignores blocks and belongs to the function; `let` stays inside its `{ }`.'],
    explanation:
      '`var` declarations belong to the whole function, so `i` (now 3) and `leader` are visible after their blocks. `let step` ended with the loop body.',
  },
  {
    id: 'fix-reassign-const',
    kind: 'fix',
    title: 'Fix countVowels()',
    level: 'easy',
    prompt:
      '`countVowels(text)` should count the vowels (a, e, i, o, u, upper or lower case) in `text`. It throws as soon as it finds the first vowel. Fix the declaration.',
    starter: `function countVowels(text) {
  const count = 0;
  for (const letter of text.toLowerCase()) {
    if ('aeiou'.includes(letter)) count += 1;
  }
  return count;
}
`,
    solution: `function countVowels(text) {
  let count = 0; // it changes, so let, not const
  for (const letter of text.toLowerCase()) {
    if ('aeiou'.includes(letter)) count += 1;
  }
  return count;
}
`,
    tests: `test('counts the vowels in Naruto', () => {
  expect(countVowels('Naruto')).toBe(3);
});
test('upper case vowels count too', () => {
  expect(countVowels('AEIOU')).toBe(5);
});
test('no vowels gives 0', () => {
  expect(countVowels('rhythm')).toBe(0);
});`,
    hints: [
      'Run it: what error do you get, and on which line?',
      '`count` changes inside the loop. Which keyword allows reassigning?',
    ],
    explanation:
      '`count += 1` reassigns `count`, which a `const` forbids (`TypeError`). `let` allows it. The `const letter` in `for...of` is fine: each round gets a new `letter`.',
  },
] satisfies Exercise[];
