import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'arrow-vs-regular-method',
    kind: 'predict',
    title: 'Arrow vs regular method in an object',
    level: 'hard',
    interview: true,
    prompt: 'What does this code log? (It runs as a module, so top-level `this` is `undefined`.)',
    starter: `const luffy = {
  name: 'Luffy',
  regular() {
    return this.name;
  },
  arrow: () => typeof this,
  nestedArrow() {
    const inner = () => this.name;
    return inner();
  },
  nestedRegular() {
    function inner() {
      return typeof this;
    }
    return inner();
  },
};

console.log([luffy.regular(), luffy.arrow(), luffy.nestedArrow(), luffy.nestedRegular()]);`,
    solution: `// regular: method call, this = luffy: 'Luffy'.
// arrow: written in the object literal at module top level: this = undefined: 'undefined'.
// nestedArrow: the arrow borrows nestedArrow's this, which is luffy: 'Luffy'.
// nestedRegular: inner() is a plain call in strict mode: 'undefined'.`,
    output: ["['Luffy', 'undefined', 'Luffy', 'undefined']"],
    hints: [
      'An object literal doesn\u2019t create a `this`. What is `this` around it?',
      'A regular function inside a method is called with a plain call.',
    ],
    explanation:
      'Arrows take `this` from where they\u2019re written: the top level of the module for `arrow`, and inside `nestedArrow` (where `this` is `luffy`) for `inner`. A regular inner function gets its own `this` from its plain call: `undefined`.',
  },
  {
    id: 'fix-map-callback',
    kind: 'fix',
    title: 'Fix the announcer',
    level: 'easy',
    prompt:
      "`announcer.announce(['Naruto', 'Sasuke'])` should return `['Next up: Naruto', 'Next up: Sasuke']`, but it throws. Fix it.",
    starter: `const announcer = {
  prefix: 'Next up:',
  announce(names) {
    return names.map(function (name) {
      return \`\${this.prefix} \${name}\`;
    });
  },
};
`,
    solution: `const announcer = {
  prefix: 'Next up:',
  announce(names) {
    // the arrow uses announce's this, which is announcer
    return names.map((name) => \`\${this.prefix} \${name}\`);
  },
};
`,
    tests: `test('announces every name', () => {
  expect(announcer.announce(['Naruto', 'Sasuke'])).toEqual(['Next up: Naruto', 'Next up: Sasuke']);
});
test('an empty list gives an empty list', () => {
  expect(announcer.announce([])).toEqual([]);
});
test('uses the current prefix', () => {
  const other = { prefix: 'Now:', announce: announcer.announce };
  expect(other.announce(['Kakashi'])).toEqual(['Now: Kakashi']);
});`,
    hints: [
      '`map` calls the regular function as a plain call, so `this` is `undefined`.',
      'An arrow function would use `announce`\u2019s `this` instead.',
    ],
    explanation:
      'The regular callback got its own `this` (`undefined`) from `map`. As an arrow it has none, so `this` is the one of `announce`: whatever object `announce` was called on.',
  },
] satisfies Exercise[];
