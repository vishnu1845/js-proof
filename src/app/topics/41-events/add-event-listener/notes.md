## Definition

**`addEventListener(type, fn, options)`** calls your function every time an event happens on an element.

You can add as many listeners as you like, also several for the same event.

## Example

```js run dom
document.body.innerHTML = '<button>Train</button>';
const button = document.querySelector('button');

button.addEventListener('click', () => console.log('power +1'));
button.addEventListener('click', () => console.log('sweat +1'));

button.click(); // like a real click
```

```output
power +1
sweat +1
```

## How it works

Pass the function itself, without `( )`. With `save()` you would call it right now and pass its result.

**The options** are the third argument:

| Option          | What it does                                             |
| --------------- | -------------------------------------------------------- |
| `once: true`    | runs one time, then removes itself                       |
| `signal`        | removes the listener when the signal is aborted          |
| `passive: true` | "I will not call `preventDefault`", for smooth scrolling |
| `capture: true` | listen on the way down (third lesson)                    |

```js run dom
document.body.innerHTML = '<button>Pay</button>';
const button = document.querySelector('button');

button.addEventListener('click', () => console.log('paid'), { once: true });

button.click();
button.click(); // nothing happens any more
```

```output
paid
```

**The same function is added only once.** The browser compares type, function and `capture`:

```js run dom
document.body.innerHTML = '<button>Hi</button>';
const button = document.querySelector('button');
const hello = () => console.log('hello');

button.addEventListener('click', hello);
button.addEventListener('click', hello); // ignored: already there
button.addEventListener('click', () => console.log('a new function each time'));

button.click();
```

```output
hello
a new function each time
```

**Why not `onclick`?** `button.onclick = fn` has room for only one function: the next one replaces it. And `onclick="…"` in HTML mixes code into the markup and is blocked by a strict security policy.

## Key points

- **Order:** listeners run in the order they were added.
- **An error in one listener** doesn't stop the others.
- **`passive`** is already the default for `wheel` and `touch` events on the whole page in most browsers.
- **In Angular, React and others** the framework does this for you, with the same events underneath.

## Remember

- Pass the function, don't call it.
- `once`, `signal`, `passive`, `capture`: the four options.
