import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'lookups-after-changes',
    kind: 'predict',
    title: 'Prototype chain lookups after changes',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const base = { power: 1 };
const mid = Object.create(base);
const top = Object.create(mid);

console.log(top.power);

mid.power = 2;
console.log(top.power);

delete mid.power;
console.log(top.power);

base.power = 3;
console.log(top.power);

top.power = 4;
console.log(base.power, mid.power, top.power);`,
    solution: `// 1: found on base.  2: mid now has its own power, found first.
// 1: deleted from mid, back to base.  3: base changed.
// top.power = 4 creates an own property on top: base and mid still read 3.`,
    output: ['1', '2', '1', '3', '3 3 4'],
    hints: [
      'Lookup stops at the first object in the chain that has the property.',
      'Assigning `top.power` creates a property on `top` only.',
    ],
    explanation:
      'Each read walks `top → mid → base` and stops at the first match. Writes and deletes affect only the object you name, so the last line shows three different lookups: `base` and `mid` reach `base.power`, `top` has its own.',
  },
  {
    id: 'proto-chain-list',
    kind: 'write',
    title: 'List an object\u2019s prototype chain',
    level: 'medium',
    prompt:
      'Write `protoChain(obj)` that returns an array of all the prototypes above `obj`, nearest first, stopping before `null`. For an array, that\u2019s `[Array.prototype, Object.prototype]`.',
    starter: `function protoChain(obj) {
  const chain = [];
  return chain;
}
`,
    solution: `function protoChain(obj) {
  const chain = [];
  let proto = Object.getPrototypeOf(obj);
  while (proto !== null) {
    chain.push(proto);
    proto = Object.getPrototypeOf(proto);
  }
  return chain;
}
`,
    tests: `test('an array', () => {
  const chain = protoChain([]);
  expect(chain).toHaveLength(2);
  expect(chain[0]).toBe(Array.prototype);
  expect(chain[1]).toBe(Object.prototype);
});
test('a plain object', () => {
  const chain = protoChain({});
  expect(chain).toHaveLength(1);
  expect(chain[0]).toBe(Object.prototype);
});
test('a custom chain', () => {
  const base = {};
  const mid = Object.create(base);
  const chain = protoChain(Object.create(mid));
  expect(chain).toHaveLength(3);
  expect(chain[0]).toBe(mid);
  expect(chain[1]).toBe(base);
});
test('an object with no prototype', () => {
  expect(protoChain(Object.create(null))).toEqual([]);
});`,
    hints: [
      'Start with `Object.getPrototypeOf(obj)`.',
      'Loop while the prototype isn\u2019t `null`: push it, then move one step up.',
    ],
    explanation:
      'This is the same walk the engine does on every property lookup: follow `[[Prototype]]` until `null`. Most chains end at `Object.prototype`; an `Object.create(null)` object has an empty chain.',
  },
] satisfies Exercise[];
