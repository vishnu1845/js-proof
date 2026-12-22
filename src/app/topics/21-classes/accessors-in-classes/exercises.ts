import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'validated-name',
    kind: 'write',
    title: 'Validated and computed properties',
    level: 'medium',
    interview: true,
    prompt:
      'Write a class `Profile` with: a `name` accessor that trims the value and throws a `TypeError` for empty or non-string names; an `age` accessor that only accepts integers from 0 to 150 (else `RangeError`); a read-only `isAdult` getter (age 18+); and a `tags` getter returning a **copy** of the internal tags, with `addTag(tag)` as the only way to add one. `new Profile(name, age)` must validate too.',
    starter: `class Profile {
  constructor(name, age) {
    this.name = name;
    this.age = age;
    this.tags = [];
  }
  addTag(tag) {
    this.tags.push(tag);
  }
}
`,
    solution: `class Profile {
  #name;
  #age;
  #tags = [];

  constructor(name, age) {
    this.name = name; // runs the setters, so the constructor validates too
    this.age = age;
  }

  get name() {
    return this.#name;
  }
  set name(value) {
    if (typeof value !== 'string' || value.trim() === '') throw new TypeError('name must be a non-empty string');
    this.#name = value.trim();
  }

  get age() {
    return this.#age;
  }
  set age(value) {
    if (!Number.isInteger(value) || value < 0 || value > 150) throw new RangeError('age must be 0-150');
    this.#age = value;
  }

  get isAdult() {
    return this.#age >= 18;
  }

  get tags() {
    return [...this.#tags];
  }

  addTag(tag) {
    this.#tags.push(tag);
  }
}
`,
    tests: `test('trims and validates name', () => {
  const p = new Profile('  Robin ', 30);
  expect(p.name).toBe('Robin');
  expect(() => {
    p.name = '   ';
  }).toThrow(TypeError);
  expect(() => new Profile(42, 30)).toThrow(TypeError);
  expect(p.name).toBe('Robin');
});
test('validates age', () => {
  const p = new Profile('Chopper', 17);
  expect(p.isAdult).toBe(false);
  p.age = 18;
  expect(p.isAdult).toBe(true);
  expect(() => {
    p.age = 1.5;
  }).toThrow(RangeError);
  expect(() => new Profile('Brook', 151)).toThrow(RangeError);
});
test('isAdult is read-only', () => {
  const p = new Profile('Franky', 36);
  expect(() => {
    p.isAdult = false;
  }).toThrow(TypeError);
});
test('tags are protected', () => {
  const p = new Profile('Usopp', 19);
  p.addTag('sniper');
  p.tags.push('liar');
  expect(p.tags).toEqual(['sniper']);
});`,
    hints: [
      'Store values in `#name`, `#age` and `#tags`; the accessors read and write those.',
      'Assigning `this.name = name` in the constructor runs the setter, so validation lives in one place.',
      'Return `[...this.#tags]` so callers get a copy.',
    ],
    explanation:
      'Every write goes through a setter, so invalid states are impossible, including at construction time. `isAdult` has only a getter, so assigning it throws in strict code, and returning a copy of the tags keeps `addTag` as the only way in.',
  },
  {
    id: 'override-getter-puzzle',
    kind: 'predict',
    title: 'Overriding half an accessor',
    level: 'hard',
    prompt: 'What does this code log? (A caught error logs its name.)',
    starter: `class Bounty {
  #amount = 100;
  get amount() {
    return this.#amount;
  }
  set amount(value) {
    this.#amount = value;
  }
}

class Wanted extends Bounty {
  get amount() {
    return 'B' + super.amount;
  }
}

class Fixed extends Bounty {
  get amount() {
    return 'B' + super.amount;
  }
  set amount(value) {
    super.amount = value;
  }
}

const wanted = new Wanted();
const fixed = new Fixed();
try {
  wanted.amount = 500;
} catch (error) {
  console.log(error.name);
}
fixed.amount = 500;

console.log(wanted.amount, fixed.amount, Object.keys(fixed));`,
    solution: `// Wanted's accessor has a getter only, and it hides Bounty's whole accessor: no setter → TypeError.
// Fixed overrides both halves; super.amount = value reaches the parent setter.
// Accessors live on prototypes, so instances have no own keys.`,
    output: ['TypeError', 'B100 B500 []'],
    hints: [
      'A getter and setter with the same name form a single property.',
      'The subclass\u2019s property is found first, and it has no setter.',
    ],
    explanation:
      'Property lookup stops at the first prototype that has `amount`. In `Wanted` that accessor has no `set`, so assignment fails (a `TypeError` in strict code). Overriding both halves and forwarding with `super.amount = value` keeps the parent\u2019s setter working.',
  },
] satisfies Exercise[];
