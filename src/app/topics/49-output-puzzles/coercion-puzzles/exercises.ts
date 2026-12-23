import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'coerce-1',
    kind: 'predict',
    title: 'Plus and minus',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `console.log('5' + 3);
console.log('5' - 3);
console.log(1 + 2 + '3' + 4);
console.log('b' + 'a' + +'a' + 'a');`,
    solution: `// + with a text joins. - always calculates. +'a' is NaN.`,
    output: ['53', '2', '334', 'baNaNa'],
    hints: ['Go from left to right. When does the first text come?', "What is `+'a'`?"],
    explanation:
      "The banana is a classic: `+'a'` can't become a number, so it's `NaN`, and that's joined as text.",
  },
  {
    id: 'coerce-2',
    kind: 'predict',
    title: 'Truthy or falsy',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `console.log(Boolean('0'), Boolean(0), Boolean([]));
console.log([] == false);
console.log('' || 'default', 0 ?? 'default');
console.log(!!'false' === !!'true');`,
    solution: `// '0' and [] are truthy. With == an array becomes '' and then 0.`,
    output: ['true false true', 'true', 'default 0', 'true'],
    hints: ['Falsy are only eight values. Is an empty array one of them?'],
    explanation:
      'An empty array is truthy in an `if`, but `[] == false` is true, because `==` turns both into the number 0.',
  },
  {
    id: 'coerce-3',
    kind: 'predict',
    title: 'null is strange',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `console.log(null == 0);
console.log(null >= 0);
console.log(null + 1, undefined + 1);
console.log(typeof null, typeof NaN);`,
    solution: `// == treats null specially, but >= and + turn it into 0.`,
    output: ['false', 'true', '1 NaN', 'object number'],
    hints: ['`null` is only `==` to `undefined`. But what does `>=` do with it?'],
    explanation:
      '`null` becomes 0 in math and in comparisons with `<` and `>`, but never with `==`.',
  },
  {
    id: 'coerce-4',
    kind: 'predict',
    title: 'Arrays and objects',
    level: 'hard',
    interview: true,
    prompt: 'What does this code log?',
    starter: `console.log([1, 2] + [3]);
console.log([10, 9, 1].sort());
console.log(['1', '2', '3'].map(parseInt));
console.log({} + '');`,
    solution: `// Arrays become text. sort compares text. map gives parseInt the index as the base.`,
    output: ['1,23', '[1, 10, 9]', '[1, NaN, NaN]', '[object Object]'],
    hints: [
      "`[1, 2]` as text is `'1,2'`.",
      "`map` gives the callback the value **and** the index: `parseInt('2', 1)`.",
    ],
    explanation:
      "`parseInt('1', 0)` is 1, `parseInt('2', 1)` and `parseInt('3', 2)` are `NaN`, because these bases don't fit. Use `map(Number)`.",
  },
  {
    id: 'coerce-5',
    kind: 'predict',
    title: 'Comparing',
    level: 'hard',
    interview: true,
    prompt: 'What does this code log?',
    starter: `console.log('10' < '9', '10' < 9);
console.log(1 < 2 < 3, 3 > 2 > 1);
console.log(0.1 + 0.2 === 0.3);
console.log([1] == 1, [1] === [1]);`,
    solution: `// Two texts are compared letter by letter. A comparison gives a boolean, which becomes 0 or 1.`,
    output: ['true false', 'true false', 'false', 'true false'],
    hints: [
      'Two texts: compared like in a dictionary. A text and a number: as numbers.',
      '`3 > 2 > 1` is `true > 1`.',
    ],
    explanation: 'And `[1] === [1]` is false, because these are two different objects.',
  },
] satisfies Exercise[];
