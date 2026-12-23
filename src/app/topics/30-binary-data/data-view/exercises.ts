import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'read-header',
    kind: 'write',
    title: 'Read a file header',
    level: 'medium',
    prompt:
      'A game saves its state in 7 bytes: version (`Uint8`), score (`Uint32`, big-endian), level (`Uint16`, **little**-endian). Write `readSave(buffer)`, which returns `{ version, score, level }`. Throw an `Error` if the buffer is too short.',
    starter: `function readSave(buffer) {
  const bytes = new Uint8Array(buffer);
  return { version: bytes[0], score: bytes[1], level: bytes[5] };
}
`,
    solution: `function readSave(buffer) {
  if (buffer.byteLength < 7) throw new Error('The file is too short');
  const view = new DataView(buffer);
  return {
    version: view.getUint8(0),
    score: view.getUint32(1),
    level: view.getUint16(5, true),
  };
}
`,
    tests: `const save = (...bytes) => new Uint8Array(bytes).buffer;
test('reads all three', () => {
  expect(readSave(save(2, 0, 0, 1, 0, 5, 0))).toEqual({ version: 2, score: 256, level: 5 });
});
test('big numbers', () => {
  expect(readSave(save(1, 0, 1, 226, 64, 44, 1))).toEqual({ version: 1, score: 123456, level: 300 });
});
test('too short', () => {
  expect(() => readSave(save(1, 2))).toThrow(Error);
});`,
    hints: [
      '`Uint32` takes 4 bytes, so the level starts at 1 + 4 = 5.',
      'The second argument of `getUint16` is `true` for little-endian.',
    ],
    explanation:
      'You go through the bytes in the order of the description: position, type, byte order. Every parser for a binary format works like this.',
  },
] satisfies Exercise[];
