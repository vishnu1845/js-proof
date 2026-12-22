## Definition

A [[class|class]] and a [[constructor-function|constructor function]] with a prototype can produce objects that look the same, but they are **not** interchangeable. Classes add rules (must use `new`, [[strict-mode|strict mode]], TDZ, non-[[enumerable|enumerable]] methods) and abilities that functions can't fully match (`super` and `[[HomeObject]]`, proper subclassing of built-ins, private `#fields`, static blocks). Knowing the differences explains a lot of "why does this throw?" moments and a favourite interview question.

## Example

```js run
function OldPirate(name) {
  this.name = name;
}
OldPirate.prototype.shout = function () {
  return this.name + '!';
};

class NewPirate {
  constructor(name) {
    this.name = name;
  }
  shout() {
    return this.name + '!';
  }
}

const results = [];
for (const Ctor of [OldPirate, NewPirate]) {
  let withoutNew;
  try {
    const target = {};
    Ctor.call(target, 'Buggy'); // call it like a normal function
    withoutNew = `ran, set name to ${target.name}`;
  } catch (error) {
    withoutNew = error.name;
  }
  results.push([Ctor.name, withoutNew, Object.keys(Ctor.prototype).length]);
}
console.log(results);
```

```output
[['OldPirate', 'ran, set name to Buggy', 1], ['NewPirate', 'TypeError', 0]]
```

The function happily runs as a normal function and writes onto whatever `this` it gets. A plain `OldPirate('Buggy')` call would throw in strict code (`this` is `undefined`) or, in a sloppy script, quietly create a global `name`. The class refuses to be called without `new` at all, and its method doesn't show up in `Object.keys`.

## How it works

|                                   | Constructor function              | Class                                          |
| --------------------------------- | --------------------------------- | ---------------------------------------------- |
| Call without `new`                | runs as a normal function         | `TypeError`                                    |
| Hoisting                          | declaration hoisted, usable early | in the TDZ until its line (`ReferenceError`)   |
| Strict mode                       | only if you opt in                | always                                         |
| Methods on the prototype          | enumerable (if assigned)          | non-enumerable                                 |
| `super`, `super.method()`         | not available                     | available (methods remember their home object) |
| Extending `Array`, `Error`, `Map` | broken in ES5-style code          | works (`super()` creates the exotic object)    |
| Private `#fields`, static blocks  | no (use closures)                 | yes                                            |
| Methods usable with `new`         | yes (any function)                | no: class methods aren't constructors          |
| Redeclaring the name              | allowed (`var`-like)              | `SyntaxError` (`let`-like)                     |

What stays the same: both are functions (`typeof` is `'function'`), both use `.prototype` and the [[prototype-chain|prototype chain]], `instanceof` works for both, and `new` follows the same steps. Classes can even extend old constructor functions (lesson 8).

**Can you make a function act like a class?** Mostly: check `new.target` to require `new`, use `'use strict'`, and define methods with `Object.defineProperty` to hide them. But you still can't get `super`, [[private-field|private fields]] or built-in subclassing, which is why [[transpiler|transpilers]] needed heavy helpers before native classes were everywhere.

## Key points

- **Same machinery:** functions, `.prototype`, prototype chain, `new`.
- **Classes enforce `new`,** strict mode and the TDZ.
- **Class methods are non-enumerable** and can't be used with `new`.
- **Only classes get `super`,** `#private` fields, static blocks and proper built-in subclassing.
- **`new.target`** lets a function detect whether it was called with `new`.

## Remember

- "Sugar" for the structure, but real new rules and features.
- If someone calls your constructor without `new`, a class tells them right away.
