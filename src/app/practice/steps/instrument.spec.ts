import { instrument } from './instrument';

// That stepping never changes what code does is proven on every example of the site, in real
// browsers, by scripts/check-examples.mjs. These tests cover the decisions made while reading code.
describe('instrument', () => {
  it('returns null for code it should not step: syntax errors and proxies', () => {
    expect(instrument('const = 1')).toBeNull();
    expect(instrument('new Proxy({}, {})')).toBeNull();
  });

  it('finds which variables point into which list', () => {
    const code = 'let i = 0; const list = [1]; if (list[i] > list[i + 1]) list.at(i);';
    expect(instrument(code)?.pointers).toEqual({ list: ['i'] });
  });

  it('keeps every line where it was, so error line numbers stay right', () => {
    const code = 'let a = 1;\nif (a) a++;\nelse a--;\nfunction f(x) {\n  return x;\n}';
    const lines = instrument(code)!.code.split('\n');
    expect(lines[1]).toContain('if (a)');
    expect(lines[4]).toContain('return');
  });

  it("leaves 'use strict' as the first statement", () => {
    expect(instrument("'use strict'; f();", 'script')?.code.startsWith("'use strict';")).toBe(true);
  });
});
