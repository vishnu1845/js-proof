## Definition

**Well-known [[symbol|symbols]]** are built-in symbols, stored as static properties of `Symbol`, that the language looks for on your objects to decide how they behave. By defining a method under one of these keys, you **customise built-in operations**: `Symbol.iterator` (what `for...of` and spread do), `Symbol.toPrimitive` (how the object converts to a number or string), `Symbol.toStringTag` (the label in `Object.prototype.toString`), `Symbol.hasInstance` (what `instanceof` does), and more.

## Example

```js run
class Squad {
  constructor(...members) {
    this.members = members;
  }

  *[Symbol.iterator]() {
    // for...of, spread and destructuring now work
    yield* this.members;
  }

  get [Symbol.toStringTag]() {
    return 'Squad'; // shows up in Object.prototype.toString
  }
}

const levi = new Squad('Levi', 'Petra', 'Oluo');

console.log([...levi], Object.prototype.toString.call(levi));
for (const member of levi) if (member.startsWith('P')) console.log(member);
```

```output
['Levi', 'Petra', 'Oluo'] [object Squad]
Petra
```

## How it works

Built-in operations check for these keys before falling back to default behaviour. The most useful ones:

| Symbol                                       | Used by                                         | Lets you                            |
| -------------------------------------------- | ----------------------------------------------- | ----------------------------------- |
| `Symbol.iterator`                            | `for...of`, spread, destructuring, `Array.from` | make an object iterable (Topic 26)  |
| `Symbol.asyncIterator`                       | `for await...of`                                | make an async iterable              |
| `Symbol.toPrimitive`                         | `+obj`, `` `${obj}` ``, `obj + ''`, comparisons | control conversion by "hint"        |
| `Symbol.toStringTag`                         | `Object.prototype.toString`                     | set the `[object X]` label          |
| `Symbol.hasInstance`                         | `instanceof`                                    | customise type checks               |
| `Symbol.species`                             | `map`, `filter`, `then`…                        | choose the class of derived results |
| `Symbol.isConcatSpreadable`                  | `concat`                                        | control flattening                  |
| `Symbol.match`, `replace`, `split`, `search` | string methods                                  | make regex-like objects             |

**`Symbol.toPrimitive`** receives a **hint**: `'number'` (maths, `<`), `'string'` ([[template-literal|template literals]], `String()`), or `'default'` (`+` and `==`):

```js run
const titan = {
  heightInMeters: 15,
  [Symbol.toPrimitive](hint) {
    if (hint === 'number') return this.heightInMeters;
    if (hint === 'string') return `${this.heightInMeters}m titan`;
    return 'default:' + this.heightInMeters;
  },
};

console.log(+titan, `${titan}`, titan + '', titan * 2, titan > 10);
```

```output
15 15m titan default:15 30 true
```

Without `Symbol.toPrimitive`, JavaScript tries `valueOf()` then `toString()` (or the reverse for strings), as Topic 02 explains.

**`Symbol.hasInstance`** is a static method that `instanceof` calls: `static [Symbol.hasInstance](value) { return 'scream' in value; }` makes `x instanceof Titan` a duck-type check. Use it sparingly; surprising `instanceof` results confuse readers.

These hooks are why symbols exist: the language could add `iterator` behaviour in ES2015 without any risk of clashing with existing objects that already had an `iterator` string property.

## Key points

- **Well-known symbols are hooks** the language calls on your objects.
- **`Symbol.iterator`** makes objects work with `for...of` and spread.
- **`Symbol.toPrimitive(hint)`** controls conversion; hints are `number`, `string`, `default`.
- **`Symbol.toStringTag`** sets the `[object X]` label.
- **`Symbol.hasInstance`** and `Symbol.species` customise `instanceof` and derived [[class|classes]].

## Remember

- Want built-in syntax to work with your object? There's probably a well-known symbol for it.
- `+` and `==` use the `'default'` hint, not `'number'`.
