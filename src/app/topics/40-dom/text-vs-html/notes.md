## Definition

**`textContent`** sets plain text. **`innerHTML`** reads the text as HTML and builds elements from it.

With text from users, `innerHTML` is dangerous: they can run their own code on your page. That attack is called **XSS** (cross-site scripting).

## Example

```js run dom
document.body.innerHTML = '<p id="a"></p><p id="b"></p>';
const [a, b] = document.querySelectorAll('p');
const text = 'I am <b>bold</b>';

a.textContent = text;
b.innerHTML = text;

console.log(a.children.length, a.textContent);
console.log(b.children.length, b.textContent);
```

```output
0 I am <b>bold</b>
1 I am bold
```

## How it works

**The attack.** Somebody writes this as their name. The image doesn't exist, so `onerror` runs:

```js run dom
const name = '<img src="x:" onerror="window.hacked = true">';
const p = document.createElement('p');
document.body.append(p);

p.innerHTML = name;
await new Promise((resolve) => setTimeout(resolve, 50));
console.log('hacked:', window.hacked === true);

p.textContent = name;
console.log(p.children.length);
```

```output
hacked: true
0
```

A real attacker wouldn't set a variable. They'd send the login data of every visitor to their own server.

**What to do:**

| You want…                            | Use                                       |
| ------------------------------------ | ----------------------------------------- |
| to show text                         | `textContent`                             |
| to build elements                    | `createElement`, `append`                 |
| HTML that you wrote yourself         | `innerHTML` is fine                       |
| HTML from users (a rich text editor) | clean it first: `DOMPurify`, or `setHTML` |

`element.setHTML(html)` is new: it removes everything dangerous by itself. Not all browsers have it yet.

**`innerText`** is the third one. It gives only the visible text and knows line breaks, but it's slow, because the browser must calculate the layout first.

## Key points

- **`innerHTML +=`** builds everything inside again: listeners and typed text get lost.
- **Frameworks protect you:** `{{ name }}` in Angular or `{name}` in React is plain text. The dangerous doors have scary names, like `dangerouslySetInnerHTML`.
- **A `<script>` in `innerHTML` doesn't run,** but `onerror` and others do. So it's no protection.
- **A second wall:** a Content Security Policy (CSP) in the server's headers.

## Remember

- Text from users → `textContent`. Always.
- `innerHTML` only with HTML that you wrote.
