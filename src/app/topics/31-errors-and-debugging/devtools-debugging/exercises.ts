import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-total',
    kind: 'fix',
    title: 'Find the bug',
    level: 'easy',
    interview: true,
    prompt:
      '`averagePower(heroes)` gives strange results. Use **Step** in the playground or add logs to find out why. Some `power` values are text. Texts that aren’t numbers should be skipped, and an empty list gives `0`.',
    starter: `function averagePower(heroes) {
  let sum = 0;
  for (const hero of heroes) {
    sum += hero.power;
  }
  return sum / heroes.length;
}
`,
    solution: `function averagePower(heroes) {
  const powers = heroes.map((hero) => Number(hero.power)).filter((n) => !Number.isNaN(n));
  if (powers.length === 0) return 0;
  return powers.reduce((sum, n) => sum + n, 0) / powers.length;
}
`,
    tests: `test('numbers', () => {
  expect(averagePower([{ power: 10 }, { power: 20 }])).toBe(15);
});
test('text with numbers', () => {
  expect(averagePower([{ power: 10 }, { power: '20' }])).toBe(15);
});
test('skips what is not a number', () => {
  expect(averagePower([{ power: 10 }, { power: 'unknown' }, { power: '30' }])).toBe(20);
});
test('empty list', () => {
  expect(averagePower([])).toBe(0);
});`,
    hints: [
      "What is `10 + '20'`?",
      'Convert first, then remove every `NaN`, then compute.',
      'What is `0 / 0`?',
    ],
    explanation:
      'Three bugs in one line: text is joined and not added, `NaN` spreads through the sum, and an empty list divides by zero. Clean the data first, then compute.',
  },
] satisfies Exercise[];
