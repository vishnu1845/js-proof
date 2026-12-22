import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'proto-or-prototype',
    kind: 'predict',
    title: '__proto__ or .prototype?',
    level: 'hard',
    interview: true,
    prompt: 'What does this code log?',
    starter: `class Pirate {
  constructor(name) {
    this.name = name;
  }
}

const luffy = new Pirate('Luffy');

console.log([
  Object.getPrototypeOf(luffy) === Pirate.prototype,
  Object.getPrototypeOf(luffy) === Pirate,
  luffy.constructor === Pirate,
  Object.getPrototypeOf(Pirate.prototype) === Object.prototype,
  typeof luffy.prototype,
  typeof (() => {}).prototype,
]);`,
    solution: `// luffy's prototype is Pirate.prototype, not Pirate itself.
// luffy.constructor is found on Pirate.prototype: Pirate.
// Pirate.prototype is a plain object linked to Object.prototype.
// Instances and arrow functions have no .prototype.`,
    output: ["[true, false, true, true, 'undefined', 'undefined']"],
    hints: [
      'An instance links to the class\u2019s `.prototype` object, not to the class.',
      '`constructor` isn\u2019t an own property of `luffy`. Where is it found?',
    ],
    explanation:
      '`new Pirate()` links `luffy` to `Pirate.prototype`, which holds `constructor` pointing back to `Pirate`. Only constructable functions have a `.prototype` property; instances and arrows don\u2019t.',
  },
  {
    id: 'proto-accessor',
    kind: 'predict',
    title: 'Where does __proto__ live?',
    level: 'hard',
    prompt: 'What does this code log?',
    starter: `const plain = {};
const bare = Object.create(null);
const child = { __proto__: plain };

console.log(['__proto__' in plain, Object.hasOwn(plain, '__proto__')]);
console.log(['__proto__' in bare, bare.__proto__]);
console.log(Object.getPrototypeOf(child) === plain);`,
    solution: `// __proto__ is an accessor on Object.prototype: plain inherits it, doesn't own it.
// bare has no prototype, so no __proto__ accessor: undefined.
// In an object literal, __proto__: x is syntax that sets the prototype.`,
    output: ['[true, false]', '[false, undefined]', 'true'],
    hints: [
      '`__proto__` is a getter/setter on `Object.prototype`.',
      'An object made with `Object.create(null)` doesn\u2019t inherit from `Object.prototype`.',
    ],
    explanation:
      '`plain` reaches `__proto__` through its chain; it isn\u2019t an own property. `bare` has no chain, so the accessor isn\u2019t there. That\u2019s why `Object.getPrototypeOf` is the safe choice. The literal form `{ __proto__: plain }` is special syntax and works.',
  },
] satisfies Exercise[];
