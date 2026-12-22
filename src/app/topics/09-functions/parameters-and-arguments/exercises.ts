import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'pass-by-sharing',
    kind: 'predict',
    title: 'Changed or not?',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `function update(name, scores, profile) {
  name = name.toUpperCase();
  scores.push(100);
  profile = { rank: 'Hokage' };
}

let name = 'naruto';
const scores = [70];
const profile = { rank: 'Genin' };

update(name, scores, profile);
console.log(name, scores, profile);`,
    solution: `// name: the string was copied; reassigning the parameter changes nothing outside.
// scores: same array object, so push is visible.
// profile: the parameter was pointed at a new object; the caller's object is unchanged.`,
    output: ["naruto [70, 100] {rank: 'Genin'}"],
    hints: [
      'Reassigning a parameter only changes the local variable.',
      'Calling a method that changes an object affects every variable pointing to it.',
    ],
    explanation:
      'Arguments are passed by sharing: the function gets copies of the values, and for objects that value is a reference. Mutating through it (`push`) is shared; reassigning it (`=`) isn\u2019t.',
  },
  {
    id: 'fix-return-newline',
    kind: 'fix',
    title: 'Fix the function that returns undefined',
    level: 'easy',
    prompt:
      "`makeNinja(name)` should return `{ name, rank: 'Genin' }`, but it returns `undefined`. Fix it.",
    starter: `function makeNinja(name) {
  return
  ({ name, rank: 'Genin' });
}
`,
    solution: `function makeNinja(name) {
  // keep the value on the same line as return
  return { name, rank: 'Genin' };
}
`,
    tests: `test('returns the ninja', () => {
  expect(makeNinja('Tenten')).toEqual({ name: 'Tenten', rank: 'Genin' });
});
test('a new object each time', () => {
  expect(makeNinja('a') === makeNinja('a')).toBe(false);
});`,
    hints: [
      'A line break right after `return` ends the statement: JavaScript inserts a semicolon there.',
    ],
    explanation:
      'Automatic semicolon insertion turns `return` followed by a new line into `return;`, so the object below is never reached. Starting the value on the same line fixes it.',
  },
] satisfies Exercise[];
