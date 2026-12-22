import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'loose-vs-strict',
    kind: 'predict',
    title: 'Sloppy vs strict in one script',
    level: 'medium',
    interview: true,
    mode: 'script',
    prompt:
      'This runs as a classic script (sloppy mode unless a function opts in). What does it log? (A caught error logs its name.)',
    starter: `var village = 'Leaf';

function loose() {
  return this.village;
}

function strict() {
  'use strict';
  return this === undefined;
}

function alsoStrict() {
  'use strict';
  return this.village;
}

console.log(loose());
console.log(strict());
try {
  console.log(alsoStrict());
} catch (error) {
  console.log(error.name);
}`,
    solution: `// loose(): sloppy, this = the global object, which has the var village.
// strict(): this = undefined, so true.
// alsoStrict(): reading .village of undefined throws a TypeError.`,
    output: ['Leaf', 'true', 'TypeError'],
    hints: [
      'In a classic script, a top-level `var` becomes a property of the global object.',
      "`'use strict'` at the top of a function makes only that function strict.",
    ],
    explanation:
      'A plain call uses default binding. In the sloppy function, `this` is the global object, where `var village` lives. The strict functions get `undefined`, and reading a property of `undefined` throws.',
  },
  {
    id: 'misplaced-use-strict',
    kind: 'predict',
    title: 'A "use strict" in the wrong place',
    level: 'hard',
    mode: 'script',
    prompt: 'This runs as a classic script. What does it log?',
    starter: `function check() {
  const rank = 'Jonin';
  'use strict';
  return this === undefined;
}

console.log(check());`,
    solution: `// 'use strict' only counts as the first statement of the function.
// Here it comes after another statement, so it's just a string: the function stays sloppy.
// Sloppy default binding: this = the global object, not undefined.`,
    output: ['false'],
    hints: ['A directive must be the **first** statement of a script or function.'],
    explanation:
      "The string `'use strict'` is only a directive when it\u2019s first. After `const rank`, it does nothing, so `check` is sloppy and its plain call gets the global object as `this`.",
  },
] satisfies Exercise[];
