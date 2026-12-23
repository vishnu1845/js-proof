import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'inject-dependencies',
    kind: 'fix',
    title: 'Give it what it needs',
    level: 'medium',
    interview: true,
    prompt:
      '`createReminder` uses `Date.now()` and `console.log` directly, so nobody can test it. Change it: `createReminder({ now, notify })` gets both from outside, but works without arguments, too (then it uses `Date.now` and `console.log`). `add(text, ms)` plans a reminder, `check()` reports each one that’s due, **once**, in the order of their time.',
    starter: `function createReminder() {
  const reminders = [];
  return {
    add(text, ms) {
      reminders.push({ text, time: Date.now() + ms });
    },
    check() {
      for (const reminder of reminders) {
        if (reminder.time <= Date.now()) console.log(reminder.text);
      }
    },
  };
}
`,
    solution: `function createReminder({ now = Date.now, notify = console.log } = {}) {
  let reminders = [];

  return {
    add(text, ms) {
      reminders.push({ text, time: now() + ms });
    },
    check() {
      const time = now();
      const due = reminders.filter((reminder) => reminder.time <= time);
      reminders = reminders.filter((reminder) => reminder.time > time);
      due.toSorted((a, b) => a.time - b.time).forEach((reminder) => notify(reminder.text));
    },
  };
}
`,
    tests: `function setup() {
  const world = { time: 1000, messages: [] };
  const reminder = createReminder({ now: () => world.time, notify: (text) => world.messages.push(text) });
  return { world, reminder };
}
test('only when it is due, and only once', () => {
  const { world, reminder } = setup();
  reminder.add('Tea', 500);
  reminder.check();
  expect(world.messages).toEqual([]);
  world.time = 1500;
  reminder.check();
  reminder.check();
  expect(world.messages).toEqual(['Tea']);
});
test('in the order of their time', () => {
  const { world, reminder } = setup();
  reminder.add('late', 300);
  reminder.add('early', 100);
  reminder.add('much later', 9000);
  world.time = 2000;
  reminder.check();
  expect(world.messages).toEqual(['early', 'late']);
});
test('works without arguments', () => {
  const reminder = createReminder();
  reminder.add('x', 60_000);
  reminder.check();
});`,
    hints: [
      'Default values in the parameter: `{ now = Date.now, notify = console.log } = {}`.',
      'Take the due ones out of the list before you report them.',
    ],
    explanation:
      'The test controls the time now and doesn\'t have to wait. That\'s the practical use of "dependency inversion": code that takes its tools from outside can be tested.',
  },
] satisfies Exercise[];
