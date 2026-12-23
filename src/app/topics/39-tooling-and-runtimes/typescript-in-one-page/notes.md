## Definition

**TypeScript** is JavaScript **plus types**. The types are checked while you write, and then **removed**. What runs in the browser is normal JavaScript.

So it finds mistakes before the program runs, but it doesn't check anything while it runs.

## Example

```ts
interface Hero {
  name: string;
  power: number;
  nick?: string; // may be missing
}

function greet(hero: Hero): string {
  return `${hero.name} (${hero.power})`;
}

greet({ name: 'Goku', power: 9001 }); // ok
greet({ name: 'Goku' }); // error in the editor: 'power' is missing
```

## How it works

**Most types you don't write.** TypeScript finds them itself (**inference**): `const n = 5` is a number, and it knows what `map` returns. You write types at the borders: parameters, data from the server.

|                | Example                                                         |
| -------------- | --------------------------------------------------------------- |
| Basics         | `string`, `number`, `boolean`, `string[]`                       |
| One of several | `'small' \| 'large'`, `string \| null`                          |
| Object         | `interface`, `type`                                             |
| For any type   | `function first<T>(list: T[]): T \| undefined`                  |
| Helpers        | `Partial<Hero>`, `Pick<Hero, 'name'>`, `Record<string, number>` |
| Avoid          | `any` turns the check off. Use `unknown`                        |

**The most important thing to understand:** types don't exist at run time. If the server sends something else, TypeScript doesn't notice:

```js run
// In TypeScript: const hero = JSON.parse(text) as Hero;   ← only a promise from you, no check!
const text = '{"name":"Goku","power":"9001"}'; // power is a text

const hero = JSON.parse(text);
console.log(hero.power + 1); // wrong, and no error

function toHero(data) {
  if (typeof data?.name !== 'string' || typeof data?.power !== 'number') {
    throw new TypeError('This is not a hero');
  }
  return data;
}
try {
  toHero(hero);
} catch (error) {
  console.log(error.message);
}
```

```output
90011
This is not a hero
```

So check data from outside at the border, by hand or with a library like Zod.

**Types without TypeScript:** with comments in JSDoc, your editor checks normal `.js` files, too:

```js
/** @param {number} a  @param {number} b */
export const add = (a, b) => a + b;
```

## Key points

- **JavaScript first.** TypeScript doesn't explain [[closure|closures]], `this` or the [[event-loop|event loop]] to you. In interviews these are asked.
- **Turn on `strict`** in `tsconfig.json`. Without it you miss the best part: the check for `null`.
- **Node can run `.ts` files directly** since version 22.18 / 23.6. It just removes the types.
- **Angular uses TypeScript everywhere,** React and Vue projects mostly do, too.

## Remember

- Types help while writing and are gone at run time.
- Data from outside: check it yourself.
