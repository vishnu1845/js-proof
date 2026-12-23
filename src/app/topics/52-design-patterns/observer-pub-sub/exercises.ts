import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'mini-store',
    kind: 'write',
    title: 'A small store',
    level: 'medium',
    interview: true,
    prompt:
      'Write `createStore(reducer, initial)` with `getState()`, `dispatch(action)` and `subscribe(listener)`. `dispatch` calculates the new state with `reducer(state, action)` and calls the listeners **only if the state changed**. A broken listener must not stop the others. A listener that unsubscribes while it’s called must not cause that others are skipped. `subscribe` returns an unsubscribe function.',
    starter: `function createStore(reducer, initial) {
  let state = initial;
  const listeners = [];

  return {
    getState: () => state,
    dispatch(action) {
      state = reducer(state, action);
      listeners.forEach((listener) => listener(state));
    },
    subscribe(listener) {
      listeners.push(listener);
      return () => listeners.splice(listeners.indexOf(listener), 1);
    },
  };
}
`,
    solution: `function createStore(reducer, initial) {
  let state = initial;
  let listeners = [];

  return {
    getState: () => state,
    dispatch(action) {
      const next = reducer(state, action);
      if (Object.is(next, state)) return;
      state = next;
      for (const listener of listeners) {
        try {
          listener(state);
        } catch (error) {
          console.error('A listener failed:', error);
        }
      }
    },
    subscribe(listener) {
      listeners = [...listeners, listener]; // a new list, so a running loop isn't disturbed
      return () => {
        listeners = listeners.filter((item) => item !== listener);
      };
    },
  };
}
`,
    tests: `const counter = (state, action) => (action.type === 'add' ? { count: state.count + 1 } : state);
test('state and listeners', () => {
  const store = createStore(counter, { count: 0 });
  const seen = [];
  const stop = store.subscribe((state) => seen.push(state.count));
  store.dispatch({ type: 'add' });
  store.dispatch({ type: 'unknown' });
  stop();
  store.dispatch({ type: 'add' });
  expect(seen).toEqual([1]);
  expect(store.getState()).toEqual({ count: 2 });
});
test('a broken listener', () => {
  const store = createStore(counter, { count: 0 });
  const realError = console.error;
  console.error = () => {};
  let called = false;
  store.subscribe(() => { throw new Error('broken'); });
  store.subscribe(() => { called = true; });
  try { store.dispatch({ type: 'add' }); } finally { console.error = realError; }
  expect(called).toBe(true);
});
test('unsubscribing while it runs', () => {
  const store = createStore(counter, { count: 0 });
  const calls = [];
  const stop = store.subscribe(() => { calls.push('a'); stop(); });
  store.subscribe(() => calls.push('b'));
  store.dispatch({ type: 'add' });
  store.dispatch({ type: 'add' });
  expect(calls).toEqual(['a', 'b', 'b']);
});`,
    hints: [
      'Compare the old and the new state with `Object.is`.',
      'Never change the list, make a new one. Then the running loop keeps the old one.',
    ],
    explanation:
      "That's Redux in 30 lines. The three details (only on change, errors, unsubscribing while running) separate a good answer from a quick one.",
  },
] satisfies Exercise[];
