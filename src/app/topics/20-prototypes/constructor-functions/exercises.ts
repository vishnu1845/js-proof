import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-method-copies',
    kind: 'fix',
    title: 'Stop copying the method',
    level: 'easy',
    prompt:
      'Every `Pirate` gets its own copy of `greet`. Move it so all pirates share one `greet` on the prototype, without changing what it returns.',
    starter: `function Pirate(name) {
  this.name = name;
  this.greet = function () {
    return \`\${this.name} says ahoy\`;
  };
}
`,
    solution: `function Pirate(name) {
  this.name = name;
}

Pirate.prototype.greet = function () {
  return \`\${this.name} says ahoy\`;
};
`,
    tests: `test('greet still works', () => {
  expect(new Pirate('Luffy').greet()).toBe('Luffy says ahoy');
});
test('all pirates share one greet', () => {
  expect(new Pirate('Zoro').greet).toBe(new Pirate('Nami').greet);
});
test('greet is not an own property', () => {
  expect(Object.hasOwn(new Pirate('Sanji'), 'greet')).toBe(false);
  expect(Object.hasOwn(Pirate.prototype, 'greet')).toBe(true);
});`,
    hints: [
      'Remove `this.greet = ...` from the constructor and add `Pirate.prototype.greet = function () { ... }` instead.',
    ],
    explanation:
      'Assigning in the constructor runs once per `new`, creating a new function each time. A method on `Pirate.prototype` exists once and every pirate reaches it through its prototype link.',
  },
  {
    id: 'inherit-without-class',
    kind: 'write',
    title: 'Inheritance without class',
    level: 'hard',
    interview: true,
    prompt:
      "Without `class`, make `Jonin(name, team)` inherit from `Shinobi`: a jonin has its own `name` (set by `Shinobi`) and `team`, can use `intro()`, and has its own method `lead()` returning `'<name> leads <team>'`. `jonin.constructor` must be `Jonin`.",
    starter: `function Shinobi(name) {
  this.name = name;
}
Shinobi.prototype.intro = function () {
  return \`I am \${this.name}\`;
};

function Jonin(name, team) {
  // ...
}
`,
    solution: `function Shinobi(name) {
  this.name = name;
}
Shinobi.prototype.intro = function () {
  return \`I am \${this.name}\`;
};

function Jonin(name, team) {
  Shinobi.call(this, name); // the parent sets its data on this object
  this.team = team;
}
Jonin.prototype = Object.create(Shinobi.prototype); // link the methods
Jonin.prototype.constructor = Jonin;
Jonin.prototype.lead = function () {
  return \`\${this.name} leads \${this.team}\`;
};
`,
    tests: `const kakashi = new Jonin('Kakashi', 'Team 7');
test('own data from both constructors', () => {
  expect(Object.keys(kakashi)).toEqual(['name', 'team']);
});
test('inherits intro', () => {
  expect(kakashi.intro()).toBe('I am Kakashi');
});
test('has lead', () => {
  expect(kakashi.lead()).toBe('Kakashi leads Team 7');
});
test('is an instance of both', () => {
  expect(kakashi).toBeInstanceOf(Jonin);
  expect(kakashi).toBeInstanceOf(Shinobi);
});
test('constructor points to Jonin', () => {
  expect(kakashi.constructor).toBe(Jonin);
});
test('a plain Shinobi has no lead', () => {
  expect(new Shinobi('Obito').lead).toBeUndefined();
});`,
    hints: [
      'Inside `Jonin`, call the parent with this object: `Shinobi.call(this, name)`.',
      'Link the prototypes: `Jonin.prototype = Object.create(Shinobi.prototype)`.',
      'That replaces `Jonin.prototype`, so set `Jonin.prototype.constructor = Jonin` and add `lead` after it.',
    ],
    explanation:
      'Two separate links: `Shinobi.call(this, ...)` reuses the parent\u2019s setup for the data, and `Object.create(Shinobi.prototype)` makes the chain `kakashi → Jonin.prototype → Shinobi.prototype`. `class Jonin extends Shinobi` and `super(name)` do the same.',
  },
] satisfies Exercise[];
