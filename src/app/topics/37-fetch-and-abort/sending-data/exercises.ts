import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'build-request',
    kind: 'write',
    title: 'One function for all requests',
    level: 'medium',
    prompt:
      'Write `buildRequest(method, url, data)`. It returns a `Request`. For `GET` the data goes into the URL as parameters (`undefined` values are left out). For other methods it’s sent as JSON with the right header. Without `data` there is no body and no `Content-Type`.',
    starter: `function buildRequest(method, url, data) {
  return new Request(url, { method, body: data });
}
`,
    solution: `function buildRequest(method, url, data) {
  if (method === 'GET') {
    const address = new URL(url);
    for (const [key, value] of Object.entries(data ?? {})) {
      if (value !== undefined) address.searchParams.set(key, value);
    }
    return new Request(address);
  }
  if (data === undefined) return new Request(url, { method });
  return new Request(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}
`,
    tests: `const url = 'https://api.site.dev/heroes';
test('GET puts the data into the URL', () => {
  const request = buildRequest('GET', url, { q: 'go ku', page: 2, sort: undefined });
  expect(request.method).toBe('GET');
  expect(new URL(request.url).searchParams.get('q')).toBe('go ku');
  expect(request.url).toBe(url + '?q=go+ku&page=2');
});
test('POST sends JSON', async () => {
  const request = buildRequest('POST', url, { name: 'Gohan' });
  expect(request.headers.get('content-type')).toBe('application/json');
  expect(await request.json()).toEqual({ name: 'Gohan' });
});
test('without data', () => {
  expect(buildRequest('GET', url).url).toBe(url);
  const request = buildRequest('DELETE', url);
  expect(request.method).toBe('DELETE');
  expect(request.headers.has('content-type')).toBe(false);
});`,
    hints: [
      '`new URL(url).searchParams.set(key, value)` handles special characters.',
      'Three cases: GET, other methods without data, other methods with data.',
    ],
    explanation:
      "One function like this keeps the rules in one place. `searchParams` makes sure that spaces and `&` in the values can't break the address.",
  },
] satisfies Exercise[];
