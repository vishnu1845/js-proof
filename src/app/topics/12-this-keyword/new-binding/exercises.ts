import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'polyfill-new',
    kind: 'polyfill',
    title: 'Write new yourself',
    level: 'hard',
    interview: true,
    prompt:
      'Write `myNew(Constructor, ...args)` that does what `new Constructor(...args)` does: create an object linked to `Constructor.prototype`, call the constructor with it as `this`, and return it, unless the constructor returns an object (or function) of its own.',
    starter: `function myNew(Constructor, ...args) {
  // 1. create the object
  // 2. call the constructor with it as this
  // 3. return the right thing
}
`,
    solution: `function myNew(Constructor, ...args) {
  const instance = Object.create(Constructor.prototype); // steps 1 and 2: new object, linked prototype
  const result = Constructor.apply(instance, args); // step 3: this = the new object
  const isObject = (typeof result === 'object' && result !== null) || typeof result === 'function';
  return isObject ? result : instance; // step 4: an object result wins, primitives are ignored
}
`,
    tests: `function Ninja(name) {
  this.name = name;
}
Ninja.prototype.intro = function () {
  return \`I am \${this.name}\`;
};
test('sets properties through this', () => {
  expect(myNew(Ninja, 'Naruto').name).toBe('Naruto');
});
test('links the prototype', () => {
  const ninja = myNew(Ninja, 'Hinata');
  expect(ninja).toBeInstanceOf(Ninja);
  expect(ninja.intro()).toBe('I am Hinata');
});
test('an object returned by the constructor wins', () => {
  function Replaced() {
    this.a = 1;
    return { b: 2 };
  }
  expect(myNew(Replaced)).toEqual({ b: 2 });
});
test('a primitive returned by the constructor is ignored', () => {
  function Ignored() {
    this.a = 1;
    return 5;
  }
  const result = myNew(Ignored);
  expect(result.a).toBe(1);
  expect(result).toBeInstanceOf(Ignored);
});
test('null returned by the constructor is ignored', () => {
  function ReturnsNull() {
    this.a = 1;
    return null;
  }
  expect(myNew(ReturnsNull).a).toBe(1);
});`,
    hints: [
      '`Object.create(Constructor.prototype)` makes an empty object with the right prototype.',
      'Call the constructor with `Constructor.apply(instance, args)` and keep what it returns.',
      'Return that result only if it\u2019s an object (not `null`) or a function; otherwise return the instance.',
    ],
    explanation:
      "These are the four steps of `new`. The easy one to miss is the last: `typeof null` is `'object'`, but a constructor returning `null` still gives you the new instance.",
  },
  {
    id: 'forgot-new',
    kind: 'predict',
    title: 'Forgetting new',
    level: 'medium',
    prompt:
      'What does this code log? (It runs as a module, so it\u2019s strict mode. A caught error logs its name.)',
    starter: `function Hero(name) {
  this.name = name;
}

try {
  Hero('Goku');
} catch (error) {
  console.log(error.name);
}

console.log(new Hero('Goku').name);

const Arrow = () => {};
try {
  new Arrow();
} catch (error) {
  console.log(error.name);
}`,
    solution: `// Hero('Goku'): plain call in strict mode, this = undefined, this.name = ... throws.
// new Hero('Goku'): this = a new object, works.
// Arrow functions can't be used with new.`,
    output: ['TypeError', 'Goku', 'TypeError'],
    hints: [
      'Without `new`, which binding rule applies?',
      'Arrow functions have no `this` of their own, so they can\u2019t build an object with it.',
    ],
    explanation:
      'Without `new`, `Hero` is a plain call, so `this` is `undefined` in strict mode and setting a property on it throws. Arrow functions can\u2019t be constructors, so `new Arrow()` throws a `TypeError` too.',
  },
] satisfies Exercise[];
