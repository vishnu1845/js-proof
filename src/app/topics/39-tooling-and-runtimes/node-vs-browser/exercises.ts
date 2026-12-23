import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'where-am-i',
    kind: 'write',
    title: 'Which runtime is this?',
    level: 'easy',
    interview: true,
    prompt:
      "Write `detectRuntime(g = globalThis)`. Return `'deno'` if there’s `g.Deno`, `'bun'` if there’s `g.Bun`, `'node'` if `g.process.versions.node` exists, `'browser'` if there’s `g.document`, `'worker'` if `g.importScripts` is a function, otherwise `'unknown'`. The order matters: Bun and Deno also have a `process`.",
    starter: `function detectRuntime(g = globalThis) {
  return g.document ? 'browser' : 'node';
}
`,
    solution: `function detectRuntime(g = globalThis) {
  if (g.Deno !== undefined) return 'deno';
  if (g.Bun !== undefined) return 'bun';
  if (g.process?.versions?.node !== undefined) return 'node';
  if (g.document !== undefined) return 'browser';
  if (typeof g.importScripts === 'function') return 'worker';
  return 'unknown';
}
`,
    tests: `const node = { process: { versions: { node: '24.0.0' } } };
test('servers', () => {
  expect(detectRuntime(node)).toBe('node');
  expect(detectRuntime({ ...node, Bun: {} })).toBe('bun');
  expect(detectRuntime({ ...node, Deno: {} })).toBe('deno');
});
test('browsers', () => {
  expect(detectRuntime({ document: {} })).toBe('browser');
  expect(detectRuntime({ importScripts() {} })).toBe('worker');
  expect(detectRuntime({})).toBe('unknown');
});
test('a process without versions is not Node', () => {
  expect(detectRuntime({ process: { env: {} }, document: {} })).toBe('browser');
});`,
    hints: [
      'The special ones first, the general ones last.',
      '`g.process?.versions?.node`: bundlers sometimes add a fake `process` without `versions`.',
    ],
    explanation:
      'In real code, better ask for the **feature** you need (`typeof document`), not for the name of the runtime. But as a question it shows if you know the differences.',
  },
] satisfies Exercise[];
