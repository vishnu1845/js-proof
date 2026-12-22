import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'polyfill-call',
    kind: 'polyfill',
    title: 'Write Function.prototype.myCall',
    level: 'hard',
    interview: true,
    prompt:
      'Add `Function.prototype.myCall(thisArg, ...args)` that calls the function with `this = thisArg` and returns its result, without using `call`, `apply`, `bind` or `Reflect`. Trick: temporarily store the function on `thisArg` under a unique `Symbol` key, call it as a method, then remove it. Use `globalThis` when `thisArg` is `null` or `undefined`, and `Object(thisArg)` for primitives.',
    starter: `Function.prototype.myCall = function (thisArg, ...args) {
  return this(...args);
};
`,
    solution: `Function.prototype.myCall = function (thisArg, ...args) {
  const target = thisArg == null ? globalThis : Object(thisArg); // objects only can hold a property
  const key = Symbol('myCall'); // unique: can't clash with existing keys
  target[key] = this; // this = the function myCall was called on
  try {
    return target[key](...args); // a method call: this = target
  } finally {
    delete target[key]; // leave no trace
  }
};
`,
    tests: `function describe(rank) {
  return \`\${this.name}: \${rank}\`;
}
test('sets this and passes arguments', () => {
  expect(describe.myCall({ name: 'Kakashi' }, 'Jonin')).toBe('Kakashi: Jonin');
});
test('leaves no extra property behind', () => {
  const ninja = { name: 'Guy' };
  describe.myCall(ninja, 'Jonin');
  expect(Reflect.ownKeys(ninja)).toEqual(['name']);
});
test('works with several arguments and returns the result', () => {
  const add = function (a, b, c) {
    return this.base + a + b + c;
  };
  expect(add.myCall({ base: 100 }, 1, 2, 3)).toBe(106);
});
test('does not use call, apply or bind', () => {
  const saved = [Function.prototype.call, Function.prototype.apply, Function.prototype.bind];
  const fail = () => {
    throw new Error('not allowed');
  };
  Function.prototype.call = fail;
  Function.prototype.apply = fail;
  Function.prototype.bind = fail;
  let result;
  try {
    result = describe.myCall({ name: 'Lee' }, 'Genin');
  } finally {
    [Function.prototype.call, Function.prototype.apply, Function.prototype.bind] = saved;
  }
  expect(result).toBe('Lee: Genin');
});`,
    hints: [
      'Inside `myCall`, `this` is the function to run.',
      'Put it on the target object with a `Symbol` key, then call `target[key](...args)`: a method call sets `this`.',
      'Delete the key afterwards, in a `finally` so it happens even if the function throws.',
    ],
    explanation:
      'Implicit binding does the work: calling the function as a method of `target` makes `this` the target. A `Symbol` key can\u2019t collide with the object\u2019s own properties, and `finally` cleans up. (The real `call` doesn\u2019t box primitives in strict code; this polyfill can\u2019t avoid that.)',
  },
  {
    id: 'type-tags',
    kind: 'predict',
    title: 'Type tags with call',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `const tag = (value) => Object.prototype.toString.call(value).slice(8, -1);

console.log([typeof [], typeof null, typeof new Date(0)]);
console.log([tag([]), tag(null), tag(new Date(0)), tag(undefined), tag('Naruto'), tag(() => {})]);`,
    solution: `// typeof can't tell arrays, null and dates apart: all 'object'.
// Object.prototype.toString gives '[object Type]'; slice(8, -1) keeps just Type.`,
    output: [
      "['object', 'object', 'object']",
      "['Array', 'Null', 'Date', 'Undefined', 'String', 'Function']",
    ],
    hints: ["`Object.prototype.toString.call(x)` returns `'[object Something]'`."],
    explanation:
      '`call` lets you run `Object.prototype.toString` with any value as `this`, and it reports the value\u2019s internal type, which is far more precise than `typeof`.',
  },
] satisfies Exercise[];
