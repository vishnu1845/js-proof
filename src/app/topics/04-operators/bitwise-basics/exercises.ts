import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'permission-flags',
    kind: 'write',
    title: 'Permission flags',
    level: 'medium',
    interview: true,
    prompt:
      'With `READ = 1`, `WRITE = 2` and `ADMIN = 4`, write three functions: `grant(perms, flag)` returns `perms` with `flag` turned on, `revoke(perms, flag)` returns it with `flag` turned off, and `has(perms, flag)` returns `true` if `flag` is on. Use bitwise operators.',
    starter: `const READ = 1;
const WRITE = 2;
const ADMIN = 4;

function grant(perms, flag) {}
function revoke(perms, flag) {}
function has(perms, flag) {}
`,
    solution: `const READ = 1;
const WRITE = 2;
const ADMIN = 4;

function grant(perms, flag) {
  return perms | flag; // set the bit
}
function revoke(perms, flag) {
  return perms & ~flag; // keep every bit except this one
}
function has(perms, flag) {
  return (perms & flag) !== 0; // parentheses: & binds weaker than !==
}
`,
    tests: `test('grant turns a flag on', () => {
  expect(grant(0, READ)).toBe(1);
  expect(grant(READ, WRITE)).toBe(3);
  expect(grant(READ, READ)).toBe(1);
});
test('revoke turns a flag off', () => {
  expect(revoke(READ | WRITE, WRITE)).toBe(READ);
  expect(revoke(READ, WRITE)).toBe(READ);
});
test('has checks a flag', () => {
  const perms = READ | ADMIN;
  expect(has(perms, READ)).toBe(true);
  expect(has(perms, WRITE)).toBe(false);
  expect(has(perms, ADMIN)).toBe(true);
});
test('they work together', () => {
  let perms = grant(grant(0, READ), WRITE);
  perms = revoke(perms, READ);
  expect([has(perms, READ), has(perms, WRITE)]).toEqual([false, true]);
});`,
    hints: [
      '`|` sets bits; `& ~flag` clears one; `&` tests one.',
      'Write `(perms & flag) !== 0` with the parentheses.',
    ],
    explanation:
      'Each flag is a different bit, so one number stores them all. `|` adds a bit, `& ~flag` keeps every bit but that one, and `&` isolates it for the check.',
  },
  {
    id: 'bitwise-puzzle',
    kind: 'predict',
    title: 'Bitwise surprises',
    level: 'hard',
    prompt: 'What does this code log?',
    starter: `console.log([7.9 | 0, -7.9 | 0, ~~3.7, ~-1]);
console.log([2 ** 31 | 0, 2 ** 32 | 0, -1 >>> 0]);
console.log([5 & 1, 8 & 1, 6 ^ 6]);
console.log(1 & 2 === 2);`,
    solution: `// | 0 and ~~ truncate toward zero: 7, -7, 3. ~-1 is 0.
// Numbers wrap to 32 bits: 2^31 becomes -2147483648, 2^32 becomes 0; -1 >>> 0 is 4294967295.
// n & 1: odd 1, even 0. x ^ x is 0.
// === binds tighter than &: 1 & (2 === 2) is 1 & true, which is 1.`,
    output: ['[7, -7, 3, 0]', '[-2147483648, 0, 4294967295]', '[1, 0, 0]', '1'],
    hints: [
      'Bitwise operators work on 32-bit signed integers.',
      'Which binds tighter: `&` or `===`?',
    ],
    explanation:
      'Every bitwise operation converts to a 32-bit integer, cutting decimals and wrapping large numbers. And `&` has lower precedence than `===`, so the last line compares first and then ANDs `1` with `true` (which becomes 1).',
  },
] satisfies Exercise[];
