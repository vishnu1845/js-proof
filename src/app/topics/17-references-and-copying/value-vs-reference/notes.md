## Definition

**Primitives are copied by value:** assigning one to another variable copies the value itself, so the two are independent. **Objects** (including arrays and functions) **are copied by reference:** a variable holds a reference to the object, and assigning it copies only that reference, so both variables point to the **same** object. JavaScript always passes arguments the same way: it copies what the variable holds. For an object, that copy is a reference (sometimes called "call by sharing").

## Example

```js run
let power = 9000;
let copy = power; // copies the number
copy = 1;
console.log(power, copy);

const goku = { name: 'Goku', level: 1 };
const sameGoku = goku; // copies the reference, not the object
sameGoku.level = 99;
console.log(goku.level, goku === sameGoku);
```

```output
9000 1
99 true
```

## How it works

Think of an object variable as holding an **address**, not the object. `const sameGoku = goku` copies the address, so there's still one object with two names. Changing a property through either name changes that one object.

**Functions get a copy of what you pass.** That gives two different results, and mixing them up is a classic interview question:

```js run
function mutate(hero) {
  hero.level = 50; // changes the shared object: the caller sees it
}
function reassign(hero) {
  hero = { name: 'Vegeta', level: 50 }; // only rebinds the local parameter
}

const goku = { name: 'Goku', level: 1 };
mutate(goku);
console.log(goku.level);
reassign(goku);
console.log(goku.name);
```

```output
50
Goku
```

- **Mutating** the object (`hero.level = …`, `arr.push(…)`) is visible to everyone holding a reference.
- **Reassigning** the parameter (`hero = …`) only changes the local variable. The caller's variable still points to the original object.

That's why JavaScript is **not** "pass by reference" in the C++ sense: a function can't make the caller's variable point somewhere else. It's pass by value, where the value of an object variable is a reference.

The same rule covers `const`: `const goku = {…}` stops `goku = somethingElse`, but not `goku.level = 99` (Topic 03).

## Key points

- **Primitives:** the value is copied; copies are independent.
- **Objects, arrays, functions:** the reference is copied; both names share one object.
- **Arguments are passed by value;** for objects that value is a reference.
- **Mutating a parameter** affects the caller; **reassigning** it doesn't.
- **`const`** freezes the binding, not the object.

## Remember

- `b = a` with an object gives you a second name, not a second object.
- Inside a function: change properties → caller sees it; reassign → caller doesn't.
