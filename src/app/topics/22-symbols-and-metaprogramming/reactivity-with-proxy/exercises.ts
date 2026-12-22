import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'observe',
    kind: 'write',
    title: 'observe(obj, onChange)',
    level: 'hard',
    interview: true,
    prompt:
      "Write `observe(obj, onChange)` that returns a Proxy. Whenever a property is set or deleted, anywhere in the nested structure, call `onChange(path, newValue)` where `path` is an array of keys from the root (`['squad', 'leader']`); for deletes, `newValue` is `undefined`. Don\u2019t call `onChange` when the value doesn\u2019t actually change. The original object must be updated too.",
    starter: `function observe(obj, onChange) {
  return new Proxy(obj, {
    set(target, key, value) {
      target[key] = value;
      onChange(key, value);
      return true;
    },
  });
}
`,
    solution: `function observe(obj, onChange, path = []) {
  return new Proxy(obj, {
    get(target, key, receiver) {
      const value = Reflect.get(target, key, receiver);
      // wrap nested objects on the way down, remembering where they live
      if (typeof value === 'object' && value !== null && typeof key !== 'symbol') {
        return observe(value, onChange, [...path, key]);
      }
      return value;
    },
    set(target, key, value, receiver) {
      const changed = !Object.is(target[key], value);
      const ok = Reflect.set(target, key, value, receiver);
      if (changed) onChange([...path, key], value);
      return ok;
    },
    deleteProperty(target, key) {
      const had = Object.hasOwn(target, key);
      const ok = Reflect.deleteProperty(target, key);
      if (had) onChange([...path, key], undefined);
      return ok;
    },
  });
}
`,
    tests: `test('top-level changes', () => {
  const calls = [];
  const state = observe({ wall: 'Maria' }, (path, value) => calls.push([path, value]));
  state.wall = 'Rose';
  state.wall = 'Rose'; // no change
  expect(calls).toEqual([[['wall'], 'Rose']]);
});
test('nested changes report the full path', () => {
  const calls = [];
  const data = { squad: { leader: 'Levi', members: ['Petra'] } };
  const state = observe(data, (path, value) => calls.push([path, value]));
  state.squad.leader = 'Hange';
  state.squad.members.push('Oluo');
  expect(calls[0]).toEqual([['squad', 'leader'], 'Hange']);
  expect(calls[1]).toEqual([['squad', 'members', '1'], 'Oluo']);
  expect(data.squad.members).toEqual(['Petra', 'Oluo']);
});
test('deletes are reported', () => {
  const calls = [];
  const state = observe({ a: 1, b: 2 }, (path, value) => calls.push([path, value]));
  delete state.a;
  delete state.missing;
  expect(calls).toEqual([[['a'], undefined]]);
  expect('a' in state).toBe(false);
});`,
    hints: [
      'Use `Object.is(target[key], value)` to skip writes that change nothing.',
      'For nesting, have the `get` trap return `observe(value, onChange, [...path, key])` when the value is an object.',
      'Add a `deleteProperty` trap that only reports keys that existed.',
    ],
    explanation:
      'Nested objects are wrapped lazily as they\u2019re read, each proxy remembering its path, so a write at any depth knows its full location. Comparing with `Object.is` filters no-op writes, which is also why `push` reports only the new index: by the time it sets `length`, the array has already grown, so that write changes nothing. Real libraries also cache proxies per object.',
  },
  {
    id: 'reactivity-puzzle',
    kind: 'predict',
    title: 'When do effects re-run?',
    level: 'hard',
    prompt: 'What does this code log?',
    starter: `let active = null;
const subscribers = new Map();

const state = new Proxy(
  { wall: 'Maria', titans: 3, hidden: 'basement' },
  {
    get(target, key, receiver) {
      if (active) {
        if (!subscribers.has(key)) subscribers.set(key, new Set());
        subscribers.get(key).add(active);
      }
      return Reflect.get(target, key, receiver);
    },
    set(target, key, value, receiver) {
      const changed = !Object.is(target[key], value);
      Reflect.set(target, key, value, receiver);
      if (changed) subscribers.get(key)?.forEach((fn) => fn());
      return true;
    },
  },
);

const effect = (fn) => {
  active = fn;
  fn();
  active = null;
};

const runs = [];
effect(() => runs.push('A:' + state.wall));
effect(() => runs.push('B:' + state.titans));

state.titans = 4;
state.titans = 4;
state.hidden = 'secrets';
state.wall = 'Rose';
console.log(runs);`,
    solution: `// Each effect runs once at the start and records the key it read.
// titans → 4 re-runs B. The same value again changes nothing.
// No effect read hidden, so nothing runs. wall → Rose re-runs A.`,
    output: ["['A:Maria', 'B:3', 'B:4', 'A:Rose']"],
    hints: [
      'An effect is subscribed only to the keys it read while it was active.',
      'Writes that don\u2019t change the value don\u2019t notify anyone.',
    ],
    explanation:
      'Dependency tracking is precise: effects re-run only when a key they actually read changes to a different value. That\u2019s the core idea behind Vue\u2019s reactivity system.',
  },
] satisfies Exercise[];
