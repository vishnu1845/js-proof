import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-foreach-await',
    kind: 'fix',
    title: 'Saved, but not yet',
    level: 'medium',
    interview: true,
    prompt:
      '`saveAll(items, save)` should save all items at the same time and give back the number of saved items when **everything** is done. It always gives `0`. Fix it.',
    starter: `async function saveAll(items, save) {
  let count = 0;
  items.forEach(async (item) => {
    await save(item);
    count++;
  });
  return count;
}
`,
    solution: `async function saveAll(items, save) {
  await Promise.all(items.map((item) => save(item)));
  return items.length;
}
`,
    tests: `const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
test('waits for all', async () => {
  const saved = [];
  const count = await saveAll(['a', 'b', 'c'], async (x) => { await wait(5); saved.push(x); });
  expect(count).toBe(3);
  expect(saved).toEqual(['a', 'b', 'c']);
});
test('saves at the same time', async () => {
  let running = 0;
  let most = 0;
  await saveAll([1, 2, 3], async () => { running++; most = Math.max(most, running); await wait(5); running--; });
  expect(most).toBe(3);
});
test('errors reach the caller', async () => {
  const result = await saveAll([1], async () => { throw new Error('disk full'); }).catch((e) => e.message);
  expect(result).toBe('disk full');
});`,
    hints: [
      'Does `forEach` wait for the promise that the callback returns?',
      'Collect the promises with `map` and wait for them with `Promise.all`.',
    ],
    explanation:
      '`forEach` throws the promises away, so `return count` runs before any save is done. `map` keeps them, and `Promise.all` waits for them and passes on errors.',
  },
  {
    id: 'async-filter',
    kind: 'write',
    title: 'Write an async filter',
    level: 'medium',
    prompt:
      'Write `filterAsync(list, test)`, where `test(item)` returns a promise of `true` or `false`. Run all tests at the same time and keep the order.',
    starter: `async function filterAsync(list, test) {
  return list.filter(test);
}
`,
    solution: `async function filterAsync(list, test) {
  const answers = await Promise.all(list.map((item) => test(item)));
  return list.filter((_, i) => answers[i]);
}
`,
    tests: `const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));
test('keeps the items with true', async () => {
  expect(await filterAsync([1, 2, 3, 4], (n) => wait(5 - n, n % 2 === 0))).toEqual([2, 4]);
});
test('empty list', async () => {
  expect(await filterAsync([], async () => true)).toEqual([]);
});
test('errors reach the caller', async () => {
  expect(await filterAsync([1], async () => { throw new Error('no'); }).catch((e) => e.message)).toBe('no');
});`,
    hints: [
      'First get all answers: `Promise.all(list.map(…))`.',
      'Answer number `i` belongs to item number `i`.',
    ],
    explanation:
      "A normal `filter` can't wait, so split the work: first all answers in parallel, then a normal `filter` that looks them up by index.",
  },
] satisfies Exercise[];
