## Definition

**Template literals** (ES2015) are strings written with backticks `` ` ``. They can contain **`${expression}`** placeholders, whose values are converted to strings and inserted, and they can span **multiple lines** without `\n`.

## Example

```js run
const ninja = { name: 'Kakashi', missions: 1141 };
const rank = 'Jonin';

console.log(`${ninja.name} (${rank}) completed ${ninja.missions} missions.`);
console.log(`Next year: ${ninja.missions + 100}, ${ninja.missions > 1000 ? 'legend' : 'veteran'}`);

const card = `Name: ${ninja.name}
Rank: ${rank}`;
console.log(card);
```

```output
Kakashi (Jonin) completed 1141 missions.
Next year: 1241, legend
Name: Kakashi
Rank: Jonin
```

## How it works

Anything inside `${…}` is a full **expression**: variables, maths, function calls, ternaries, even another template. Its result is converted with `String(value)`:

- numbers and booleans as usual, `null` → `'null'`, `undefined` → `'undefined'`;
- arrays become comma-joined (`[1, 2]` → `'1,2'`);
- plain objects become `'[object Object]'`, so pick the fields you want or use `JSON.stringify`.

**Multi-line templates keep every character**, including the indentation of following lines and the line breaks. Inside indented code, that often adds unwanted spaces; build lines with `join('\n')` or trim them if it matters.

To write a literal backtick or `${` inside a template, escape it: `` \` `` and `\${`.

Template literals replace most string concatenation:

```js run
const village = 'Leaf';
const old = 'Welcome to the ' + village + ' village, ' + 'Naruto' + '!';
const modern = `Welcome to the ${village} village, Naruto!`;
console.log(old === modern);
console.log(`${[1, 2, 3]} | ${{ a: 1 }} | ${null}`);
```

```output
true
1,2,3 | [object Object] | null
```

Never build **HTML** or **SQL** by inserting user input into a template: that's how injection attacks happen. Escape the values (next lesson shows a tagged template for that) or use safe APIs like `textContent`.

## Key points

- **Backticks + `${expression}`** insert any expression's value.
- **Values are converted with `String()`:** objects become `'[object Object]'`.
- **Multi-line strings** keep line breaks and indentation exactly.
- **Escape** `` \` `` and `\${` to write them literally.
- **Never interpolate untrusted input** into HTML or SQL.

## Remember

- `` `Hello, ${name}!` `` beats `'Hello, ' + name + '!'`.
- Whatever is inside `${}` is an expression, converted to a string.
