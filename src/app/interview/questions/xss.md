## Remember

**XSS** means an attacker injects their own JavaScript into your page.

## Answer

It often comes in through text that a user typed. Then it has the same access as my own code. I prevent it by treating input as text: `textContent`, not `innerHTML`. Frameworks escape text for me. If I must show HTML, I clean it with a library like DOMPurify, and I add a Content Security Policy.

## Add this

- Three kinds: stored (saved in the database), reflected (comes from the URL), DOM-based (only in the frontend).
- CSRF is something else: another site uses the user's cookies to send a request. `SameSite` cookies and a token help.

## Proof

```js run dom
const comment = '<img src=x onerror="console.log(1)">Nice!';

const safe = document.createElement('p');
safe.textContent = comment;
console.log(safe.children.length, safe.innerHTML.startsWith('&lt;img'));

const unsafe = document.createElement('template');
unsafe.innerHTML = comment; // a template doesn't run it, but the attack is now a real element
console.log(unsafe.content.children.length, unsafe.content.firstChild.hasAttribute('onerror'));
```

```output
0 true
1 true
```

## Trap

"I remove `<script>` tags." The example has no script tag and still runs code, with `onerror`. Never write your own filter.

## Follow-ups

### Is my React or Angular app safe?

Mostly, because text is escaped. The holes are the doors around it: `dangerouslySetInnerHTML`, `bypassSecurityTrustHtml`, and links with `javascript:` URLs.

### What does a Content Security Policy do?

It is a header that lists where scripts may come from. Injected inline code is then blocked, even if your escaping has a bug.
