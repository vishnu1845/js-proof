import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'brightness',
    kind: 'write',
    title: 'Make an image brighter',
    level: 'easy',
    prompt:
      'Pixels are stored as red, green, blue, alpha (0–255), one after the other. Write `brighten(pixels, amount)` for a `Uint8ClampedArray`. Return a **new** array where red, green and blue are higher by `amount`. Alpha stays the same.',
    starter: `function brighten(pixels, amount) {
  return pixels.map((value) => value + amount);
}
`,
    solution: `function brighten(pixels, amount) {
  return pixels.map((value, i) => (i % 4 === 3 ? value : value + amount));
}
`,
    tests: `const pixels = new Uint8ClampedArray([10, 20, 30, 128, 250, 0, 0, 200]);
test('colors are brighter, alpha stays', () => {
  expect([...brighten(pixels, 10)]).toEqual([20, 30, 40, 128, 255, 10, 10, 200]);
});
test('returns a new array of the same type', () => {
  const result = brighten(pixels, 10);
  expect(result).toBeInstanceOf(Uint8ClampedArray);
  expect(pixels[0]).toBe(10);
});`,
    hints: ['Every fourth value is alpha: index 3, 7, 11, …', '`i % 4 === 3`'],
    explanation:
      "That's how image filters work on a canvas. The clamped type stops at 255 for you, so no `Math.min` is needed.",
  },
] satisfies Exercise[];
