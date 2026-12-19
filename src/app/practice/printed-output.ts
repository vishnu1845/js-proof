// PRINTED OUTPUT
// What a run printed, as plain lines, so it can be compared with a lesson's ```output block.
// The same rules run on the page (Expected vs this browser) and in the e2e proof of every example.
import type { OutputEngine } from '@core/content/notes';
import type { EngineId } from './engine-label';
import type { LogLine } from './runner/run-code';

/** Every console line as text. console.group indents by 2 spaces; console.table spans several lines. */
export function printedLines(logs: readonly LogLine[]): string[] {
  return logs.flatMap((log) => log.text.split('\n').map((text) => '  '.repeat(log.indent) + text));
}

/** The output an author recorded for this engine: its own block if there is one, else the plain ```output. */
export function expectedOutput(
  outputs: Partial<Record<OutputEngine, string[]>>,
  engine: EngineId | null,
): string[] | undefined {
  const own = engine === 'firefox' || engine === 'webkit' ? outputs[engine] : undefined;
  return own ?? outputs.default;
}

/** Same lines in the same order. Spaces at the end of a line don't count. */
export function sameOutput(expected: readonly string[], actual: readonly string[]): boolean {
  return (
    expected.length === actual.length &&
    expected.every((line, i) => line.trimEnd() === actual[i].trimEnd())
  );
}
