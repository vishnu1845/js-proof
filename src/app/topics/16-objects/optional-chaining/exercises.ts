import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-profile-crash',
    kind: 'fix',
    title: 'Fix the profile that crashes',
    level: 'easy',
    interview: true,
    prompt:
      "`describe(user)` crashes for users without `profile`, without `profile.social`, or without an `onView` callback. Fix it with optional chaining and `??`: missing city is `'unknown city'`, missing handle is `'no handle'`, and a missing callback is simply skipped.",
    starter: `function describe(user) {
  user.onView();
  const city = user.profile.city;
  const handle = user.profile.social.handle;
  return \`\${user.name} from \${city} (\${handle})\`;
}
`,
    solution: `function describe(user) {
  user.onView?.(); // call only if it exists
  const city = user.profile?.city ?? 'unknown city';
  const handle = user.profile?.social?.handle ?? 'no handle';
  return \`\${user.name} from \${city} (\${handle})\`;
}
`,
    tests: `test('a full user', () => {
  let viewed = false;
  const user = {
    name: 'Ino',
    profile: { city: 'Leaf', social: { handle: '@ino' } },
    onView: () => {
      viewed = true;
    },
  };
  expect(describe(user)).toBe('Ino from Leaf (@ino)');
  expect(viewed).toBe(true);
});
test('no profile and no callback', () => {
  expect(describe({ name: 'Choji' })).toBe('Choji from unknown city (no handle)');
});
test('profile without social', () => {
  expect(describe({ name: 'Shikamaru', profile: { city: 'Leaf' } })).toBe('Shikamaru from Leaf (no handle)');
});`,
    hints: [
      'Use `?.` before each part that may be missing: `user.profile?.social?.handle`.',
      'Call an optional function with `user.onView?.()`.',
      "Add `?? 'fallback'` for the defaults.",
    ],
    explanation:
      'Each `?.` stops the chain when the part before it is missing, and `??` turns the resulting `undefined` into a readable default. `?.()` skips the call when there\u2019s no callback.',
  },
  {
    id: 'optional-chain-puzzle',
    kind: 'predict',
    title: 'Where does ?. stop?',
    level: 'hard',
    prompt: 'What does this code log? (A caught error logs its name.)',
    starter: `const data = { count: 0, list: null, name: 'Akamaru', getName: null };

console.log([data.count?.toFixed(1), data.list?.length, data.list?.[0].id]);
console.log([data.missing?.deep.deeper.deepest, data.getName?.()]);

try {
  console.log(data.name?.bark());
} catch (error) {
  console.log(error.name);
}`,
    solution: `// 0 isn't nullish, so toFixed runs: '0.0'. list is null: both stop at undefined.
// missing is undefined: the whole rest of the chain is skipped. getName is null: no call.
// name is a string, so ?. continues; bark isn't a function: TypeError.`,
    output: ["['0.0', undefined, undefined]", '[undefined, undefined]', 'TypeError'],
    hints: [
      '`?.` only stops for `null` and `undefined`, not for `0`.',
      'It checks the value right before it, not whether the next step will work.',
    ],
    explanation:
      'Optional chaining short-circuits only on nullish values, and then skips everything after it. A real value continues normally, so calling a missing method on a string still throws.',
  },
] satisfies Exercise[];
