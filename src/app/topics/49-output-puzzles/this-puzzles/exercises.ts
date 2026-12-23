import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'this-1',
    kind: 'predict',
    title: 'Left of the dot',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const team = {
  name: 'Team 7',
  leader: {
    name: 'Kakashi',
    getName() {
      return this.name;
    },
  },
};

console.log(team.leader.getName());
const other = { name: 'Guy', getName: team.leader.getName };
console.log(other.getName());`,
    solution: `// Only the last dot counts, and the call decides, not the place of the function.`,
    output: ['Kakashi', 'Guy'],
    hints: ['What is directly left of the last dot?'],
    explanation:
      "The same function gives two results. It doesn't belong to an object, only the call connects them.",
  },
  {
    id: 'this-2',
    kind: 'predict',
    title: 'Regular function inside a method',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const cart = {
  items: ['Ramen', 'Dango'],
  owner: 'Nami',
  withFunction() {
    return this.items.map(function () {
      return this?.owner;
    });
  },
  withArrow() {
    return this.items.map(() => this.owner);
  },
};

console.log(cart.withFunction());
console.log(cart.withArrow());`,
    solution: `// map calls the function without an object. The arrow takes this from the method.`,
    output: ['[undefined, undefined]', "['Nami', 'Nami']"],
    hints: ['Who calls the callback, and with what?'],
    explanation:
      "A normal function gets a new `this` at each call. Here nobody gives one, so it's `undefined`.",
  },
  {
    id: 'this-3',
    kind: 'predict',
    title: 'Bound forever',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `function whoAmI() {
  return this.name;
}

const goku = whoAmI.bind({ name: 'Goku' });
console.log(goku.call({ name: 'Vegeta' }));

const vegeta = { name: 'Vegeta', goku };
console.log(vegeta.goku());`,
    solution: `// bind is final: neither call nor the dot can change it.`,
    output: ['Goku', 'Goku'],
    hints: ['Which rule is stronger: `bind` or the dot?'],
    explanation:
      '`bind` creates a new function with a fixed `this`. Only `new` could still ignore it.',
  },
  {
    id: 'this-4',
    kind: 'predict',
    title: 'new and return',
    level: 'hard',
    interview: true,
    prompt: 'What does this code log?',
    starter: `function Hero(name) {
  this.name = name;
}
function Villain(name) {
  this.name = name;
  return { name: 'Orochimaru' };
}
function Extra(name) {
  this.name = name;
  return 'text';
}

console.log(new Hero('Naruto').name);
console.log(new Villain('Pain').name);
console.log(new Extra('Iruka').name);`,
    solution: `// A returned object replaces the new one. Simple values are ignored.`,
    output: ['Naruto', 'Orochimaru', 'Iruka'],
    hints: ['What does `new` do with the return value?'],
    explanation:
      'If a constructor returns an object, you get that one. Everything else is ignored.',
  },
  {
    id: 'this-5',
    kind: 'predict',
    title: 'A class method travels',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `class Counter {
  count = 0;
  add() {
    this.count++;
    return this.count;
  }
  addArrow = () => {
    this.count++;
    return this.count;
  };
}

const counter = new Counter();
const { add, addArrow } = counter;

console.log(counter.add());
console.log(addArrow());
try {
  add();
} catch (error) {
  console.log(error.name);
}`,
    solution: `// The arrow in the class field is bound to the object. The normal method loses this.`,
    output: ['1', '2', 'TypeError'],
    hints: ['Class code is always strict. What is `this` when nobody gives one?'],
    explanation:
      "`this` is `undefined`, and `undefined.count` throws a `TypeError`. That's why people use arrow functions in class fields for event handlers.",
  },
] satisfies Exercise[];
