import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'layout-thrashing',
    kind: 'fix',
    title: 'Read first, then write',
    level: 'medium',
    interview: true,
    env: 'dom',
    prompt:
      '`sameHeight(boxes)` makes all boxes as high as the highest one. It works, but it forces a layout for every box. The test counts how often a read comes after a write. Change it so that this never happens.',
    starter: `function sameHeight(boxes) {
  let max = 0;
  for (const box of boxes) {
    box.style.height = 'auto';
    max = Math.max(max, box.offsetHeight);
  }
  for (const box of boxes) {
    box.style.height = \`\${max}px\`;
  }
}
`,
    solution: `function sameHeight(boxes) {
  const max = Math.max(0, ...boxes.map((box) => box.offsetHeight));
  for (const box of boxes) {
    box.style.height = \`\${max}px\`;
  }
}
`,
    tests: `function makeBoxes(...heights) {
  const state = { dirty: false, forced: 0 };
  const boxes = heights.map((natural) => {
    let height = 'auto';
    return {
      style: { get height() { return height; }, set height(value) { height = value; state.dirty = true; } },
      get offsetHeight() {
        if (state.dirty) { state.forced++; state.dirty = false; }
        return height === 'auto' ? natural : parseFloat(height);
      },
    };
  });
  return { boxes, state };
}
test('all are as high as the highest', () => {
  const { boxes } = makeBoxes(20, 80, 50);
  sameHeight(boxes);
  expect(boxes.map((box) => box.style.height)).toEqual(['80px', '80px', '80px']);
});
test('no read after a write', () => {
  const { boxes, state } = makeBoxes(20, 80, 50, 10);
  sameHeight(boxes);
  expect(state.forced).toBe(0);
});
test('no boxes', () => {
  sameHeight([]);
});`,
    hints: [
      'Which line reads? Which line writes?',
      'Read all heights in a first step, without changing anything.',
    ],
    explanation:
      "Two clean steps: read everything, then write everything. In real pages you often don't need this at all: CSS grid makes equal heights without JavaScript.",
  },
] satisfies Exercise[];
