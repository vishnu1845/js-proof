## Definition

**XSS** (cross-site scripting) means: somebody gets **their JavaScript to run on your page**. Then it can do everything the logged-in user can do.

It happens when text from a user is used as HTML or as code.

## Example

```js run
const escapeHtml = (text) => text.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

const comment = '<img src="x" onerror="steal()">';

console.log(`<p>${comment}</p>`); // dangerous
console.log(`<p>${escapeHtml(comment)}</p>`); // only text
```

```output
<p><img src="x" onerror="steal()"></p>
<p>&#60;img src=&#34;x&#34; onerror=&#34;steal()&#34;&#62;</p>
```

## How it works

**Three kinds:**

| Kind          | How it gets in                                                                             |
| ------------- | ------------------------------------------------------------------------------------------ |
| **Stored**    | saved on the server, like a comment. Every visitor gets it                                 |
| **Reflected** | in the link: `?q=<script>…`, and the server prints it into the page                        |
| **DOM-based** | only in the browser: your script takes something from the URL and puts it into `innerHTML` |

**The rule: escape at the output, for the place where it goes.**

| Where               | Safe way                                                 |
| ------------------- | -------------------------------------------------------- |
| text in the page    | `textContent`, or `{{ }}` in your framework              |
| an attribute        | `setAttribute` (but not `onclick`, `href` needs a check) |
| a URL parameter     | `encodeURIComponent`, `URLSearchParams`                  |
| HTML from an editor | clean it with DOMPurify or `setHTML`                     |

**Links are a forgotten door.** `javascript:` in a link runs code at the click. So check the protocol:

```js run
function safeUrl(text) {
  try {
    const url = new URL(text, 'https://my.site.dev');
    return ['http:', 'https:', 'mailto:'].includes(url.protocol) ? url.href : '#';
  } catch {
    return '#';
  }
}

console.log(safeUrl('/profile'));
console.log(safeUrl('javascript:alert(1)'));
console.log(safeUrl(' JaVaScRiPt:alert(1)')); // tricks don't help
```

```output
https://my.site.dev/profile
#
#
```

## Key points

- **Dangerous places ("sinks"):** `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval`, `setTimeout('text')`, `href`, `src`.
- **Don't filter for `<script>`.** There are hundreds of other ways. Escape everything.
- **Frameworks escape for you.** The hole appears when you go around them: `[innerHTML]`, `v-html`, `dangerouslySetInnerHTML`, `bypassSecurityTrust…`.
- **Several walls:** escape, CSP, and `HttpOnly` cookies.

## Remember

- XSS = foreign code on your page.
- Text stays text: `textContent`. Links: check the protocol.
