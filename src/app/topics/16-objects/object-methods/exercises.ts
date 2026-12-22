import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'temperature-getters',
    kind: 'write',
    title: 'A thermometer with getters and setters',
    level: 'medium',
    interview: true,
    prompt:
      "Create an object `thermometer` that stores only `celsius` (starting at 25). Add a getter/setter pair `fahrenheit` (F = C × 9/5 + 32) and a getter-only `description` that returns `'hot'` above 30 °C, `'cold'` below 10 °C, otherwise `'mild'`.",
    starter: `const thermometer = {
  celsius: 25,
  fahrenheit: 77,
  description: 'mild',
};
`,
    solution: `const thermometer = {
  celsius: 25,
  get fahrenheit() {
    return (this.celsius * 9) / 5 + 32; // always computed from celsius
  },
  set fahrenheit(value) {
    this.celsius = ((value - 32) * 5) / 9;
  },
  get description() {
    if (this.celsius > 30) return 'hot';
    if (this.celsius < 10) return 'cold';
    return 'mild';
  },
};
`,
    tests: `test('reads fahrenheit from celsius', () => {
  thermometer.celsius = 25;
  expect(thermometer.fahrenheit).toBe(77);
  thermometer.celsius = 100;
  expect(thermometer.fahrenheit).toBe(212);
});
test('setting fahrenheit updates celsius', () => {
  thermometer.fahrenheit = 32;
  expect(thermometer.celsius).toBe(0);
});
test('description follows celsius', () => {
  thermometer.celsius = 35;
  expect(thermometer.description).toBe('hot');
  thermometer.celsius = 5;
  expect(thermometer.description).toBe('cold');
  thermometer.celsius = 20;
  expect(thermometer.description).toBe('mild');
});
test('only celsius is stored', () => {
  expect(Object.getOwnPropertyDescriptor(thermometer, 'fahrenheit').get).toBeInstanceOf(Function);
});`,
    hints: [
      'Write `get fahrenheit() { … }` and `set fahrenheit(value) { … }` inside the literal.',
      'Use `this.celsius` in all of them, so there\u2019s one source of truth.',
    ],
    explanation:
      'Storing only `celsius` and computing the rest means the values can never disagree. The getter runs on every read, the setter converts on assignment, and `description` has no setter, so it can\u2019t be overwritten.',
  },
  {
    id: 'method-forms-puzzle',
    kind: 'predict',
    title: 'Three ways to write a method',
    level: 'medium',
    prompt: 'What does this code log? (It runs as a module, so top-level `this` is `undefined`.)',
    starter: `const jutsu = {
  name: 'Rasengan',
  short() {
    return this.name;
  },
  long: function () {
    return this.name;
  },
  arrow: () => typeof this,
  get loud() {
    return this.name.toUpperCase() + '!';
  },
};

console.log([jutsu.short(), jutsu.long(), jutsu.arrow(), jutsu.loud]);
console.log(Object.keys(jutsu));`,
    solution: `// Shorthand and function properties both get this = jutsu from the call.
// The arrow uses the module's top-level this: undefined.
// The getter is read like a property, no parentheses.
// All four are own enumerable properties of the literal.`,
    output: [
      "['Rasengan', 'Rasengan', 'undefined', 'RASENGAN!']",
      "['name', 'short', 'long', 'arrow', 'loud']",
    ],
    hints: [
      'Arrow functions don\u2019t get `this` from the call.',
      'A getter runs when the property is read.',
    ],
    explanation:
      'Method shorthand and `function` properties both receive `this` from `jutsu.method()`. The arrow keeps the outer `this`. Getters look like plain properties, and everything defined in a literal is enumerable.',
  },
] satisfies Exercise[];
