## Definition

**Measure before you make something faster.** `performance.now()` gives you the time in milliseconds with decimals. Run the code many times, because one run says nothing.

Your feeling about what's slow is wrong surprisingly often.

## Example

```js run
function measure(fn, runs = 9) {
  const times = [];
  for (let i = 0; i < runs; i++) {
    const start = performance.now();
    fn();
    times.push(performance.now() - start);
  }
  return times.sort((a, b) => a - b)[Math.floor(runs / 2)]; // the median
}

const small = Array.from({ length: 1_000 }, (_, i) => i);
const big = Array.from({ length: 1_000_000 }, (_, i) => i);

const sum = (list) => list.reduce((total, n) => total + n, 0);
console.log(measure(() => sum(big)) > measure(() => sum(small)));
```

```output
true
```

## How it works

**Why many runs?** The engine watches your code and makes it faster after some time (JIT). The first run is slow. And sometimes the [[garbage-collection|garbage collector]] or another program disturbs. So take the **median**, the value in the middle: it ignores extreme ones.

**Why not `Date.now()`?** It has only whole milliseconds, and it can jump when the clock of the computer is corrected.

**Marks** show up in the Performance panel, next to the work of the browser:

```js run
performance.mark('search-start');
[...'abcdefgh'].sort();
performance.mark('search-end');

const entry = performance.measure('search', 'search-start', 'search-end');
console.log(entry.name, entry.duration >= 0);
```

```output
search true
```

**The right order:**

1. Is there a problem at all? Ask real users or measure on a slow phone.
2. Where? The Performance panel shows the slowest part.
3. Change **one** thing.
4. Measure again. Not faster? Take it back.

## Key points

- **Test with real amounts.** With 10 items everything is fast.
- **Throttle the CPU** in the DevTools (4× slower). Your computer isn't the phone of your users.
- **The network is often the real reason,** not your loop.
- **Small tests can lie:** if you don't use the result, the engine may skip the work.
- **Browsers round the time a bit** for safety reasons.

## Remember

- Measure, change one thing, measure again.
- Many runs, take the median.
