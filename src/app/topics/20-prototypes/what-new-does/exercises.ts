import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'replaced-prototype',
    kind: 'predict',
    title: 'Changing vs replacing the prototype',
    level: 'hard',
    interview: true,
    prompt: 'What does this code log?',
    starter: `function Hero() {}
Hero.prototype.power = 'punch';

const a = new Hero();

Hero.prototype.kick = function () {
  return 'kick';
};

Hero.prototype = { power: 'beam' };
const b = new Hero();

console.log([a.power, typeof a.kick, b.power, typeof b.kick]);
console.log([a instanceof Hero, b instanceof Hero]);`,
    solution: `// a is linked to the ORIGINAL Hero.prototype: it has power 'punch' and the added kick.
// Hero.prototype is then replaced: only b links to the new object, which has no kick.
// instanceof checks the CURRENT Hero.prototype: it's in b's chain, not in a's.`,
    output: ["['punch', 'function', 'beam', 'undefined']", '[false, true]'],
    hints: [
      '`new` links to the object `Hero.prototype` points to at that moment.',
      'Adding `kick` changes the original object; `Hero.prototype = {...}` points the property at a different object.',
      '`instanceof` looks for the current `Hero.prototype` in the chain.',
    ],
    explanation:
      '`a` keeps its link to the first prototype object, which got `kick` added. Replacing `Hero.prototype` only affects objects created afterwards. Because `instanceof` checks today\u2019s `Hero.prototype`, `a` is no longer an instance of `Hero`.',
  },
  {
    id: 'safe-without-new',
    kind: 'write',
    title: 'A constructor that survives a missing new',
    level: 'medium',
    prompt:
      "Change `Scroll(title)` so it works the same with or without `new`: both `new Scroll('Fire')` and `Scroll('Water')` return a `Scroll` instance with its `title`. Use `new.target`.",
    starter: `function Scroll(title) {
  this.title = title;
}
`,
    solution: `function Scroll(title) {
  if (!new.target) return new Scroll(title); // a plain call: redo it with new
  this.title = title;
}
`,
    tests: `test('works with new', () => {
  const scroll = new Scroll('Fire');
  expect(scroll.title).toBe('Fire');
  expect(scroll).toBeInstanceOf(Scroll);
});
test('works without new', () => {
  const scroll = Scroll('Water');
  expect(scroll.title).toBe('Water');
  expect(scroll).toBeInstanceOf(Scroll);
});
test('does not create a global', () => {
  Scroll('Wind');
  expect(globalThis.title).toBeUndefined();
});`,
    hints: [
      '`new.target` is `undefined` when the function is called without `new`.',
      'In that case, `return new Scroll(title);`.',
    ],
    explanation:
      'With `new`, `new.target` is `Scroll` and the body runs normally. Without it, `new.target` is `undefined`, so the function calls itself properly with `new` and returns that object.',
  },
] satisfies Exercise[];
