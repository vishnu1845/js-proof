import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'negative-index',
    kind: 'write',
    title: 'A Proxy that allows arr[-1]',
    level: 'medium',
    interview: true,
    prompt:
      'Write `withNegativeIndex(array)` returning a Proxy where negative indexes count from the end: `p[-1]` reads the last item, and `p[-1] = x` writes it. Non-negative indexes, `length` and methods like `push` must work as normal, and the original array must stay in sync.',
    starter: `function withNegativeIndex(array) {
  return new Proxy(array, {
    get(target, key) {
      return target[key];
    },
  });
}
`,
    solution: `function toIndex(target, key) {
  // property keys arrive as strings (or symbols); only convert integer-like negatives
  if (typeof key === 'string' && /^-\\d+$/.test(key)) return String(target.length + Number(key));
  return key;
}

function withNegativeIndex(array) {
  return new Proxy(array, {
    get(target, key, receiver) {
      return Reflect.get(target, toIndex(target, key), receiver);
    },
    set(target, key, value, receiver) {
      return Reflect.set(target, toIndex(target, key), value, receiver);
    },
  });
}
`,
    tests: `test('reads from the end', () => {
  const titans = withNegativeIndex(['Colossal', 'Armored', 'Female', 'Beast']);
  expect(titans[-1]).toBe('Beast');
  expect(titans[-4]).toBe('Colossal');
  expect(titans[-5]).toBeUndefined();
  expect(titans[0]).toBe('Colossal');
});
test('writes from the end and stays in sync', () => {
  const list = ['a', 'b', 'c'];
  const p = withNegativeIndex(list);
  p[-1] = 'z';
  expect(list).toEqual(['a', 'b', 'z']);
});
test('normal array behaviour still works', () => {
  const p = withNegativeIndex([1, 2]);
  p.push(3);
  expect(p.length).toBe(3);
  expect(p[-1]).toBe(3);
  expect(p.map((n) => n * 2)).toEqual([2, 4, 6]);
});`,
    hints: [
      "Keys arrive as strings: `p[-1]` gives the key `'-1'`.",
      "Convert `'-1'` to `String(target.length - 1)`; leave other keys alone (including symbols).",
      'Add a `set` trap too, and return the result of `Reflect.set`.',
    ],
    explanation:
      'The traps translate negative integer keys into real indexes before forwarding to the array, so everything else (positive indexes, `length`, methods) behaves normally. Forwarding with `Reflect` returns the right success value for `set`.',
  },
  {
    id: 'trap-puzzle',
    kind: 'predict',
    title: 'Traps, targets and refusals',
    level: 'hard',
    prompt:
      'What does this code log? (It runs as a module, so it\u2019s strict mode. A caught error logs its name.)',
    starter: `const target = { hp: 100 };
const calls = [];

const proxy = new Proxy(target, {
  has(t, key) {
    calls.push('has ' + key);
    return key.startsWith('h');
  },
  deleteProperty(t, key) {
    calls.push('delete ' + key);
    return false; // refuse
  },
});

console.log('hidden' in proxy, 'hp' in proxy, 'speed' in proxy);

try {
  delete proxy.hp;
} catch (error) {
  console.log(error.name);
}

target.hp = 50; // through the target: no traps run
console.log(proxy.hp, proxy === target, calls);`,
    solution: `// has decides what in returns: anything starting with h is "there", even hidden.
// A refused delete throws a TypeError in strict mode.
// Changing the target directly runs no trap; the proxy reads the new value (no get trap).`,
    output: [
      'true true false',
      'TypeError',
      "50 false ['has hidden', 'has hp', 'has speed', 'delete hp']",
    ],
    hints: [
      'The `has` trap fully decides the result of `in` (as long as it doesn\u2019t break invariants).',
      'Returning `false` from `deleteProperty` is a refusal.',
    ],
    explanation:
      'Traps take over the operations they handle, so `in` reports whatever `has` returns and a refused delete throws in strict code. Operations without a trap, or done on the target directly, behave normally, and the proxy is always a separate object from its target.',
  },
] satisfies Exercise[];
