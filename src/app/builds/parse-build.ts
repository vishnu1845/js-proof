import { codeOf, listItems, readFollowUps, readSections } from '@problems/markdown-parts';
import type { Build } from './build.model';

/** Reads content/<slug>.md. Every "## " heading is one part of the page (docs/CONTENT-GUIDE.md). */
export function parseBuild(markdown: string): Build {
  const { read } = readSections(markdown);

  return {
    task: read('Task'),
    rules: read('Rules'),
    askFirst: read('Ask first'),
    page: { html: codeOf(read('HTML')), css: codeOf(read('CSS')) },
    hints: listItems(read('Hints')),
    starter: `${codeOf(read('Starter'))}\n`,
    // In a block, so the reader can use names like `wait` or `fresh` for their own variables
    tests: `{\n${codeOf(read('Tests'))}\n}`,
    solution: `${codeOf(read('Solution'))}\n`,
    why: read('Why'),
    remember: read('Remember'),
    mistakes: read('Mistakes'),
    followUps: readFollowUps(read('Follow-ups')),
  };
}
