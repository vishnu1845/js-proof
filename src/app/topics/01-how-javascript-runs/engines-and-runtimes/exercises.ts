import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'detect-runtime',
    kind: 'write',
    title: 'Which runtime is this?',
    level: 'easy',
    prompt:
      'Write `detectRuntime(scope)`. It looks at a global object and returns `"browser"` if it has a `document`, `"node"` if it has `process.versions.node`, and `"unknown"` otherwise. Check for `document` first.',
    starter: `function detectRuntime(scope) {
  // look at scope.document and scope.process
  return 'unknown';
}

// Try it, then press Run:
// console.log(detectRuntime(globalThis)); // this sandbox is a worker: 'unknown'
`,
    solution: `function detectRuntime(scope) {
  if (scope.document) return 'browser';
  if (scope.process?.versions?.node) return 'node';
  return 'unknown';
}
`,
    tests: `test('a scope with a document is a browser page', () => {
  expect(detectRuntime({ document: {} })).toBe('browser');
});
test('a scope with process.versions.node is Node.js', () => {
  expect(detectRuntime({ process: { versions: { node: '24.0.0' } } })).toBe('node');
});
test('a process without versions.node is not Node.js', () => {
  expect(detectRuntime({ process: {} })).toBe('unknown');
});
test('an empty scope is unknown', () => {
  expect(detectRuntime({})).toBe('unknown');
});
test('this worker sandbox is unknown (no document, no process)', () => {
  expect(detectRuntime(globalThis)).toBe('unknown');
});`,
    hints: [
      'Check `scope.document` first and return `"browser"` if it exists.',
      'For Node.js, `scope.process?.versions?.node` is a version string, or `undefined` when missing.',
    ],
    explanation:
      'Feature detection looks for the APIs a runtime provides instead of guessing from names. Optional chaining (`?.`) keeps the check safe when `process` or `versions` is missing.',
  },
  {
    id: 'language-or-runtime',
    kind: 'predict',
    title: 'Language or runtime?',
    level: 'easy',
    prompt: 'This sandbox is a Web Worker: a browser runtime without a page. What does it log?',
    starter: `console.log(typeof JSON);
console.log(typeof fetch);
console.log(typeof window);`,
    solution: `// JSON is part of the language: always there.
// fetch is a browser API that workers have too.
// window is the global object of a page only; a worker's is called self.`,
    output: ['object', 'function', 'undefined'],
    hints: [
      '`JSON` comes from the language. `fetch` and `window` come from the browser, but only pages have a `window`.',
    ],
    explanation:
      '`JSON` is built into every engine. `fetch` is a Web API that workers have too. `window` only exists in a page; in a worker the global object is `self` (or `globalThis` everywhere).',
  },
] satisfies Exercise[];
