## Definition

A **regular expression** (regex) is a pattern for text. You use it to check, find or replace parts of a string.

Write it between slashes: `/ramen/i`. If the pattern is only known at run time, use `new RegExp(text, flags)`.

## Example

```js run
const pattern = /ramen/i; // i: big and small letters

console.log(pattern.test('I love Ramen!'));
console.log(pattern.test('I love sushi'));
console.log('one ramen, two ramen'.replace(/ramen/g, 'dango'));
```

```output
true
false
one dango, two dango
```

## How it works

**Two questions, two methods:** `test` says yes or no, `exec` gives you details about the first match:

```js run
const match = /(\d+) points/.exec('Goku has 9001 points');

console.log(match[0]); // the whole match
console.log(match[1]); // the first group
console.log(match.index);
console.log(/\d/.exec('no number'));
```

```output
9001 points
9001
9
null
```

**`^` and `$` mean start and end.** Without them the pattern may match anywhere, which is the most common mistake in checks:

```js run
console.log(/\d{4}/.test('my pin is 12345 ok')); // found somewhere
console.log(/^\d{4}$/.test('12345')); // the whole text must be 4 digits
console.log(/^\d{4}$/.test('1234'));
```

```output
true
false
true
```

**With `new RegExp` you write a string,** so every `\` must be doubled. And text from a user must be escaped first (see `RegExp.escape` later):

```js run
const word = 'zoro';

console.log(new RegExp(`\\b${word}\\b`, 'i').test('Where is Zoro?'));
console.log(/a\.b/.source === new RegExp('a\\.b').source);
```

```output
true
true
```

**Special characters** need a `\` if you mean them literally: `. * + ? ^ $ { } ( ) | [ ] \ /`. So a dot is `\.`, because `.` alone means "any character".

## Key points

- **For fixed text you don't need a regex:** `includes`, `startsWith` and `split` are simpler.
- **Test your pattern with texts that must NOT match.** That's where the bugs are.
- **Tools like regex101.com** explain a pattern part by part.
- **Write a comment** above every regex that is longer than a few characters.

## Remember

- `test` → true/false, `exec` → the match or `null`.
- Checking a whole text? `^…$`.
