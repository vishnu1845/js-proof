import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'parse-cookies',
    kind: 'write',
    title: 'Write parseCookies',
    level: 'medium',
    interview: true,
    prompt:
      'Write `parseCookies(text)` for a text like `document.cookie`. Return an object with all names and values. Values can contain `=`, and are decoded with `decodeURIComponent` (if that fails, keep the raw text). An empty text gives `{}`.',
    starter: `function parseCookies(text) {
  return Object.fromEntries(text.split(';').map((part) => part.split('=')));
}
`,
    solution: `function decode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function parseCookies(text) {
  const cookies = {};
  for (const part of text.split(';')) {
    const i = part.indexOf('=');
    if (i === -1) continue;
    cookies[part.slice(0, i).trim()] = decode(part.slice(i + 1).trim());
  }
  return cookies;
}
`,
    tests: `test('several cookies', () => {
  expect(parseCookies('theme=dark; lang=en')).toEqual({ theme: 'dark', lang: 'en' });
});
test('values with = and special characters', () => {
  expect(parseCookies('token=abc==; name=Monkey%20D')).toEqual({ token: 'abc==', name: 'Monkey D' });
});
test('empty and broken', () => {
  expect(parseCookies('')).toEqual({});
  expect(parseCookies('sale=50%; x=1')).toEqual({ sale: '50%', x: '1' });
});`,
    hints: [
      "`split('=')` cuts too much when the value contains `=`. Search for the first one with `indexOf`.",
      "`decodeURIComponent('50%')` throws. Catch that.",
    ],
    explanation:
      'Cut only at the **first** `=`. This small detail breaks many homemade parsers, because Base64 values often end with `=`.',
  },
] satisfies Exercise[];
