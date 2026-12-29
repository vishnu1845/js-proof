// MARKDOWN PARTS: how the content files of problems and builds are read. Every "## " is one part.
import type { FollowUp } from './problem.model';

export const CODE = /^```(?:js|html|css)(?: partial)?\n([\s\S]*?)^```$/m;

export function readSections(markdown: string) {
  const sections = markdown
    .replace(/\r\n/g, '\n')
    .split(/^## /m)
    .slice(1)
    .map((chunk) => {
      const newline = chunk.indexOf('\n');
      return { title: chunk.slice(0, newline).trim(), body: chunk.slice(newline + 1).trim() };
    });
  const read = (title: string) => sections.find((section) => section.title === title)?.body ?? '';
  return { sections, read };
}

/** "### question" and its answer. */
export function readFollowUps(body: string): FollowUp[] {
  return body
    .split(/^### /m)
    .slice(1)
    .map((chunk) => {
      const newline = chunk.indexOf('\n');
      return { question: chunk.slice(0, newline).trim(), answer: chunk.slice(newline).trim() };
    });
}

/** The first code block, of any language. */
export function codeOf(body: string): string {
  return CODE.exec(body)?.[1].trimEnd() ?? '';
}

/** "1. first\n2. second" → ['first', 'second'] */
export function listItems(body: string): string[] {
  return body
    .split(/^\d+\. /m)
    .slice(1)
    .map((item) => item.trim());
}
