import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'write-require',
    kind: 'polyfill',
    title: 'Write your own require',
    level: 'hard',
    interview: true,
    prompt:
      "Write `createRequire(files)`. `files` maps a name to its code (text). It returns a `require(name)` that runs the code with `module`, `exports` and `require`, runs each file only once, and throws `Cannot find module '<name>'` for unknown names.",
    starter: `function createRequire(files) {
  return function require(name) {
    const module = { exports: {} };
    new Function('module', 'exports', 'require', files[name])(module, module.exports, require);
    return module.exports;
  };
}
`,
    solution: `function createRequire(files) {
  const cache = {};

  return function require(name) {
    if (cache[name]) return cache[name].exports;
    if (!(name in files)) throw new Error(\`Cannot find module '\${name}'\`);

    const module = { exports: {} };
    cache[name] = module; // before running: this also stops endless circles
    new Function('module', 'exports', 'require', files[name])(module, module.exports, require);
    return module.exports;
  };
}
`,
    tests: `test('module.exports and exports', () => {
  const require = createRequire({ a: 'module.exports = 5;', b: 'exports.x = 1;' });
  expect(require('a')).toBe(5);
  expect(require('b')).toEqual({ x: 1 });
});
test('files can require each other', () => {
  const require = createRequire({ a: 'module.exports = require("b") + 1;', b: 'module.exports = 10;' });
  expect(require('a')).toBe(11);
});
test('runs each file once', () => {
  globalThis.runs = 0;
  const require = createRequire({ a: 'globalThis.runs++; module.exports = {};' });
  expect(require('a')).toBe(require('a'));
  expect(globalThis.runs).toBe(1);
});
test('unknown modules', () => {
  expect(() => createRequire({})('nope')).toThrow("Cannot find module 'nope'");
});
test('a circle does not run forever', () => {
  const require = createRequire({
    a: 'exports.name = "a"; exports.other = require("b").name;',
    b: 'const a = require("a"); exports.name = "b sees " + a.name;',
  });
  expect(require('a')).toEqual({ name: 'a', other: 'b sees a' });
});`,
    hints: [
      'Keep the module objects in a cache, and look there first.',
      'Put the module into the cache **before** you run its code. Why? Think of two files that need each other.',
    ],
    explanation:
      'That\'s really how Node does it. The cache makes "runs once" work, and filling it before running lets circles end: the second file gets the half-finished exports.',
  },
] satisfies Exercise[];
