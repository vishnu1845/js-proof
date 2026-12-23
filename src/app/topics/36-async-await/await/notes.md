## Definition

**`await`** pauses the async function until a [[promise|promise]] is settled. Then it gives you the value, or throws the error.

Only that function pauses. The rest of the program goes on: clicks, timers and other code still run.

## Example

```js run
const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));

async function cook() {
  console.log('cooking…');
  const dish = await wait(10, 'ramen');
  console.log(dish, 'is ready');
}

cook();
console.log('meanwhile, I train');
```

```output
cooking…
meanwhile, I train
ramen is ready
```

## How it works

`await` is a nicer way to write `then`. The code after it is what you would put into the `then` [[callback|callback]]:

```js run
const load = async () => 5;

async function withAwait() {
  const n = await load();
  return n * 2;
}
const withThen = () => load().then((n) => n * 2);

console.log(await withAwait(), await withThen());
```

```output
10 10
```

**Values that aren't promises** work too, but the function still pauses for a moment. So the order changes even if there is nothing to wait for:

```js run
async function show() {
  const value = await 42; // not a promise
  console.log('value', value);
}
show();
console.log('first me');
```

```output
first me
value 42
```

**A rejected promise throws at the `await`.** That's why normal `try/catch` works:

```js run
try {
  await Promise.reject(new Error('no signal'));
  console.log('never printed');
} catch (error) {
  console.log(error.message);
}
```

```output
no signal
```

**Things can change while you wait.** After an `await`, other code may have run. Check values again if they matter:

```js run
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let selected = 'naruto';

async function open(name) {
  await wait(5);
  console.log(name, name === selected ? 'show it' : 'too late, ignore it');
}
open('naruto');
selected = 'sasuke'; // the user clicked something else
```

```output
naruto too late, ignore it
```

## Key points

- **`await` works in async functions and at the top level of modules.** In a normal function it's a syntax error.
- **It doesn't block the thread.** That's the difference to a long loop.
- **The rest of the function is a [[microtask|microtask]]:** it runs after the current code, before timers.
- **One `await` = one pause.** Two calls that don't need each other shouldn't wait one after the other.

## Remember

- `await` pauses the function, not the program.
- After an `await`, the world may have changed.
