import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'serializable-mixin',
    kind: 'write',
    title: 'Serializable and Timestamped mixins',
    level: 'hard',
    interview: true,
    prompt:
      "Write two subclass-factory mixins. `Timestamped(Base)` adds a `createdAt` field (a number from a `static clock()` on the mixin class, which defaults to `Date.now()`) and a `describe()` that returns `super.describe()` plus `' @<createdAt>'`. `Serializable(Base)` adds `toJSON()` returning `{ type: <class name>, ...own enumerable data }`. Both must work on any base class, and constructor arguments must reach the base.",
    starter: `const Timestamped = (Base) => Base;
const Serializable = (Base) => Base;
`,
    solution: `const Timestamped = (Base) =>
  class extends Base {
    static clock() {
      return Date.now();
    }
    createdAt = this.constructor.clock(); // a field: set right after super()
    describe() {
      return \`\${super.describe()} @\${this.createdAt}\`;
    }
  };

const Serializable = (Base) =>
  class extends Base {
    toJSON() {
      return { type: this.constructor.name, ...this };
    }
  };
`,
    tests: `class Pirate {
  constructor(name, bounty) {
    this.name = name;
    this.bounty = bounty;
  }
  describe() {
    return this.name;
  }
}
class Wanted extends Serializable(Timestamped(Pirate)) {
  static clock() {
    return 1000;
  }
}
test('constructor arguments reach the base', () => {
  const law = new Wanted('Law', 3000);
  expect([law.name, law.bounty]).toEqual(['Law', 3000]);
});
test('Timestamped extends describe with super', () => {
  expect(new Wanted('Law', 3000).describe()).toBe('Law @1000');
});
test('Serializable adds toJSON', () => {
  expect(JSON.parse(JSON.stringify(new Wanted('Kid', 3000)))).toEqual({
    type: 'Wanted',
    name: 'Kid',
    bounty: 3000,
    createdAt: 1000,
  });
});
test('mixins work on other bases', () => {
  class Ship {
    describe() {
      return 'ship';
    }
  }
  const ark = new (Timestamped(Ship))();
  expect(typeof ark.createdAt).toBe('number');
  expect(ark.describe().startsWith('ship @')).toBe(true);
  expect(ark).toBeInstanceOf(Ship);
});`,
    hints: [
      'Each mixin is `(Base) => class extends Base { … }`.',
      'Without a constructor, arguments pass through to the base; inside `describe()`, `super.describe()` reaches the next class down.',
      '`this.constructor.name` is the name of the class `new` was called on.',
    ],
    explanation:
      'Subclass factories slot real classes into the chain, so default constructors forward arguments, `super.describe()` cooperates with the base, and `this.constructor` finds the most-derived class (and its overridden `clock`). Spreading `this` copies the own enumerable data for JSON.',
  },
  {
    id: 'mixin-order-puzzle',
    kind: 'predict',
    title: 'Which mixin wins?',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `class Base {
  power() {
    return ['base'];
  }
}
const Haki = (B) =>
  class extends B {
    power() {
      return [...super.power(), 'haki'];
    }
  };
const Fruit = (B) =>
  class extends B {
    power() {
      return [...super.power(), 'fruit'];
    }
  };

class Luffy extends Fruit(Haki(Base)) {}
class Blackbeard extends Haki(Fruit(Fruit(Base))) {}

const greet = { hello() { return 'hi'; } };
class Copied {}
Object.assign(Copied.prototype, greet);

console.log(new Luffy().power(), new Blackbeard().power());
console.log(Object.keys(Copied.prototype), new Copied().hello());`,
    solution: `// The innermost mixin sits closest to Base, so its power runs after base:
// Luffy → base, haki, fruit. Blackbeard → base, fruit, fruit, haki (the same mixin can apply twice).
// Object.assign copies hello as an enumerable own property of the prototype.`,
    output: ["['base', 'haki', 'fruit'] ['base', 'fruit', 'fruit', 'haki']", "['hello'] hi"],
    hints: [
      'The outermost mixin is checked first; each one calls `super` to go one step inward.',
      'Results are built on the way back out, starting from `Base`.',
    ],
    explanation:
      'Each mixin wraps the class passed to it, so calls flow from the outermost layer inward via `super`, and the arrays are built from `Base` outward. Copying with `Object.assign` makes ordinary enumerable properties instead of class methods.',
  },
] satisfies Exercise[];
