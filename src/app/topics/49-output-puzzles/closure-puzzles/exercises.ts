import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'closure-1',
    kind: 'predict',
    title: 'The last value wins',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const functions = [];
for (var i = 0; i < 3; i++) {
  functions.push(() => i);
}
console.log(functions[0](), functions[2]());

const fixed = [];
for (let j = 0; j < 3; j++) {
  fixed.push(() => j);
}
console.log(fixed[0](), fixed[2]());`,
    solution: `// One i for all functions, but a new j for each round.`,
    output: ['3 3', '0 2'],
    hints: ['How many variables `i` are there? And how many `j`?'],
    explanation: 'After the loop, `i` is 3, and all functions look at the same `i`.',
  },
  {
    id: 'closure-2',
    kind: 'predict',
    title: 'Same function, two counters',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `function makeAdder(start) {
  let total = start;
  return (n) => (total += n);
}

const a = makeAdder(10);
const b = makeAdder(100);

console.log(a(5));
console.log(a(5));
console.log(b(1));`,
    solution: `// Each call of makeAdder creates its own total.`,
    output: ['15', '20', '101'],
    hints: ['Do `a` and `b` share `total`?'],
    explanation: '`a` remembers its own total between the calls, and `b` has another one.',
  },
  {
    id: 'closure-3',
    kind: 'predict',
    title: 'Changed after creation',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `let price = 10;
const show = () => price;
const saved = price;

price = 20;
console.log(show(), saved);

const settings = { theme: 'light' };
const getTheme = () => settings.theme;
settings.theme = 'dark';
console.log(getTheme());`,
    solution: `// show looks at the variable when it runs. saved is a copy of the number.`,
    output: ['20 10', 'dark'],
    hints: ['What does a closure keep: the value or the variable?'],
    explanation: '`saved` got the number 10 once. `show` and `getTheme` look again each time.',
  },
  {
    id: 'closure-4',
    kind: 'predict',
    title: 'Loop variable outside',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `let k;
const list = [];
for (k = 0; k < 2; k++) {
  const double = k * 2;
  list.push(() => \`\${k} \${double}\`);
}
console.log(list[0]());
console.log(list[1]());`,
    solution: `// let k outside the loop: one variable. const double inside: a new one each round.`,
    output: ['2 0', '2 2'],
    hints: ["`let` alone isn't magic. Where is it declared?"],
    explanation:
      'Only variables declared **in** the loop are new in each round. `k` is declared outside, so all functions share it.',
  },
  {
    id: 'closure-5',
    kind: 'predict',
    title: 'The shadow',
    level: 'hard',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const x = 1;

function outer() {
  const x = 2;
  return { inner, arrow: () => x };
}
function inner() {
  return x;
}

const result = outer();
console.log(result.inner());
console.log(result.arrow());`,
    solution: `// inner was written outside, so it sees the outer x. The arrow was created inside outer().`,
    output: ['1', '2'],
    hints: ['Where is each function written? Not: where is it returned or called?'],
    explanation:
      'The scope depends on the place in the code (lexical scope). `inner` never sees the variables of `outer`, although it comes out of it.',
  },
] satisfies Exercise[];
