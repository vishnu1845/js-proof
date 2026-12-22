## Definition

**Shadowing** happens when a variable in an inner [[scope|scope]] has the same name as one in an outer scope. Inside the inner scope, the name means the inner variable; the outer one is hidden ("in its shadow") but unchanged. It's legal and sometimes useful, but it's also a common source of bugs.

## Example

```js run
const rank = 'Genin';

function promote() {
  const rank = 'Chunin'; // shadows the outer rank
  console.log(rank);
}

promote();
console.log(rank); // the outer one never changed
```

```output
Chunin
Genin
```

## How it works

When JavaScript looks up a name, it searches from the current scope outwards and stops at the first match (Topic 11, the [[scope-chain|scope chain]]). An inner declaration is found first, so it wins.

Function parameters can shadow too. That's a classic bug: the function reads its parameter when you meant the outer variable, or the other way round:

```js run
let score = 10;

function addBonus(score) {
  score += 5; // changes the parameter, not the outer score
  return score;
}

console.log(addBonus(score));
console.log(score);
```

```output
15
10
```

Shadowing works across blocks too, and each block's version only lives inside it:

```js run
const hero = 'Naruto';

if (true) {
  const hero = 'Sasuke';
  console.log('inside:', hero);
}

console.log('outside:', hero);
```

```output
inside: Sasuke
outside: Naruto
```

One combination is not allowed: a `var` can't shadow a `let` or `const` that is in a scope between the `var` and its function, because `var` belongs to the whole function. This is a `SyntaxError`, so the file won't run at all:

```js
let power = 1;
{
  var power = 2; // SyntaxError (Chrome says: Identifier 'power' has already been declared)
}
```

## Key points

- **Inner wins inside, outer unchanged outside.** Shadowing never modifies the outer variable.
- **Parameters shadow** outer variables with the same name.
- **Assigning to a shadowed name** changes only the inner variable.
- **`var` can't shadow `let`/`const` in the same function:** that's a `SyntaxError`.
- **Linters can warn** about it (ESLint's `no-shadow`); a more specific name is usually clearer.

## Remember

- Same name in an inner scope = a new, separate variable that hides the outer one.
- If a value "won't update", check for a shadowed name first.
