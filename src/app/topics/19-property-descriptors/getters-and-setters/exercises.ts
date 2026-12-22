import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'temperature-class',
    kind: 'write',
    title: 'A Temperature with celsius/fahrenheit accessors',
    level: 'medium',
    interview: true,
    prompt:
      'Write a class `Temperature` that stores the value once in a private field. `new Temperature(celsius)` sets it. Add `celsius` and `fahrenheit` getter/setter pairs (F = C × 9/5 + 32) and a read-only `kelvin` getter (K = C + 273.15). Setting any value below absolute zero (−273.15 °C) must throw a `RangeError` and keep the old value.',
    starter: `class Temperature {
  constructor(celsius) {
    this.celsius = celsius;
    this.fahrenheit = (celsius * 9) / 5 + 32;
  }
}
`,
    solution: `class Temperature {
  #celsius = 0;

  constructor(celsius) {
    this.celsius = celsius; // goes through the setter, so it's validated too
  }

  get celsius() {
    return this.#celsius;
  }

  set celsius(value) {
    if (value < -273.15) throw new RangeError('below absolute zero');
    this.#celsius = value;
  }

  get fahrenheit() {
    return (this.#celsius * 9) / 5 + 32;
  }

  set fahrenheit(value) {
    this.celsius = ((value - 32) * 5) / 9; // reuse the celsius setter's check
  }

  get kelvin() {
    return this.#celsius + 273.15;
  }
}
`,
    tests: `test('conversions follow celsius', () => {
  const t = new Temperature(100);
  expect(t.fahrenheit).toBe(212);
  expect(t.kelvin).toBeCloseTo(373.15);
  t.celsius = 0;
  expect(t.fahrenheit).toBe(32);
});
test('setting fahrenheit updates celsius', () => {
  const t = new Temperature(0);
  t.fahrenheit = 212;
  expect(t.celsius).toBe(100);
});
test('below absolute zero throws and keeps the old value', () => {
  const t = new Temperature(20);
  expect(() => {
    t.celsius = -300;
  }).toThrow(RangeError);
  expect(() => {
    t.fahrenheit = -500;
  }).toThrow(RangeError);
  expect(t.celsius).toBe(20);
  expect(() => new Temperature(-274)).toThrow(RangeError);
});
test('kelvin is read-only and the value is private', () => {
  const t = new Temperature(1);
  expect(() => {
    t.kelvin = 5;
  }).toThrow(TypeError);
  expect(Object.keys(t)).toEqual([]);
});`,
    hints: [
      'Declare `#celsius` and read/write it only inside the accessors.',
      'Let the `fahrenheit` setter convert and then assign `this.celsius`, so validation lives in one place.',
      'A getter with no setter makes `kelvin` read-only (assigning throws in strict code).',
    ],
    explanation:
      'One private source of truth means the three scales can never disagree. Routing every write through the `celsius` setter keeps the absolute-zero check in one place, and the missing `kelvin` setter makes that property read-only.',
  },
  {
    id: 'fix-setter-recursion',
    kind: 'fix',
    title: 'The setter that overflows',
    level: 'medium',
    prompt:
      'Setting `profile.username` should trim the text and lower-case it, and reading it should return the stored value. Right now any assignment overflows the stack (a RangeError in most engines). Fix it.',
    starter: `const profile = {
  get username() {
    return this.username;
  },
  set username(value) {
    this.username = value.trim().toLowerCase();
  },
};
`,
    solution: `const profile = {
  _username: '', // separate storage (a class could use #username)
  get username() {
    return this._username;
  },
  set username(value) {
    this._username = value.trim().toLowerCase();
  },
};
`,
    tests: `test('normalises on assignment', () => {
  profile.username = '  RockLee ';
  expect(profile.username).toBe('rocklee');
});
test('can be set again', () => {
  profile.username = 'GAARA';
  expect(profile.username).toBe('gaara');
});`,
    hints: [
      'Inside `set username`, `this.username = …` calls the same setter again.',
      'Store the value under a different key, like `_username`.',
    ],
    explanation:
      'An accessor named `username` can\u2019t also be the storage for `username`: reading or writing it inside its own getter or setter recurses until the stack overflows. A separate backing property breaks the loop.',
  },
] satisfies Exercise[];
