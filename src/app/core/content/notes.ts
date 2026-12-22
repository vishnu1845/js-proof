import { Marked, Tokens } from 'marked';
import type { RunEnv, RunMode } from '@practice/runner/run-code';
import { CodeLang } from './code-highlighter';

/** Which engine an ```output block belongs to. 'default' is the plain ```output (V8, and every engine that agrees). */
export type OutputEngine = 'default' | 'firefox' | 'webkit';

/** A ```js run block and the ```output blocks right after it. */
export interface RunExample {
  code: string;
  mode: RunMode;
  env: RunEnv;
  /** ```js run error: the example throws on purpose. */
  throws: boolean;
  /** What it prints, one entry per line, per engine. */
  outputs: Partial<Record<OutputEngine, string[]>>;
}

/** One piece of a notes section: prose (markdown), static code, or a runnable example. */
export type NoteBlock =
  | { kind: 'text'; markdown: string }
  | { kind: 'code'; code: string; lang: CodeLang; label: string }
  | { kind: 'run'; example: RunExample };

export interface NoteSection {
  title: string;
  blocks: NoteBlock[];
}

export interface LessonNotes {
  /** The "## Definition" section, shown at the top of the lesson. */
  definition: string;
  /** Every other "## ..." section, shown in the Notes tab. */
  sections: NoteSection[];
}

// Fence name in notes.md (```js) → Shiki grammar + the label shown on the block.
// The words after it (```js run dom, ```output firefox) make runnable examples: see splitBlocks.
const FENCES: Record<string, { lang: CodeLang; label: string }> = {
  js: { lang: 'javascript', label: 'JavaScript' },
  ts: { lang: 'typescript', label: 'TypeScript' },
  html: { lang: 'html', label: 'HTML' },
  css: { lang: 'css', label: 'CSS' },
  json: { lang: 'json', label: 'JSON' },
  bash: { lang: 'bash', label: 'Terminal' },
  output: { lang: 'text', label: 'Output' },
  text: { lang: 'text', label: 'Text' },
};

const CODE_FENCE = /^```(\w*)([^\n]*)\n([\s\S]*?)^```[ \t]*$/gm;

/**
 * Splits a lesson's notes.md into sections by its "## " headings.
 * Expected headings: Definition, Example, How it works, Key points, Remember (docs/CONTENT-GUIDE.md).
 */
export function parseNotes(markdown: string): LessonNotes {
  const sections: NoteSection[] = [];
  let definition = '';

  for (const chunk of markdown.split(/^## /m).slice(1)) {
    const newline = chunk.indexOf('\n');
    const title = (newline === -1 ? chunk : chunk.slice(0, newline)).trim();
    const body = newline === -1 ? '' : chunk.slice(newline + 1).trim();

    if (title.toLowerCase() === 'definition') {
      definition = body;
    } else {
      sections.push({ title, blocks: splitBlocks(body) });
    }
  }

  return { definition, sections };
}

/**
 * Pulls fenced code out of markdown, so code can be highlighted and prose stays markdown.
 * ```js run [script] [dom] [error] becomes a runnable example; the ```output [firefox|webkit]
 * blocks right after it (nothing but blank lines between) become its expected output.
 */
export function splitBlocks(markdown: string): NoteBlock[] {
  const blocks: NoteBlock[] = [];
  let textStart = 0;

  for (const match of markdown.matchAll(CODE_FENCE)) {
    const start = match.index ?? 0;
    const between = markdown.slice(textStart, start);
    const name = match[1] || 'js';
    const words = match[2].trim().split(/\s+/).filter(Boolean);
    const code = match[3].trimEnd();
    const previous = blocks.at(-1);
    textStart = start + match[0].length;

    // ```output right after a ```js run: the example's expected output
    if (name === 'output' && previous?.kind === 'run' && !between.trim()) {
      const engine = outputEngine(words[0]);
      previous.example.outputs[engine] = code === '' ? [] : code.split('\n');
      continue;
    }

    addText(blocks, between);
    if (name === 'js' && words[0] === 'run') {
      blocks.push({ kind: 'run', example: runExample(code, words.slice(1)) });
    } else {
      const fence = FENCES[name] ?? FENCES['js'];
      blocks.push({ kind: 'code', code, ...fence });
    }
  }

  addText(blocks, markdown.slice(textStart));
  return blocks;
}

function runExample(code: string, flags: string[]): RunExample {
  return {
    code,
    mode: flags.includes('script') ? 'script' : 'module',
    env: flags.includes('dom') ? 'dom' : 'worker',
    throws: flags.includes('error'),
    outputs: {},
  };
}

function outputEngine(word: string | undefined): OutputEngine {
  return word === 'firefox' || word === 'webkit' ? word : 'default';
}

function addText(blocks: NoteBlock[], markdown: string): void {
  const text = markdown.trim();
  if (text) blocks.push({ kind: 'text', markdown: text });
}

// GLOSSARY LINKS: [[closure]] or [[closure|closures]] link a word to its glossary page.
// Inside a table row the pipe is written \| so it doesn't split the cell: [[closure\|closures]]
const TERM_LINK = /^\[\[([^\]|\\]+)(?:\\?\|([^\]]+))?\]\]/;
const TERM_LINKS_ANYWHERE = /\[\[([^\]|\\]+)(?:\\?\|[^\]]+)?\]\]/g;

