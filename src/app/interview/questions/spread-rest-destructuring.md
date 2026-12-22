## Remember

**Rest** collects many values into one. **Spread** expands one value into many.

## Answer

Both are written with three dots. Spread is used in a call, an array or an object literal. Rest is used in parameters and in destructuring, and must be last. Destructuring takes values out of an object or array into variables.

## Add this

- On the right side or in a call it is spread. On the left side or in parameters it is rest, and it must be last.
- With objects, the later value wins: `{ ...defaults, ...options }`.

## Proof

```js run
const { name, ...stats } = { name: 'Levi', speed: 10, power: 8 };
console.log(name, stats);

const best = (first, ...others) => `${first} before ${others.length} others`;
console.log(best(...['Eren', 'Armin', 'Mikasa']));

const { city = 'unknown', zip: code = 0 } = { city: undefined, zip: null };
console.log(city, code);
```

```output
Levi {speed: 10, power: 8}
Eren before 2 others
unknown null
```

## Trap

Defaults are used only for `undefined`. In the example `zip` is `null`, so `code` is `null` and not 0.

## Follow-ups

### How do you swap two variables?

`[a, b] = [b, a]`. The right side is built first, then it is taken apart.

### How do you remove a property without changing the object?

`const { password, ...safe } = user`. `safe` is a new object without the password.
