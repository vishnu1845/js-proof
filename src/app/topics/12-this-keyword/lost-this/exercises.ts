import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-settimeout-this',
    kind: 'fix',
    title: 'Fix the lost this in setTimeout',
    level: 'medium',
    interview: true,
    prompt:
      '`sasuke.charge()` should add 10 to `sasuke.chakra` after a short delay. After two charges, `chakra` should be 20, but it stays 0. Fix `charge`.',
    starter: `const sasuke = {
  name: 'Sasuke',
  chakra: 0,
  charge() {
    setTimeout(function () {
      this.chakra += 10;
    }, 10);
  },
};
`,
    solution: `const sasuke = {
  name: 'Sasuke',
  chakra: 0,
  charge() {
    // an arrow function has no own this: it uses charge's this, which is sasuke
    setTimeout(() => {
      this.chakra += 10;
    }, 10);
  },
};
`,
    tests: `const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
test('one charge adds 10', async () => {
  sasuke.chakra = 0;
  sasuke.charge();
  await wait(50);
  expect(sasuke.chakra).toBe(10);
});
test('two charges add 20', async () => {
  sasuke.chakra = 0;
  sasuke.charge();
  sasuke.charge();
  await wait(50);
  expect(sasuke.chakra).toBe(20);
});
test('the global object is left alone', async () => {
  sasuke.charge();
  await wait(50);
  expect(globalThis.chakra).toBeUndefined();
});`,
    hints: [
      'The timer calls the regular function with `this` = the global object, not `sasuke`.',
      'Replace `function () { ... }` with an arrow function, which uses the `this` of `charge`.',
    ],
    explanation:
      'The timer calls a regular function with the global object as `this`, so `this.chakra += 10` worked on a global (`undefined + 10` is `NaN`). An arrow function has no `this` of its own, so it uses `charge`\u2019s `this`, which is `sasuke`.',
  },
  {
    id: 'map-and-thisarg',
    kind: 'predict',
    title: 'Methods as callbacks',
    level: 'medium',
    prompt: 'What does this code log? (It runs as a module, so it\u2019s strict mode.)',
    starter: `const zoro = {
  swords: 3,
  count() {
    return this ? this.swords : 'lost';
  },
};

const { count } = zoro;

console.log(zoro.count());
console.log(count());
console.log([1].map(zoro.count));
console.log([1].map(zoro.count, zoro));`,
    solution: `// zoro.count(): this = zoro, 3.
// count(): destructured, plain call, this = undefined: 'lost'.
// map calls it as a plain function: ['lost'].
// map's second argument sets this: [3].`,
    output: ['3', 'lost', "['lost']", '[3]'],
    hints: [
      'Destructuring a method is the same as copying it into a variable.',
      '`array.map(fn, thisArg)` calls `fn` with `this = thisArg`; without it, `this` is `undefined`.',
    ],
    explanation:
      'Only the call `zoro.count()` has an object before the dot. The destructured copy and the callback inside `map` are plain calls, unless `map` gets a `thisArg`.',
  },
] satisfies Exercise[];
