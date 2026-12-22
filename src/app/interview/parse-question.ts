import { parseNotes } from '@core/content/notes';
import type { QuestionAnswer } from './question.model';

/** Reads questions/<slug>.md: Remember, Answer, Add this, Proof, Trap, Follow-ups (docs/CONTENT-GUIDE.md). */
export function parseQuestion(markdown: string): QuestionAnswer {
  const { sections } = parseNotes(markdown.replace(/\r\n/g, '\n'));
  const blocks = (title: string) => sections.find((one) => one.title === title)?.blocks ?? [];
  const text = (title: string) =>
    blocks(title)
      .map((block) => (block.kind === 'text' ? block.markdown : ''))
      .join('\n\n');

  return {
    remember: text('Remember'),
    answer: text('Answer'),
    addThis: text('Add this'),
    proof: blocks('Proof'),
    trap: text('Trap'),
    followUps: followUpsOf(markdown),
  };
}

/** "### question" and its answer, below "## Follow-ups". */
function followUpsOf(markdown: string): QuestionAnswer['followUps'] {
  const body = markdown.split(/^## Follow-ups\s*$/m)[1] ?? '';
  return body
    .split(/^### /m)
    .slice(1)
    .map((chunk) => {
      const [question, ...answer] = chunk.split('\n');
      return { question: question.trim(), answer: answer.join('\n').trim() };
    });
}

/** What to say: the line to remember and the answer after it. For the page description. */
export function spokenAnswer(markdown: string): string {
  const { remember, answer } = parseQuestion(markdown);
  return `${remember} ${answer}`.trim();
}
