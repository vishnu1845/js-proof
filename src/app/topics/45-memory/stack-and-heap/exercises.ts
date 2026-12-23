import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'stack-puzzle',
    kind: 'predict',
    title: 'Value or address?',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `function change(number, object) {
  number = 0;
  object.hp = 0;
  object = { hp: 999 };
}

let coins = 10;
const hero = { hp: 100 };
change(coins, hero);

console.log(coins);
console.log(hero.hp);`,
    solution: `// The number is copied. The address is copied too, so object.hp = 0 changes the real hero.
// The last line only gives the local variable a new address.`,
    output: ['10', '0'],
    hints: [
      'What does the function get: the number itself, and what for the object?',
      'Does `object = {…}` change the old object?',
    ],
    explanation:
      "Changing something **through** the address is visible outside. Giving the parameter a **new** address isn't.",
  },
] satisfies Exercise[];
