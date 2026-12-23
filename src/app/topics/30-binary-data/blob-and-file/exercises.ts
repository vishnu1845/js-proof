import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'sniff-type',
    kind: 'write',
    title: 'What kind of file is it?',
    level: 'medium',
    prompt:
      "Write `fileType(blob)`. Look at the first bytes: `89 50 4E 47` is `'png'`, `FF D8 FF` is `'jpeg'`, `25 50 44 46` is `'pdf'`, everything else is `'unknown'`. Read only the bytes you need.",
    starter: `async function fileType(blob) {
  return blob.type.split('/')[1];
}
`,
    solution: `const SIGNATURES = {
  png: [0x89, 0x50, 0x4e, 0x47],
  jpeg: [0xff, 0xd8, 0xff],
  pdf: [0x25, 0x50, 0x44, 0x46],
};

async function fileType(blob) {
  const start = new Uint8Array(await blob.slice(0, 4).arrayBuffer());
  for (const [type, signature] of Object.entries(SIGNATURES)) {
    if (signature.every((byte, i) => start[i] === byte)) return type;
  }
  return 'unknown';
}
`,
    tests: `const make = (bytes, type = '') => new Blob([new Uint8Array(bytes)], { type });
test('knows the types', async () => {
  expect(await fileType(make([0x89, 0x50, 0x4e, 0x47, 1, 2]))).toBe('png');
  expect(await fileType(make([0xff, 0xd8, 0xff, 0xe0]))).toBe('jpeg');
  expect(await fileType(new Blob(['%PDF-1.7']))).toBe('pdf');
});
test('does not believe the label', async () => {
  expect(await fileType(make([1, 2, 3, 4], 'image/png'))).toBe('unknown');
  expect(await fileType(make([], 'image/png'))).toBe('unknown');
});
test('reads only the start', async () => {
  const blob = make([0xff, 0xd8, 0xff, 0]);
  const parts = [];
  const slice = blob.slice.bind(blob);
  blob.slice = (from, to) => { parts.push(to - from); return slice(from, to); };
  await fileType(blob);
  expect(parts.length > 0 && Math.max(...parts) < 17).toBe(true);
});`,
    hints: [
      '`blob.slice(0, 4)` and then `arrayBuffer()`.',
      'Compare with `every`: each byte of the signature must fit.',
    ],
    explanation:
      'These first bytes are called "magic numbers". Upload checks on servers work the same way, because names and types can be faked.',
  },
] satisfies Exercise[];
