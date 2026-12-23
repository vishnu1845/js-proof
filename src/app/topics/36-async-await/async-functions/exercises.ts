import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-is-admin',
    kind: 'fix',
    title: 'Everybody is an admin',
    level: 'easy',
    interview: true,
    prompt:
      '`canDelete(user)` should give `true` only for admins. It gives `true` for everybody. Fix it, without changing `isAdmin`.',
    starter: `async function isAdmin(user) {
  return user.role === 'admin';
}

async function canDelete(user) {
  if (isAdmin(user)) return true;
  return false;
}
`,
    solution: `async function isAdmin(user) {
  return user.role === 'admin';
}

async function canDelete(user) {
  return await isAdmin(user);
}
`,
    tests: `test('admins can delete', async () => {
  expect(await canDelete({ role: 'admin' })).toBe(true);
});
test('others can not', async () => {
  expect(await canDelete({ role: 'guest' })).toBe(false);
});`,
    hints: [
      'What does `isAdmin(user)` return: `true`/`false`, or something else?',
      'Is a promise truthy or falsy?',
    ],
    explanation:
      '`isAdmin` returns a promise, and every object is truthy. With `await` you test the value inside. This bug is dangerous, because nothing crashes.',
  },
  {
    id: 'async-order',
    kind: 'predict',
    title: 'Which line comes first?',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `async function first() {
  console.log('A');
  await null;
  console.log('B');
}

console.log('C');
first();
console.log('D');`,
    solution: `// C runs, then first() starts at once and prints A.
// At await the function pauses and D runs. B comes after the normal code.`,
    output: ['C', 'A', 'D', 'B'],
    hints: [
      'An async function starts like a normal function.',
      'What happens with the rest of the function at `await`?',
    ],
    explanation:
      'Up to the first `await`, an async function is normal code. The part after it is a microtask, so it waits until the current code is finished.',
  },
] satisfies Exercise[];
