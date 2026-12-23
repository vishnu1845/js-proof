import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'object-1',
    kind: 'predict',
    title: 'Same object?',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const a = { hp: 100 };
const b = a;
const c = { ...a };

b.hp = 50;
console.log(a.hp, c.hp);
console.log(a === b, a === c);
console.log({} === {});`,
    solution: `// b is the same object, c is a copy. Two objects are never equal.`,
    output: ['50 100', 'true false', 'false'],
    hints: ['What does `=` do with an object?'],
    explanation: '`===` with objects asks: "Is it the same one?", not "Does it look the same?".',
  },
  {
    id: 'object-2',
    kind: 'predict',
    title: 'Changing a parameter',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `function rename(hero) {
  hero.name = 'Vegeta';
  hero = { name: 'Broly' };
  hero.name = 'Cell';
  return hero;
}

const first = { name: 'Goku' };
const second = rename(first);
console.log(first.name, second.name);`,
    solution: `// The first line changes the real object. Then hero points to a new one.`,
    output: ['Vegeta Cell'],
    hints: ['After `hero = {…}`, which object does `hero` point to?'],
    explanation:
      "The parameter holds a copy of the address. A new address in there doesn't change `first`.",
  },
  {
    id: 'object-3',
    kind: 'predict',
    title: 'The grid',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const grid = Array(3).fill([]);
grid[0].push('x');
console.log(grid.map((row) => row.length));

const good = Array.from({ length: 3 }, () => []);
good[0].push('x');
console.log(good.map((row) => row.length));`,
    solution: `// fill puts the same array into all places. Array.from calls the function each time.`,
    output: ['[1, 1, 1]', '[1, 0, 0]'],
    hints: ['How many arrays does `fill([])` create?'],
    explanation: 'A real bug in many games and tables: one click changes three rows.',
  },
  {
    id: 'object-4',
    kind: 'predict',
    title: 'Order of the keys',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const object = { z: 1, 10: 'a', a: 2, 2: 'b' };
console.log(Object.keys(object));

const merged = { a: 1, b: 2, ...{ b: 3, c: 4 }, a: 5 };
console.log(merged);`,
    solution: `// Whole numbers first, sorted. Then text keys as they were added. The last value wins.`,
    output: ["['2', '10', 'z', 'a']", '{a: 5, b: 3, c: 4}'],
    hints: [
      'Number keys have their own rule.',
      'If a key appears twice: which value wins, and where does it stand?',
    ],
    explanation: 'A later value replaces an earlier one, but the key stays at its first place.',
  },
  {
    id: 'object-5',
    kind: 'predict',
    title: 'Holes and length',
    level: 'hard',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const list = [1, 2, 3];
delete list[1];
console.log(list.length, list[1]);
console.log(list.map((n) => n * 2).length);

const names = ['a', 'b', 'c'];
const sorted = names.reverse();
names.push('d');
console.log(sorted.length, sorted === names);
console.log([..."hi"].length, [, ,].length);`,
    solution: `// delete makes a hole. reverse returns the same array. A trailing comma isn't an item.`,
    output: ['3 undefined', '3', '4 true', '2 2'],
    hints: ['Does `delete` move the other items?', 'Does `reverse` make a new array?'],
    explanation:
      "`[, ,]` has two holes: the last comma doesn't count. And `reverse` works on the array itself, so both names mean the same one.",
  },
] satisfies Exercise[];
