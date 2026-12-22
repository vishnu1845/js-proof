import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'write-partial',
    kind: 'write',
    title: 'partial(fn, ...preset) without bind',
    level: 'medium',
    interview: true,
    prompt:
      'Write `partial(fn, ...preset)` that returns a function taking the remaining arguments and calling `fn(...preset, ...later)`. Don\u2019t use `bind`. The returned function should pass its own `this` through to `fn`.',
    starter: `function partial(fn, ...preset) {
  return fn.bind(null, ...preset);
}
`,
    solution: `function partial(fn, ...preset) {
  return function (...later) {
    return fn.apply(this, [...preset, ...later]); // keep this, preset arguments first
  };
}
`,
    tests: `const volume = (l, w, h) => l * w * h;
test('presets leading arguments', () => {
  const base10 = partial(volume, 10);
  expect(base10(2, 3)).toBe(60);
  expect(partial(volume, 2, 3)(4)).toBe(24);
});
test('no preset works too', () => {
  expect(partial(volume)(1, 2, 3)).toBe(6);
});
test('passes this through', () => {
  function intro(greeting) {
    return \`\${greeting}, I am \${this.name}\`;
  }
  const ninja = { name: 'Neji', hello: partial(intro, 'Hello') };
  expect(ninja.hello()).toBe('Hello, I am Neji');
});
test('does not use bind', () => {
  const realBind = Function.prototype.bind;
  Function.prototype.bind = () => {
    throw new Error('bind was used');
  };
  let result;
  try {
    result = partial(volume, 1)(2, 3);
  } finally {
    Function.prototype.bind = realBind;
  }
  expect(result).toBe(6);
});`,
    hints: [
      'Return a regular `function (...later)` so it can receive a `this`.',
      'Call `fn.apply(this, [...preset, ...later])`.',
    ],
    explanation:
      'Rest parameters collect the preset and later arguments, and `apply` forwards `this` plus both lists. Unlike `bind(null, …)`, this version doesn\u2019t freeze `this`, so it still works as a method.',
  },
  {
    id: 'bind-partial-puzzle',
    kind: 'predict',
    title: 'Partial application with bind',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `function fight(attacker, defender, move) {
  return \`\${attacker} uses \${move} on \${defender}\`;
}

const narutoVs = fight.bind(null, 'Naruto');
const vsNeji = narutoVs.bind(null, 'Neji');

console.log(vsNeji('Shadow Clones'));
console.log(narutoVs('Kiba', 'Rasengan'));
console.log([fight.length, narutoVs.length, vsNeji.length]);
console.log(['Kick', 'Punch'].map(vsNeji));`,
    solution: `// Binding twice keeps adding preset arguments: Naruto, then Neji.
// length drops by one for each preset argument: 3, 2, 1.
// map passes (item, index, array): move is the item; the extras are ignored.`,
    output: [
      'Naruto uses Shadow Clones on Neji',
      'Naruto uses Rasengan on Kiba',
      '[3, 2, 1]',
      "['Naruto uses Kick on Neji', 'Naruto uses Punch on Neji']",
    ],
    hints: [
      'A second `bind` adds more preset arguments after the first ones.',
      '`map` calls the callback with the item first.',
    ],
    explanation:
      'Each `bind` fills the next missing arguments, and `length` reports how many are still open. Since `vsNeji` only needs `move`, it works directly as a `map` callback.',
  },
] satisfies Exercise[];
