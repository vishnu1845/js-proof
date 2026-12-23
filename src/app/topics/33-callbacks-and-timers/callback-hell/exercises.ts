import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'flatten-callbacks',
    kind: 'write',
    title: 'Out of callback hell',
    level: 'medium',
    interview: true,
    prompt:
      '`getUser(id, callback)`, `getOrders(user, callback)` and `getTotal(orders, callback)` each call back with one value. Write `loadTotal(id)`, an async function that runs all three and returns the total. No nesting.',
    starter: `const getUser = (id, callback) => setTimeout(callback, 2, { id, name: 'Nami' });
const getOrders = (user, callback) => setTimeout(callback, 2, [{ price: 10 * user.id }, { price: 5 }]);
const getTotal = (orders, callback) => setTimeout(callback, 2, orders.reduce((sum, o) => sum + o.price, 0));

async function loadTotal(id) {
  getUser(id, (user) => {
    getOrders(user, (orders) => {
      getTotal(orders, (total) => {
        return total;
      });
    });
  });
}
`,
    solution: `const getUser = (id, callback) => setTimeout(callback, 2, { id, name: 'Nami' });
const getOrders = (user, callback) => setTimeout(callback, 2, [{ price: 10 * user.id }, { price: 5 }]);
const getTotal = (orders, callback) => setTimeout(callback, 2, orders.reduce((sum, o) => sum + o.price, 0));

const toPromise = (fn, value) => new Promise((resolve) => fn(value, resolve));

async function loadTotal(id) {
  const user = await toPromise(getUser, id);
  const orders = await toPromise(getOrders, user);
  return toPromise(getTotal, orders);
}
`,
    tests: `test('gives the total', async () => {
  expect(await loadTotal(1)).toBe(15);
  expect(await loadTotal(3)).toBe(35);
});
test('is not nested', () => {
  expect((loadTotal.toString().match(/=>/g) ?? []).length).toBeLessThan(3);
});`,
    hints: [
      'Where does `return total` go to? Not to the caller of `loadTotal`.',
      'Write one helper that calls such a function and gives you a promise.',
      '`new Promise((resolve) => fn(value, resolve))`',
    ],
    explanation:
      '`resolve` is a function that takes one value, exactly like these callbacks. So it can be passed as the callback, and the three steps become three lines.',
  },
] satisfies Exercise[];
