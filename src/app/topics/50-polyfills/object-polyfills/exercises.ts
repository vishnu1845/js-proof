import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'my-assign',
    kind: 'polyfill',
    title: 'Write Object.assign',
    level: 'medium',
    interview: true,
    prompt:
      'Write `myAssign(target, ...sources)`. Copy own enumerable properties (text keys and symbols) of each source into `target`, from left to right. Ignore `null` and `undefined` as a source. Return `target`. If `target` is `null` or `undefined`, throw a `TypeError`.',
    starter: `function myAssign(target, ...sources) {
  for (const source of sources) {
    for (const key in source) target[key] = source[key];
  }
  return target;
}
`,
    solution: `function myAssign(target, ...sources) {
  if (target == null) throw new TypeError('Cannot convert undefined or null to object');
  const result = Object(target);

  for (const source of sources) {
    if (source == null) continue;
    for (const key of Reflect.ownKeys(source)) {
      if (Object.prototype.propertyIsEnumerable.call(source, key)) result[key] = source[key];
    }
  }
  return result;
}
`,
    tests: `test('copies from left to right into the target', () => {
  const target = { a: 1 };
  expect(myAssign(target, { a: 2, b: 2 }, { b: 3 })).toBe(target);
  expect(target).toEqual({ a: 2, b: 3 });
});
test('only own enumerable properties, and symbols', () => {
  const id = Symbol('id');
  const source = Object.create({ inherited: 1 }, { hidden: { value: 1, enumerable: false }, own: { value: 1, enumerable: true } });
  source[id] = 7;
  const result = myAssign({}, source);
  expect(Object.keys(result)).toEqual(['own']);
  expect(result[id]).toBe(7);
});
test('null and undefined', () => {
  expect(myAssign({ a: 1 }, null, undefined, { b: 2 })).toEqual({ a: 1, b: 2 });
  expect(() => myAssign(null, {})).toThrow(TypeError);
});`,
    hints: [
      '`for...in` also finds inherited keys, but no symbols. `Reflect.ownKeys` finds all own ones.',
      'Check if a key is enumerable with `propertyIsEnumerable`.',
    ],
    explanation:
      'Three words describe it completely: own, enumerable, left to right. If you say them before you write, half of the task is done.',
  },
] satisfies Exercise[];
