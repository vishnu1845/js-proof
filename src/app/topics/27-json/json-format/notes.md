## Definition

**JSON** is a text format for data. It looks like a JavaScript object, but it's a **string** that you send, save and read.

`JSON.stringify` turns a value into text, `JSON.parse` turns the text back into a value.

## Example

```js run
const hero = { name: 'Luffy', crew: ['Zoro', 'Nami'] };

const text = JSON.stringify(hero);
console.log(typeof text, text);

const copy = JSON.parse(text);
console.log(copy.crew[1], copy === hero);
```

```output
string {"name":"Luffy","crew":["Zoro","Nami"]}
Nami false
```

## How it works

JSON knows only six things: objects, arrays, strings, numbers, `true`/`false`, and `null`. No functions, no `undefined`, no dates, no comments.

**The rules are stricter than in JavaScript:**

| JavaScript          | JSON                                                   |
| ------------------- | ------------------------------------------------------ |
| `{ name: 'Luffy' }` | `{ "name": "Luffy" }`: double quotes, also around keys |
| `[1, 2,]`           | no comma at the end                                    |
| `// comment`        | not allowed                                            |
| `undefined`, `NaN`  | don't exist                                            |

```js run
const isJson = (text) => {
  try {
    JSON.parse(text);
    return true;
  } catch {
    return false;
  }
};

console.log(isJson('{"a": 1}'));
console.log(isJson("{'a': 1}"));
console.log(isJson('{a: 1}'));
console.log(isJson('[1, 2,]'));
console.log(isJson('"just text"')); // a single value is valid JSON
```

```output
true
false
false
false
true
```

**Where you meet it:** API answers, `localStorage`, `package.json`, configuration files, and messages between programs in different languages.

## Key points

- **"JSON object" is a common mix-up.** Before `parse` it's text, after it a normal object.
- **`response.json()`** of `fetch` does the `parse` for you.
- **Parsed data has no type check.** The server can send anything: check it, or use a library like Zod.
- **`tsconfig.json` allows comments.** That's an extended format (JSONC), not JSON.

## Remember

- JSON is text. Double quotes, no extra commas, no comments.
- `stringify` to send, `parse` to read.
