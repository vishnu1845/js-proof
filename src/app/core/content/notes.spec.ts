import { glossaryRefs, parseNotes, renderMarkdown, splitBlocks, termSlug } from './notes';

describe('parseNotes', () => {
  const markdown = [
    '## Definition',
    'A **closure** is a function plus the variables around it.',
    '',
    '## Key points',
    '- Each call makes new variables',
    '',
    '## Remember',
    '- A function remembers where it was created.',
  ].join('\n');

  it('pulls the definition out of the sections', () => {
    const notes = parseNotes(markdown);

    expect(notes.definition).toBe('A **closure** is a function plus the variables around it.');
    expect(notes.sections.map((section) => section.title)).toEqual(['Key points', 'Remember']);
  });

  it('returns an empty definition when the heading is missing', () => {
    expect(parseNotes('## Key points\n- one').definition).toBe('');
  });
});

describe('splitBlocks', () => {
  it('separates prose from fenced code and keeps their order', () => {
    const blocks = splitBlocks(
      ['Before', '', '```js', 'const a = 1;', '```', '', 'After'].join('\n'),
    );

    expect(blocks).toEqual([
      { kind: 'text', markdown: 'Before' },
      { kind: 'code', code: 'const a = 1;', lang: 'javascript', label: 'JavaScript' },
      { kind: 'text', markdown: 'After' },
    ]);
  });

  it('maps fence names to grammars', () => {
    const [block] = splitBlocks('```json\n{ "strict": true }\n```');

    expect(block).toMatchObject({ kind: 'code', lang: 'json', label: 'JSON' });
  });

  it('turns ```js run and the ```output blocks after it into one runnable example', () => {
    const blocks = splitBlocks(
      [
        '```js run',
        "console.log('Naruto');",
        'console.log(1);',
        '```',
        '',
        '```output',
        'Naruto',
        '1',
        '```',
        '',
        '```output firefox',
        'Naruto',
        '1.0',
        '```',
        '',
        'After',
      ].join('\n'),
    );

    expect(blocks).toEqual([
      {
        kind: 'run',
        example: {
          code: "console.log('Naruto');\nconsole.log(1);",
          mode: 'module',
          env: 'worker',
          throws: false,
          outputs: { default: ['Naruto', '1'], firefox: ['Naruto', '1.0'] },
        },
      },
      { kind: 'text', markdown: 'After' },
    ]);
  });

  it('reads the run flags (script, dom, error)', () => {
    const [block] = splitBlocks('```js run script dom error\nnull.x;\n```');

    expect(block).toMatchObject({
      kind: 'run',
      example: { mode: 'script', env: 'dom', throws: true, outputs: {} },
    });
  });

  it('keeps an ```output that is not right after a run block as static text', () => {
    const blocks = splitBlocks('```js\nlet a;\n```\n\n```output\n1\n```');

    expect(blocks[1]).toEqual({ kind: 'code', code: '1', lang: 'text', label: 'Output' });
  });

  it('keeps an ```output separated from its run block by prose as static text', () => {
    const blocks = splitBlocks('```js run\nconsole.log(1);\n```\n\nText\n\n```output\n1\n```');

    expect(blocks.map((block) => block.kind)).toEqual(['run', 'text', 'code']);
  });

  it('keeps folder trees as plain text', () => {
    const [block] = splitBlocks('```text\nsrc/\n└── main.ts\n```');

    expect(block).toMatchObject({ kind: 'code', lang: 'text', code: 'src/\n└── main.ts' });
  });
});

describe('renderMarkdown', () => {
  it('turns markdown into HTML', () => {
    expect(renderMarkdown('**bold**')).toContain('<strong>bold</strong>');
  });

  it('wraps tables so they can scroll on small screens', () => {
    const html = renderMarkdown('| a | b |\n| - | - |\n| 1 | 2 |');

    expect(html).toContain('<div class="table-wrap"><table>');
    expect(html).toContain('</table></div>');
  });

  it('drops HTML comments, so the sanitizer has nothing to strip', () => {
    const html = renderMarkdown('<!-- prettier-ignore -->\n```html\n<!-- kept in code -->\n```');

    expect(html).not.toContain('<!--');
    expect(html).toContain('&lt;!-- kept in code --&gt;');
  });
});

describe('glossary links', () => {
  it('turns [[term]] into a link to the glossary', () => {
    expect(renderMarkdown('A [[closure]] keeps its variables.')).toContain(
      '<a class="term" href="/glossary/closure">closure</a>',
    );
  });

  it('supports custom link text with [[slug|text]]', () => {
    expect(renderMarkdown('Use [[hoisting|hoisted declarations]] early.')).toContain(
      '<a class="term" href="/glossary/hoisting">hoisted declarations</a>',
    );
  });

  it('keeps markdown inside the link text', () => {
    expect(renderMarkdown('Call [[structured-clone|`structuredClone()`]].')).toContain(
      '<a class="term" href="/glossary/structured-clone"><code>structuredClone()</code></a>',
    );
  });

  it('works inside a table cell, where the pipe is escaped', () => {
    const table = '| Old | New |\n| --- | --- |\n| var | [[block-scope\\|block scope]] |';
    const html = renderMarkdown(table);
    expect(html).toContain('<a class="term" href="/glossary/block-scope">block scope</a>');
    expect(html.match(/<td>/g)).toHaveLength(2);
    expect(glossaryRefs(table)).toEqual(['block-scope']);
  });

  it('leaves [[...]] alone inside inline code', () => {
    expect(renderMarkdown('Write `[[closure]]` in notes.')).not.toContain('class="term"');
  });

  it('makes slugs from the visible text', () => {
    expect(termSlug('Event loop')).toBe('event-loop');
    expect(termSlug('Object.freeze()')).toBe('object-freeze');
    expect(termSlug('this')).toBe('this');
    expect(glossaryRefs('[[TDZ]] and [[closure|closures]]')).toEqual(['tdz', 'closure']);
    expect(glossaryRefs('The `[[Prototype]]` slot, [[scope]], ``a [[b]]``')).toEqual(['scope']);
    expect(glossaryRefs('```js\nconst x = [[1]];\n```\n[[closure]]')).toEqual(['closure']);
  });
});

describe('topic mentions', () => {
  const topicOf = (number: number) =>
    number === 11
      ? { title: 'Scope Chain & Closures', url: '/closures' }
      : { title: 'Sets', url: null };

  it('links a built topic and names one that is coming', () => {
    const html = renderMarkdown('See Topic 11 and Topic 25.', topicOf);
    expect(html).toContain('<a href="/closures" title="Scope Chain &amp; Closures">Topic 11</a>');
    expect(html).toContain('<span title="Sets (coming soon)">Topic 25</span>');
  });

  it('leaves code and links alone', () => {
    const html = renderMarkdown('`Topic 11` and [Topic 11](/x)', topicOf);
    expect(html).toContain('<code>Topic 11</code>');
    expect(html).toContain('<a href="/x">Topic 11</a>');
  });
});
