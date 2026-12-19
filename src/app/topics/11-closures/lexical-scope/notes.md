## Definition

**Lexical scope** means that where you write a variable in the code decides where it can be used. JavaScript works out every [[scope]] when it reads the code, before it runs a single line. A function can use the variables around the place it is **written**, and never the variables around the place it is called from.

## Example

Each function can see its own variables and the ones in the functions around it:

```js run
const team = 'Team 7';

function showLeader() {
  const leader = 'Kakashi';

  function showMember() {
    const member = 'Naruto';
    console.log(team, leader, member);
  }

  showMember();
}

showLeader();
```

```output
Team 7 Kakashi Naruto
```

## How it works

Think of scopes as boxes inside boxes. `showMember` sits inside `showLeader`, which sits inside the module. Code in an inner box can look out into every box around it. Code in an outer box can't look in.

The boxes come from the code's shape, not from who calls whom. Here `sayHero` is called from inside `run`, but it was written next to the outer `hero`, so that's the one it sees:

```js run
const hero = 'Goku';

function sayHero() {
  console.log(hero);
}

function run() {
  const hero = 'Vegeta';
  sayHero();
}

run();
```

```output
Goku
```

Functions make a scope, and so does every block `{ }` for `let`, `const` and `class`. `var` ignores blocks: it belongs to the whole function (or the whole script):

```js run
if (true) {
  var food = 'Ramen';
  let drink = 'Tea';
}

console.log(food);
console.log(typeof drink);
```

```output
Ramen
undefined
```

Variables declared inside a function stay inside. Asking for one from outside is an error, because no scope out there has it:

```js run error
function makeCrew() {
  const captain = 'Luffy';
}

makeCrew();
console.log(captain);
```

```output
Uncaught ReferenceError: captain is not defined  (line 6)
```

```output webkit
Uncaught ReferenceError: Can't find variable: captain  (line 6)
```

## Key points

- **Written, not called:** a function sees the variables around its definition. This is why [[closure|closures]] work (next lessons).
- **Kinds of scope:** global, module (each module file), function, and block (`{ }` with `let`, `const`, `class`; added in ES2015).
- **`var` skips blocks:** a `var` inside `if` or `for` is visible in the whole function. Prefer `let` and `const`.
- **Inside out, never outside in:** inner code reads outer variables; outer code can't read inner ones.
- **Decided before running:** tools like linters and bundlers can tell which variable a name means just by reading the code.

## Remember

- Where a variable is **written** decides who can use it.
- Inner scopes see outer variables; outer scopes never see inner ones.
