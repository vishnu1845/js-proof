import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'event-emitter',
    kind: 'write',
    title: 'Write an event emitter',
    level: 'medium',
    interview: true,
    prompt:
      'Write a class `Emitter`: `on(name, fn)` adds a listener and returns a function that removes it. `emit(name, data)` calls all listeners of that name with the data, in order. A listener that removes itself while `emit` runs must not make another one be skipped.',
    starter: `class Emitter {
  on(name, fn) {
    this.fn = fn;
  }

  emit(name, data) {
    this.fn(data);
  }
}
`,
    solution: `class Emitter {
  #listeners = new Map();

  on(name, fn) {
    if (!this.#listeners.has(name)) this.#listeners.set(name, []);
    this.#listeners.get(name).push(fn);

    return () => {
      const list = this.#listeners.get(name);
      this.#listeners.set(name, list.filter((f) => f !== fn)); // a new list
    };
  }

  emit(name, data) {
    for (const fn of this.#listeners.get(name) ?? []) fn(data);
  }
}
`,
    tests: `test('calls all listeners in order', () => {
  const emitter = new Emitter();
  const got = [];
  emitter.on('hit', (n) => got.push('a' + n));
  emitter.on('hit', (n) => got.push('b' + n));
  emitter.emit('hit', 5);
  expect(got).toEqual(['a5', 'b5']);
});
test('names are separate, unknown names are fine', () => {
  const emitter = new Emitter();
  let n = 0;
  emitter.on('hit', () => n++);
  emitter.emit('heal');
  expect(n).toBe(0);
});
test('on returns a function that removes the listener', () => {
  const emitter = new Emitter();
  let n = 0;
  const off = emitter.on('hit', () => n++);
  emitter.emit('hit');
  off();
  emitter.emit('hit');
  expect(n).toBe(1);
});
test('removing while emitting skips nobody', () => {
  const emitter = new Emitter();
  const got = [];
  const off = emitter.on('hit', () => { got.push('first'); off(); });
  emitter.on('hit', () => got.push('second'));
  emitter.emit('hit');
  emitter.emit('hit');
  expect(got).toEqual(['first', 'second', 'second']);
});`,
    hints: [
      'A `Map` from the name to a list of functions.',
      'Changing a list while you loop over it skips items. Make a **new** list when you remove something.',
    ],
    explanation:
      'This is one of the most asked "build it" questions. The detail that shows experience is the last test: `filter` makes a new array, so the running loop still sees the old one.',
  },
] satisfies Exercise[];
