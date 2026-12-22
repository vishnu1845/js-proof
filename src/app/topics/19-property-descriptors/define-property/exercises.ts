import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'add-hidden-id',
    kind: 'write',
    title: 'A hidden, permanent id',
    level: 'easy',
    interview: true,
    prompt:
      'Write `addHiddenId(obj, id)` that adds an own property `id` which can\u2019t be changed, deleted or redefined, and doesn\u2019t show up in `Object.keys`, spread or `JSON.stringify`. Return `obj`.',
    starter: `function addHiddenId(obj, id) {
  obj.id = id;
  return obj;
}
`,
    solution: `function addHiddenId(obj, id) {
  return Object.defineProperty(obj, 'id', {
    value: id,
    writable: false,
    enumerable: false,
    configurable: false,
  });
}
`,
    tests: `test('id is readable', () => {
  expect(addHiddenId({ name: 'Shikamaru' }, 11).id).toBe(11);
});
test('hidden from keys and JSON', () => {
  const obj = addHiddenId({ name: 'Shikamaru' }, 11);
  expect(Object.keys(obj)).toEqual(['name']);
  expect(JSON.stringify(obj)).toBe('{"name":"Shikamaru"}');
  expect({ ...obj }).toEqual({ name: 'Shikamaru' });
});
test('cannot be changed or deleted (strict mode throws)', () => {
  const obj = addHiddenId({}, 3);
  expect(() => {
    obj.id = 4;
  }).toThrow(TypeError);
  expect(() => {
    delete obj.id;
  }).toThrow(TypeError);
  expect(obj.id).toBe(3);
});`,
    hints: [
      'Assignment creates a normal property with every flag `true`.',
      'Use `Object.defineProperty` with `writable`, `enumerable` and `configurable` all `false` (or just leave them out).',
    ],
    explanation:
      '`defineProperty` sets the flags directly: non-writable blocks assignment, non-configurable blocks `delete` and redefining, and non-enumerable hides the key from listings, spread and JSON.',
  },
  {
    id: 'fix-clone-accessors',
    kind: 'fix',
    title: 'Clone without losing getters',
    level: 'hard',
    prompt:
      '`cloneExact(obj)` should make a shallow copy that keeps the **prototype**, **getters/setters** and **property flags**. The spread version freezes getters into plain values and drops the prototype. Fix it.',
    starter: `function cloneExact(obj) {
  return { ...obj };
}
`,
    solution: `function cloneExact(obj) {
  return Object.create(Object.getPrototypeOf(obj), Object.getOwnPropertyDescriptors(obj));
}
`,
    tests: `test('getters stay live', () => {
  const ninja = {
    first: 'Rock',
    last: 'Lee',
    get full() {
      return this.first + ' ' + this.last;
    },
  };
  const copy = cloneExact(ninja);
  copy.first = 'Might';
  expect(copy.full).toBe('Might Lee');
  expect(ninja.full).toBe('Rock Lee');
});
test('prototype is kept', () => {
  class Ninja {
    shout() {
      return 'Youth!';
    }
  }
  const copy = cloneExact(new Ninja());
  expect(copy).toBeInstanceOf(Ninja);
  expect(copy.shout()).toBe('Youth!');
});
test('flags are kept', () => {
  const obj = Object.defineProperty({ a: 1 }, 'hidden', { value: 2 });
  const copy = cloneExact(obj);
  expect(copy.hidden).toBe(2);
  expect(Object.keys(copy)).toEqual(['a']);
  expect(Object.getOwnPropertyDescriptor(copy, 'hidden').writable).toBe(false);
});`,
    hints: [
      'Spread reads each getter once and copies the value; it also creates a plain object.',
      '`Object.getOwnPropertyDescriptors(obj)` captures every property exactly.',
      '`Object.create(proto, descriptors)` builds an object with a given prototype and properties.',
    ],
    explanation:
      'Descriptors carry getters, setters and flags, and `Object.create` attaches the original prototype, so the copy behaves like the original. Spread only copies current values of own enumerable properties into a plain object.',
  },
] satisfies Exercise[];
