import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-options-crash',
    kind: 'fix',
    title: 'Fix the options that crash',
    level: 'easy',
    interview: true,
    prompt:
      "`buildUrl(options)` should build `'<protocol>://<host>:<port>'` with defaults `host = 'localhost'`, `port = 8080` and `secure = false` (`http`, or `https` when secure). It crashes when called with no argument, and it ignores `port: 0`. Fix both by destructuring the parameter.",
    starter: `function buildUrl(options) {
  const host = options.host || 'localhost';
  const port = options.port || 8080;
  const protocol = options.secure ? 'https' : 'http';
  return \`\${protocol}://\${host}:\${port}\`;
}
`,
    solution: `function buildUrl({ host = 'localhost', port = 8080, secure = false } = {}) {
  const protocol = secure ? 'https' : 'http';
  return \`\${protocol}://\${host}:\${port}\`;
}
`,
    tests: `test('no argument uses every default', () => {
  expect(buildUrl()).toBe('http://localhost:8080');
});
test('partial options', () => {
  expect(buildUrl({ secure: true })).toBe('https://localhost:8080');
  expect(buildUrl({ host: 'capsule.corp' })).toBe('http://capsule.corp:8080');
});
test('port 0 is kept', () => {
  expect(buildUrl({ port: 0 })).toBe('http://localhost:0');
});`,
    hints: [
      "Destructure in the parameter list: `function buildUrl({ host = 'localhost', … })`.",
      'Add `= {}` after the pattern so a missing argument works.',
    ],
    explanation:
      'Destructuring `undefined` throws, so the pattern needs an outer default of `{}`. Property defaults only replace `undefined`, so an explicit `port: 0` survives, unlike with `||`.',
  },
  {
    id: 'two-defaults-puzzle',
    kind: 'predict',
    title: 'Two layers of defaults',
    level: 'hard',
    prompt: 'What does this code log?',
    starter: `function power({ level = 1 } = { level: 9000 }) {
  return level;
}

function pair([first = 'A', second = 'B'] = []) {
  return first + second;
}

console.log(power(), power({}), power({ level: undefined }), power({ level: null }));
console.log(pair(), pair(['X']), pair([undefined, 'Y']), pair('Z'));`,
    solution: `// No argument: the outer default { level: 9000 } is destructured.
// {} and { level: undefined }: the property default 1. null is a value.
// pair: [] → both defaults. ['X'] → X + B. [undefined, 'Y'] → A + Y. 'Z' is iterable → Z + B.`,
    output: ['9000 1 1 null', 'AB XB AY ZB'],
    hints: [
      'The outer default only applies when the whole argument is `undefined`.',
      'Strings are iterable, so array patterns can destructure them.',
    ],
    explanation:
      'The parameter default fills a missing argument; property and item defaults fill missing parts of the argument that was passed. Both only react to `undefined`.',
  },
] satisfies Exercise[];
