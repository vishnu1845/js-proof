import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-tdz',
    kind: 'fix',
    title: 'Fix the TDZ error',
    level: 'easy',
    interview: true,
    prompt:
      '`describeNinja(name)` should return `"<name> of the <village> village"`. It throws a `ReferenceError` instead. Fix the order, without changing what it returns.',
    starter: `function describeNinja(name) {
  const text = \`\${name} of the \${village} village\`;
  const village = 'Hidden Leaf';
  return text;
}
`,
    solution: `function describeNinja(name) {
  const village = 'Hidden Leaf'; // declared before it is used
  const text = \`\${name} of the \${village} village\`;
  return text;
}
`,
    tests: `test('describes Naruto', () => {
  expect(describeNinja('Naruto')).toBe('Naruto of the Hidden Leaf village');
});
test('describes Kakashi', () => {
  expect(describeNinja('Kakashi')).toBe('Kakashi of the Hidden Leaf village');
});`,
    hints: ['Which variable is used before its `const` line runs?', 'Swap the two `const` lines.'],
    explanation:
      '`village` was read on the line before its declaration, while still in the temporal dead zone, so it threw a `ReferenceError`. Declaring it first fixes it.',
  },
  {
    id: 'tdz-timing',
    kind: 'predict',
    title: 'Written above, called below',
    level: 'medium',
    prompt: 'What does this code log? (A caught error logs its name.)',
    starter: `function getPower() {
  return power;
}

try {
  console.log(getPower());
} catch (error) {
  console.log(error.name);
}

const power = 9001;
console.log(getPower());`,
    solution: `// The first call runs before const power's line: TDZ, ReferenceError.
// The second call runs after it: 9001.`,
    output: ['ReferenceError', '9001'],
    hints: ['What matters is **when** `getPower` runs compared with the `const` line.'],
    explanation:
      'The TDZ is about time. The same function throws when called before `power` is initialised and works once the declaration has run.',
  },
] satisfies Exercise[];
