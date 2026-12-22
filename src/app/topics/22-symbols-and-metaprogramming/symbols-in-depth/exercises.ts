import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'symbol-puzzle',
    kind: 'predict',
    title: 'Unique, shared and hidden',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log? (A caught error logs its name.)',
    starter: `const a = Symbol('wall');
const b = Symbol('wall');
const c = Symbol.for('wall');
const d = Symbol.for('wall');

const city = { [a]: 'Maria', [c]: 'Rose', name: 'Shiganshina' };
const copy = { ...city };

console.log(a === b, c === d, a.description === b.description);
console.log(Object.keys(copy), copy[c], Reflect.ownKeys(copy).length);
console.log(Symbol.keyFor(a), Symbol.keyFor(c));

try {
  console.log('Wall ' + a);
} catch (error) {
  console.log(error.name);
}`,
    solution: `// Symbol() is always new; Symbol.for returns the shared registry symbol.
// Spread copies symbol keys too, but Object.keys only lists strings: name. ownKeys: name + 2 symbols.
// keyFor only knows registered symbols. Implicit string conversion of a symbol throws.`,
    output: ['false true true', "['name'] Rose 3", 'undefined wall', 'TypeError'],
    hints: [
      '`Symbol.for` looks up a global registry; `Symbol()` doesn\u2019t.',
      'Spread copies own enumerable symbol keys; `Object.keys` never lists them.',
    ],
    explanation:
      'Plain symbols are unique regardless of description, while registered ones are shared by key. Symbol keys travel with spread but stay out of `Object.keys`, and a symbol refuses to be turned into a string with `+`.',
  },
  {
    id: 'create-enum',
    kind: 'write',
    title: 'An enum made of symbols',
    level: 'medium',
    prompt:
      "Write `createEnum(...names)` returning a **frozen** object where each name maps to a **unique symbol** whose description is the name: `createEnum('TITAN', 'HUMAN')`. Also write `nameOf(value)` that returns the symbol\u2019s description, or `null` if `value` isn\u2019t a symbol. Two enums created with the same names must not share symbols.",
    starter: `function createEnum(...names) {
  const result = {};
  for (const name of names) result[name] = name;
  return result;
}

function nameOf(value) {
  return value;
}
`,
    solution: `function createEnum(...names) {
  const result = {};
  for (const name of names) result[name] = Symbol(name); // unique, labelled
  return Object.freeze(result);
}

function nameOf(value) {
  return typeof value === 'symbol' ? value.description : null;
}
`,
    tests: `const Side = createEnum('TITAN', 'HUMAN');
test('values are unique symbols', () => {
  expect(typeof Side.TITAN).toBe('symbol');
  expect(Side.TITAN === Side.HUMAN).toBe(false);
  expect(Side.TITAN === Symbol('TITAN')).toBe(false);
});
test('separate enums never collide', () => {
  const Other = createEnum('TITAN');
  expect(Other.TITAN === Side.TITAN).toBe(false);
});
test('nameOf', () => {
  expect(nameOf(Side.HUMAN)).toBe('HUMAN');
  expect(nameOf('HUMAN')).toBeNull();
});
test('frozen', () => {
  expect(Object.isFrozen(Side)).toBe(true);
  expect(Object.keys(Side)).toEqual(['TITAN', 'HUMAN']);
});`,
    hints: [
      '`Symbol(name)` creates a new symbol labelled with the name.',
      "Read the label with `.description`; check the type with `typeof value === 'symbol'`.",
    ],
    explanation:
      "With strings, `'TITAN'` from anywhere would match; with symbols, only the exact value from this enum does, so typos and look-alikes can\u2019t sneak in. Freezing stops anyone from swapping a value later.",
  },
] satisfies Exercise[];
