## Definition

An **error-first [[callback|callback]]** gets the error as its first argument and the result as its second: `(error, data) => {}`.

It's the convention of older Node.js APIs. If everything went well, the error is `null`.

## Example

```js run
function readScore(name, callback) {
  const scores = { goku: 9001 };
  setTimeout(() => {
    if (!(name in scores)) callback(new Error(`no score for ${name}`));
    else callback(null, scores[name]);
  }, 2);
}

readScore('goku', (error, score) => {
  if (error) return console.log('Error:', error.message);
  console.log(score);
});
readScore('yamcha', (error, score) => {
  if (error) return console.log('Error:', error.message);
  console.log(score);
});
```

```output
9001
Error: no score for yamcha
```

## How it works

An async function can't `throw` to its caller: the caller has already moved on. So the error comes as a value. Because it's the **first** argument, you can't miss it.

In Node it looks like this:

```js
import { readFile } from 'node:fs';

readFile('config.json', 'utf8', (error, text) => {
  if (error) return console.error(error);
  console.log(text);
});
```

**The rules:** check the error first, `return` after handling it, call the callback exactly once, and never `throw` in there.

**Today you use the [[promise|promise]] version.** Most Node modules have one, and `util.promisify` converts the rest:

```js
import { readFile } from 'node:fs/promises';
import { promisify } from 'node:util';

const text = await readFile('config.json', 'utf8');
const readScoreAsync = promisify(readScore);
```

You wrote your own `promisify` in Topic 34. It works for every function that follows this convention.

## Key points

- **`null` means no error.** Don't pass `false` or a text.
- **Forgetting `return`** after the error is the classic bug: the code goes on and uses `undefined`.
- **Don't `throw` inside** an async callback: nobody can catch it, and in Node the process stops.
- **You'll still see it** in old packages, in AWS code and in interviews.

## Remember

- `(error, data)`: error first, `null` if all is well.
- `if (error) return …` is always the first line.
