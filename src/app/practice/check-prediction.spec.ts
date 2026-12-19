import { checkPrediction, splitGuess } from './check-prediction';

describe('checkPrediction', () => {
  it('accepts the exact output, one value per line', () => {
    expect(checkPrediction('3\n3\n3', ['3', '3', '3']).correct).toBe(true);
  });

  it('accepts simple values on one line, split by spaces or commas', () => {
    expect(checkPrediction('0 1 2', ['0', '1', '2']).correct).toBe(true);
    expect(checkPrediction('0, 1, 2', ['0', '1', '2']).correct).toBe(true);
  });

  it('forgives spaces and quote style', () => {
    expect(checkPrediction('{ a: 1 }', ['{a: 1}']).correct).toBe(true);
    expect(checkPrediction(`["x"]`, [`['x']`]).correct).toBe(true);
  });

  it('is strict about order and values', () => {
    const check = checkPrediction('0\n2\n1', ['0', '1', '2']);
    expect(check.correct).toBe(false);
    expect(check.lines.map((line) => line.ok)).toEqual([true, false, false]);
  });

  it('marks missing and extra lines', () => {
    expect(checkPrediction('1', ['1', '2']).lines[1]).toEqual({
      expected: '2',
      guess: undefined,
      ok: false,
    });
    expect(checkPrediction('1\n2', ['1']).lines[1]).toEqual({
      expected: '(nothing)',
      guess: '2',
      ok: false,
    });
  });

  it('keeps a value with brackets on its own line', () => {
    expect(splitGuess('[1, 2]', 2)).toEqual(['[1, 2]']);
  });
});
