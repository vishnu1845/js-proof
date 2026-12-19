import { expectedOutput, printedLines, sameOutput } from './printed-output';

describe('printedLines', () => {
  it('indents grouped lines and splits multi-line output', () => {
    expect(
      printedLines([
        { level: 'log', text: 'Team 7', indent: 0 },
        { level: 'log', text: 'Naruto', indent: 1 },
        { level: 'table', text: 'a\nb', indent: 0 },
      ]),
    ).toEqual(['Team 7', '  Naruto', 'a', 'b']);
  });
});

describe('expectedOutput', () => {
  const outputs = { default: ['V8 says'], firefox: ['Firefox says'] };

  it("uses the engine's own block when there is one", () => {
    expect(expectedOutput(outputs, 'firefox')).toEqual(['Firefox says']);
  });

  it('falls back to the plain output block', () => {
    expect(expectedOutput(outputs, 'webkit')).toEqual(['V8 says']);
    expect(expectedOutput(outputs, 'chromium')).toEqual(['V8 says']);
    expect(expectedOutput(outputs, null)).toEqual(['V8 says']);
  });
});

describe('sameOutput', () => {
  it('needs the same lines in the same order', () => {
    expect(sameOutput(['1', '2'], ['1', '2'])).toBe(true);
    expect(sameOutput(['1', '2'], ['2', '1'])).toBe(false);
    expect(sameOutput(['1'], ['1', '2'])).toBe(false);
  });

  it('ignores spaces at the end of a line', () => {
    expect(sameOutput(['a '], ['a'])).toBe(true);
  });
});
