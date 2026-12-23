import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'anchors-puzzle',
    kind: 'predict',
    title: 'Found, or not?',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `console.log(/cat/.test('concatenate'));
console.log(/^cat$/.test('cat '));
console.log(/a.c/.test('abc'), /a\\.c/.test('abc'));
console.log(/colou?r/.exec('my color')[0]);`,
    solution: `// Without ^ and $ the pattern may stand anywhere. A space at the end breaks ^cat$.
// . is any character, \\. is a real dot. u? means the u is optional.`,
    output: ['true', 'false', 'true false', 'color'],
    hints: [
      'Is `cat` somewhere inside `concatenate`?',
      'What is the difference between `.` and `\\.`?',
    ],
    explanation:
      'Most wrong checks come from a missing `^` or `$`, or from a dot without a backslash.',
  },
] satisfies Exercise[];
