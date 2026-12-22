import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'user-factory',
    kind: 'write',
    title: 'Static factories and a counter',
    level: 'medium',
    interview: true,
    prompt:
      'Complete `Crewmate`. `static fromJSON(text)` parses `\'{"name":"Brook","role":"musician"}\'` and returns a new instance (of whichever class it\u2019s called on). `static count` counts instances created through any route. `static roles()` returns a sorted array of the distinct roles seen so far. Instances must not have their own `count` or `roles`.',
    starter: `class Crewmate {
  constructor(name, role) {
    this.name = name;
    this.role = role;
    this.count = (this.count || 0) + 1;
  }
}
`,
    solution: `class Crewmate {
  static count = 0;
  static #roles = new Set();

  constructor(name, role) {
    this.name = name;
    this.role = role;
    Crewmate.count++; // always the base class counter
    Crewmate.#roles.add(role);
  }

  static fromJSON(text) {
    const { name, role } = JSON.parse(text);
    return new this(name, role); // respects subclasses
  }

  static roles() {
    return [...Crewmate.#roles].sort();
  }
}
`,
    tests: `test('fromJSON builds an instance', () => {
  const brook = Crewmate.fromJSON('{"name":"Brook","role":"musician"}');
  expect(brook).toBeInstanceOf(Crewmate);
  expect([brook.name, brook.role]).toEqual(['Brook', 'musician']);
});
test('counts every instance', () => {
  const before = Crewmate.count;
  new Crewmate('Franky', 'shipwright');
  Crewmate.fromJSON('{"name":"Jinbe","role":"helmsman"}');
  expect(Crewmate.count).toBe(before + 2);
});
test('roles are distinct and sorted', () => {
  new Crewmate('Chopper', 'doctor');
  new Crewmate('Law', 'doctor');
  const roles = Crewmate.roles();
  expect(roles).toContain('doctor');
  expect(roles.filter((r) => r === 'doctor')).toHaveLength(1);
  expect(roles).toEqual([...roles].sort());
});
test('subclasses work with the factory', () => {
  class Captain extends Crewmate {}
  expect(Captain.fromJSON('{"name":"Luffy","role":"captain"}')).toBeInstanceOf(Captain);
});
test('instances stay clean', () => {
  const nami = new Crewmate('Nami', 'navigator');
  expect(Object.keys(nami)).toEqual(['name', 'role']);
});`,
    hints: [
      'Put `static count = 0` on the class and increment `Crewmate.count` in the constructor.',
      'Store roles in a `static #roles = new Set()`.',
      'In `fromJSON`, `new this(name, role)` creates whichever class the method was called on.',
    ],
    explanation:
      'Class-wide data belongs in static fields, so instances only carry their own data. Using `Crewmate.count` (not `this.constructor.count`) keeps one shared counter even for subclasses, while `new this()` in the factory lets subclasses reuse it.',
  },
  {
    id: 'static-puzzle',
    kind: 'predict',
    title: 'Static inheritance surprises',
    level: 'hard',
    prompt: 'What does this code log?',
    starter: `class Fleet {
  static ships = 1;
  static describe() {
    return this.name + ' has ' + this.ships;
  }
}
class Armada extends Fleet {}

Armada.ships++;

console.log(Fleet.ships, Armada.ships, Object.hasOwn(Armada, 'ships'));
console.log(Fleet.describe(), Armada.describe());
console.log(new Fleet().ships, typeof new Armada().describe);`,
    solution: `// Armada.ships++ reads 1 (inherited) and writes 2 as Armada's own property.
// Fleet keeps 1. describe uses this = the class it was called on.
// Instances don't see static members.`,
    output: ['1 2 true', 'Fleet has 1 Armada has 2', 'undefined undefined'],
    hints: [
      'Reading `Armada.ships` finds `Fleet.ships` through the prototype chain; writing creates an own property.',
      'In a static method, `this` is the class before the dot.',
    ],
    explanation:
      'Static members are inherited like any properties: reads go up the chain, but assignments create an own property on the subclass. `this` in a static method is the class it was called on, and instances have no access to statics.',
  },
] satisfies Exercise[];
