## Problem

Write `isPrime(n)`: it returns `true` when the whole number `n` is prime. A prime is bigger than 1 and can be divided only by 1 and itself.

## Examples

- `isPrime(7)` → `true`
- `isPrime(9)` → `false`: 9 is 3 × 3
- `isPrime(1)` → `false`: primes start at 2

## Ask first

- **What about 0, 1 and negative numbers?** They are not prime.
- **How big can n be?** For big numbers, the square root trick matters.

## Hints

1. Handle everything below 2 first.
2. Try to divide `n` by 2, 3, 4… If one of them leaves no rest, `n` is not prime.
3. You can stop when `i * i` is bigger than `n`.

## Starter

```js
function isPrime(n) {
  // Your code here
}

console.log(isPrime(7)); // true
```

## Tests

```js
test('finds small primes', () => expect([2, 3, 5, 7, 11, 13].every(isPrime)).toBe(true));
test('0, 1 and negative numbers are not prime', () =>
  expect([0, 1, -7].some((n) => isPrime(n))).toBe(false));
test('even numbers above 2 are not prime', () => expect(isPrime(18)).toBe(false));
test('squares of primes are not prime', () =>
  expect([4, 9, 25, 49].some((n) => isPrime(n))).toBe(false));
test('works for a bigger prime', () => expect(isPrime(7919)).toBe(true));
```

## Approach: Try every number

Time O(n), space O(1)

Divide by every number from 2 up to `n - 1`. If nothing divides it, it is prime.

```js
function isPrime(n) {
  if (n < 2) return false;

  for (let i = 2; i < n; i++) {
    if (n % i === 0) return false;
  }

  return true;
}
```

## Approach: Stop at the square root

Time O(√n), space O(1)

Divisors come in pairs: 36 is 4 × 9. One of the two is never bigger than the square root. So if nothing up to √n divides `n`, nothing above it will.

```js
function isPrime(n) {
  if (n < 2) return false;

  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }

  return true;
}
```

## Watch

```js
isPrime(29);
```

## Remember

Divisors come in pairs, so checking up to the square root is enough. For 1,000,003 that is 1,000 checks instead of a million.

## Mistakes

- Forgetting that 1 is not prime.
- Writing `i * i < n`: then 9 and 25 look prime. It must be `<=`.
- Returning `true` inside the loop after the first number that doesn't divide.

## Follow-ups

### Find all primes up to n. Do you call isPrime for each?

It works, but the Sieve of Eratosthenes is faster: make a list of true values, and for each prime cross out its multiples. That is about O(n log log n).

### Can you skip more numbers?

Yes. Check 2 on its own, then only odd numbers. It halves the work, but the big O stays O(√n).
