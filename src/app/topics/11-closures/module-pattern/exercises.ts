import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'lives-snapshot',
    kind: 'predict',
    title: 'Lives left',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const player = (() => {
  let lives = 3;

  return {
    lives,
    hit() {
      lives -= 1;
      return lives;
    },
  };
})();

player.hit();
console.log(player.lives, player.hit());`,
    solution: `// player.lives was copied once, when the object was made: 3.
// The real lives variable went 3 → 2 → 1, so the second hit() returns 1.`,
    output: ['3 1'],
    hints: ['Does `player.lives` follow the variable `lives`, or was it copied once?'],
    explanation:
      '`lives` in the returned object is a copy taken when the IIFE ran. `hit()` changes the private variable, so the property stays 3 while the variable reaches 1.',
  },
  {
    id: 'id-generator',
    kind: 'write',
    title: 'An ID generator module',
    level: 'easy',
    prompt:
      'Finish the `ids` module. `ids.next()` returns `"id-1"`, then `"id-2"`, and so on. `ids.reset()` starts again from 1. Keep the counter private: the object should only have `next` and `reset`.',
    starter: `const ids = (() => {
  // keep a private count here

  return {};
})();

// Try it, then press Run:
// console.log(ids.next(), ids.next()); // id-1 id-2
`,
    solution: `const ids = (() => {
  let count = 0; // private: only next and reset can see it

  return {
    next: () => \`id-\${++count}\`,
    reset: () => {
      count = 0;
    },
  };
})();
`,
    tests: `test('next counts up from id-1', () => {
  ids.reset();
  expect(ids.next()).toBe('id-1');
  expect(ids.next()).toBe('id-2');
  expect(ids.next()).toBe('id-3');
});
test('reset starts again from 1', () => {
  ids.next();
  ids.reset();
  expect(ids.next()).toBe('id-1');
});
test('the count is private', () => {
  expect(Object.keys(ids).sort()).toEqual(['next', 'reset']);
});`,
    hints: [
      'Declare `let count = 0;` inside the IIFE, before `return`.',
      '`next` adds 1 to `count` and returns a string like `id-1`. `reset` sets `count` back to 0.',
    ],
    explanation:
      'The IIFE runs once, so there is one `count` for the whole program, and only `next` and `reset` can reach it. That\u2019s the module pattern: private state plus a small public API.',
  },
] satisfies Exercise[];
