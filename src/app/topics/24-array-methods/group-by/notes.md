## Definition

**`Object.groupBy`** sorts the items of a list into groups and returns an object: the group name is the key, the items are the value.

Your function returns the group name for each item. **`Map.groupBy`** does the same but returns a `Map`, so a group key can be anything. Both came with ES2024.

## Example

```js run
const products = [
  { name: 'Kunai', type: 'weapon' },
  { name: 'Ramen', type: 'food' },
  { name: 'Katana', type: 'weapon' },
];

const byType = Object.groupBy(products, (p) => p.type);

console.log(Object.keys(byType));
console.log(byType.weapon.map((p) => p.name));
console.log(byType.armor);
```

```output
['weapon', 'food']
['Kunai', 'Katana']
undefined
```

## How it works

It isn't a method of the array: you pass the list as the first argument. Before ES2024, people wrote it with `reduce` or used lodash:

```js run
const ages = [12, 17, 25, 40];
const group = (age) => (age < 18 ? 'minor' : 'adult');

const old = ages.reduce((acc, age) => {
  (acc[group(age)] ??= []).push(age);
  return acc;
}, {});
const modern = Object.groupBy(ages, group);

console.log(old.minor, old.adult);
console.log(modern.minor, modern.adult);
```

```output
[12, 17] [25, 40]
[12, 17] [25, 40]
```

**Object keys are text.** `Object.groupBy` turns every key into a string ([[symbol|symbols]] stay symbols). When the key is an object, or `1` and `'1'` must stay apart, use `Map.groupBy`:

```js run
const gold = { name: 'Gold' };
const silver = { name: 'Silver' };
const members = [
  { user: 'Bulma', plan: gold },
  { user: 'Krillin', plan: silver },
  { user: 'Gohan', plan: gold },
];

console.log(Object.keys(Object.groupBy(members, (m) => m.plan)));

const byPlan = Map.groupBy(members, (m) => m.plan);
console.log(byPlan.get(gold).map((m) => m.user));
```

```output
['[object Object]']
['Bulma', 'Gohan']
```

**The result has no prototype.** So a group called `toString` can't clash with anything, but the usual object methods are missing too:

```js run
const groups = Object.groupBy(['a', 'bb', 'cc'], (word) => word.length);

console.log(Object.getPrototypeOf(groups));
console.log(typeof groups.hasOwnProperty, Object.hasOwn(groups, '2'));
```

```output
null
undefined true
```

## Key points

- **Call it on `Object` or `Map`,** not on the array: `Object.groupBy(list, fn)`.
- **A group that doesn't exist is `undefined`,** not `[]`. Use `groups.food ?? []`.
- **Works with any iterable,** not only arrays.
- **The items are shared,** not copied.
- **Only need the number per group?** Count with `reduce`; you don't need the lists.

## Remember

- `Object.groupBy(list, fn)`: the function returns the group name.
- Keys that aren't text? `Map.groupBy`.
