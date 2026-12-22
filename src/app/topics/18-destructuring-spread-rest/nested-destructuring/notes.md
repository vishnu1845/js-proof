## Definition

**Nested [[destructuring|destructuring]]** puts a pattern inside a pattern, to reach values deep inside objects and arrays in one step: `const { address: { city } } = user`. The outer name (`address`) is only a **path**, not a variable. Each level can have its own renames and defaults, and a default of `{}` or `[]` keeps a missing level from throwing.

## Example

```js run
const response = {
  data: {
    hero: { name: 'Gohan', forms: ['Super Saiyan', 'Ultimate', 'Beast'] },
    stats: { power: 1500000 },
  },
};

const {
  data: {
    hero: {
      name,
      forms: [firstForm, , latestForm],
    },
    stats: { power: battlePower },
  },
} = response;

console.log(name, firstForm, latestForm, battlePower);
console.log(typeof data, typeof hero); // only the leaves are variables
```

```output
Gohan Super Saiyan Beast 1500000
undefined undefined
```

## How it works

Every `key: pattern` step reads `key` and then destructures **its value** with the inner pattern. Only names at the ends (`name`, `firstForm`, `battlePower`) become variables. If you also want the intermediate object, list it separately: `const { data, data: { stats } } = response`.

**A missing level throws**, because the inner pattern tries to destructure `undefined`. Give that level a default:

```js run
const user = { name: 'Videl' }; // no settings at all

const {
  settings: { theme = 'light', fontSize = 14 } = {}, // default for the whole level
} = user;

console.log(theme, fontSize);
```

```output
light 14
```

Note the two kinds of default: `theme = 'light'` fills a missing **value**, and `= {}` after the inner pattern fills a missing **object** so there's something to destructure.

**When to stop nesting:** two or three levels are readable; deeper patterns turn into puzzles. For deep or uncertain data, [[optional-chaining|optional chaining]] (`response.data?.hero?.name ?? 'unknown'`) is often clearer, or destructure in steps.

## Key points

- **`{ outer: { inner } }`:** `outer` is a path, only `inner` is a variable.
- **Arrays and objects nest freely:** `{ forms: [first] }`.
- **A missing level throws;** add `= {}` (or `= []`) after the inner pattern.
- **Value default vs level default:** `{ a = 1 } = {}`.
- **Keep it shallow;** use `?.` or steps for deep, uncertain data.

## Remember

- Nested names in the middle are paths, not variables.
- Default every level that might be missing: `{ level: { value = x } = {} }`.
