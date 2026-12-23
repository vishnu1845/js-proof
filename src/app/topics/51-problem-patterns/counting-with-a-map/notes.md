## Definition

Go through the data **once** and write down in a `Map` what you've seen: **how often**, **where**, or simply **that**. After that, every question is answered in O(1).

It's the most useful pattern of all. It turns O(n²) into O(n).

## Example

```js run
function countItems(items) {
  const counts = new Map();
  for (const item of items) counts.set(item, (counts.get(item) ?? 0) + 1);
  return counts;
}

const counts = countItems('mississippi');
console.log(counts);
console.log([...counts].filter(([, count]) => count === 1).map(([letter]) => letter));
```

```output
Map(4) {'m' => 1, 'i' => 4, 's' => 4, 'p' => 2}
['m']
```

## How it works

**Three things to remember, three kinds of problems:**

| In the map        | Answers                                    |
| ----------------- | ------------------------------------------ |
| value → **count** | how often? anagram? which one is unique?   |
| value → **index** | where was it? is my partner already there? |
| key → **list**    | groups                                     |

**"Have I seen my partner?"** Instead of comparing all pairs, ask for each number: what do I need, and was it already here?

```js run
function twoSum(numbers, target) {
  const places = new Map(); // number → index
  for (const [i, n] of numbers.entries()) {
    const partner = target - n;
    if (places.has(partner)) return [places.get(partner), i];
    places.set(n, i);
  }
  return null;
}

console.log(twoSum([2, 11, 7, 15], 9));
```

```output
[0, 2]
```

**Groups need a good key.** Words that are anagrams have the same letters. So the sorted letters are the key: `'tea'` and `'eat'` → `'aet'`.

## Key points

- **First ask, then write in.** Otherwise a number finds itself as its partner.
- **`Map` or object?** `Map`: keys of any type, no surprises with `__proto__`.
- **The price:** O(n) memory.
- **Problems with this pattern:** [Two Sum](/problems/two-sum), [Valid Anagram](/problems/valid-anagram), [First Unique Character](/problems/first-unique-character).

## Remember

- One loop, one `Map`: count, index or list.
- "Have I seen it before?" → `Set` or `Map`.
