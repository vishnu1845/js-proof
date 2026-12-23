## Definition

A **Content Security Policy** (CSP) is a list in the server's headers that says **from where** scripts, styles, images and so on may come. The browser blocks everything else.

It's a second wall: if there is an XSS hole, the attacker's script still doesn't run.

## Example

```text
Content-Security-Policy:
  default-src 'self';
  script-src 'self' https://js.payments.dev;
  img-src 'self' data:;
  object-src 'none';
  base-uri 'none';
  frame-ancestors 'none'
```

## How it works

| Rule                               | For                                                      |
| ---------------------------------- | -------------------------------------------------------- |
| `default-src`                      | everything without its own rule                          |
| `script-src`                       | scripts                                                  |
| `style-src`, `img-src`, `font-src` | styles, images, fonts                                    |
| `connect-src`                      | `fetch`, WebSockets                                      |
| `frame-ancestors`                  | who may show my page in an iframe (against clickjacking) |

`'self'` means your own origin, `'none'` means nothing.

**What it changes for you as a developer:** without a special permission, these don't work any more:

- `<script>…</script>` directly in the HTML
- `onclick="…"` attributes
- `eval` and `new Function`

And that's the point: an attacker uses exactly these.

**Inline scripts with a nonce.** The server makes a new random word for each answer and puts it into the header and into your own script tags. An attacker can't guess it:

```text
Content-Security-Policy: script-src 'nonce-r4nd0m' 'strict-dynamic'

<script nonce="r4nd0m">start()</script>   ✓ runs
<script>steal()</script>                  ✗ blocked
```

**Start softly.** With `Content-Security-Policy-Report-Only` nothing is blocked, only reported. So you see what would break.

```js run
const policy = "default-src 'self'; script-src 'self' https://js.payments.dev";

const rules = Object.fromEntries(
  policy.split(';').map((rule) => {
    const [name, ...sources] = rule.trim().split(/\s+/);
    return [name, sources];
  }),
);
console.log(rules['script-src']);
```

```output
['\'self\'', 'https://js.payments.dev']
```

## Key points

- **`'unsafe-inline'` in `script-src`** makes it almost useless.
- **It doesn't replace escaping.** First close the hole, then add the second wall.
- **Trusted Types** go further: `require-trusted-types-for 'script'` forbids plain text in `innerHTML`.
- **For files from other servers** there's `integrity="sha384-…"`: the browser checks that nobody changed the file.

## Remember

- CSP = the server's list of allowed sources.
- Second wall against XSS. No `'unsafe-inline'`.
