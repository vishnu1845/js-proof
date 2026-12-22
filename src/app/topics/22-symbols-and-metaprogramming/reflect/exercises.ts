import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-receiver',
    kind: 'fix',
    title: 'Fix the proxy that breaks getters',
    level: 'hard',
    interview: true,
    prompt:
      '`tracked(obj, log)` should record every property read in `log` and otherwise behave exactly like `obj`, including getters that use `this` and objects that inherit from the proxy. Right now getters see the wrong `this`. Fix it.',
    starter: `function tracked(obj, log) {
  return new Proxy(obj, {
    get(target, key) {
      log.push(String(key));
      return target[key];
    },
  });
}
`,
    solution: `function tracked(obj, log) {
  return new Proxy(obj, {
    get(target, key, receiver) {
      log.push(String(key));
      return Reflect.get(target, key, receiver); // the getter's this is the receiver
    },
  });
}
`,
    tests: `const base = {
  first: 'Hange',
  last: 'Zoe',
  get full() {
    return this.first + ' ' + this.last;
  },
};
test('records reads', () => {
  const log = [];
  const p = tracked(base, log);
  expect(p.first).toBe('Hange');
  expect(log).toEqual(['first']);
});
test('getters see the proxy as this', () => {
  const log = [];
  const p = tracked(base, log);
  expect(p.full).toBe('Hange Zoe');
  expect(log).toEqual(['full', 'first', 'last']);
});
test('inheriting objects keep their own data', () => {
  const child = Object.create(tracked(base, []));
  child.first = 'Moblit';
  expect(child.full).toBe('Moblit Zoe');
});`,
    hints: [
      'The `get` trap has a third parameter: `receiver`.',
      '`Reflect.get(target, key, receiver)` runs getters with `this` set to the receiver.',
    ],
    explanation:
      '`target[key]` runs a getter with `this` = the raw target, so reads inside the getter skip the proxy (no logging) and inheriting objects see the base\u2019s data. `Reflect.get` with the receiver gives the getter the right `this`.',
  },
  {
    id: 'reflect-puzzle',
    kind: 'predict',
    title: 'Booleans instead of errors',
    level: 'medium',
    prompt:
      'What does this code log? (It runs as a module, so it\u2019s strict mode. A caught error logs its name.)',
    starter: `const wall = Object.freeze({ name: 'Maria' });
const id = Symbol('id');
const squad = { leader: 'Levi', [id]: 1 };
Object.defineProperty(squad, 'secret', { value: 'hidden' });

console.log(Reflect.set(wall, 'name', 'Rose'), Reflect.deleteProperty(wall, 'name'));

try {
  wall.name = 'Rose';
} catch (error) {
  console.log(error.name);
}

console.log(Reflect.ownKeys(squad).length, Object.keys(squad).length, Reflect.has(squad, 'toString'));
console.log(Reflect.apply(String.prototype.toUpperCase, 'sina', []));`,
    solution: `// On a frozen object, Reflect.set and Reflect.deleteProperty return false instead of throwing.
// A plain assignment in strict mode throws.
// ownKeys: leader, secret and the symbol. Object.keys: only leader. has follows the prototype chain.
// Reflect.apply calls toUpperCase with this = 'sina'.`,
    output: ['false false', 'TypeError', '3 1 true', 'SINA'],
    hints: [
      '`Reflect.set` reports failure with `false`.',
      '`Reflect.ownKeys` includes non-enumerable and symbol keys; `Reflect.has` works like `in`.',
    ],
    explanation:
      'Reflect methods perform the same operations as the syntax, but report failure as `false` instead of throwing. `ownKeys` sees every own key, `has` searches the prototype chain like `in`, and `apply` is a function form of calling with a chosen `this`.',
  },
] satisfies Exercise[];
