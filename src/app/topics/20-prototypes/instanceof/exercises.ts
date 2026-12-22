import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'polyfill-instanceof',
    kind: 'polyfill',
    title: 'Write instanceof yourself',
    level: 'hard',
    interview: true,
    prompt:
      'Write `myInstanceOf(obj, Ctor)` that returns what `obj instanceof Ctor` returns for ordinary constructors: `true` if `Ctor.prototype` is anywhere in `obj`\u2019s prototype chain. Primitives (and `null`/`undefined`) give `false`. Don\u2019t use `instanceof` or `isPrototypeOf`.',
    starter: `function myInstanceOf(obj, Ctor) {
  return false;
}
`,
    solution: `function myInstanceOf(obj, Ctor) {
  const isObject = (typeof obj === 'object' && obj !== null) || typeof obj === 'function';
  if (!isObject) return false; // primitives have no chain of their own

  let proto = Object.getPrototypeOf(obj);
  while (proto !== null) {
    if (proto === Ctor.prototype) return true;
    proto = Object.getPrototypeOf(proto);
  }
  return false;
}
`,
    tests: `class Shinobi {}
class Jonin extends Shinobi {}
test('direct and inherited classes', () => {
  const kakashi = new Jonin();
  expect(myInstanceOf(kakashi, Jonin)).toBe(true);
  expect(myInstanceOf(kakashi, Shinobi)).toBe(true);
  expect(myInstanceOf(kakashi, Object)).toBe(true);
  expect(myInstanceOf(new Shinobi(), Jonin)).toBe(false);
});
test('built-ins', () => {
  expect(myInstanceOf([], Array)).toBe(true);
  expect(myInstanceOf([], Object)).toBe(true);
  expect(myInstanceOf(() => {}, Function)).toBe(true);
  expect(myInstanceOf({}, Array)).toBe(false);
});
test('primitives, null and undefined are false', () => {
  expect(myInstanceOf('Goku', String)).toBe(false);
  expect(myInstanceOf(5, Number)).toBe(false);
  expect(myInstanceOf(null, Object)).toBe(false);
  expect(myInstanceOf(undefined, Object)).toBe(false);
});
test('only the chain matters', () => {
  function Hero() {}
  expect(myInstanceOf(Object.create(Hero.prototype), Hero)).toBe(true);
  expect(myInstanceOf(Object.create(null), Object)).toBe(false);
});`,
    hints: [
      'Return `false` straight away unless `obj` is an object (not `null`) or a function.',
      'Walk up with `Object.getPrototypeOf` until you reach `null`, comparing each step with `Ctor.prototype`.',
    ],
    explanation:
      'This is the default `instanceof` algorithm: walk the chain and compare each prototype with `Ctor.prototype`. The real operator also checks `Symbol.hasInstance` first and throws if `Ctor` isn\u2019t callable.',
  },
  {
    id: 'instanceof-surprises',
    kind: 'predict',
    title: 'instanceof surprises',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `function Pirate(name) {
  this.name = name;
}

const luffy = new Pirate('Luffy');
const copy = Object.create(Pirate.prototype);
const bare = Object.create(null);

console.log([
  luffy instanceof Pirate,
  copy instanceof Pirate,
  bare instanceof Object,
  new String('Zoro') instanceof String,
  'Zoro' instanceof String,
  Array.isArray([]),
]);`,
    solution: `// luffy and copy both have Pirate.prototype in their chain (the constructor never ran for copy).
// bare has no chain. A String wrapper object is an instance, a string primitive isn't.`,
    output: ['[true, true, false, true, false, true]'],
    hints: [
      '`instanceof` only looks at the prototype chain.',
      'A primitive has no prototype chain of its own; a wrapper object does.',
    ],
    explanation:
      "Only the chain matters: `copy` passes without the constructor ever running, and `bare` fails because it has no chain. `new String(...)` is an object, so it\u2019s an instance; the primitive `'Zoro'` isn\u2019t.",
  },
] satisfies Exercise[];
