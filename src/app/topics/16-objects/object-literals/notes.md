## Definition

An **object** is a collection of **properties**: key–value pairs, where keys are strings (or [[symbol|symbols]]) and values can be anything, including functions and other objects. The usual way to make one is an **object literal**, `{ key: value, … }`. ES2015 added three shortcuts: **shorthand properties** (`{ name }`), **computed keys** (`{ [expression]: value }`) and **method shorthand** (`{ greet() {} }`, lesson 8).

## Example

```js run
const name = 'Hinata';
const clan = 'Hyuga';
const field = 'eyes';

const ninja = {
  name, // shorthand for name: name
  clan,
  [field]: 'Byakugan', // computed key: the value of field
  [`${clan.toLowerCase()}Rank`]: 'heiress', // any expression works
  'favourite food': 'cinnamon rolls', // keys with spaces need quotes
  7: 'lucky', // number keys become strings
};

console.log(ninja.eyes, ninja.hyugaRank, ninja['favourite food']);
console.log(Object.keys(ninja));
```

```output
Byakugan heiress cinnamon rolls
['7', 'name', 'clan', 'eyes', 'hyugaRank', 'favourite food']
```

## How it works

**Keys are always strings or symbols.** A number key like `7` is stored as the string `'7'`, and an object used as a key becomes `'[object Object]'`. (That's why `Map`, Topic 25, exists: its keys can be anything.) Notice `'7'` came first in `Object.keys`: integer-like keys are always listed first (lesson 5).

**Shorthand** removes the repetition in `{ name: name }`, which is very common when building objects from variables.

**Computed keys** put an expression in `[ ]`; its value (converted to a string) becomes the key. Use them when the key comes from a variable, a parameter or a template.

More literal rules:

- **Duplicate keys:** the **last** one wins (`{ a: 1, a: 2 }` is `{ a: 2 }`). That's what makes "defaults, then overrides" with spread work.
- **Trailing commas** after the last property are allowed and make diffs cleaner.
- **Quotes are optional** for keys that are valid identifiers (`name`, `_id`, `$el`); required otherwise (`'first-name'`, `'favourite food'`).
- **Every literal creates a new object:** `{} === {}` is `false`.

## Key points

- **Object = string/symbol keys → any values.**
- **Shorthand `{ name }`** when the key matches a variable.
- **Computed `{ [expr]: value }`** when the key is dynamic.
- **Number keys become strings;** object keys become `'[object Object]'`.
- **Duplicate keys: the last one wins.**
- **Each literal is a brand-new object.**

## Remember

- `{ name }` = `{ name: name }`; `{ [key]: value }` uses the value of `key`.
- Object keys are strings (or symbols), whatever you write.
