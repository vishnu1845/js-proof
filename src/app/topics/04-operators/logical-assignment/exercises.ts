import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'with-defaults',
    kind: 'write',
    title: 'withDefaults(options) with ??=',
    level: 'medium',
    interview: true,
    prompt:
      "Write `withDefaults(options)` that fills in missing settings **on the same object** and returns it: `retries` 3, `timeout` 1000, `verbose` false, `label` 'task'. Values like `0`, `''` and `false` that the caller set must survive. Use `??=`.",
    starter: `function withDefaults(options) {
  options.retries ||= 3;
  options.timeout ||= 1000;
  options.verbose ||= false;
  options.label ||= 'task';
  return options;
}
`,
    solution: `function withDefaults(options) {
  options.retries ??= 3; // only null or undefined get a default
  options.timeout ??= 1000;
  options.verbose ??= false;
  options.label ??= 'task';
  return options;
}
`,
    tests: `test('fills in every missing value', () => {
  expect(withDefaults({})).toEqual({ retries: 3, timeout: 1000, verbose: false, label: 'task' });
});
test('keeps 0, empty strings and false', () => {
  expect(withDefaults({ retries: 0, label: '', verbose: false, timeout: 0 })).toEqual({
    retries: 0,
    timeout: 0,
    verbose: false,
    label: '',
  });
});
test('replaces null', () => {
  expect(withDefaults({ timeout: null }).timeout).toBe(1000);
});
test('changes and returns the same object', () => {
  const options = { retries: 5 };
  expect(withDefaults(options)).toBe(options);
  expect(options.label).toBe('task');
});`,
    hints: [
      '`||=` replaces every falsy value, including a deliberate `0`. `??=` only replaces `null` and `undefined`.',
    ],
    explanation:
      "`??=` assigns only when the property is missing (`null` or `undefined`), so the caller\u2019s `0`, `''` and `false` stay. That\u2019s exactly what option defaults need.",
  },
  {
    id: 'logical-assignment-puzzle',
    kind: 'predict',
    title: 'Which assignments happen?',
    level: 'hard',
    prompt: 'What does this code log?',
    starter: `let calls = 0;
const next = (value) => {
  calls++;
  return value;
};

let a = 0;
let b = 'Zoro';
let c = null;
let d = '';

a ||= next(1);
b ||= next(2);
c &&= next(3);
d ??= next(4);

console.log([a, b, c, d], calls);`,
    solution: `// a is 0 (falsy): ||= assigns 1. b is truthy: skipped.
// c is null (falsy): &&= skips. d is '' (not null/undefined): ??= skips.
// next ran only once.`,
    output: ["[1, 'Zoro', null, ''] 1"],
    hints: [
      'When the assignment is skipped, the right side isn\u2019t evaluated either.',
      '`&&=` assigns only when the left side is truthy.',
    ],
    explanation:
      'Logical assignments short-circuit: only `a ||= next(1)` needed to assign, so `next` ran once. `&&=` skipped the falsy `c`, and `??=` kept the empty string.',
  },
] satisfies Exercise[];
