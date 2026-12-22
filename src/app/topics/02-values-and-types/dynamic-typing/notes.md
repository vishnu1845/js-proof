## Definition

JavaScript is **dynamically typed**: a variable is just a name for a value, and any variable can hold any type of value at any time. The **value** has the type, not the variable. Types are checked while the code runs, and when an operator gets the "wrong" type, JavaScript usually converts the value instead of stopping.

## Example

One variable, three types. `typeof` reports the type of the value it holds right now:

```js run
let thing = 9001;
console.log(typeof thing);

thing = 'over nine thousand';
console.log(typeof thing);

thing = [9001];
console.log(typeof thing);
```

```output
number
string
object
```

## How it works

In a statically typed language (Java, C#, or TypeScript before it compiles), you say the type of a variable once and the compiler holds you to it. JavaScript has no such step: `let` makes a name, and the type comes with whatever value you put in.

Because nothing stops a "wrong" type early, operators convert values when they need to. This is called **[[type-coercion|type coercion]]**:

```js run
console.log('5' * 2); // * only works on numbers: '5' becomes 5
console.log('5' + 2); // + with a string joins text: 2 becomes '2'
console.log(Number('42'), Number('abc'));
```

```output
10
52
42 NaN
```

When you need a certain type, convert on purpose with `Number()`, `String()` or `Boolean()`, and check the result. Topic 05 covers every coercion rule.

## Key points

- **Values have types; variables don't.** `let x = 1; x = 'one';` is perfectly legal.
- **Types are checked at run time,** so a type mistake shows up as a wrong result or an error while the code runs.
- **Coercion:** `*`, `-`, `/` turn strings into numbers; `+` with any string joins text.
- **Convert on purpose:** `Number(text)`, `String(value)`, `Boolean(value)`; `Number('abc')` is `NaN`.
- **TypeScript adds static types on top,** then removes them: the browser still runs plain, dynamically typed JavaScript.

## Remember

- A variable can hold any type; `typeof` tells you the type of the value inside.
- `'5' * 2` is `10`, but `'5' + 2` is `'52'`: convert on purpose.
