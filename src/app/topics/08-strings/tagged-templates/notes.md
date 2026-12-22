## Definition

A **tagged template** is a function call written as ``tag`text ${value} text` ``. Instead of building a string, JavaScript calls `tag(strings, ...values)`: `strings` is an array of the literal text parts, and `values` are the evaluated `${}` expressions. The function can return anything. **`String.raw`** is a built-in tag that returns the text with backslashes kept as typed.

## Example

```js run
function show(strings, ...values) {
  console.log(strings);
  console.log(values);
  return 'whatever the tag returns';
}

const name = 'Itachi';
const rank = 'ANBU';
console.log(show`Name: ${name}, rank: ${rank}!`);
```

```output
['Name: ', ', rank: ', '!']
['Itachi', 'ANBU']
whatever the tag returns
```

## How it works

There's always **one more string than values**: the text before the first `${}`, between each pair, and after the last (possibly empty). To rebuild the normal result, interleave them: `strings[0] + values[0] + strings[1] + …`.

The tag decides what to do with each value before it's inserted. That makes tags good for:

- **escaping**: HTML, SQL or shell values, so user input can't break out (see the exercise);
- **formatting**: currency, dates, highlighting;
- **domain languages**: `css`, `html`, `gql` and `sql` tags in libraries, which also let editors highlight the embedded code.

`strings.raw` holds the text **as typed**, with escapes not processed. `String.raw` uses it, which is handy for Windows paths and regular expressions:

```js run
console.log(String.raw`C:\new\tab`); // \n and \t stay as typed
console.log('C:\\new\\tab'); // the same with a normal string
console.log(String.raw`\d+\.\d+`);
```

```output
C:\new\tab
C:\new\tab
\d+\.\d+
```

Details: the `strings` array is frozen and the **same object** every time that template is evaluated, so tags can cache work per call site. No parentheses: ``tag`…` `` is the call, and ``tag(`…`)`` would pass a single, already-built string instead.

## Key points

- **``tag`…` ``** calls `tag(strings, ...values)`.
- **`strings.length === values.length + 1`.**
- **The tag controls how values are inserted** and what is returned.
- **Use tags for escaping, formatting and embedded languages.**
- **`String.raw`** keeps backslashes as typed.

## Remember

- A tagged template is a function call that receives the text parts and the values separately.
- `String.raw` for paths and regex text.
