## Definition

**Dot notation** (`obj.name`) reads a property whose name is written directly in the code and is a valid identifier. **Bracket notation** (`obj[expression]`) evaluates the expression, converts it to a string (or [[symbol|symbol]]), and uses that as the key: needed for keys with spaces or dashes, keys stored in variables, and keys computed at runtime. Reading a missing property gives `undefined`; reading a property **of** `undefined` or `null` throws a `TypeError`.

## Example

```js run
const ninja = { name: 'Shino', 'favourite bug': 'kikaichu', 3: 'three' };
const field = 'name';

console.log(ninja.name, ninja[field], ninja['favourite bug']);
console.log(ninja.field, ninja[3], ninja['3']); // .field looks for "field"
console.log(ninja.team); // missing → undefined

try {
  console.log(ninja.team.leader); // undefined.leader
} catch (error) {
  console.log(error.name);
}
```

```output
Shino Shino kikaichu
undefined three three
undefined
TypeError
```

## How it works

**Dot = fixed name, bracket = computed name.** `ninja.field` looks for a property literally called `"field"`; `ninja[field]` looks for the property named by the **value** of `field`. Mixing them up is one of the most common beginner bugs (see `countBy` in lesson 1).

**Brackets convert the key:** `ninja[3]` and `ninja['3']` are the same property. Objects are converted with `String()`, so `obj[{}]` uses `'[object Object]'` for every object key: a classic silent bug.

**Reserved words** work with dot notation: `obj.class`, `obj.new`, `obj.default` are fine.

**Missing vs broken:** a missing property is just `undefined`, but going one step further (`ninja.team.leader`) throws, because there's no object to read from. Guard deep access with [[optional-chaining|optional chaining]] (`ninja.team?.leader`, lesson 7) or check first.

Reading nested data by a path string is a common helper (Lodash's `get`):

```js run
function getPath(obj, path) {
  return path.split('.').reduce((current, key) => current?.[key], obj);
}

const data = { village: { leader: { name: 'Tsunade' } } };
console.log(getPath(data, 'village.leader.name'), getPath(data, 'village.council.name'));
```

```output
Tsunade undefined
```

## Key points

- **`obj.name`:** a fixed, valid identifier.
- **`obj[expr]`:** any string, a variable, or a [[computed-key|computed key]].
- **Bracket keys are converted to strings:** `obj[1] === obj['1']`.
- **Missing property → `undefined`;** property of `undefined`/`null` → `TypeError`.
- **Use `?.`** to read deep paths safely.

## Remember

- Dot uses the name you write; brackets use the value you give.
- `obj.key` and `obj[key]` are different unless `key === 'key'`.
