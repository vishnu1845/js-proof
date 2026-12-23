import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-remove-listener',
    kind: 'fix',
    title: 'It never stops',
    level: 'medium',
    interview: true,
    env: 'dom',
    prompt:
      '`startGame(button, onHit)` returns a `stop` function. After `stop()`, clicks should not count any more, but they still do. Fix it.',
    starter: `function startGame(button, onHit) {
  const game = { score: 0 };
  function hit() {
    this.score++;
    onHit(this.score);
  }
  button.addEventListener('click', hit.bind(game));

  return function stop() {
    button.removeEventListener('click', hit.bind(game));
  };
}
`,
    solution: `function startGame(button, onHit) {
  const game = { score: 0 };
  function hit() {
    this.score++;
    onHit(this.score);
  }
  const listener = hit.bind(game); // keep this one function
  button.addEventListener('click', listener);

  return function stop() {
    button.removeEventListener('click', listener);
  };
}
`,
    tests: `test('counts the clicks', () => {
  const button = document.createElement('button');
  const scores = [];
  startGame(button, (n) => scores.push(n));
  button.click(); button.click();
  expect(scores).toEqual([1, 2]);
});
test('stop really stops', () => {
  const button = document.createElement('button');
  const scores = [];
  const stop = startGame(button, (n) => scores.push(n));
  button.click();
  stop();
  button.click();
  expect(scores).toEqual([1]);
});`,
    hints: [
      '`bind` returns a **new** function every time you call it.',
      'Save the bound function in a variable, or use a `signal`.',
    ],
    explanation:
      'Two calls of `bind` give two functions, and `removeEventListener` finds only the one that was added. Keep it in a variable, or let an `AbortController` do the work.',
  },
] satisfies Exercise[];
