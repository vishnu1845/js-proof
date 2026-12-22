import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'class-basics-puzzle',
    kind: 'predict',
    title: 'What a class really is',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log? (A caught error logs its name.)',
    starter: `class Ship {
  constructor(name) {
    this.name = name;
  }
  sail() {
    return this.name + ' sets sail';
  }
}

const sunny = new Ship('Sunny');
const merry = new Ship('Merry');

const keys = [];
for (const key in sunny) keys.push(key);

console.log(typeof Ship, sunny.sail === merry.sail, keys);
console.log(Ship.prototype.constructor === Ship, sunny instanceof Ship);

try {
  Ship('Ark');
} catch (error) {
  console.log(error.name);
}`,
    solution: `// A class is a function. Both instances share one sail method from the prototype.
// Methods are non-enumerable, so for...in only finds name.
// Calling a class without new throws a TypeError.`,
    output: ["function true ['name']", 'true true', 'TypeError'],
    hints: ['Methods are stored once, on `Ship.prototype`.', 'Class methods are non-enumerable.'],
    explanation:
      'A class creates a constructor function plus a prototype object holding the methods, so every instance shares the same `sail`. Class methods are hidden from `for...in`, and calling a class without `new` is refused.',
  },
  {
    id: 'convert-to-class',
    kind: 'write',
    title: 'Rewrite a constructor function as a class',
    level: 'easy',
    prompt:
      'Rewrite `Crew` as a class with the same behaviour: `new Crew(captain)` sets `captain` and an empty `members` array; `add(name)` adds a member and returns the crew (for chaining); `size()` returns the member count.',
    starter: `function Crew(captain) {
  this.captain = captain;
  this.members = [];
}
Crew.prototype.add = function (name) {
  this.members.push(name);
  return this;
};
Crew.prototype.size = function () {
  return this.members.length;
};
`,
    solution: `class Crew {
  constructor(captain) {
    this.captain = captain;
    this.members = [];
  }

  add(name) {
    this.members.push(name);
    return this; // allows chaining
  }

  size() {
    return this.members.length;
  }
}
`,
    tests: `test('works like before', () => {
  const crew = new Crew('Luffy').add('Zoro').add('Nami');
  expect(crew.captain).toBe('Luffy');
  expect(crew.size()).toBe(2);
  expect(crew.members).toEqual(['Zoro', 'Nami']);
});
test('each crew has its own members', () => {
  const a = new Crew('Luffy').add('Zoro');
  const b = new Crew('Buggy');
  expect(b.size()).toBe(0);
  expect(a.add === b.add).toBe(true);
});
test('it is a class', () => {
  expect(() => Crew('Shanks')).toThrow(TypeError);
  expect(Object.keys(Crew.prototype)).toEqual([]);
});`,
    hints: [
      'Move the function body into `constructor(captain) { … }`.',
      'Each `Crew.prototype.x = function` becomes a method `x() { … }` in the class body.',
    ],
    explanation:
      'The class body describes the same structure: the constructor sets per-instance data, and methods land on the prototype. You also get class behaviour for free: calling without `new` throws and methods are non-enumerable.',
  },
] satisfies Exercise[];
