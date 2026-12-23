## Definition

You can also send something **into** a generator: `next(value)` makes `value` the result of the `yield` where it's waiting.

`return(value)` ends it early, and `throw(error)` throws an error at that `yield`.

## Example

```js run
function* chat() {
  const name = yield 'What is your name?';
  const age = yield `Hi ${name}, how old are you?`;
  return `${name} is ${age}`;
}

const talk = chat();
console.log(talk.next().value);
console.log(talk.next('Killua').value);
console.log(talk.next(12));
```

```output
What is your name?
Hi Killua, how old are you?
{value: 'Killua is 12', done: true}
```

## How it works

`yield` has two directions: it gives a value out, pauses, and when it goes on, the expression `yield …` _becomes_ what you passed to `next`.

**The first `next(value)` is lost.** At that moment no `yield` is waiting yet:

```js run
function* listen() {
  while (true) console.log('got', yield);
}

const it = listen();
it.next('nobody hears this');
it.next('hello');
```

```output
got hello
```

**`throw` lets the generator handle an error** with a normal `try/catch`:

```js run
function* worker() {
  try {
    yield 'working';
  } catch (error) {
    console.log('caught inside:', error.message);
    yield 'plan B';
  }
}

const job = worker();
console.log(job.next().value);
console.log(job.throw(new Error('no power')).value);
```

```output
working
caught inside: no power
plan B
```

**This is how `async/await` was born.** A small runner waits for each [[promise|promise]] that comes out, and sends the result back in:

```js run
function run(generator) {
  const it = generator();
  const step = (value) => {
    const { value: promise, done } = it.next(value);
    if (!done) promise.then(step);
  };
  step();
}

run(function* () {
  const user = yield Promise.resolve('Gon'); // reads like await
  console.log('user is', user);
});
```

```output
user is Gon
```

## Key points

- **You rarely need this in app code.** `for...of` uses only the simple direction.
- **Redux-Saga** is a well-known library built on it.
- **`return(value)`** still runs the `finally` blocks.
- **In an interview:** "`await` is like `yield` with a runner around it".

## Remember

- `next(value)`: the waiting `yield` becomes `value`. The first one is lost.
- `throw` → error inside, `return` → end.
