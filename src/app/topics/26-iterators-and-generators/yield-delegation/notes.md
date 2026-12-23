## Definition

**`yield*`** gives out all values of another iterable, one by one, as if they were your own.

It's the clean way to combine generators, and to walk through trees.

## Example

```js run
function* konoha() {
  yield 'Naruto';
  yield 'Hinata';
}
function* everybody() {
  yield* konoha();
  yield* ['Gaara', 'Temari'];
  yield 'Iruka';
}

console.log([...everybody()]);
```

```output
['Naruto', 'Hinata', 'Gaara', 'Temari', 'Iruka']
```

## How it works

Compare `yield` and `yield*`:

```js run
function* demo() {
  yield [1, 2]; // one value: the array
  yield* [1, 2]; // two values
}
console.log([...demo()]);
```

```output
[[1, 2], 1, 2]
```

**Trees become simple.** The generator calls itself for each child:

```js run
const folder = {
  name: 'src',
  children: [{ name: 'app', children: [{ name: 'main.ts' }] }, { name: 'index.html' }],
};

function* walk(node, depth = 0) {
  yield `${'  '.repeat(depth)}${node.name}`;
  for (const child of node.children ?? []) yield* walk(child, depth + 1);
}

for (const line of walk(folder)) console.log(line);
```

```output
src
  app
    main.ts
  index.html
```

The big advantage over a function that returns an array: you can stop when you've found something, and the rest of the tree is never visited.

**`yield*` has a value:** what the inner generator returns.

```js run
function* inner() {
  yield 'working';
  return 42;
}
function* outer() {
  const result = yield* inner();
  yield `result: ${result}`;
}
console.log([...outer()]);
```

```output
['working', 'result: 42']
```

## Key points

- **Works with every iterable:** arrays, strings, Maps, other generators.
- **A string gives letters:** `yield* 'abc'` gives three values.
- **`next(value)` and `throw`** are passed on to the inner generator.
- **Very deep trees** make it slower, because each value travels through all levels.

## Remember

- `yield` gives one value, `yield*` gives them all.
- Recursion + `yield*` = walk a tree.
