import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'same-function-three-objects',
    kind: 'predict',
    title: 'One function, three objects',
    level: 'easy',
    prompt: 'What does this code log?',
    starter: `function power() {
  return \`\${this.name}: \${this.level}\`;
}

const goku = { name: 'Goku', level: 9000, power };
const vegeta = { name: 'Vegeta', level: 8500, power };

console.log(goku.power());
console.log(vegeta.power());
console.log(goku.power === vegeta.power);`,
    solution: `// The same function is called on two objects, so this is different each time.
// goku.power and vegeta.power are one function: === is true.`,
    output: ['Goku: 9000', 'Vegeta: 8500', 'true'],
    hints: ['Which object is before the dot on each call?'],
    explanation:
      '`power` is one function stored in two objects. `this` is whatever object it was called on, so each call reads a different `name` and `level`.',
  },
  {
    id: 'stored-in-variable',
    kind: 'predict',
    title: 'Same function, called differently',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log? (It runs as a module, so it\u2019s strict mode.)',
    starter: `const kakashi = {
  name: 'Kakashi',
  whoAmI() {
    return this === undefined ? 'undefined' : this.name;
  },
};

const whoAmI = kakashi.whoAmI;
const guy = { name: 'Guy', whoAmI };

console.log(kakashi.whoAmI());
console.log(whoAmI());
console.log(guy.whoAmI());`,
    solution: `// kakashi.whoAmI(): this = kakashi.
// whoAmI(): a plain call in strict mode, this = undefined.
// guy.whoAmI(): the same function, now called on guy.`,
    output: ['Kakashi', 'undefined', 'Guy'],
    hints: [
      'Copying a method into a variable copies the function, not the object it came from.',
      'A plain call `fn()` in strict mode gives `this = undefined`.',
    ],
    explanation:
      'The function never remembers `kakashi`. Each call decides `this` again: on `kakashi`, with nothing (strict mode: `undefined`), then on `guy`.',
  },
] satisfies Exercise[];
