## Remember

**Measure first**, then: send less, send it later, and never block the main thread for long.

## Answer

I look at the three Core Web Vitals: LCP for loading, INP for reacting, CLS for jumping. For loading I split the bundle, load the rest lazily and make images smaller. For reacting I break up long tasks or move them to a worker. Against jumping I give images a size.

## Add this

- "Good" is LCP up to 2.5 s, INP up to 200 ms and CLS up to 0.1, for at least 75% of the visits.
- Never lazy-load the biggest image at the top: that makes LCP worse. Use `fetchpriority="high"` for it.

## Proof

```js run
const request = () => new Promise((resolve) => setTimeout(resolve, 150));
async function time(work) {
  const start = performance.now();
  await work();
  return performance.now() - start;
}

const oneByOne = await time(async () => {
  await request();
  await request();
});
const together = await time(() => Promise.all([request(), request()]));
console.log('together is faster:', together < oneByOne);
```

```output
together is faster: true
```

## Trap

Starting with small tricks in loops. The big things are almost always the network, too much JavaScript, and large images. Without a measurement you are guessing.

## Follow-ups

### How do you measure it?

Lighthouse and the Performance panel on my own machine, with a slow network and CPU. For real users, the `web-vitals` library or the Chrome UX Report, because real phones are slower than mine.

### What is code splitting?

The bundler cuts the app into files, and `import()` loads one only when it is needed, for example when a route opens.

### A list with 10,000 rows is slow. What do you do?

Draw only the rows that are visible (virtual scrolling), or show pages. For long static pages, the CSS `content-visibility: auto` helps too.
