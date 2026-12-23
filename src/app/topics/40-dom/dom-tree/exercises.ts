import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'nodes-puzzle',
    kind: 'predict',
    title: 'Nodes and elements',
    level: 'easy',
    interview: true,
    env: 'dom',
    prompt: 'What does this code log?',
    starter: `document.body.innerHTML = '<ul> <li>A</li> <li>B</li> </ul>';
const ul = document.querySelector('ul');

console.log(ul.children.length);
console.log(ul.childNodes.length);
console.log(ul.firstChild.nodeName);
console.log(ul.firstElementChild.textContent);`,
    solution: `// The spaces between the tags are text nodes, too: space, li, space, li, space.`,
    output: ['2', '5', '#text', 'A'],
    hints: ['There are spaces between the tags. What are they in the tree?'],
    explanation:
      'Spaces and line breaks between tags become text nodes. That\'s why you nearly always want the versions with "Element": `children`, `firstElementChild`, `nextElementSibling`.',
  },
] satisfies Exercise[];
