import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'all-pages',
    kind: 'write',
    title: 'Read all pages',
    level: 'medium',
    prompt:
      'Write an async generator `readAll(fetchPage)`. `fetchPage(n)` returns a promise of `{ items, hasMore }`, and pages start at `1`. Yield each item. Don’t load a page before it is needed.',
    starter: `async function* readAll(fetchPage) {
  const { items } = await fetchPage(1);
  yield items;
}
`,
    solution: `async function* readAll(fetchPage) {
  let page = 1;
  let hasMore = true;

  while (hasMore) {
    const result = await fetchPage(page++);
    yield* result.items; // one by one
    hasMore = result.hasMore;
  }
}
`,
    tests: `function api(pages) {
  const loaded = [];
  return { loaded, fetchPage: async (n) => { loaded.push(n); return { items: pages[n - 1], hasMore: n < pages.length }; } };
}
test('gives all items', async () => {
  const { fetchPage } = api([['a', 'b'], ['c'], ['d']]);
  const got = [];
  for await (const item of readAll(fetchPage)) got.push(item);
  expect(got).toEqual(['a', 'b', 'c', 'd']);
});
test('loads a page only when needed', async () => {
  const { fetchPage, loaded } = api([['a', 'b'], ['c'], ['d']]);
  for await (const item of readAll(fetchPage)) if (item === 'b') break;
  expect(loaded).toEqual([1]);
});
test('one empty page', async () => {
  const got = [];
  for await (const item of readAll(api([[]]).fetchPage)) got.push(item);
  expect(got).toEqual([]);
});`,
    hints: [
      'A `while` loop that goes on as long as `hasMore` is true.',
      '`yield items` gives the whole array. `yield* items` gives its values one by one.',
    ],
    explanation:
      'The generator pauses at every `yield` until the loop asks for more. So page 2 is loaded only after the last item of page 1 was used.',
  },
] satisfies Exercise[];
