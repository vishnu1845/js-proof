## Remember

JavaScript gets a new version **every year**. The features I use most are `?.`, `??`, `toSorted` and `Object.groupBy`.

## Answer

It comes out every June. `?.` and `??` are from ES2020, `at` from ES2022, `toSorted` and the other copying methods from ES2023, `Object.groupBy` and `Promise.withResolvers` from ES2024, and Set methods and iterator helpers from ES2025. Before I use something new, I check browser support on MDN or Baseline.

## Add this

- A proposal goes through stages at TC39. Stage 4 means finished, and it goes into the next yearly version.
- A polyfill adds a missing function. A transpiler like Babel rewrites new syntax. You can't polyfill syntax.

## Proof

```js run
const heroes = [
  { name: 'Goku', team: 'Z' },
  { name: 'Naruto', team: '7' },
  { name: 'Vegeta', team: 'Z' },
];
const teams = Object.groupBy(heroes, ({ team }) => team);
console.log(teams.Z.map(({ name }) => name));

const mine = new Set(['js', 'css', 'html']);
const wanted = new Set(['js', 'html', 'sql']);
console.log([...mine.intersection(wanted)], [...wanted.difference(mine)]);
console.log([3, 1, 2].toSorted().at(-1));
```

```output
['Goku', 'Vegeta']
['js', 'html'] ['sql']
3
```

## Trap

Listing features without a use. Pick two and say what they replaced: "`toSorted`, because `sort` changed my state by accident."

## Follow-ups

### How do you stay up to date?

Name a real habit: the TC39 list of finished proposals, MDN, the web.dev Baseline posts.

### Would you use a brand new feature in production?

If all browsers we support have it, yes. If not, with a polyfill or a build step, or I wait.
