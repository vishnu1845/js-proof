## Remember

**Type coercion** is converting a value from one type to another, by JavaScript itself (implicit) or by you (explicit).

## Answer

With `+`, if one of the two sides is a string, the other side becomes text too. The other math operators turn both sides into numbers. In an `if`, every value becomes `true` or `false`. I convert by hand with `Number()`, `String()` or `Boolean()`, so the reader sees it.

## Add this

- The falsy values are `false`, `0`, `-0`, `0n`, `''`, `null`, `undefined` and `NaN`. In browsers `document.all` is one more, an old exception. Everything else is truthy, also `[]`, `{}` and `'0'`.
- An object is converted with `Symbol.toPrimitive`, `valueOf` or `toString`. An empty array becomes `''`.

## Proof

```js run
console.log(1 + '2', '3' - 1, '3' * '2');
console.log([] + [], [] + {});
console.log(Boolean('0'), Boolean([]), Boolean(''));
console.log(1 < 2 < 3, 3 > 2 > 1);
```

```output
12 2 6
 [object Object]
true true false
true false
```

## Trap

`1 + 2 + '3'` is `'33'`, not `'123'`. It goes from left to right, so `1 + 2` is added first. `3 > 2 > 1` is `false`. It is read from left to right: `3 > 2` is `true`, then `true > 1` becomes `1 > 1`.

## Follow-ups

### Why is [] == false true, when [] is truthy?

`==` doesn't ask if `[]` is truthy. It converts both sides to numbers: `[]` becomes `''`, then `0`, and `false` becomes `0`.

### What is the difference between Number('12px') and parseInt('12px', 10)?

`Number` wants the whole text to be a number, so it gives `NaN`. `parseInt` reads as far as it can and gives `12`.
