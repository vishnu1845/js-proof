import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'recent-searches',
    kind: 'write',
    title: 'Recent searches',
    level: 'medium',
    prompt:
      'Write `addSearch(searches, term, max = 3)`. `searches` is an array with the newest term first. Return a **new** array with `term` at the front, without duplicates, and with at most `max` terms.',
    starter: `function addSearch(searches, term, max = 3) {
  searches.unshift(term);
  return searches;
}
`,
    solution: `function addSearch(searches, term, max = 3) {
  return [...new Set([term, ...searches])].slice(0, max);
}
`,
    tests: `test('puts the new term first', () => {
  expect(addSearch(['shoes'], 'toys')).toEqual(['toys', 'shoes']);
  expect(addSearch([], 'toys')).toEqual(['toys']);
});
test('moves an old term to the front', () => {
  expect(addSearch(['a', 'b', 'c'], 'c')).toEqual(['c', 'a', 'b']);
});
test('keeps at most max terms', () => {
  expect(addSearch(['a', 'b', 'c'], 'd')).toEqual(['d', 'a', 'b']);
  expect(addSearch(['a', 'b'], 'c', 2)).toEqual(['c', 'a']);
});
test('does not change the input', () => {
  const searches = ['a', 'b'];
  addSearch(searches, 'c');
  expect(searches).toEqual(['a', 'b']);
});`,
    hints: [
      'Put the new term in front of the old ones, in a new array.',
      'A `Set` keeps the first place of each value. So the old copy of `term` disappears.',
      'Cut the end off with `slice`.',
    ],
    explanation:
      'A `Set` keeps the order and drops later duplicates. So “new term first, then the rest” is all you need. This is how the search history of a shop works.',
  },
  {
    id: 'fix-slow-join',
    kind: 'fix',
    title: 'find inside a loop',
    level: 'medium',
    interview: true,
    prompt:
      "`orderRows(orders, users)` returns texts like `'Nezuko: 500'`, and `'Unknown: 500'` when the user doesn’t exist. It crashes for unknown users, and `find` reads the whole user list for every order. Fix both: read each user only once.",
    starter: `function orderRows(orders, users) {
  return orders.map((order) => {
    const user = users.find((u) => u.id === order.userId);
    return \`\${user.name}: \${order.total}\`;
  });
}
`,
    solution: `function orderRows(orders, users) {
  const userById = new Map(users.map((user) => [user.id, user]));

  return orders.map((order) => {
    const name = userById.get(order.userId)?.name ?? 'Unknown';
    return \`\${name}: \${order.total}\`;
  });
}
`,
    tests: `const users = [{ id: 1, name: 'Tanjiro' }, { id: 2, name: 'Nezuko' }];
test('joins orders and users', () => {
  expect(orderRows([{ userId: 2, total: 500 }, { userId: 1, total: 300 }], users)).toEqual(['Nezuko: 500', 'Tanjiro: 300']);
});
test('unknown users', () => {
  expect(orderRows([{ userId: 9, total: 100 }], users)).toEqual(['Unknown: 100']);
});
test('reads each user only once', () => {
  let reads = 0;
  const watched = Array.from({ length: 50 }, (_, id) => ({
    get id() { reads++; return id; },
    name: 'user ' + id,
  }));
  const orders = Array.from({ length: 50 }, (_, i) => ({ userId: 49, total: i }));
  expect(orderRows(orders, watched)[0]).toBe('user 49: 0');
  expect(reads).toBeLessThan(101);
});`,
    hints: [
      'Build a `Map` from id to user before the loop.',
      '`new Map(users.map((user) => [user.id, user]))`',
      '`?.` and `??` handle the user that doesn’t exist.',
    ],
    explanation:
      'With `find`, 1,000 orders and 1,000 users can take a million steps. With a `Map` it takes about 2,000: build it once, then each lookup is O(1).',
  },
] satisfies Exercise[];
