import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'prevent-puzzle',
    kind: 'predict',
    title: 'Which one stops what?',
    level: 'easy',
    interview: true,
    env: 'dom',
    prompt: 'What does this code log?',
    starter: `document.body.innerHTML = '<div><input type="checkbox" id="a"><input type="checkbox" id="b"></div>';
const [a, b] = document.querySelectorAll('input');

document.querySelector('div').addEventListener('click', (event) => console.log('div:', event.target.id));
a.addEventListener('click', (event) => event.preventDefault());
b.addEventListener('click', (event) => event.stopPropagation());

a.click();
b.click();
console.log(a.checked, b.checked);`,
    solution: `// a: the div hears the click, but the browser doesn't check the box.
// b: the div hears nothing, but the box is checked.`,
    output: ['div: a', 'false true'],
    hints: ['Which method talks to the browser, and which one to the parents?'],
    explanation:
      '`preventDefault` cancels the check mark but not the bubbling. `stopPropagation` cancels the bubbling but not the check mark.',
  },
] satisfies Exercise[];
