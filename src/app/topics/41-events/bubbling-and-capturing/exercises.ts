import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'phase-order',
    kind: 'predict',
    title: 'Capture or bubble?',
    level: 'medium',
    interview: true,
    env: 'dom',
    prompt: 'What does this code log?',
    starter: `document.body.innerHTML = '<ul><li><b>Zoro</b></li></ul>';
const log = (name) => () => console.log(name);
const [ul, li, b] = ['ul', 'li', 'b'].map((tag) => document.querySelector(tag));

ul.addEventListener('click', log('ul'));
ul.addEventListener('click', log('ul capture'), true);
li.addEventListener('click', log('li'));
li.addEventListener('click', log('li capture'), true);
b.addEventListener('click', log('b'));

b.click();`,
    solution: `// Down first, with the capture listeners: ul, li. Then the target, then up: li, ul.`,
    output: ['ul capture', 'li capture', 'b', 'li', 'ul'],
    hints: [
      '`true` as the third argument means capture.',
      'On the way down the outer element comes first, on the way up the inner one.',
    ],
    explanation:
      'Down through the parents (capture), the element itself, and back up (bubble). The order in which you added the listeners matters only on the same element and in the same phase.',
  },
] satisfies Exercise[];
