## Remember

**`undefined`** means no value was set. **`null`** means a developer set it to empty on purpose.

## Answer

JavaScript gives `undefined` for a variable without a value, a missing property, or a function without `return`. So `undefined` means "not there yet", and `null` means "nothing, and I mean it".

## Add this

- Default parameters are used for `undefined`, not for `null`.
- `??` gives a fallback for both. `||` also replaces `0`, `''` and `false`, which is often a bug.

## Proof

```js run
const settings = { volume: 0, theme: null };
console.log(settings.volume || 50, settings.volume ?? 50);
console.log(settings.theme ?? 'dark', settings.language);

const greet = (name = 'guest') => name;
console.log(greet(undefined), greet(null));
console.log(JSON.stringify({ a: undefined, b: null }));
```

```output
50 0
dark undefined
guest null
{"b":null}
```

## Trap

Using `||` for defaults. A volume of `0` becomes 50. Say this example in the interview: it shows you have met the bug.

## Follow-ups

### How do you check for both at once?

`value == null`, or `value ?? fallback` when you want a fallback.

### What happens to undefined in JSON?

The property is left out of an object, and in an array it becomes `null`. JSON itself only knows `null`.
