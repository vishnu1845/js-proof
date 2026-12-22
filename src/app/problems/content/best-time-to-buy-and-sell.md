## Problem

`prices[i]` is the price of a stock on day `i`. Buy on one day, sell on a later day. Write `maxProfit(prices)`: the biggest possible profit, or 0 if there is none.

## Examples

- `maxProfit([7, 1, 5, 3, 6, 4])` → `5`: buy at 1, sell at 6
- `maxProfit([7, 6, 4, 3])` → `0`: the price only falls, so don't buy
- `maxProfit([2, 9, 1, 4])` → `7`: the lowest price is not always the right day

## Ask first

- **How many times can I buy and sell?** Here once.
- **Can I sell on the same day?** It gives 0, so it doesn't matter.

## Hints

1. The simple way: try every pair of buy day and later sell day.
2. If you sell today, which day was the best to buy? The cheapest day so far.
3. Keep two values while you walk: the lowest price so far, and the best profit so far.

## Starter

```js
function maxProfit(prices) {
  // Your code here
}

console.log(maxProfit([7, 1, 5, 3, 6, 4])); // 5
```

## Tests

```js
test('buys low and sells high', () => expect(maxProfit([7, 1, 5, 3, 6, 4])).toBe(5));
test('no profit possible', () => expect(maxProfit([7, 6, 4, 3])).toBe(0));
test('the lowest day is not always best', () => expect(maxProfit([2, 9, 1, 4])).toBe(7));
test('one day only', () => expect(maxProfit([5])).toBe(0));
test('no days', () => expect(maxProfit([])).toBe(0));
```

## Approach: Try every pair

Time O(n²), space O(1)

For each day, look at every later day and keep the biggest difference.

```js
function maxProfit(prices) {
  let best = 0;

  for (let buy = 0; buy < prices.length; buy++) {
    for (let sell = buy + 1; sell < prices.length; sell++) {
      best = Math.max(best, prices[sell] - prices[buy]);
    }
  }

  return best;
}
```

## Approach: Lowest price so far

Time O(n), space O(1)

Imagine selling on each day. The best day to buy was the cheapest one before it, and we can carry that along. So one pass is enough.

```js
function maxProfit(prices) {
  let lowest = Infinity;
  let best = 0;

  for (const price of prices) {
    lowest = Math.min(lowest, price);
    best = Math.max(best, price - lowest);
  }

  return best;
}
```

## Watch

```js
maxProfit([7, 1, 5, 3, 6, 4]);
```

## Remember

Don't look back at every earlier item. Carry the one fact about them that matters, here the lowest price.

## Mistakes

- Taking the lowest and the highest price of the list. The highest may come before the lowest.
- Starting `lowest` at 0: no price is lower, so the profit is wrong.

## Follow-ups

### You may buy and sell as often as you like.

Add up every rise from one day to the next: `if (today > yesterday) total += today - yesterday`.

### Return the two days, not the profit.

Also remember the index of the lowest price. When a better profit appears, save both indexes.
