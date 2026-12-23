import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'readonly',
    kind: 'write',
    title: 'Read only, all the way down',
    level: 'medium',
    interview: true,
    prompt:
      'Write `readonly(object)`. It returns a proxy. Reading works as usual. Writing, deleting and defining properties throw a `TypeError`, also in nested objects and arrays. The original can still be changed, and changes are visible. The same nested object always gives the same proxy.',
    starter: `function readonly(object) {
  return Object.freeze({ ...object });
}
`,
    solution: `const proxies = new WeakMap();

function readonly(object) {
  if (Object(object) !== object) return object;
  if (proxies.has(object)) return proxies.get(object);

  const forbid = () => {
    throw new TypeError('This object is read only');
  };
  const proxy = new Proxy(object, {
    get: (target, key, receiver) => readonly(Reflect.get(target, key, receiver)),
    set: forbid,
    deleteProperty: forbid,
    defineProperty: forbid,
  });
  proxies.set(object, proxy);
  return proxy;
}
`,
    tests: `const make = () => ({ name: 'Goku', stats: { hp: 100 }, items: ['bean'] });
test('reading works', () => {
  const view = readonly(make());
  expect([view.name, view.stats.hp, view.items[0], view.items.length]).toEqual(['Goku', 100, 'bean', 1]);
});
test('no changes, at any depth', () => {
  const original = make();
  const view = readonly(original);
  expect(() => { view.name = 'x'; }).toThrow(TypeError);
  expect(() => { view.stats.hp = 0; }).toThrow(TypeError);
  expect(() => { delete view.name; }).toThrow(TypeError);
  expect(() => view.items.push('x')).toThrow(TypeError);
  expect(original).toEqual(make());
});
test('shows changes of the original', () => {
  const original = make();
  const view = readonly(original);
  original.stats.hp = 5;
  expect(view.stats.hp).toBe(5);
});
test('the same proxy each time', () => {
  const view = readonly(make());
  expect(view.stats).toBe(view.stats);
});`,
    hints: [
      'In the `get` trap, wrap the value again before you return it.',
      'Remember the proxies in a `WeakMap`: object → proxy.',
    ],
    explanation:
      '`Object.freeze` changes the original and is shallow. The proxy is only a view: you keep the right to write, all others can only read.',
  },
] satisfies Exercise[];
