import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'exact-price',
    kind: 'write',
    title: 'Keep the price exact',
    level: 'medium',
    prompt:
      "Write `parsePrices(text)`. Every number under the key `price` must stay a **text**, exactly as it was written, for example `'19.90'`. Everything else is parsed normally.",
    starter: `function parsePrices(text) {
  return JSON.parse(text, (key, value) => (key === 'price' ? String(value) : value));
}
`,
    solution: `function parsePrices(text) {
  return JSON.parse(text, (key, value, context) =>
    key === 'price' && typeof value === 'number' ? context.source : value,
  );
}
`,
    tests: `test('keeps zeros and digits', () => {
  expect(parsePrices('{"price": 19.90, "qty": 2}')).toEqual({ price: '19.90', qty: 2 });
  expect(parsePrices('[{"price": 0.10000000000000000001}]')).toEqual([{ price: '0.10000000000000000001' }]);
});
test('other values under price stay', () => {
  expect(parsePrices('{"price": null}')).toEqual({ price: null });
  expect(parsePrices('{"price": {"amount": 1.50}}')).toEqual({ price: { amount: 1.5 } });
});`,
    hints: [
      "`String(19.90)` is `'19.9'`. The zero is lost before the reviver runs.",
      'The third argument of the reviver has a `source`.',
    ],
    explanation:
      "`source` is what really stood in the text. That's the only way to see `19.90`, because the number `19.9` has no memory of the zero.",
  },
] satisfies Exercise[];
