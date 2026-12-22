## Definition

**Imperative** code says **how** to do something, step by step: create a variable, loop, check, push, return. **Declarative** code says **what** you want, and leaves the steps to well-known building blocks: `filter` the active users, `map` them to names, `join` with commas. Both produce the same result; declarative code usually reads closer to the intent.

## Example

```js run
const ninjas = [
  { name: 'Naruto', village: 'Leaf', missions: 120 },
  { name: 'Gaara', village: 'Sand', missions: 98 },
  { name: 'Sakura', village: 'Leaf', missions: 87 },
  { name: 'Lee', village: 'Leaf', missions: 140 },
];

// imperative: how
const result1 = [];
for (let i = 0; i < ninjas.length; i++) {
  if (ninjas[i].village === 'Leaf' && ninjas[i].missions >= 100) {
    result1.push(ninjas[i].name.toUpperCase());
  }
}

// declarative: what
const result2 = ninjas
  .filter((n) => n.village === 'Leaf' && n.missions >= 100)
  .map((n) => n.name.toUpperCase());

console.log(result1, result2);
```

```output
['NARUTO', 'LEE'] ['NARUTO', 'LEE']
```

## How it works

The declarative version has no index variable, no manual `push`, no temporary array, and each line names its purpose. Fewer moving parts mean fewer off-by-one errors and accidental mutations.

Declarative style is everywhere: HTML describes what the page contains, SQL describes what data you want, CSS describes how things should look, and Angular templates (`@for`, `@if`) describe the UI for a given state. The engine underneath is imperative; you just don't write that part.

Newer built-ins make more tasks declarative. `Object.groupBy` (ES2024) replaces a typical `reduce`:

```js run
const ninjas = [
  { name: 'Naruto', village: 'Leaf' },
  { name: 'Gaara', village: 'Sand' },
  { name: 'Lee', village: 'Leaf' },
];

const byVillage = Object.groupBy(ninjas, (n) => n.village);
console.log(
  Object.keys(byVillage),
  byVillage.Leaf.map((n) => n.name),
);
```

```output
['Leaf', 'Sand'] ['Naruto', 'Lee']
```

**It's not all-or-nothing:**

- A clear `for...of` loop beats a clever, unreadable `reduce`.
- Chained `filter`/`map` passes over the data several times; for very large arrays or hot paths, one loop can be faster. Measure before optimising.
- Imperative code is natural for step-by-step processes with early exits and complex state.

Aim for code that states intent first, and drop to imperative details where they make things clearer or faster.

## Key points

- **Imperative: how, step by step. Declarative: what you want.**
- **`map`, `filter`, `reduce`, `find`, `some`, `Object.groupBy`** are declarative building blocks.
- **Fewer moving parts:** no index bookkeeping, fewer mutations.
- **HTML, SQL, CSS and templates** are declarative too.
- **Prefer readability;** use loops where they're clearer or measurably faster.

## Remember

- Describe the result, not the bookkeeping.
- A readable loop beats an unreadable one-liner.
