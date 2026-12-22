import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-object-return',
    kind: 'fix',
    title: 'Fix the arrow that returns undefined',
    level: 'easy',
    interview: true,
    prompt:
      '`toNinja(name)` should return `{ name }`, but returns `undefined`. Fix the arrow function.',
    starter: `const toNinja = (name) => { name };
`,
    solution: `const toNinja = (name) => ({ name }); // ( ) makes it an object, not a block
`,
    tests: `test('returns an object with the name', () => {
  expect(toNinja('Rock Lee')).toEqual({ name: 'Rock Lee' });
});
test('works inside map', () => {
  expect(['Neji', 'Tenten'].map(toNinja)).toEqual([{ name: 'Neji' }, { name: 'Tenten' }]);
});`,
    hints: [
      'After `=>`, a `{` starts a function body, not an object. How do you make it an expression?',
    ],
    explanation:
      'Without parentheses, `{ name }` is a block containing the expression statement `name`, and the function returns nothing. Wrapping the object in `( )` turns it into an expression, which the arrow returns.',
  },
  {
    id: 'arrow-forms',
    kind: 'predict',
    title: 'Arrow function forms',
    level: 'medium',
    prompt: 'What does this code log? (A caught error logs its name.)',
    starter: `const a = (x) => x * 2;
const b = (x) => {
  x * 2;
};
const c = () => ({ ok: true });
const d = () => {
  ok: true;
};

console.log([a(5), b(5), c(), d()]);

const Make = () => {};
try {
  new Make();
} catch (error) {
  console.log(error.name);
}
console.log(typeof Make.prototype);`,
    solution: `// a returns its expression. b has a block with no return: undefined.
// c returns the object. d's braces are a block with the label 'ok': undefined.
// Arrows can't be constructors (TypeError) and have no prototype property.`,
    output: ['[10, undefined, {ok: true}, undefined]', 'TypeError', 'undefined'],
    hints: [
      'Braces after `=>` make a block body, which needs `return`.',
      '`ok: true;` inside a block is a label, not a property.',
    ],
    explanation:
      'Only expression bodies return automatically. `{ ok: true }` without parentheses is a block with a labelled statement. Arrows have no `prototype` and can\u2019t be called with `new`.',
  },
] satisfies Exercise[];
