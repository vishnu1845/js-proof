import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-toggle-handler',
    kind: 'fix',
    title: 'Fix the toggle button',
    level: 'medium',
    interview: true,
    env: 'dom',
    prompt:
      '`Toggle` should flip `this.on` each time its button is clicked, and `stop()` should remove the listener. Clicking throws instead of toggling. Fix it with `bind`, keeping one reference so `stop()` works.',
    starter: `class Toggle {
  constructor(button) {
    this.on = false;
    this.button = button;
    button.addEventListener('click', this.flip);
  }

  flip() {
    this.on = !this.on;
  }

  stop() {
    this.button.removeEventListener('click', this.flip.bind(this));
  }
}
`,
    solution: `class Toggle {
  constructor(button) {
    this.on = false;
    this.button = button;
    this.flip = this.flip.bind(this); // one bound copy, stored on the instance
    button.addEventListener('click', this.flip);
  }

  flip() {
    this.on = !this.on;
  }

  stop() {
    this.button.removeEventListener('click', this.flip); // the same function that was added
  }
}
`,
    tests: `test('clicking toggles', () => {
  const button = document.createElement('button');
  const toggle = new Toggle(button);
  button.click();
  expect(toggle.on).toBe(true);
  button.click();
  expect(toggle.on).toBe(false);
});
test('stop removes the listener', () => {
  const button = document.createElement('button');
  const toggle = new Toggle(button);
  toggle.stop();
  button.click();
  expect(toggle.on).toBe(false);
});`,
    hints: [
      'A regular-function listener gets the button as `this`, not the `Toggle`.',
      'Bind once in the constructor: `this.flip = this.flip.bind(this)`, and use that same function in both places.',
    ],
    explanation:
      'Passing `this.flip` loses the instance: the browser calls it with the button as `this`. Binding once and storing the result gives a single function that has the right `this` and that `removeEventListener` can recognise.',
  },
  {
    id: 'bound-function-puzzle',
    kind: 'predict',
    title: 'Bound functions up close',
    level: 'hard',
    prompt: 'What does this code log?',
    starter: `function intro(greeting, punctuation) {
  return \`\${greeting}, I am \${this.name}\${punctuation}\`;
}

const asNaruto = intro.bind({ name: 'Naruto' });
const hey = intro.bind({ name: 'Sasuke' }, 'Hey');

console.log(asNaruto('Hello', '!'));
console.log(hey('.'), hey.call({ name: 'Sakura' }, '?'));
console.log([asNaruto === intro.bind({ name: 'Naruto' }), hey.length, hey.name]);`,
    solution: `// asNaruto fixes this; hey also fixes the first argument.
// call can't change a bound this.
// Every bind creates a new function. hey.length is 2 - 1 = 1; its name is 'bound intro'.`,
    output: [
      'Hello, I am Naruto!',
      'Hey, I am Sasuke. Hey, I am Sasuke?',
      "[false, 1, 'bound intro']",
    ],
    hints: [
      'Preset arguments come before the new ones.',
      'Two `bind` calls never return the same function.',
    ],
    explanation:
      'A bound function keeps its `this` and preset arguments no matter how it\u2019s called. Each `bind` returns a brand-new function, whose `length` counts only the arguments still missing.',
  },
] satisfies Exercise[];
