## Remember

A **shallow copy** copies only the first level. A **deep copy** copies everything, also nested objects.

## Answer

So after a shallow copy, nested objects are still shared. Spread, `Object.assign` and `slice` make shallow copies. For a deep copy I use `structuredClone`. It handles dates, Maps and cycles, but not functions.

## Add this

- `JSON.parse(JSON.stringify(x))` loses `undefined` and functions and turns dates into text.
- When you update nested state, copy each level on the way: `{ ...user, address: { ...user.address, city } }`.

## Proof

```js run
const original = { name: 'Goku', stats: { power: 1 }, born: new Date(0) };

const shallow = { ...original };
const deep = structuredClone(original);
original.stats.power = 9001;

console.log(shallow.stats.power, deep.stats.power);
console.log(deep.born instanceof Date);
console.log(typeof JSON.parse(JSON.stringify(original)).born);
```

```output
9001 1
true
string
```

## Trap

Thinking spread makes a full copy. It looks right in a small test, and breaks as soon as there is one nested object.

## Follow-ups

### When is a shallow copy enough?

When the object is flat, or when you replace nested parts instead of changing them. It is also much faster.

### Write deepClone yourself.

Say the three cases: a primitive is returned, a known object comes from the WeakMap, everything else is copied key by key. Then write it in the Deep Clone problem.
