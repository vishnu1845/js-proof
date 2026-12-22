import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'polyfill-bind',
    kind: 'polyfill',
    title: 'Write bind yourself',
    level: 'hard',
    interview: true,
    prompt:
      'Add `Function.prototype.myBind(thisArg, ...presetArgs)`. It returns a new function that calls the original with `this = thisArg` and `presetArgs` before any new arguments, and returns its result. Use `call` or `apply`, not `bind`. (You don\u2019t need to handle `new`.)',
    starter: `Function.prototype.myBind = function (thisArg, ...presetArgs) {
  // return a new function
};
`,
    solution: `Function.prototype.myBind = function (thisArg, ...presetArgs) {
  const original = this; // the function myBind was called on: fn.myBind(...)
  return function (...laterArgs) {
    return original.apply(thisArg, [...presetArgs, ...laterArgs]);
  };
};
`,
    tests: `function introduce(village, rank) {
  return \`\${this.name}, \${village}, \${rank}\`;
}
const kakashi = { name: 'Kakashi' };
test('fixes this', () => {
  const bound = introduce.myBind(kakashi);
  expect(bound('Leaf', 'Jonin')).toBe('Kakashi, Leaf, Jonin');
});
test('puts preset arguments first', () => {
  const leaf = introduce.myBind(kakashi, 'Leaf');
  expect(leaf('Hokage')).toBe('Kakashi, Leaf, Hokage');
});
test('this stays fixed, however it is called', () => {
  const bound = introduce.myBind(kakashi, 'Leaf', 'Jonin');
  const guy = { name: 'Guy', bound };
  expect(guy.bound()).toBe('Kakashi, Leaf, Jonin');
  expect(bound.call({ name: 'Obito' })).toBe('Kakashi, Leaf, Jonin');
});
test('returns the result and does not use the real bind', () => {
  const realBind = Function.prototype.bind;
  Function.prototype.bind = () => {
    throw new Error('bind was used');
  };
  try {
    const add = function (a, b) {
      return this.base + a + b;
    }.myBind({ base: 10 }, 1);
    expect(add(2)).toBe(13);
  } finally {
    Function.prototype.bind = realBind;
  }
});`,
    hints: [
      'Inside `myBind`, `this` is the function it was called on. Save it in a variable.',
      'Return a regular function that takes `...laterArgs`.',
      'Inside it: `return original.apply(thisArg, [...presetArgs, ...laterArgs]);`',
    ],
    explanation:
      '`fn.myBind(obj)` is a method call, so inside `myBind`, `this` is `fn`. The returned function closes over `fn`, `thisArg` and the preset arguments, and uses `apply` to call `fn` with them every time. The real `bind` also handles `new` and sets `name` and `length`.',
  },
  {
    id: 'call-apply-bind-mix',
    kind: 'predict',
    title: 'call, apply and bind together',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `function attack(move, power) {
  return \`\${this.name}: \${move} (\${power})\`;
}

const goku = { name: 'Goku' };
const gohan = { name: 'Gohan' };

console.log(attack.call(goku, 'Kamehameha', 9000));
console.log(attack.apply(gohan, ['Masenko', 5000]));

const gohanAttack = attack.bind(gohan, 'Special Beam');
console.log(gohanAttack(7000));
console.log(gohanAttack.call(goku, 1));`,
    solution: `// call: this = goku, arguments listed.
// apply: this = gohan, arguments from the array.
// bind: this = gohan and move = 'Special Beam' fixed.
// call on a bound function can't change this; 1 becomes power.`,
    output: [
      'Goku: Kamehameha (9000)',
      'Gohan: Masenko (5000)',
      'Gohan: Special Beam (7000)',
      'Gohan: Special Beam (1)',
    ],
    hints: ['A bound function\u2019s `this` and preset arguments can\u2019t be changed by `call`.'],
    explanation:
      '`call` and `apply` set `this` for one call. `bind` makes a new function with `this` and the first argument fixed, so `.call(goku, 1)` only adds `1` as the next argument.',
  },
] satisfies Exercise[];
