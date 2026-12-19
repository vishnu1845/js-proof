// CHECK PREDICTION
// Compares what the reader predicted with what the engine printed.
// Forgiving about what doesn't matter (spaces, quote style, commas vs new lines),
// strict about what does (order, values, types: 1 vs '1' is printed differently).

export interface PredictionCheck {
  correct: boolean;
  /** Per line, so the UI can mark which line was wrong. */
  lines: { expected: string; guess: string | undefined; ok: boolean }[];
}

function normalize(line: string): string {
  return line
    .trim()
    .replace(/"/g, "'") // "a" and 'a' are the same answer
    .replace(/\s+/g, ' ')
    .replace(/\s*([,:{}[\]()])\s*/g, '$1'); // "{ a: 1 }" equals "{a:1}"
}

/** The reader may type one value per line, or a comma-separated list for one-word outputs. */
export function splitGuess(guess: string, expectedCount: number): string[] {
  const byLine = guess
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  // "0 1 2" or "0, 1, 2" for simple values; anything with brackets or quotes must be one per line
  if (byLine.length === 1 && expectedCount > 1 && !/[[{('"]/.test(byLine[0])) {
    return byLine[0].split(/\s*,\s*|\s+/).filter(Boolean);
  }
  return byLine;
}

export function checkPrediction(guess: string, actual: string[]): PredictionCheck {
  const guesses = splitGuess(guess, actual.length);
  const count = Math.max(guesses.length, actual.length);
  const lines = Array.from({ length: count }, (_, i) => {
    const expected = actual[i] ?? '(nothing)';
    const g = guesses[i];
    return {
      expected,
      guess: g,
      ok: g !== undefined && actual[i] !== undefined && normalize(g) === normalize(actual[i]),
    };
  });
  return { correct: lines.every((l) => l.ok), lines };
}
