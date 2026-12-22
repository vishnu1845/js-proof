## Definition

**Primitives** are copied and compared **by value**. **Objects** are copied and compared **by reference**.

The difference that matters: assigning a **[[primitive|primitive]]** copies the value, so the two variables are independent. Assigning an **object** (an array, a function, any object) copies only a **reference** to the same object, so both variables see every change.

## Example

```js run
let a = 10;
let b = a; // a copy of the value
b = 20;
console.log(a, b);

const team = ['Naruto'];
const sameTeam = team; // the same array, two names
sameTeam.push('Sasuke');
console.log(team);
```

```output
10 20
['Naruto', 'Sasuke']
```

## How it works

Think of an object variable as holding the object's **address**, not the object. `const sameTeam = team` copies the address; there is still only one array. Push through either name and both see it.

Comparison follows the same rule. Two primitives with the same value are equal. Two objects are equal only if they are **the same object**, even if they look identical:

```js run
console.log('Goku' === 'Goku');
console.log([1, 2] === [1, 2]); // two different arrays
const ranks = [1, 2];
const alias = ranks;
console.log(ranks === alias); // the same array
```

```output
true
false
true
```

The same thing happens when you pass values to a function. A primitive argument is a copy; an object argument is the same object, so the function can change it:

```js run
function addPower(hero) {
  hero.power += 1000;
}

const goku = { name: 'Goku', power: 9000 };
addPower(goku);
console.log(goku.power);
```

```output
10000
```

To change data without touching the original, make a copy first: `[...array]`, `{ ...object }`, or `structuredClone(value)` for a deep copy (Topic 17).

## Key points

- **Primitives copy, objects share:** `let b = a` duplicates a number but not an array.
- **`===` on objects checks identity,** not contents: `[1] === [1]` is `false`.
- **Functions receive the same object** you pass, so they can change it. Return a new object instead when you can.
- **`const` freezes the variable, not the object:** a `const` array can still be pushed to (Topic 03).
- **About "stack vs heap":** a popular picture, but not part of the language. Engines decide where values live; the copy-vs-share behaviour is the part you can rely on.

## Remember

- Assigning a primitive copies it; assigning an object shares it.
- Objects are equal only when they are the same object.
