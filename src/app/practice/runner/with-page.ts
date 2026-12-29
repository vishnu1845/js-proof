// WITH PAGE
// Puts the HTML and CSS of a UI build into the sandbox before the reader's code runs.
import type { ExercisePage } from '../exercise.model';

const BASE_CSS = `
body { margin: 0; padding: 1rem; font: 16px/1.5 system-ui, sans-serif; color: #1f2328; background: #fff; }
button, input { font: inherit; color: inherit; }
button { cursor: pointer; }
[hidden] { display: none !important; }
:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
`;

/**
 * The code with its page. The setup stays on the first line, so line numbers in errors are right.
 * Tests start again with `freshPage()`, or with the page twice: `freshPage(2)`. It empties the body
 * first: Safari keeps what was typed in an <input> when the same innerHTML is set again.
 */
export function withPage(code: string, page: ExercisePage): string {
  const style = JSON.stringify(`<style>${BASE_CSS}${page.css}</style>`);
  const html = JSON.stringify(page.html);
  return (
    `document.head.insertAdjacentHTML('beforeend',${style});` +
    `globalThis.freshPage=(times=1)=>{document.body.replaceChildren();document.body.innerHTML=${html}.repeat(times)};` +
    `freshPage();${code}`
  );
}
