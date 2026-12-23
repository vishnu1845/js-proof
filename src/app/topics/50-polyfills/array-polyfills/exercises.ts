import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'my-find',
    kind: 'polyfill',
    title: 'find and findLastIndex',
    level: 'easy',
    interview: true,
    prompt:
      'Write `myFind(list, callback, thisArg)` and `myFindLastIndex(list, callback)`. `myFind` returns the first value for which the callback is truthy, otherwise `undefined`. `myFindLastIndex` searches from the end and returns the index or `-1`. The callback gets `(value, index, list)`. Stop as soon as you have the answer.',
    starter: `function myFind(list, callback, thisArg) {
  return list.filter(callback)[0];
}

function myFindLastIndex(list, callback) {
  return -1;
}
`,
    solution: `function myFind(list, callback, thisArg) {
  for (let i = 0; i < list.length; i++) {
    if (callback.call(thisArg, list[i], i, list)) return list[i];
  }
  return undefined;
}

function myFindLastIndex(list, callback) {
  for (let i = list.length - 1; i >= 0; i--) {
    if (callback(list[i], i, list)) return i;
  }
  return -1;
}
`,
    tests: `test('find', () => {
  expect(myFind([1, 5, 8], (n) => n > 3)).toBe(5);
  expect(myFind([1, 2], (n) => n > 3)).toBe(undefined);
  expect(myFind(['a', 'b'], (value, i, list) => i === 1 && list.length === 2)).toBe('b');
});
test('find stops early and uses thisArg', () => {
  let calls = 0;
  myFind([1, 2, 3, 4], (n) => { calls++; return n === 2; });
  expect(calls).toBe(2);
  expect(myFind([1, 5], function (n) { return n > this.min; }, { min: 2 })).toBe(5);
});
test('findLastIndex', () => {
  expect(myFindLastIndex([5, 1, 7, 2], (n) => n > 4)).toBe(2);
  expect(myFindLastIndex([1], (n) => n > 4)).toBe(-1);
});`,
    hints: [
      "A `return` inside the loop ends everything. That's how you stop early.",
      '`callback.call(thisArg, value, i, list)`',
    ],
    explanation:
      '`filter(…)[0]` gives the same value but always visits the whole list. The difference is exactly what an interviewer wants to hear.',
  },
  {
    id: 'my-flat',
    kind: 'polyfill',
    title: 'flat with a depth',
    level: 'medium',
    interview: true,
    prompt:
      'Write `myFlat(list, depth = 1)` like `array.flat(depth)`. It opens nested arrays `depth` levels deep, also with `Infinity`. Holes are left out. The original isn’t changed.',
    starter: `function myFlat(list, depth = 1) {
  return [].concat(...list);
}
`,
    solution: `function myFlat(list, depth = 1) {
  const result = [];
  list.forEach((item) => {
    // forEach skips holes
    if (Array.isArray(item) && depth > 0) result.push(...myFlat(item, depth - 1));
    else result.push(item);
  });
  return result;
}
`,
    tests: `const nested = [1, [2, [3, [4]]]];
test('one level by default', () => {
  expect(myFlat(nested)).toEqual([1, 2, [3, [4]]]);
});
test('more levels', () => {
  expect(myFlat(nested, 2)).toEqual([1, 2, 3, [4]]);
  expect(myFlat(nested, Infinity)).toEqual([1, 2, 3, 4]);
  expect(myFlat([[1]], 0)).toEqual([[1]]);
});
test('holes and the original', () => {
  expect(myFlat([1, , [2, , 3]])).toEqual([1, 2, 3]);
  expect(nested).toEqual([1, [2, [3, [4]]]]);
});`,
    hints: [
      'For each item: is it an array, and is there depth left? Then call yourself with `depth - 1`.',
      'Which array method skips holes by itself?',
    ],
    explanation:
      'Recursion with a counter. `Infinity - 1` is still `Infinity`, so "everything" works without extra code.',
  },
] satisfies Exercise[];
