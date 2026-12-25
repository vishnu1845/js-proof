## Problem

A tree node is `{ value, left, right }`, and a missing child is just not there. Write `treeLevels(root)`: return the values level by level, from left to right.

## Examples

- `treeLevels({ value: 1, left: { value: 2 }, right: { value: 3 } })` → `[[1], [2, 3]]`
- `treeLevels({ value: 1, right: { value: 3, left: { value: 4 } } })` → `[[1], [3], [4]]`
- `treeLevels(null)` → `[]`: an empty tree

## Ask first

- **One list or one per level?** Here one array per level.
- **Can the tree be empty?** Yes, then `root` is `null`.

## Hints

1. Think of a queue at a shop: the first one in is the first one out.
2. Take the nodes of one level, write down their values, and collect their children for the next level.
3. Repeat until a level has no nodes.

## Starter

```js
function treeLevels(root) {
  // Your code here
}

console.log(treeLevels({ value: 1, left: { value: 2 }, right: { value: 3 } })); // [[1], [2, 3]]
```

## Tests

```js
const tree = {
  value: 'a',
  left: { value: 'b', left: { value: 'd' } },
  right: { value: 'c', left: { value: 'e' }, right: { value: 'f' } },
};
test('three levels', () => expect(treeLevels(tree)).toEqual([['a'], ['b', 'c'], ['d', 'e', 'f']]));
test('one node', () => expect(treeLevels({ value: 1 })).toEqual([[1]]));
test('an empty tree', () => expect(treeLevels(null)).toEqual([]));
test('a tree with only right children', () =>
  expect(treeLevels({ value: 1, right: { value: 2, right: { value: 3 } } })).toEqual([
    [1],
    [2],
    [3],
  ]));
test('works with the value 0', () =>
  expect(treeLevels({ value: 0, left: { value: 0 } })).toEqual([[0], [0]]));
```

## Approach: Recursion with a level number

Time O(n), space O(n)

Go down the tree and carry the level along. Each node adds its value to the array of its level. This is depth first, but the level number puts every value in the right place.

```js
function treeLevels(root) {
  const levels = [];

  function visit(node, level) {
    if (!node) return;
    levels[level] ??= [];
    levels[level].push(node.value);
    visit(node.left, level + 1);
    visit(node.right, level + 1);
  }

  visit(root, 0);
  return levels;
}
```

## Approach: Level by level

Time O(n), space O(n)

Breadth first search: keep the nodes of the current level, read their values, then replace the level with all their children. This is the answer the question is asking for.

```js
function treeLevels(root) {
  const levels = [];
  let level = root ? [root] : [];

  while (level.length) {
    levels.push(level.map((node) => node.value));
    level = level.flatMap((node) => [node.left, node.right]).filter(Boolean);
  }

  return levels;
}
```

## Watch

```js
treeLevels({ value: 1, left: { value: 2 }, right: { value: 3, left: { value: 4 } } });
```

## Remember

"Level by level" or "the shortest way" means breadth first: a queue. "Every path" or "how deep" means depth first: recursion.

## Mistakes

- Forgetting the empty tree: `root.value` on `null` throws.
- Checking `if (node.value)` instead of `if (node)`: a node with the value 0 disappears.

## Follow-ups

### How deep is the tree?

One line of recursion: `depth = (node) => (node ? 1 + Math.max(depth(node.left), depth(node.right)) : 0)`.

### Where do you meet trees in frontend work?

The DOM, a comment thread, a menu, a folder view, the component tree. Finding an element by going through its children is the same walk.
