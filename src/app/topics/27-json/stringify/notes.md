## Definition

**`JSON.stringify`** turns a value into JSON text. What JSON doesn't know is dropped or changed **without an error**.

Functions, `undefined` and [[symbol|symbols]] disappear from objects. `NaN` and `Infinity` become `null`. Dates become text.

## Example

```js run
const hero = {
  name: 'Itachi',
  clan: undefined,
  attack() {},
  power: NaN,
  born: new Date(0),
};

console.log(JSON.stringify(hero));
```

```output
{"name":"Itachi","power":null,"born":"1970-01-01T00:00:00.000Z"}
```

## How it works

| Value                          | In an object         | In an array |
| ------------------------------ | -------------------- | ----------- |
| `undefined`, function, symbol  | the key is left out  | `null`      |
| `NaN`, `Infinity`              | `null`               | `null`      |
| `Date`                         | ISO text             | ISO text    |
| `Map`, `Set`                   | `{}`                 | `{}`        |
| class instance                 | only its own fields  | the same    |
| `BigInt`                       | throws a `TypeError` | throws      |
| an object that contains itself | throws a `TypeError` | throws      |

**In arrays the place is kept** with `null`, or the indexes would move:

```js run
console.log(JSON.stringify([1, undefined, () => {}, 4]));
console.log(JSON.stringify(undefined)); // no text at all
console.log(JSON.stringify(new Map([['a', 1]])));
```

```output
[1,null,null,4]
undefined
{}
```

**This matters for updates.** `undefined` means "the field isn't sent". If the server should _delete_ a value, send `null`:

```js run
console.log(JSON.stringify({ name: 'Nami', phone: undefined }));
console.log(JSON.stringify({ name: 'Nami', phone: null }));
```

```output
{"name":"Nami"}
{"name":"Nami","phone":null}
```

**Class instances lose their [[class|class]].** After `parse` it's a plain object without methods, and `#private` fields are missing:

```js run
class Hero {
  #secret = 1;
  name = 'Zoro';
  hi() {
    return 'hi';
  }
}
const back = JSON.parse(JSON.stringify(new Hero()));
console.log(back, back.hi, back instanceof Hero);
```

```output
{name: 'Zoro'} undefined false
```

## Key points

- **No error, no warning.** Check what you really send in the network tab.
- **Don't compare objects with `stringify`:** `{a, b}` and `{b, a}` give different texts.
- **Not a good [[deep-copy|deep copy]].** Use `structuredClone`.
- **Only own, [[enumerable|enumerable]], string-keyed properties** are included.

## Remember

- `undefined` and functions vanish, `NaN` becomes `null`, dates become text.
- `null` is sent, `undefined` isn't.
