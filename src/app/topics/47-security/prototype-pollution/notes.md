## Definition

**Prototype pollution** means: an attacker manages to write into **`Object.prototype`**. Then **every** object in your program suddenly has that property.

It happens in functions that copy or set **keys from outside**, like a deep merge.

## Example

```js run
function merge(target, source) {
  for (const key in source) {
    if (typeof source[key] === 'object') merge((target[key] ??= {}), source[key]);
    else target[key] = source[key];
  }
}

merge({}, JSON.parse('{ "__proto__": { "isAdmin": true } }')); // from a request

const guest = {};
console.log(guest.isAdmin); // every object is an admin now!
delete Object.prototype.isAdmin;
```

```output
true
```

## How it works

`target['__proto__']` isn't a normal property. It's the way to the prototype of the object, and that's `Object.prototype`, shared by all. So the merge writes into the wrong place.

The second way in is `constructor.prototype`: `{ "constructor": { "prototype": { … } } }`.

**Where to look:** deep merge and clone, "set a value by path" (`set(obj, 'a.b.c', x)`), and parsing query strings. Old versions of well-known libraries like lodash had this hole.

**How to protect yourself:**

1. **Skip the dangerous keys:** `__proto__`, `constructor`, `prototype`.
2. **Use a `Map`** for keys from outside. A `Map` has no such problem.
3. **An object without a prototype:** `Object.create(null)` or `{ __proto__: null }`.
4. **Check [[own-property|own properties]]** with `Object.hasOwn(user, 'isAdmin')`, not just `user.isAdmin`.

```js run
const scores = Object.create(null);
scores['__proto__'] = 5; // just a normal key here

console.log(Object.keys(scores));
console.log(new Map([['__proto__', 5]]).get('__proto__'));
```

```output
['__proto__']
5
```

**Good to know:** `{ ...source }` and `Object.assign({}, source)` don't pollute `Object.prototype`. The danger is in the _deep_ versions.

## Key points

- **`JSON.parse` creates a real own key `__proto__`.** It's harmless until somebody copies it carelessly.
- **`structuredClone`** is safe for [[deep-copy|deep copies]].
- **Validate data from outside** with a schema: only known keys come in.
- **`Object.freeze(Object.prototype)`** is a hard but effective wall. Test if your libraries survive it.

## Remember

- Keys from users: never into a plain object without a check.
- `__proto__`, `constructor`, `prototype` → skip. Or use a `Map`.
