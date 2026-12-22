## Problem

Write `reverseNumber(n)`: it returns the whole number `n` with its digits in reverse order. The sign stays.

## Examples

- `reverseNumber(123)` → `321`
- `reverseNumber(-45)` → `-54`: the minus sign stays in front
- `reverseNumber(1200)` → `21`: a number never starts with 0, so the zeros disappear

## Ask first

- **Can it be negative?** Yes, keep the sign.
- **What about zeros at the end?** 1200 becomes 21.
- **May I use strings?** Usually yes at first, then "now without strings".

## Hints

1. `n % 10` gives the last digit of a number. `Math.trunc(n / 10)` removes it.
2. Build the answer digit by digit: `result = result * 10 + digit`.
3. Work with `Math.abs(n)` and put the sign back at the end with `Math.sign(n)`.

## Starter

```js
function reverseNumber(n) {
  // Your code here
}

console.log(reverseNumber(123)); // 321
```

## Tests

```js
test('reverses the digits', () => expect(reverseNumber(123)).toBe(321));
test('keeps the minus sign', () => expect(reverseNumber(-45)).toBe(-54));
test('drops zeros at the end', () => expect(reverseNumber(1200)).toBe(21));
test('works for one digit', () => expect(reverseNumber(7)).toBe(7));
test('works for 0', () => expect(reverseNumber(0)).toBe(0));
```

## Approach: With a string

Time O(d), space O(d)

Turn the number into text, reverse the text, turn it back. `d` is the number of digits. Quick to write, so start here.

```js
function reverseNumber(n) {
  const reversed = String(Math.abs(n)).split('').reverse().join('');
  return Number(reversed) * Math.sign(n);
}
```

## Approach: With math

Time O(d), space O(1)

Take the last digit off the number and add it to the end of the answer, until nothing is left. This is what "without strings" asks for.

```js
function reverseNumber(n) {
  let rest = Math.abs(n);
  let result = 0;

  while (rest > 0) {
    const digit = rest % 10;
    result = result * 10 + digit;
    rest = Math.trunc(rest / 10);
  }

  return result * Math.sign(n);
}
```

## Watch

```js
reverseNumber(1204);
```

## Remember

`% 10` reads the last digit, `Math.trunc(n / 10)` removes it. The same loop solves digit sum, count digits, palindrome number and Armstrong number.

## Mistakes

- Using `n / 10` without `Math.trunc`: the loop goes on with 12.3, 1.23, 0.123…
- Using `Math.floor` on a negative number: it rounds down, so -4.5 becomes -5.
- Reversing `'-45'` as text gives `'54-'`, and `Number('54-')` is `NaN`.

## Follow-ups

### How do you check if a number is a palindrome?

Reverse it and compare with the original: `n === reverseNumber(n)`. Negative numbers need a rule: most people say they are not palindromes.

### How would you add up the digits?

Same loop, but `sum += digit` instead of building a number.
