import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'which-scope',
    kind: 'predict',
    title: 'Which variables can it see?',
    level: 'easy',
    prompt: 'What does this code log?',
    starter: `const a = 'module';

function outer() {
  const b = 'function';
  {
    const c = 'block';
    console.log(typeof a, typeof b, typeof c);
  }
  console.log(typeof a, typeof b, typeof c);
}

outer();
console.log(typeof a, typeof b, typeof c);`,
    solution: `// Inside the block: everything around it is visible.
// After the block: c is gone.
// Outside the function: only the module-level a is left.`,
    output: ['string string string', 'string string undefined', 'string undefined undefined'],
    hints: [
      'Each `console.log` can see its own scope and every scope around it, never the ones inside.',
    ],
    explanation:
      'Scopes nest: the inner block sees `a`, `b` and `c`; the function body sees `a` and `b`; the module level sees only `a`. `typeof` on a name that isn\u2019t in scope gives `undefined`.',
  },
  {
    id: 'fix-catch-scope',
    kind: 'fix',
    title: 'Fix parseConfig()',
    level: 'medium',
    prompt:
      '`parseConfig(text)` should return the parsed JSON object, or `{ error: "<message>" }` when the text isn\u2019t valid JSON. It throws instead of returning the result. Fix the scoping.',
    starter: `function parseConfig(text) {
  try {
    const config = JSON.parse(text);
  } catch (error) {
    return { error: error.message };
  }
  return config;
}
`,
    solution: `function parseConfig(text) {
  let config; // declared outside the try block, so return can see it
  try {
    config = JSON.parse(text);
  } catch (error) {
    return { error: error.message };
  }
  return config;
}
`,
    tests: `test('valid JSON returns the object', () => {
  expect(parseConfig('{"theme":"dark"}')).toEqual({ theme: 'dark' });
});
test('invalid JSON returns an error object', () => {
  const result = parseConfig('{oops');
  expect(typeof result.error).toBe('string');
});
test('a JSON array works too', () => {
  expect(parseConfig('[1,2]')).toEqual([1, 2]);
});`,
    hints: [
      'A `try { }` is a block. Where does `const config` stop existing?',
      'Declare `let config;` before the `try`, and only assign it inside.',
    ],
    explanation:
      '`const config` lived only inside the `try` block, so `return config` after it found no such variable. Declaring it in the function scope makes it visible to the `return`.',
  },
] satisfies Exercise[];
