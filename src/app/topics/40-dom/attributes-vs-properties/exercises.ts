import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'props-puzzle',
    kind: 'predict',
    title: 'Text or value?',
    level: 'medium',
    interview: true,
    env: 'dom',
    prompt: 'What does this code log?',
    starter: `document.body.innerHTML = '<input type="checkbox" checked>';
const box = document.querySelector('input');

box.checked = false;
console.log(box.checked, box.hasAttribute('checked'));

box.setAttribute('data-level', 5);
console.log(typeof box.getAttribute('data-level'));
console.log(box.getAttribute('nothing'), box.nothing);`,
    solution: `// checked: the property is the current state, the attribute only the start.
// Attributes are always text. Missing: null (attribute), undefined (property).`,
    output: ['false true', 'string', 'null undefined'],
    hints: ['Does unchecking the box change the HTML?', 'Which type do attributes have?'],
    explanation:
      'The box is off now, but the attribute still says how it started. And remember the two kinds of "nothing": `null` for attributes, `undefined` for properties.',
  },
] satisfies Exercise[];
