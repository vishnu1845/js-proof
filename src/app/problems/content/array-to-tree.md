## Problem

The server sends a flat list. Each item has an `id` and a `parentId`, which is `null` at the top. Write `arrayToTree(items)`: return the top items, each with its `children`.

## Usage

```js
const comments = [
  { id: 1, parentId: null, text: 'Best arc?' },
  { id: 2, parentId: 1, text: 'Marineford' },
];

arrayToTree(comments);
// [{ id: 1, parentId: null, text: 'Best arc?', children: [
//   { id: 2, parentId: 1, text: 'Marineford', children: [] },
// ] }]
```

## Ask first

- **Can a child come before its parent?** Yes, so don't count on the order.
- **Can there be more than one top item?** Yes, the result is an array.
- **Can a parent be missing?** Not here. In real data, decide if you skip the item or show it at the top.

## Hints

1. The children of an item are all items whose `parentId` is its `id`.
2. That works with `filter` and recursion, but it searches the whole list for every item.
3. First put a copy of every item, with an empty `children`, into a `Map` by id. Then each item can find its parent in one step.

## Starter

```js
function arrayToTree(items) {
  // Your code here
}

const items = [
  { id: 1, parentId: null },
  { id: 2, parentId: 1 },
];
console.log(JSON.stringify(arrayToTree(items)));
```

## Tests

```js
const leaf = (id, parentId, children = []) => ({ id, parentId, children });
test('one child', () =>
  expect(
    arrayToTree([
      { id: 1, parentId: null },
      { id: 2, parentId: 1 },
    ]),
  ).toEqual([leaf(1, null, [leaf(2, 1)])]));
test('three levels, two top items', () =>
  expect(
    arrayToTree([
      { id: 1, parentId: null },
      { id: 2, parentId: 1 },
      { id: 3, parentId: 2 },
      { id: 4, parentId: null },
    ]),
  ).toEqual([leaf(1, null, [leaf(2, 1, [leaf(3, 2)])]), leaf(4, null)]));
test('a child can come before its parent', () =>
  expect(
    arrayToTree([
      { id: 2, parentId: 1 },
      { id: 1, parentId: null },
    ]),
  ).toEqual([leaf(1, null, [leaf(2, 1)])]));
test('keeps the other fields', () =>
  expect(arrayToTree([{ id: 1, parentId: null, text: 'Hi' }])[0].text).toBe('Hi'));
test('does not change the input', () => {
  const input = [{ id: 1, parentId: null }];
  arrayToTree(input);
  expect(input).toEqual([{ id: 1, parentId: null }]);
});
test('an empty list', () => expect(arrayToTree([])).toEqual([]));
```

## Approach: Filter and recursion

Time O(n²), space O(n)

Find the items of one parent, then ask the same question for each of them. Very short, and fine for a small menu. With thousands of comments it gets slow.

```js
function arrayToTree(items, parentId = null) {
  return items
    .filter((item) => item.parentId === parentId)
    .map((item) => ({ ...item, children: arrayToTree(items, item.id) }));
}
```

## Approach: A Map of nodes

Time O(n), space O(n)

First make all nodes. Then put each one into the `children` of its parent. It works in any order, because the Map holds the same node objects that end up in the tree.

```js
function arrayToTree(items) {
  const nodes = new Map(items.map((item) => [item.id, { ...item, children: [] }]));
  const roots = [];

  for (const node of nodes.values()) {
    if (node.parentId === null) roots.push(node);
    else nodes.get(node.parentId).children.push(node);
  }

  return roots;
}
```

## Watch

```js
const menu = [
  { id: 1, parentId: null },
  { id: 2, parentId: 1 },
  { id: 3, parentId: 1 },
];
console.log(JSON.stringify(arrayToTree(menu)));
```

## Remember

When items point to each other by id, build a Map from id to node first. After that every link is one step.

## Mistakes

- Adding `children` to the original items: it changes the caller's data.
- Checking `if (!node.parentId)`: a parent with the id 0 looks like no parent.

## Follow-ups

### Now the other way: turn a tree into a flat list.

Recursion with `flatMap`: `flatten = (nodes) => nodes.flatMap(({ children, ...item }) => [item, ...flatten(children)])`.

### How would you show 10,000 comments?

Don't render them all. Load the children when a thread opens, or draw only the visible rows (virtual scrolling).
