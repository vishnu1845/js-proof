import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'validation-error',
    kind: 'write',
    title: 'A ValidationError extends Error',
    level: 'medium',
    interview: true,
    prompt:
      "Write `class ValidationError extends Error` with `constructor(field, message, options)`: it stores `field`, sets `name` to `'ValidationError'` and passes `options` (for `cause`) to `Error`. Then write `validateBounty(value)` that returns the value if it\u2019s a non-negative integer; otherwise it throws a `ValidationError` for field `'bounty'` with message `'must be a non-negative integer'`. If `value` is a string, try `Number(value)` first, and if that also fails, the error\u2019s `cause` should be the original string.",
    starter: `class ValidationError {
  constructor(field, message) {
    this.field = field;
    this.message = message;
  }
}

function validateBounty(value) {
  if (!Number.isInteger(value)) throw new ValidationError('bounty', 'must be a non-negative integer');
  return value;
}
`,
    solution: `class ValidationError extends Error {
  constructor(field, message, options) {
    super(message, options);
    this.name = 'ValidationError';
    this.field = field;
  }
}

function validateBounty(value) {
  const number = typeof value === 'string' ? Number(value) : value;
  if (Number.isInteger(number) && number >= 0) return number;
  throw new ValidationError(
    'bounty',
    'must be a non-negative integer',
    typeof value === 'string' ? { cause: value } : undefined,
  );
}
`,
    tests: `test('valid values', () => {
  expect(validateBounty(1500)).toBe(1500);
  expect(validateBounty('320')).toBe(320);
  expect(validateBounty(0)).toBe(0);
});
test('throws a real error subclass', () => {
  let caught;
  try {
    validateBounty(-5);
  } catch (error) {
    caught = error;
  }
  expect(caught).toBeInstanceOf(ValidationError);
  expect(caught).toBeInstanceOf(Error);
  expect(caught.name).toBe('ValidationError');
  expect(caught.field).toBe('bounty');
  expect(String(caught)).toBe('ValidationError: must be a non-negative integer');
  expect(typeof caught.stack).toBe('string');
});
test('keeps the original string as the cause', () => {
  let caught;
  try {
    validateBounty('lots');
  } catch (error) {
    caught = error;
  }
  expect(caught.cause).toBe('lots');
  expect(() => validateBounty(1.5)).toThrow(ValidationError);
});`,
    hints: [
      '`extends Error` and call `super(message, options)` first.',
      'Set `this.name` so `String(error)` shows the right type.',
      'Pass `{ cause: value }` as `options` only for strings.',
    ],
    explanation:
      'Extending `Error` gives the subclass a real stack trace, `message` and `cause`, and makes `instanceof` work for both `ValidationError` and `Error`. Setting `name` is what makes logs and `String(error)` say what kind of error it is.',
  },
  {
    id: 'species-puzzle',
    kind: 'predict',
    title: 'What type do array methods return?',
    level: 'hard',
    prompt: 'What does this code log?',
    starter: `class Fleet extends Array {
  total() {
    return this.reduce((sum, ship) => sum + ship, 0);
  }
}

const fleet = Fleet.of(10, 20, 30);
const big = fleet.filter((size) => size > 10);
const copy = [...fleet];
const sliced = fleet.slice(1);

console.log(fleet.length, fleet.total(), big.total());
console.log(big instanceof Fleet, copy instanceof Fleet, sliced instanceof Fleet);
console.log(Array.isArray(fleet), typeof copy.total);`,
    solution: `// Fleet.of creates a Fleet. filter and slice build their result through Symbol.species: a Fleet.
// Spread builds a plain array literal, so copy has no total method.`,
    output: ['3 60 50', 'true false true', 'true undefined'],
    hints: [
      'Array methods that create new arrays use the instance\u2019s constructor (via `Symbol.species`).',
      'An array literal `[...x]` is always a plain Array.',
    ],
    explanation:
      '`filter`, `slice`, `map` and friends ask the original array which constructor to use, so subclass instances produce subclass results with the extra methods. A spread into `[]` doesn\u2019t ask anyone: it\u2019s a plain array.',
  },
] satisfies Exercise[];
