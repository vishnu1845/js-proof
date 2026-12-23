## Definition

A **factory** is a function that **creates objects** for you. The caller says what is needed, and the factory decides how it's built.

So the details of creation are in one place, and there's no `new` all over the code.

## Example

```js run
function createHero(name, type = 'fighter') {
  const types = {
    fighter: { hp: 100, attack: () => `${name} punches` },
    mage: { hp: 60, attack: () => `${name} casts fire` },
  };
  return { name, ...types[type] };
}

const heroes = [createHero('Goku'), createHero('Megumin', 'mage')];
console.log(heroes.map((hero) => hero.attack()));
```

```output
['Goku punches', 'Megumin casts fire']
```

## How it works

**Factory or [[class|class]]?**

|                           | Factory                    | Class                   |
| ------------------------- | -------------------------- | ----------------------- |
| Call                      | `createHero()`             | `new Hero()`            |
| Private things            | closure                    | `#private`              |
| `this`                    | not needed, can't get lost | needed                  |
| Methods                   | created for each object    | shared on the prototype |
| `instanceof`              | no                         | yes                     |
| Can return something else | yes (cache, other type)    | no                      |

**A table instead of `switch`.** So a new type is one new line, and nothing else changes:

```js run
const fields = {
  text: (label) => `<input aria-label="${label}">`,
  checkbox: (label) => `<input type="checkbox" aria-label="${label}">`,
};

function createField(type, label) {
  const build = fields[type];
  if (!build) throw new Error(`Unknown field: ${type}`);
  return build(label);
}

console.log(createField('checkbox', 'Newsletter'));
```

```output
<input type="checkbox" aria-label="Newsletter">
```

**You use factories every day:** `document.createElement('div')`, `Array.from()`, `Object.create()`, `createSignal()`.

## Key points

- **Good when** the type is known only at run time (from JSON, from a setting), or when building needs several steps.
- **In tests** factories are gold: `createUser({ role: 'admin' })` fills in all other values.
- **Too much of a good thing:** for a simple object you don't need a factory.

## Remember

- "Tell me what you need, I'll build it."
- A table of builders instead of `switch`.
