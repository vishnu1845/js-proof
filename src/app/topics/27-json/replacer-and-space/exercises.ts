import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'safe-stringify',
    kind: 'write',
    title: 'Stringify with circles',
    level: 'hard',
    interview: true,
    prompt:
      '`JSON.stringify` throws when an object contains itself. Write `safeStringify(value)`: an object that is already open further up becomes the text `"[Circular]"`. An object that appears twice **next to each other** is not a circle and must stay.',
    starter: `function safeStringify(value) {
  const seen = new Set();
  return JSON.stringify(value, (key, item) => {
    if (typeof item === 'object' && item !== null) {
      if (seen.has(item)) return '[Circular]';
      seen.add(item);
    }
    return item;
  });
}
`,
    solution: `function safeStringify(value) {
  const parents = []; // the objects we are inside of right now

  return JSON.stringify(value, function (key, item) {
    if (typeof item !== 'object' || item === null) return item;

    // \`this\` is the object that holds item. Leave everything that is deeper than it.
    while (parents.length > 0 && parents.at(-1) !== this) parents.pop();
    if (parents.includes(item)) return '[Circular]';
    parents.push(item);
    return item;
  });
}
`,
    tests: `test('normal values', () => {
  expect(safeStringify({ a: [1, { b: null }] })).toBe('{"a":[1,{"b":null}]}');
});
test('an object that contains itself', () => {
  const hero = { name: 'Goku' };
  hero.self = hero;
  expect(safeStringify(hero)).toBe('{"name":"Goku","self":"[Circular]"}');
});
test('a circle over two objects', () => {
  const a = { n: 'a' };
  const b = { n: 'b', a };
  a.b = b;
  expect(safeStringify(a)).toBe('{"n":"a","b":{"n":"b","a":"[Circular]"}}');
});
test('the same object twice is not a circle', () => {
  const shared = { x: 1 };
  expect(safeStringify({ a: shared, b: shared })).toBe('{"a":{"x":1},"b":{"x":1}}');
  expect(safeStringify([shared, [shared]])).toBe('[{"x":1},[{"x":1}]]');
});`,
    hints: [
      'A `Set` of everything you have seen is not enough: siblings would count as circles.',
      'You need only the **parents** of the current item.',
      'In a normal function, `this` is the object that holds the current item.',
    ],
    explanation:
      'The simple version with a `Set` is what most people write, and it breaks shared objects. Keeping only the open parents, like a stack, tells circles and copies apart.',
  },
] satisfies Exercise[];
