## Remember

**`slice`** copies a part and changes nothing. **`splice`**, **`sort`**, **`push`** and **`pop`** change the original array.

## Answer

`shift`, `unshift`, `reverse` and `fill` change it too. `concat`, `map` and `filter` return a new array, and since ES2023 also `toSorted`, `toReversed`, `toSpliced` and `with`. I prefer these when other code uses the same array.

## Add this

- `sort()` compares as text by default, so pass `(a, b) => a - b` for numbers.
- `slice(start, end)`: the end isn't included. `splice(start, count)`: the second one is how many.

## Proof

```js run
const list = [10, 9, 1];
console.log(list.toSorted(), list);
console.log(
  list.sort((a, b) => a - b),
  list,
);

const letters = ['a', 'b', 'c', 'd'];
console.log(letters.slice(1, 3), letters);
console.log(letters.splice(1, 2), letters);
```

```output
[1, 10, 9] [10, 9, 1]
[1, 9, 10] [1, 9, 10]
['b', 'c'] ['a', 'b', 'c', 'd']
['b', 'c'] ['a', 'd']
```

## Trap

`const sorted = list.sort()` looks like a copy, but `sorted` and `list` are the same array. In React or Angular state this is a real bug.

## Follow-ups

### How do you empty an array?

`list = []` makes a new one, and others keep the old one. `list.length = 0` empties the array for everybody who holds it.

### Why is shift slower than pop?

`shift` removes the first item, so all others move one place. `pop` takes the last one and moves nothing.
