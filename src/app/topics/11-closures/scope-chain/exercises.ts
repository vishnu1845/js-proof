import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'three-levels',
    kind: 'predict',
    title: 'Three scopes, one name',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log? Follow the scope chain for each `console.log`.',
    starter: `const x = 'global';

function a() {
  const x = 'a';

  function b() {
    console.log(x);

    function c() {
      const x = 'c';
      console.log(x);
    }

    c();
  }

  b();
}

a();
console.log(x);`,
    solution: `// b has no x of its own: the search moves out to a and finds 'a'.
// c declares its own x: 'c' (it shadows the others).
// The last line runs in the module scope: 'global'.`,
    output: ['a', 'c', 'global'],
    hints: [
      'For each `console.log`, start in its own function and move outwards until you find an `x`.',
    ],
    explanation:
      'Lookup goes from the inside out and stops at the first match: `b` finds `a`\u2019s `x`, `c` finds its own, and the top level only knows the global one.',
  },
  {
    id: 'fix-cart-total',
    kind: 'fix',
    title: 'Fix the shadowed total',
    level: 'easy',
    prompt:
      '`addToCart(price)` should add `price` to the running `total` and return the new total. Right now it forgets everything between calls. Fix it.',
    starter: `let total = 0;

function addToCart(price) {
  let total = 0;
  total += price;
  return total;
}
`,
    solution: `let total = 0;

function addToCart(price) {
  total += price; // no new variable: this updates the outer total
  return total;
}
`,
    tests: `test('adds up across calls', () => {
  expect(addToCart(100)).toBe(100);
  expect(addToCart(50)).toBe(150);
});
test('updates the outer total', () => {
  expect(total).toBe(150);
});
test('adding 0 keeps the total', () => {
  expect(addToCart(0)).toBe(150);
});`,
    hints: [
      'There are two variables called `total`. Which one does `total += price` change?',
      'Remove the inner `let total = 0;` so the function uses the outer `total`.',
    ],
    explanation:
      'The inner `let total` shadowed the outer one and started at 0 on every call. Without it, the scope chain finds the outer `total`, so the sum survives between calls.',
  },
] satisfies Exercise[];
