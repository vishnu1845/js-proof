import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'house-robber',
    kind: 'write',
    title: 'Most money without neighbors',
    level: 'medium',
    interview: true,
    prompt:
      'A row of houses with money in each. You can’t take money from two houses **next to each other**. Write `mostMoney(houses)`: return the highest possible amount.',
    starter: `function mostMoney(houses) {
  return houses.filter((_, i) => i % 2 === 0).reduce((sum, money) => sum + money, 0);
}
`,
    solution: `function mostMoney(houses) {
  let before = 0; // best up to the house before the last one
  let now = 0; // best up to the last house

  for (const money of houses) {
    [before, now] = [now, Math.max(now, before + money)];
  }
  return now;
}
`,
    tests: `test('examples', () => {
  expect(mostMoney([1, 2, 3, 1])).toBe(4);
  expect(mostMoney([2, 7, 9, 3, 1])).toBe(12);
});
test('not only every second house', () => {
  expect(mostMoney([5, 1, 1, 5])).toBe(10);
});
test('edge cases', () => {
  expect(mostMoney([])).toBe(0);
  expect(mostMoney([7])).toBe(7);
});`,
    hints: [
      'Think only about the last house: take it, or leave it?',
      'Take it: its money + the best up to two houses before. Leave it: the best up to the house before.',
    ],
    explanation:
      'One sentence is the whole solution: `best(i) = max(best(i - 1), best(i - 2) + money[i])`. The rest is the same as with the stairs.',
  },
  {
    id: 'coin-change',
    kind: 'write',
    title: 'The fewest coins',
    level: 'hard',
    interview: true,
    prompt:
      'Write `fewestCoins(coins, amount)`. You have as many coins of each kind as you like. Return the smallest number of coins that gives exactly `amount`, or `-1` if it’s impossible.',
    starter: `function fewestCoins(coins, amount) {
  let count = 0;
  for (const coin of coins.toSorted((a, b) => b - a)) {
    count += Math.floor(amount / coin);
    amount %= coin;
  }
  return amount === 0 ? count : -1;
}
`,
    solution: `function fewestCoins(coins, amount) {
  const best = Array(amount + 1).fill(Infinity); // best[i] = fewest coins for the amount i
  best[0] = 0;

  for (let i = 1; i <= amount; i++) {
    for (const coin of coins) {
      if (coin <= i) best[i] = Math.min(best[i], best[i - coin] + 1);
    }
  }
  return best[amount] === Infinity ? -1 : best[amount];
}
`,
    tests: `test('normal coins', () => {
  expect(fewestCoins([1, 2, 5], 11)).toBe(3);
});
test('the biggest coin first would be wrong', () => {
  expect(fewestCoins([1, 3, 4], 6)).toBe(2);
});
test('impossible, and nothing', () => {
  expect(fewestCoins([2], 3)).toBe(-1);
  expect(fewestCoins([5], 0)).toBe(0);
});`,
    hints: [
      "`best[i]` = the fewest coins for the amount `i`. What's `best[0]`?",
      'The last coin was one of the coins. Then the rest was `i - coin`: `best[i - coin] + 1`.',
    ],
    explanation:
      "The starter is greedy and fails for 6 with [1, 3, 4]: it takes 4 + 1 + 1. DP finds 3 + 3. That's the best example to explain the difference.",
  },
] satisfies Exercise[];
