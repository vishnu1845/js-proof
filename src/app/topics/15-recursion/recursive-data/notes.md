## Definition

**Recursive data** is data that contains smaller pieces of the **same shape**: nested arrays, trees (a node with child nodes), JSON objects inside objects, folders inside folders, comments with replies, the DOM. Recursive functions fit it naturally: handle the current piece, then call yourself on each child.

## Example

```js run
const team = {
  name: 'Hokage',
  members: [
    {
      name: 'Kakashi',
      members: [
        { name: 'Naruto', members: [] },
        { name: 'Sakura', members: [] },
      ],
    },
    { name: 'Guy', members: [{ name: 'Lee', members: [] }] },
  ],
};

function allNames(node) {
  return [node.name, ...node.members.flatMap(allNames)]; // this node, then each subtree
}

function depth(node) {
  if (node.members.length === 0) return 1;
  return 1 + Math.max(...node.members.map(depth));
}

console.log(allNames(team));
console.log(depth(team));
```

```output
['Hokage', 'Kakashi', 'Naruto', 'Sakura', 'Guy', 'Lee']
3
```

## How it works

The pattern is always the same:

1. **Base case:** a leaf, a [[primitive|primitive]] value, an empty list. Return something simple.
2. **Recursive case:** for each child, call the function, then **combine** the results (concatenate, add, take the max, build a new object).

Nested arrays and objects work the same way; you just check the type to decide which case you're in:

```js run
function deepClone(value) {
  if (Array.isArray(value)) return value.map(deepClone);
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, deepClone(v)]));
  }
  return value; // primitives are the base case
}

const original = { name: 'Shikamaru', stats: { iq: 200, moves: ['shadow'] } };
const copy = deepClone(original);
copy.stats.moves.push('strategy');
console.log(original.stats.moves, copy.stats.moves);
```

```output
['shadow'] ['shadow', 'strategy']
```

(In real code, use `structuredClone`; this shows the shape of [[recursion|recursion]] over data.)

Things to watch:

- **Cycles:** an object that points back to itself makes naive recursion loop forever. Track visited objects in a `Set` (or `WeakSet`) when cycles are possible.
- **Depth:** data from users or the network can be nested very deeply; an explicit stack (lesson 3) is safer there.
- **Built-ins already do some of this:** `array.flat(Infinity)`, `structuredClone`, `JSON.stringify`.

## Key points

- **Recursive data contains smaller copies of its own shape.**
- **Recursive functions mirror the data:** handle the node, recurse into children, combine.
- **Type checks** (`Array.isArray`, `typeof`) pick the base or recursive case.
- **Watch for cycles** (use a `Set` of visited objects) and very deep input.

## Remember

- Trees and nested data: [[base-case|base case]] for leaves, recursion for children.
- Combine the children's results to build the answer.
