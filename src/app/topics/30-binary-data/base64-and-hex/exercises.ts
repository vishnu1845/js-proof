import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'to-hex',
    kind: 'polyfill',
    title: 'Write toHex and fromHex',
    level: 'easy',
    interview: true,
    prompt:
      'Write `toHex(bytes)` and `fromHex(text)` without the built-in methods. `fromHex` throws a `SyntaxError` for texts with an odd length or with signs that aren’t hex.',
    starter: `function toHex(bytes) {
  return [...bytes].map((byte) => byte.toString(16)).join('');
}

function fromHex(text) {
  return new Uint8Array(text.length / 2);
}
`,
    solution: `function toHex(bytes) {
  return [...bytes].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

function fromHex(text) {
  if (text.length % 2 !== 0 || /[^0-9a-f]/i.test(text)) throw new SyntaxError('Not hex');
  const pairs = text.match(/../g) ?? [];
  return new Uint8Array(pairs.map((pair) => parseInt(pair, 16)));
}
`,
    tests: `test('toHex always writes two signs', () => {
  expect(toHex(new Uint8Array([0, 10, 255]))).toBe('000aff');
  expect(toHex(new Uint8Array())).toBe('');
});
test('fromHex', () => {
  expect([...fromHex('000aFF')]).toEqual([0, 10, 255]);
  expect([...fromHex('')]).toEqual([]);
});
test('bad texts', () => {
  expect(() => fromHex('abc')).toThrow(SyntaxError);
  expect(() => fromHex('zz')).toThrow(SyntaxError);
});`,
    hints: [
      "`toString(16)` of 10 is `'a'`, only one sign. You need `'0a'`.",
      '`text.match(/../g)` cuts a text into pairs.',
    ],
    explanation:
      "The missing zero is the classic bug here: `[1, 0]` and `[16]` would look the same. `padStart(2, '0')` fixes it.",
  },
] satisfies Exercise[];
