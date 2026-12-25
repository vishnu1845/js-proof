## Problem

A linked list is a chain of nodes: `{ value, next }`, and the last `next` is `null`. Write `reverseList(head)`: turn the chain around and return the new first node.

## Examples

- `reverseList({ value: 1, next: { value: 2, next: null } })` → `{ value: 2, next: { value: 1, next: null } }`
- `reverseList({ value: 7, next: null })` → `{ value: 7, next: null }`
- `reverseList(null)` → `null`: an empty list

## Ask first

- **May I change the nodes?** Here yes: it is the usual solution, in place.
- **Can the list be empty?** Yes, then `head` is `null`.
- **Is there a cycle?** Not here.

## Hints

1. Every arrow must point to the node before it instead of the one after it.
2. When you change `current.next`, you lose the rest of the list. Save it first.
3. Three variables are enough: `previous`, `current` and `next`.

## Starter

```js
function reverseList(head) {
  // Your code here
}

const list = { value: 1, next: { value: 2, next: { value: 3, next: null } } };
console.log(JSON.stringify(reverseList(list))); // 3 → 2 → 1
```

## Tests

```js
const toList = (values) => values.reduceRight((next, value) => ({ value, next }), null);
const toArray = (node) => {
  const values = [];
  while (node && values.length < 100) {
    values.push(node.value);
    node = node.next;
  }
  return values;
};
test('three nodes', () => expect(toArray(reverseList(toList([1, 2, 3])))).toEqual([3, 2, 1]));
test('two nodes', () => expect(toArray(reverseList(toList(['a', 'b'])))).toEqual(['b', 'a']));
test('one node', () => expect(toArray(reverseList(toList([7])))).toEqual([7]));
test('an empty list', () => expect(reverseList(null)).toBe(null));
test('equal values', () => expect(toArray(reverseList(toList([1, 1, 2])))).toEqual([2, 1, 1]));
```

## Approach: Through an array

Time O(n), space O(n)

Collect the values, then build a new list from them. It is correct and easy to say, but it needs memory for a second copy.

```js
function reverseList(head) {
  const values = [];
  for (let node = head; node; node = node.next) values.push(node.value);

  let reversed = null;
  for (const value of values) reversed = { value, next: reversed };
  return reversed;
}
```

## Approach: Three pointers

Time O(n), space O(1)

Walk along the chain and turn one arrow at a time: save the next node, point back, step forward. When `current` is `null`, `previous` is the new head.

```js
function reverseList(head) {
  let previous = null;
  let current = head;

  while (current) {
    const next = current.next; // save the rest first
    current.next = previous; // turn the arrow
    previous = current;
    current = next;
  }

  return previous;
}
```

## Watch

```js
reverseList({ value: 1, next: { value: 2, next: { value: 3, next: null } } });
```

## Remember

With linked lists, save `next` before you change it. Draw three boxes and move the arrows by hand once, then the code writes itself.

## Mistakes

- Setting `current.next` before saving it: the rest of the list is lost.
- Returning `head` or `current`. `head` is now the last node, and `current` is `null`.

## Follow-ups

### Can you do it with recursion?

Yes: reverse the rest, then `head.next.next = head` and `head.next = null`. It uses the call stack, so O(n) space, and a very long list overflows it.

### How do you find a cycle in a linked list?

Two pointers, one step and two steps at a time. If there is a cycle, the fast one meets the slow one.
