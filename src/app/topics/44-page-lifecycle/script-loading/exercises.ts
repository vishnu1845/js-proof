import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'script-order',
    kind: 'write',
    title: 'In which order do they run?',
    level: 'medium',
    interview: true,
    prompt:
      "Write `runOrder(scripts)`. Each script is `{ name, type, loaded }`, where `type` is `'defer'`, `'module'` or `'async'`, and `loaded` is the time in ms when it’s downloaded. The HTML is ready at `htmlReady`. `async` runs at its `loaded` time. `defer` and `module` run after `htmlReady`, in the order of the list, and each waits for the ones before it. Return the names in the order in which they run. (No two scripts run at the same time in the tests.)",
    starter: `function runOrder(scripts, htmlReady) {
  return scripts.map((script) => script.name);
}
`,
    solution: `function runOrder(scripts, htmlReady) {
  let previous = htmlReady;

  const timed = scripts.map(({ name, type, loaded }, i) => {
    if (type === 'async') return { name, time: loaded, i };
    previous = Math.max(previous, loaded); // waits for the HTML, its file and the ones before
    return { name, time: previous, i };
  });

  return timed.toSorted((a, b) => a.time - b.time || a.i - b.i).map((script) => script.name);
}
`,
    tests: `test('defer keeps the order', () => {
  const scripts = [{ name: 'a', type: 'defer', loaded: 90 }, { name: 'b', type: 'module', loaded: 10 }];
  expect(runOrder(scripts, 50)).toEqual(['a', 'b']);
});
test('async runs when it is loaded', () => {
  const scripts = [
    { name: 'app', type: 'defer', loaded: 20 },
    { name: 'stats', type: 'async', loaded: 30 },
    { name: 'chat', type: 'async', loaded: 200 },
  ];
  expect(runOrder(scripts, 100)).toEqual(['stats', 'app', 'chat']);
});
test('async does not wait for the order', () => {
  const scripts = [{ name: 'slow', type: 'async', loaded: 80 }, { name: 'fast', type: 'async', loaded: 10 }];
  expect(runOrder(scripts, 100)).toEqual(['fast', 'slow']);
});`,
    hints: [
      'For each script find the time when it runs, then sort by that time.',
      'A deferred script runs at the highest of: HTML ready, own download, the deferred one before it.',
    ],
    explanation:
      "Now you've programmed the table from the lesson. If you can explain why `stats` comes before `app` but `chat` after it, you know `async` and `defer`.",
  },
] satisfies Exercise[];
