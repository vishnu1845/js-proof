import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'ten-calls',
    kind: 'predict',
    title: '10 calls of the same function',
    level: 'hard',
    interview: true,
    prompt: 'What does this code log? (It runs as a module, so it\u2019s strict mode.)',
    starter: `function who() {
  if (this === undefined) return 'undefined';
  if (this === globalThis) return 'global';
  return this.name;
}

const goku = { name: 'Goku', who };
const vegeta = { name: 'Vegeta' };
const gohan = { name: 'Gohan', who: goku.who };
const bound = who.bind(vegeta);

console.log(goku.who());
console.log(who());
console.log(who.call(vegeta));
console.log(goku.who.call(vegeta));
console.log(bound());
console.log(bound.call(goku));
console.log((goku.who)());
console.log((0, goku.who)());
console.log(gohan.who());
console.log(who.call(globalThis));`,
    solution: `// 1 implicit: Goku          2 default (strict): undefined
// 3 explicit: Vegeta        4 explicit beats implicit: Vegeta
// 5 bound: Vegeta           6 call can't change a bound this: Vegeta
// 7 parentheses keep the method call: Goku
// 8 the comma operator gives just the function: plain call, undefined
// 9 same function on another object: Gohan
// 10 explicit: the global object`,
    output: [
      'Goku',
      'undefined',
      'Vegeta',
      'Vegeta',
      'Vegeta',
      'Vegeta',
      'Goku',
      'undefined',
      'Gohan',
      'global',
    ],
    hints: [
      'For each line, find the call shape: plain, `obj.fn()`, `call`, or a bound function.',
      '`(goku.who)()` keeps the reference; `(0, goku.who)()` doesn\u2019t.',
    ],
    explanation:
      'All ten lines call the same function, and the call shape alone decides `this`. Bound beats everything except `new`, `call` beats the dot, and an operator like the comma turns a method into a plain call.',
  },
  {
    id: 'new-vs-bind',
    kind: 'predict',
    title: 'new vs bind',
    level: 'hard',
    prompt: 'What does this code log?',
    starter: `function Ninja(village, name) {
  this.village = village;
  this.name = name;
}

const target = { name: 'Kakashi' };
const LeafNinja = Ninja.bind(target, 'Leaf');

const naruto = new LeafNinja('Naruto');
LeafNinja('Sakura');

console.log([naruto.name, naruto.village, target.name, target.village]);
console.log(naruto instanceof Ninja);`,
    solution: `// new beats bind: naruto is a new object, but the bound argument 'Leaf' is kept.
// LeafNinja('Sakura') without new uses the bound this: target is changed.`,
    output: ["['Naruto', 'Leaf', 'Sakura', 'Leaf']", 'true'],
    hints: [
      'With `new`, the bound `this` is ignored, but bound arguments still come first.',
      'Without `new`, a bound function always uses its bound `this`.',
    ],
    explanation:
      "`new LeafNinja(...)` creates a fresh object (an instance of `Ninja`) and still passes `'Leaf'` first. The plain call uses the bound `this`, so it writes `name` and `village` onto `target`.",
  },
] satisfies Exercise[];
