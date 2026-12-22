import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'differences-puzzle',
    kind: 'predict',
    title: 'Five real differences',
    level: 'hard',
    interview: true,
    prompt: 'What does this code log? (A caught error logs its name.)',
    starter: `const attempt = (action) => {
  try {
    return action();
  } catch (error) {
    return error.name;
  }
};

console.log(attempt(() => typeof EarlyFn), attempt(() => typeof EarlyClass));

function EarlyFn() {}
class EarlyClass {
  method() {}
}

function Fn() {}
Fn.prototype.method = function () {};

console.log(Object.keys(Fn.prototype), Object.keys(EarlyClass.prototype));
console.log(attempt(() => new Fn.prototype.method() instanceof Object), attempt(() => new EarlyClass.prototype.method()));
console.log(typeof EarlyClass, attempt(() => EarlyClass()));`,
    solution: `// Function declarations are hoisted; a class is in the TDZ before its line: ReferenceError.
// Assigned prototype methods are enumerable; class methods aren't.
// Any normal function can be used with new; class methods aren't constructors: TypeError.
// A class is still a function, but calling it without new throws.`,
    output: ['function ReferenceError', "['method'] []", 'true TypeError', 'function TypeError'],
    hints: [
      'Classes behave like `let` declarations before their line.',
      'Class methods are defined non-enumerable and without a `[[Construct]]` ability.',
    ],
    explanation:
      'Both are functions, but classes add rules: TDZ instead of hoisting, non-enumerable methods, methods that can\u2019t be constructed, and a hard requirement to use `new`. Constructor functions allow all of these, which is how bugs slipped through.',
  },
  {
    id: 'class-like-function',
    kind: 'write',
    title: 'Make a function behave like a class',
    level: 'medium',
    prompt:
      "Write a constructor **function** `Point(x, y)` (not a class) that behaves like a class: calling it without `new` throws a `TypeError`, and its `toString()` method (returning `'(x, y)'`) is on the prototype but **non-enumerable**.",
    starter: `function Point(x, y) {
  this.x = x;
  this.y = y;
}
Point.prototype.toString = function () {
  return '(' + this.x + ', ' + this.y + ')';
};
`,
    solution: `function Point(x, y) {
  if (!new.target) throw new TypeError('Point must be called with new'); // new.target is undefined without new
  this.x = x;
  this.y = y;
}

Object.defineProperty(Point.prototype, 'toString', {
  value: function () {
    return '(' + this.x + ', ' + this.y + ')';
  },
  writable: true,
  enumerable: false, // like a class method
  configurable: true,
});
`,
    tests: `test('works with new', () => {
  const p = new Point(1, 2);
  expect([p.x, p.y]).toEqual([1, 2]);
  expect(String(p)).toBe('(1, 2)');
});
test('throws without new', () => {
  expect(() => Point(1, 2)).toThrow(TypeError);
});
test('methods are hidden', () => {
  const p = new Point(3, 4);
  const keys = [];
  for (const key in p) keys.push(key);
  expect(keys).toEqual(['x', 'y']);
  expect(Object.keys(Point.prototype)).toEqual([]);
});`,
    hints: [
      'Inside a function, `new.target` is `undefined` when it\u2019s called without `new`.',
      'Assigning to `Point.prototype.toString` makes it enumerable; `Object.defineProperty` lets you set `enumerable: false`.',
    ],
    explanation:
      '`new.target` reveals how the function was called, so it can refuse plain calls like a class does. Defining the method with `enumerable: false` keeps it out of `for...in`, matching class methods. Features like `super` and `#private` still can\u2019t be copied this way.',
  },
] satisfies Exercise[];
