import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'polyfill-bind-new',
    kind: 'polyfill',
    title: 'myBind with new support',
    level: 'hard',
    interview: true,
    prompt:
      'Write `Function.prototype.myBind(thisArg, ...preset)` that behaves like the real `bind` for `this`, preset arguments **and** `new`: `new BoundFn(...)` must ignore `thisArg` and create an instance of the original function (preset arguments still first). Throw a `TypeError` if called on something that isn\u2019t a function. Don\u2019t use `bind`.',
    starter: `Function.prototype.myBind = function (thisArg, ...preset) {
  const original = this;
  return function (...later) {
    return original.apply(thisArg, [...preset, ...later]);
  };
};
`,
    solution: `Function.prototype.myBind = function (thisArg, ...preset) {
  if (typeof this !== 'function') throw new TypeError('myBind must be called on a function');
  const original = this;
  return function bound(...later) {
    const args = [...preset, ...later];
    if (new.target) {
      return new original(...args); // new wins over the bound this: a real instance of original
    }
    return original.apply(thisArg, args);
  };
};
`,
    tests: `function Ninja(name, village) {
  this.name = name;
  this.village = village;
}
function intro(greeting) {
  return \`\${greeting}, I am \${this.name}\`;
}
test('binds this and preset arguments', () => {
  expect(intro.myBind({ name: 'Itachi' }, 'Hello')()).toBe('Hello, I am Itachi');
  expect(intro.myBind({ name: 'Kisame' })('Yo')).toBe('Yo, I am Kisame');
});
test('this stays bound', () => {
  const bound = intro.myBind({ name: 'Itachi' });
  expect(bound.call({ name: 'Sasuke' }, 'Hi')).toBe('Hi, I am Itachi');
});
test('new creates an instance of the original, with preset arguments', () => {
  const target = {};
  const LeafNinja = Ninja.myBind(target, 'Kakashi');
  const kakashi = new LeafNinja('Leaf');
  expect(kakashi.name).toBe('Kakashi');
  expect(kakashi.village).toBe('Leaf');
  expect(kakashi).toBeInstanceOf(Ninja);
  expect(target).toEqual({});
});
test('throws on non-functions', () => {
  expect(() => Function.prototype.myBind.call({})).toThrow(TypeError);
});
test('does not use the real bind', () => {
  const realBind = Function.prototype.bind;
  Function.prototype.bind = () => {
    throw new Error('bind was used');
  };
  let result;
  try {
    result = intro.myBind({ name: 'Obito' }, 'Hey')();
  } finally {
    Function.prototype.bind = realBind;
  }
  expect(result).toBe('Hey, I am Obito');
});`,
    hints: [
      'Start with the simple version: save `this` as `original`, return a function that `apply`s it.',
      'Inside the returned function, `new.target` is truthy only when it was called with `new`.',
      'In that case, `return new original(...args)`: a real instance, with the preset arguments first.',
    ],
    explanation:
      '`new.target` tells the bound function how it was called. With `new`, it constructs the original with the combined arguments, so the result is a real instance and the bound `this` is ignored, exactly like the built-in `bind`. Otherwise it applies the saved `this`.',
  },
  {
    id: 'real-bind-new-puzzle',
    kind: 'predict',
    title: 'The real bind and new',
    level: 'hard',
    prompt: 'What does this code log?',
    starter: `function Hero(name) {
  this.name = name;
}
Hero.prototype.cheer = function () {
  return \`Go \${this.name}!\`;
};

const target = { name: 'target' };
const Bound = Hero.bind(target);
const hero = new Bound('Might Guy');

console.log([hero.name, target.name, hero.cheer()]);
console.log([hero instanceof Hero, hero instanceof Bound, Bound.prototype]);`,
    solution: `// new ignores the bound this: a fresh Hero instance gets the name; target is untouched.
// The instance inherits from Hero.prototype, so cheer works.
// instanceof Bound uses the target function (Hero) behind the scenes: true.
// Bound functions have no prototype property: undefined.`,
    output: ["['Might Guy', 'target', 'Go Might Guy!']", '[true, true, undefined]'],
    hints: [
      'With `new`, a bound function behaves like its original function.',
      'A bound function has no `prototype` of its own.',
    ],
    explanation:
      'The built-in `bind` lets `new` override the bound `this`, so `new Bound(...)` makes a normal `Hero`. For `instanceof`, a bound function checks against its target function, so both checks are `true`, even though `Bound.prototype` is `undefined`.',
  },
] satisfies Exercise[];
