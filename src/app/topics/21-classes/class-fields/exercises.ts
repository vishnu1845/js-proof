import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'field-timing-puzzle',
    kind: 'predict',
    title: 'When do fields exist?',
    level: 'hard',
    interview: true,
    prompt: 'What does this code log?',
    starter: `class Ship {
  speed = 10;
  constructor() {
    console.log('Ship sees', this.describe());
  }
  describe() {
    return 'a ship at ' + this.speed;
  }
}

class Sunny extends Ship {
  name = 'Thousand Sunny';
  describe() {
    return this.name + ' at ' + this.speed;
  }
}

const sunny = new Sunny();
console.log('after new:', sunny.describe());

class Base {
  set label(value) {
    console.log('setter ran');
  }
}
class Child extends Base {
  label = 'field';
}
console.log(new Child().label);`,
    solution: `// Ship's constructor runs before Sunny's fields are created, but it calls the overridden describe:
// name is still undefined, speed (Ship's own field) is already 10.
// After new returns, every field exists.
// The Child field defines an own property: Base's setter never runs.`,
    output: ['Ship sees undefined at 10', 'after new: Thousand Sunny at 10', 'field'],
    hints: [
      'A subclass\u2019s fields are created only after `super()` (the parent constructor) returns.',
      'Method lookup still finds the child\u2019s `describe` during the parent constructor.',
      'Fields define properties instead of assigning them.',
    ],
    explanation:
      'During the parent constructor the object already has the child\u2019s methods (through the prototype) but not yet the child\u2019s fields. And because a field defines an own data property, it shadows the inherited accessor without calling its setter.',
  },
  {
    id: 'fix-shared-prototype-array',
    kind: 'fix',
    title: 'Fix the shared crew',
    level: 'easy',
    prompt:
      'Every `Captain` should have its own `crew` and a `recruit` method that still works when passed as a callback (`names.forEach(captain.recruit)`). Right now all captains share one crew array, and the callback form throws. Fix it with class fields.',
    starter: `class Captain {
  constructor(name) {
    this.name = name;
  }
  recruit(member) {
    this.crew.push(member);
  }
}
Captain.prototype.crew = []; // shared by every instance!
`,
    solution: `class Captain {
  crew = []; // a new array per instance

  constructor(name) {
    this.name = name;
  }

  recruit = (member) => {
    this.crew.push(member); // the arrow keeps this bound to the instance
  };
}
`,
    tests: `test('each captain has their own crew', () => {
  const luffy = new Captain('Luffy');
  const buggy = new Captain('Buggy');
  luffy.recruit('Zoro');
  expect(luffy.crew).toEqual(['Zoro']);
  expect(buggy.crew).toEqual([]);
});
test('recruit works as a callback', () => {
  const luffy = new Captain('Luffy');
  ['Nami', 'Usopp'].forEach(luffy.recruit);
  expect(luffy.crew).toEqual(['Nami', 'Usopp']);
});`,
    hints: [
      'A property on the prototype is shared; a field is created per instance.',
      'An arrow-function field captures the instance as `this`.',
    ],
    explanation:
      'The `crew = []` field runs for each new captain, so no array is shared. Writing `recruit` as an arrow-function field binds it to its instance, so it can be passed to `forEach` without losing `this`.',
  },
] satisfies Exercise[];