/** "Event loop" → "event-loop", "Object.freeze()" → "object-freeze", "this" → "this". */
export function termSlug(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Every glossary slug a notes file links to (used by the tests to catch broken links).
 * Code is skipped, so spec notation like `[[Prototype]]` in backticks isn't read as a link.
 */
export function glossaryRefs(markdown: string): string[] {
  const prose = markdown.replace(/^```[\s\S]*?^```/gm, '').replace(/(`+)[\s\S]*?\1/g, '');
  return [...prose.matchAll(TERM_LINKS_ANYWHERE)].map((match) => termSlug(match[1]));
}

const markdown = new Marked({
  gfm: true,
  extensions: [
    {
      name: 'term',
      level: 'inline',
      start: (source) => source.indexOf('[['),
      tokenizer(source) {
        const match = TERM_LINK.exec(source);
        if (!match) return undefined;
        const [raw, target, text] = match;
        return {
          type: 'term',
          raw,
          slug: termSlug(target),
          tokens: this.lexer.inlineTokens((text ?? target).trim()),
        };
      },
      renderer(token) {
        const text = this.parser.parseInline((token as Tokens.Generic).tokens ?? []);
        return `<a class="term" href="/glossary/${token['slug']}">${text}</a>`;
      },
    },
  ],
});

/** What "Topic 11" in the notes points at. `url` is null while the topic isn't built yet. */
export interface TopicTarget {
  title: string;
  url: string | null;
}

// "Topic 11" in text. Code and links are matched first, so they stay as they are.
const TOPIC_MENTION = /<(a|code|pre)\b[\s\S]*?<\/\1>|\bTopic (\d{2})\b/g;

/** Turns "Topic 11" into a link to that topic, with its title as the tooltip. */
function linkTopics(html: string, topicOf: (number: number) => TopicTarget | undefined): string {
  return html.replace(TOPIC_MENTION, (match: string, _tag: string, number?: string) => {
    const topic = number ? topicOf(Number(number)) : undefined;
    if (!topic) return match;
    const title = topic.title.replaceAll('&', '&amp;');
    return topic.url
      ? `<a href="${topic.url}" title="${title}">${match}</a>`
      : `<span title="${title} (coming soon)">${match}</span>`;
  });
}

/** Markdown → HTML. Angular still sanitizes the result when it is bound to [innerHTML]. */
export function renderMarkdown(
  source: string,
  topicOf: (number: number) => TopicTarget | undefined = () => undefined,
): string {
  const html = linkTopics(markdown.parse(source, { async: false }), topicOf);

  // Wide tables scroll inside their own box on phones (.table-wrap is a global utility).
  // HTML comments (the notes' "prettier-ignore" lines) go: Angular's sanitizer would strip them
  // anyway and warn about it in the console. A comment inside code is escaped, so it stays.
  return html
    .replace(/<!--[\s\S]*?-->\n?/g, '')
    .replaceAll('<table>', '<div class="table-wrap"><table>')
    .replaceAll('</table>', '</table></div>');
}
