## Definition

**ES2015** (also called ES6) is the biggest update that JavaScript ever had: `let`/`const`, [[arrow-function|arrow functions]], [[class|classes]], modules, [[promise|promises]], [[destructuring|destructuring]], [[template-literal|template literals]] and more.

When people say "modern JavaScript", they mean from ES2015 on. Since then there's a small update **every year**.

## Example

```js run
const heroes = [
  { name: 'Goku', power: 9001 },
  { name: 'Krillin', power: 206 },
];

const strong = heroes.filter(({ power }) => power > 1000).map(({ name }) => `${name}!`);
console.log(...strong);
```

```output
Goku!
```

## How it works

| New in ES2015           | Before                             |
| ----------------------- | ---------------------------------- |
| `let`, `const`          | `var`                              |
| `(a) => a * 2`          | `function (a) { return a * 2; }`   |
| `` `Hi ${name}` ``      | `'Hi ' + name`                     |
| `const { name } = user` | `var name = user.name`             |
| `[...a, ...b]`          | `a.concat(b)`                      |
| `function f(x = 1)`     | `x = x \|\| 1`                     |
| `function f(...args)`   | `arguments`                        |
| `class`                 | constructor function + `prototype` |
| `import` / `export`     | script tags, CommonJS              |
| `new Promise(…)`        | callbacks                          |

Also new: `Map`, `Set`, `Symbol`, generators, `for...of`, `Proxy`, `Reflect`, typed arrays.

**The same code before and after:**

```js run
// ES5
function greetOld(user) {
  var name = (user && user.name) || 'friend';
  return 'Hello ' + name + '!';
}

// ES2015 and later
const greet = ({ name = 'friend' } = {}) => `Hello ${name}!`;

console.log(greetOld({ name: 'Nami' }), greet({ name: 'Nami' }));
console.log(greetOld(), greet());
```

```output
Hello Nami! Hello Nami!
Hello friend! Hello friend!
```

**Who decides what comes?** The committee **[[tc39|TC39]]**. Every idea goes through stages: 1 (interesting), 2 (draft), 2.7 (design is finished), 3 (browsers build it), 4 (done, comes into the next edition in June).

## Key points

- **Name by year:** ES2015, ES2016, … "ES6" is the only number still used.
- **Old browsers aren't a problem any more.** All current browsers know all of ES2015.
- **`var` and `prototype` still exist** and you'll meet them in old code. Nothing is ever removed: "don't break the web".

## Remember

- ES2015 = the start of modern JavaScript.
- Since then: one small edition each year.
