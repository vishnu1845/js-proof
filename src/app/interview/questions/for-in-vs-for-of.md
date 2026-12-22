## Remember

**`for...in`** goes over the keys of an object. **`for...of`** goes over the values of an iterable.

## Answer

`for...in` gives the keys as strings, also inherited ones. Iterables are arrays, strings, Maps and Sets. So I use `for...of` for lists, and for objects `for...of` with `Object.entries`.

## Add this

- Plain objects are not iterable: `for (const x of {})` throws a `TypeError`.
- Something is iterable when it has a `[Symbol.iterator]` method. Spread and destructuring use it too.

## Proof

```js run
const heroes = ['Goku', 'Naruto'];
heroes.team = 'anime';

for (const key in heroes) console.log('in', key, typeof key);
for (const hero of heroes) console.log('of', hero);

for (const [key, value] of Object.entries({ hp: 100 })) console.log(key, value);
```

```output
in 0 string
in 1 string
in team string
of Goku
of Naruto
hp 100
```

## Trap

`for...in` on an array: the index is a string, so `index + 1` gives `'01'`. It also finds extra properties like `team`.

## Follow-ups

### How do you get the index with for...of?

`for (const [i, hero] of heroes.entries())`.

### How do you make your own object iterable?

Add a generator: `*[Symbol.iterator]() { yield this.a; yield this.b; }`. Then `for...of` and spread work.
