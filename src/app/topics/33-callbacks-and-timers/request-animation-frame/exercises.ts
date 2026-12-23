import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'raf-puzzle',
    kind: 'predict',
    title: 'Who comes first?',
    level: 'medium',
    env: 'dom',
    prompt: 'What does this code log?',
    starter: `requestAnimationFrame(() => {
  console.log('frame');
  Promise.resolve().then(() => console.log('microtask in frame'));
  requestAnimationFrame(() => console.log('next frame'));
  console.log('end of frame');
});
Promise.resolve().then(() => console.log('microtask'));
console.log('sync');`,
    solution: `// Normal code first, then the microtask, then the frame callback.
// Inside the frame: its code, then its microtask. The new request waits for the next frame.`,
    output: ['sync', 'microtask', 'frame', 'end of frame', 'microtask in frame', 'next frame'],
    hints: [
      'Microtasks always run before the browser draws.',
      'A frame that you ask for inside a frame: same one or the next one?',
    ],
    explanation:
      'Frame callbacks run before drawing, after the microtasks. After each callback the microtasks run again, and a new request always means the next frame.',
  },
] satisfies Exercise[];
