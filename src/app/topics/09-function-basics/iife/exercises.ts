import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'iife-module',
    kind: 'write',
    title: 'A private score keeper with an IIFE',
    level: 'medium',
    prompt:
      'Create `scoreboard` with an IIFE. It keeps a private `scores` object and exposes `add(name, points)` (adds to that player\u2019s total) and `top()` (returns the name with the highest total, or `null` if empty). `scores` must not be reachable from outside.',
    starter: `const scoreboard = {
  scores: {},
  add(name, points) {},
  top() {},
};
`,
    solution: `const scoreboard = (() => {
  const scores = {}; // private to the IIFE
  return {
    add(name, points) {
      scores[name] = (scores[name] ?? 0) + points;
    },
    top() {
      let best = null;
      for (const [name, total] of Object.entries(scores)) {
        if (best === null || total > scores[best]) best = name;
      }
      return best;
    },
  };
})();
`,
    tests: `test('starts empty', () => {
  expect(scoreboard.top()).toBeNull();
});
test('adds points and finds the leader', () => {
  scoreboard.add('Naruto', 10);
  scoreboard.add('Sasuke', 15);
  scoreboard.add('Naruto', 10);
  expect(scoreboard.top()).toBe('Naruto');
});
test('scores are private', () => {
  expect(scoreboard.scores).toBeUndefined();
  expect(Object.keys(scoreboard).sort()).toEqual(['add', 'top']);
});`,
    hints: [
      'Write `const scoreboard = (() => { const scores = {}; return { … }; })();`.',
      'The returned methods can use `scores` through their closure; nothing else can.',
    ],
    explanation:
      'The IIFE runs once, creates `scores` in its own scope and returns only the two methods. They keep access through the closure, while outside code has no path to `scores`.',
  },
  {
    id: 'iife-puzzle',
    kind: 'predict',
    title: 'IIFE scope',
    level: 'medium',
    mode: 'script',
    prompt: 'This runs as a classic script. What does it log?',
    starter: `var secret = 'outer';

(function () {
  var secret = 'inner';
  var helper = 'only inside';
})();

const result = (() => {
  const temp = 21;
  return temp * 2;
})();

console.log(secret, typeof helper, result, typeof temp);`,
    solution: `// The IIFE's var secret shadows the outer one only inside the function.
// helper and temp never leave their IIFEs. result keeps the return value.`,
    output: ['outer undefined 42 undefined'],
    hints: ['A `var` inside a function belongs to that function, even in a classic script.'],
    explanation:
      'Each IIFE has its own function scope, so its variables (even `var`s) don\u2019t become globals. Only the returned value comes out.',
  },
] satisfies Exercise[];
