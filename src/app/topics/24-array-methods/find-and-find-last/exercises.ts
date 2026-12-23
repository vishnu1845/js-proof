import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-remove-by-id',
    kind: 'fix',
    title: 'It deletes the wrong item',
    level: 'medium',
    interview: true,
    prompt:
      '`removeById(items, id)` removes an item from the array in place and returns `true`, or returns `false` when the id doesn’t exist. With an unknown id it deletes the last item. Fix it.',
    starter: `function removeById(items, id) {
  const index = items.findIndex((item) => item.id === id);
  items.splice(index, 1);
  return true;
}
`,
    solution: `function removeById(items, id) {
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return false; // splice(-1, 1) would remove the last item
  items.splice(index, 1);
  return true;
}
`,
    tests: `const make = () => [{ id: 1 }, { id: 2 }, { id: 3 }];
test('removes the item', () => {
  const items = make();
  expect(removeById(items, 2)).toBe(true);
  expect(items).toEqual([{ id: 1 }, { id: 3 }]);
});
test('works for the first item (index 0)', () => {
  const items = make();
  expect(removeById(items, 1)).toBe(true);
  expect(items).toEqual([{ id: 2 }, { id: 3 }]);
});
test('an unknown id changes nothing', () => {
  const items = make();
  expect(removeById(items, 99)).toBe(false);
  expect(items).toEqual(make());
});
test('an empty list', () => {
  expect(removeById([], 1)).toBe(false);
});`,
    hints: ['What does `findIndex` return when nothing matches?', 'What does `splice(-1, 1)` do?'],
    explanation:
      '`findIndex` says “not found” with `-1`, and `splice` reads `-1` as “the last item”. Always check for `-1` before you use the index.',
  },
  {
    id: 'find-puzzle',
    kind: 'predict',
    title: 'Found, or not?',
    level: 'easy',
    prompt: 'What does this code log?',
    starter: `const nums = [4, 0, 7, 0];

console.log(nums.find((n) => n < 1));
console.log(nums.find((n) => n > 10));
console.log(nums.findIndex((n) => n === 0), nums.findLastIndex((n) => n === 0));

if (nums.find((n) => n === 0)) console.log('there is a zero');
else console.log('no zero?');`,
    solution: `// find returns the item itself: 0. Nothing found: undefined.
// The if gets 0, which is falsy, so it says 'no zero?'. some() is the right tool there.`,
    output: ['0', 'undefined', '1 3', 'no zero?'],
    hints: ['`find` returns the item, not `true`.', 'Is `0` truthy or falsy?'],
    explanation:
      '`find` found the `0`, but `0` is falsy, so the `if` goes the wrong way. To ask “is there one?”, use `some`.',
  },
] satisfies Exercise[];
