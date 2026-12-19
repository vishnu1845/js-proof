// JSProof Practice Lab prototype.
// Imports resolve to the app (src/app/…, public/sandbox) once it exists, else to scaffold/ (see build.mjs).
// Same engine the site will use (practice/runner), wrapped in a plain-DOM UI so it runs as one HTML file.
// The Angular version splits this into components: <app-run-example>, <app-code-lab>, <app-code-editor>.
import { EditorView, keymap, lineNumbers, highlightActiveLine, drawSelection, placeholder } from '@codemirror/view';
import { EditorState, Compartment, Prec } from '@codemirror/state';
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import { javascript } from '@codemirror/lang-javascript';
import { syntaxHighlighting, HighlightStyle, bracketMatching, indentOnInput } from '@codemirror/language';
import { closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete';
import { unifiedMergeView } from '@codemirror/merge';
import { tags as t } from '@lezer/highlight';
import RUNTIME from '@sandbox/runtime.js';
import { runCode, type RunResult, type SandboxFactory, type LogLine } from '@practice/runner/run-code';
import { protectLoops } from '@practice/runner/loop-protect';
import { checkPrediction } from '@practice/check-prediction';
import type { Exercise, ExerciseProgress } from '@practice/exercise.model';
import EXERCISES from '@topics/11-closures/what-is-a-closure/exercises';

// SANDBOX FACTORY
// The site serves /sandbox/worker.js and /sandbox/frame.html; this one-file prototype builds them from blobs.
const workerUrl = URL.createObjectURL(
  new Blob([RUNTIME + "\nself.onmessage = (e) => { if (e.data && e.data.type === 'run') __jspStart(e.data); };"], { type: 'text/javascript' }),
);
const frameHtml = `<!doctype html><meta charset="utf-8"><body><script>${RUNTIME.replace(/<\/script/gi, '<\\/script')}
window.addEventListener('message', (e) => { if (e.data && e.data.type === 'run') __jspStart(e.data); });</script></body>`;

let workersWork = !/[?&]env=dom/.test(location.search); // ?env=dom forces the frame path (for tests)
const factory: SandboxFactory = {
  worker: () => new Worker(workerUrl),
  frame: () =>
    new Promise((resolve) => {
      const f = document.createElement('iframe');
      f.setAttribute('sandbox', 'allow-scripts'); // no allow-same-origin: the code can't touch this page
      f.style.display = 'none';
      f.srcdoc = frameHtml;
      f.onload = () => resolve(f);
      document.body.appendChild(f);
    }),
  protectLoops: (code, ms) => protectLoops(code, ms),
};

async function run(code: string, opts: { tests?: string; onLog?: (l: LogLine) => void; mode?: 'module' | 'script' } = {}): Promise<RunResult> {
  const options = { code, tests: opts.tests, mode: opts.mode ?? 'module', env: workersWork ? ('worker' as const) : ('dom' as const) };
  try {
    return await runCode(factory, options, (e) => e.type === 'log' && opts.onLog?.(e.line));
  } catch {
    // Some embeds block blob workers: fall back to the sandboxed frame (with loop protection).
    workersWork = false;
    return runCode(factory, { ...options, env: 'dom' }, (e) => e.type === 'log' && opts.onLog?.(e.line));
  }
}

// ENGINE LABEL
function engineLabel(): string {
  const ua = navigator.userAgent;
  const m = (re: RegExp) => ua.match(re)?.[1];
  if (m(/Edg\/(\d+)/)) return `Edge ${m(/Edg\/(\d+)/)} · V8`;
  if (m(/Firefox\/(\d+)/)) return `Firefox ${m(/Firefox\/(\d+)/)} · SpiderMonkey`;
  if (m(/Chrome\/(\d+)/)) return `Chrome ${m(/Chrome\/(\d+)/)} · V8`;
  if (m(/Version\/([\d.]+).*Safari/)) return `Safari ${m(/Version\/([\d.]+)/)} · JavaScriptCore`;
  return 'your browser';
}
const ENGINE = engineLabel();

// EDITOR
const highlight = HighlightStyle.define([
  { tag: [t.keyword, t.controlKeyword, t.moduleKeyword, t.operatorKeyword], color: 'var(--syn-keyword)' },
  { tag: [t.string, t.special(t.string)], color: 'var(--syn-string)' },
  { tag: [t.number, t.bool, t.null, t.atom], color: 'var(--syn-number)' },
  { tag: [t.comment, t.lineComment, t.blockComment], color: 'var(--syn-comment)', fontStyle: 'italic' },
  { tag: [t.function(t.variableName), t.function(t.propertyName)], color: 'var(--syn-fn)' },
  { tag: [t.definition(t.variableName)], color: 'var(--syn-def)' },
  { tag: [t.propertyName], color: 'var(--syn-prop)' },
  { tag: [t.className, t.typeName], color: 'var(--syn-type)' },
  { tag: [t.operator, t.punctuation, t.bracket], color: 'var(--syn-punct)' },
]);

const editorTheme = EditorView.theme(
  {
    '&': { backgroundColor: 'var(--code-bg)', color: 'var(--text)', fontSize: '14px', borderRadius: '10px' },
    '.cm-content': { fontFamily: 'var(--mono)', padding: '12px 0', caretColor: 'var(--accent)' },
    '.cm-gutters': { backgroundColor: 'var(--code-bg)', color: 'var(--muted-2)', border: 'none', paddingLeft: '4px' },
    '.cm-activeLine': { backgroundColor: 'var(--active-line)' },
    '.cm-activeLineGutter': { backgroundColor: 'transparent', color: 'var(--text-2)' },
    '&.cm-focused': { outline: '2px solid var(--accent-soft)' },
    '.cm-selectionBackground, &.cm-focused .cm-selectionBackground, ::selection': { backgroundColor: 'var(--selection) !important' },
    '.cm-cursor': { borderLeftColor: 'var(--accent)' },
    '.cm-scroller': { lineHeight: '1.6' },
    '.cm-error-line': { backgroundColor: 'var(--danger-soft)' },
    '.cm-changedLine': { backgroundColor: 'var(--success-soft) !important' },
    '.cm-deletedChunk': { backgroundColor: 'var(--danger-soft) !important' },
  },
  { dark: true },
);

interface EditorHandle {
  view: EditorView;
  get(): string;
  set(code: string): void;
  setEditable(on: boolean): void;
}

function createEditor(parent: HTMLElement, doc: string, o: { editable?: boolean; onRun?: () => void; onChange?: (code: string) => void; label: string }): EditorHandle {
  const editable = new Compartment();
  const editableExt = (on: boolean) => [EditorView.editable.of(on), EditorState.readOnly.of(!on)];
  const view = new EditorView({
    parent,
    state: EditorState.create({
      doc,
      extensions: [
        lineNumbers(),
        history(),
        drawSelection(),
        indentOnInput(),
        bracketMatching(),
        closeBrackets(),
        highlightActiveLine(),
        javascript(),
        syntaxHighlighting(highlight),
        editorTheme,
        placeholder('Write your code here…'),
        EditorView.contentAttributes.of({ 'aria-label': o.label }),
        Prec.highest(keymap.of([{ key: 'Mod-Enter', run: () => (o.onRun?.(), true) }])),
        keymap.of([...closeBracketsKeymap, ...defaultKeymap, ...historyKeymap, indentWithTab]),
        EditorView.updateListener.of((u) => u.docChanged && o.onChange?.(u.state.doc.toString())),
        editable.of(editableExt(o.editable ?? true)),
      ],
    }),
  });
  return {
    view,
    get: () => view.state.doc.toString(),
    set: (code) => view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: code } }),
    setEditable: (on) => view.dispatch({ effects: editable.reconfigure(editableExt(on)) }),
  };
}

// SMALL DOM HELPERS
function h<K extends keyof HTMLElementTagNameMap>(tag: K, props: Record<string, unknown> = {}, ...children: (Node | string | null | false)[]): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'class') el.className = String(v);
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v as EventListener);
    else if (v !== undefined && v !== false) el.setAttribute(k, String(v));
  }
  for (const c of children) if (c) el.append(c);
  return el;
}

/** append() that skips null/false children. */
function add(el: HTMLElement, ...children: (Node | string | null | false | undefined)[]) {
  el.append(...(children.filter(Boolean) as (Node | string)[]));
}

/** Inline `code` and **bold** in prompts, hints and explanations. */
function md(text: string): DocumentFragment {
  const frag = document.createDocumentFragment();
  for (const part of text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g)) {
    if (part.startsWith('`')) frag.append(h('code', {}, part.slice(1, -1)));
    else if (part.startsWith('**')) frag.append(h('strong', {}, part.slice(2, -2)));
    else if (part) frag.append(part);
  }
  return frag;
}

function consoleLine(l: LogLine): HTMLElement {
  const icon = l.level === 'error' ? '✕' : l.level === 'warn' ? '⚠' : '';
  return h('div', { class: `log log-${l.level}`, style: `padding-left:${12 + l.indent * 16}px` }, icon ? h('span', { class: 'log-icon', 'aria-hidden': 'true' }, icon) : null, l.text);
}

// PROGRESS (browser only; wrapped because storage can be blocked)
const KEY = 'jsp:progress:closures/what-is-a-closure/';
function loadProgress(id: string): ExerciseProgress {
  try {
    const raw = localStorage.getItem(KEY + id);
    if (raw) return JSON.parse(raw);
  } catch {
    /* storage blocked */
  }
  return { status: 'new', peeked: false, hintsUsed: 0, attempts: 0 };
}
function saveProgress(id: string, p: ExerciseProgress) {
  try {
    localStorage.setItem(KEY + id, JSON.stringify(p));
  } catch {
    /* storage blocked */
  }
}

// RUNNABLE EXAMPLE
// The read-only code block of a lesson, upgraded: Run shows the real output; Edit makes it a playground.
function mountExample(host: HTMLElement, code: string) {
  const out = h('div', { class: 'console', role: 'log', 'aria-live': 'polite', hidden: true });
  const meta = h('span', { class: 'meta' });
  let editing = false;
  const editBtn = h('button', { class: 'btn-ghost', type: 'button', onclick: () => toggleEdit() }, '✎ Edit');
  const resetBtn = h('button', { class: 'btn-ghost', type: 'button', hidden: true, onclick: () => { editor.set(code); } }, '↺ Reset');
  const runBtn = h('button', { class: 'btn-primary', type: 'button', onclick: () => go() }, '▶ Run');
  const editorBox = h('div', { class: 'editor' });
  const editor = createEditor(editorBox, code, { editable: false, onRun: () => go(), label: 'Example code' });

  function toggleEdit() {
    editing = !editing;
    editor.setEditable(editing);
    editBtn.textContent = editing ? '✓ Done' : '✎ Edit';
    resetBtn.hidden = !editing;
    host.classList.toggle('is-editing', editing);
    if (editing) editor.view.focus();
  }

  async function go() {
    out.hidden = false;
    out.replaceChildren();
    runBtn.disabled = true;
    meta.textContent = 'running…';
    const r = await run(editor.get(), { onLog: (l) => out.append(consoleLine(l)) });
    if (!r.logs.length) out.append(h('div', { class: 'log log-muted' }, 'No output. Add a console.log() to see values.'));
    meta.textContent = `Ran in ${ENGINE} · ${r.ms} ms`;
    runBtn.disabled = false;
  }

  host.append(
    h('div', { class: 'example' }, h('div', { class: 'example-bar' }, h('span', { class: 'tag' }, 'Example'), h('span', { class: 'spacer' }), editBtn, resetBtn, runBtn), editorBox, out, h('div', { class: 'example-foot' }, meta)),
  );
}

// EXERCISE CARD
function statusChip(p: ExerciseProgress): HTMLElement {
  const [text, cls] = p.status === 'solved' ? (p.peeked ? ['Solved with help', 'chip-help'] : ['Solved', 'chip-solved']) : p.status === 'tried' ? ['In progress', 'chip-tried'] : ['Not started', 'chip-new'];
  return h('span', { class: `chip ${cls}` }, text);
}

const KIND_LABEL: Record<Exercise['kind'], string> = { predict: 'Predict the output', write: 'Write code', fix: 'Fix the bug', polyfill: 'Polyfill' };

function mountExercise(host: HTMLElement, ex: Exercise, index: number) {
  const progress = loadProgress(ex.id);
  const chipBox = h('span', {}, statusChip(progress));
  const update = (patch: Partial<ExerciseProgress>) => {
    Object.assign(progress, patch);
    saveProgress(ex.id, progress);
    chipBox.replaceChildren(statusChip(progress));
  };

  const card = h('article', { class: 'exercise', 'aria-labelledby': `ex-${ex.id}` });
  const header = h(
    'header',
    { class: 'ex-head' },
    h('span', { class: `kind kind-${ex.kind}` }, KIND_LABEL[ex.kind]),
    h('span', { class: `level level-${ex.level}` }, ex.level),
    ex.interview ? h('span', { class: 'level' }, 'interview') : null,
    h('span', { class: 'spacer' }),
    chipBox,
  );
  const title = h('h3', { id: `ex-${ex.id}` }, `${index + 1}. ${ex.title}`);
  const prompt = h('p', { class: 'prompt' }, md(ex.prompt));

  // editor
  const editorBox = h('div', { class: 'editor' });
  const isPredict = ex.kind === 'predict';
  let saveTimer = 0;
  const editor = createEditor(editorBox, progress.draft ?? ex.starter, {
    editable: !isPredict, // predict: read first, edit after the reveal
    onRun: () => go(),
    label: `${ex.title} code editor`,
    onChange: (code) => {
      clearTimeout(saveTimer);
      saveTimer = window.setTimeout(() => update({ draft: code, status: progress.status === 'new' ? 'tried' : progress.status }), 400);
    },
  });

  // predict answer box
  const guess = h('textarea', { class: 'guess', rows: String(Math.max(2, ex.output?.length ?? 2)), placeholder: 'One value per line, e.g.\n0\n1', 'aria-label': 'Your prediction', spellcheck: 'false' }) as HTMLTextAreaElement;
  const verdict = h('div', { class: 'verdict', role: 'status', 'aria-live': 'polite' });

  // toolbar
  const runBtn = h('button', { class: 'btn-primary', type: 'button', onclick: () => go() }, isPredict ? '▶ Run to check' : '▶ Run', h('kbd', {}, 'Ctrl ↵'));
  const hintBtn = h('button', { class: 'btn-ghost', type: 'button', onclick: () => nextHint() });
  const solutionBtn = h('button', { class: 'btn-ghost', type: 'button', onclick: () => toggleSolution() }, '👁 Show solution');
  const resetBtn = h('button', { class: 'btn-ghost', type: 'button', onclick: () => { editor.set(ex.starter); update({ draft: undefined }); } }, '↺ Reset');
  const meta = h('span', { class: 'meta' });
  const refreshHintBtn = () => {
    const left = ex.hints.length - progress.hintsUsed;
    hintBtn.textContent = left > 0 ? `💡 Hint (${progress.hintsUsed}/${ex.hints.length})` : '💡 No more hints';
    hintBtn.toggleAttribute('disabled', left <= 0);
  };
  refreshHintBtn();

  // results: console + tests
  const consoleBox = h('div', { class: 'console', role: 'log', 'aria-live': 'polite' });
  const testsBox = h('div', { class: 'tests' });
  const tabConsole = h('button', { class: 'tab is-active', type: 'button', role: 'tab', 'aria-selected': 'true', onclick: () => showTab('console') }, 'Console');
  const tabTests = h('button', { class: 'tab', type: 'button', role: 'tab', 'aria-selected': 'false', onclick: () => showTab('tests') }, 'Tests');
  const results = h('div', { class: 'results', hidden: true }, ex.tests ? h('div', { class: 'tabs', role: 'tablist' }, tabConsole, tabTests) : null, consoleBox, testsBox);
  testsBox.hidden = true;
  function showTab(which: 'console' | 'tests') {
    consoleBox.hidden = which !== 'console';
    testsBox.hidden = which !== 'tests';
    tabConsole.classList.toggle('is-active', which === 'console');
    tabTests.classList.toggle('is-active', which === 'tests');
    tabConsole.setAttribute('aria-selected', String(which === 'console'));
    tabTests.setAttribute('aria-selected', String(which === 'tests'));
  }

  // hints
  const hintsList = h('ol', { class: 'hints' });
  const renderHints = () => hintsList.replaceChildren(...ex.hints.slice(0, progress.hintsUsed).map((hint) => h('li', {}, md(hint))));
  renderHints();
  function nextHint() {
    if (progress.hintsUsed >= ex.hints.length) return;
    update({ hintsUsed: progress.hintsUsed + 1 });
    renderHints();
    refreshHintBtn();
  }

  // solution (hidden until asked; can be hidden again)
  const solutionBox = h('div', { class: 'solution', hidden: true });
  let solutionEditor: EditorHandle | null = null;
  let compareView: EditorView | null = null;
  const compareBtn = h('button', { class: 'btn-ghost', type: 'button', onclick: () => toggleCompare() }, '⇄ Compare with mine');
  const solutionCode = h('div', { class: 'editor' });
  const compareCode = h('div', { class: 'editor', hidden: true });
  add(solutionBox, h('div', { class: 'solution-bar' }, h('strong', {}, 'Solution'), h('span', { class: 'spacer' }), isPredict ? null : compareBtn), solutionCode, compareCode, ex.explanation ? h('p', { class: 'explain' }, md(ex.explanation)) : null);

  function toggleSolution() {
    const open = solutionBox.hidden;
    solutionBox.hidden = !open;
    solutionBtn.textContent = open ? '🙈 Hide solution' : '👁 Show solution';
    if (open && !solutionEditor) solutionEditor = createEditor(solutionCode, ex.solution, { editable: false, label: 'Solution code' });
    if (open && progress.status !== 'solved') update({ peeked: true });
  }
  function toggleCompare() {
    const showing = !compareCode.hidden;
    compareCode.hidden = showing;
    solutionCode.hidden = !showing;
    compareBtn.textContent = showing ? '⇄ Compare with mine' : '⇄ Show solution only';
    if (!showing) {
      compareView?.destroy();
      compareCode.replaceChildren();
      // unified diff: your code is the original, the solution's lines show as added/removed
      compareView = new EditorView({
        parent: compareCode,
        state: EditorState.create({ doc: ex.solution, extensions: [lineNumbers(), javascript(), syntaxHighlighting(highlight), editorTheme, EditorView.editable.of(false), EditorState.readOnly.of(true), unifiedMergeView({ original: editor.get(), mergeControls: false, gutter: true })] }),
      });
    }
  }

  // run
  async function go() {
    results.hidden = false;
    consoleBox.replaceChildren();
    testsBox.replaceChildren();
    runBtn.toggleAttribute('disabled', true);
    meta.textContent = 'running…';
    const r = await run(editor.get(), { tests: ex.tests, onLog: (l) => consoleBox.append(consoleLine(l)) });
    runBtn.toggleAttribute('disabled', false);
    meta.textContent = `Ran in ${ENGINE} · ${r.ms} ms`;
    if (!r.logs.length) consoleBox.append(h('div', { class: 'log log-muted' }, ex.tests ? 'No console output. See the Tests tab.' : 'No output.'));
    markErrorLine(r.error?.line ?? null);
    update({ attempts: progress.attempts + 1, status: progress.status === 'solved' ? 'solved' : 'tried' });

    if (isPredict) return judgePrediction(r);
    renderTests(r);
  }

  function judgePrediction(r: RunResult) {
    const actual = r.logs.filter((l) => l.level === 'log' || l.level === 'info').map((l) => l.text);
    if (!guess.value.trim()) {
      verdict.className = 'verdict';
      verdict.replaceChildren('Type your prediction first, then run. (You can still read the output below.)');
      return;
    }
    const check = checkPrediction(guess.value, actual);
    verdict.className = `verdict ${check.correct ? 'is-pass' : 'is-fail'}`;
    verdict.replaceChildren(
      h('strong', {}, check.correct ? '✓ Correct! ' : '✗ Not quite. '),
      check.correct ? 'You read the engine right.' : 'Compare your answer with what really ran:',
      check.correct ? '' : h('div', { class: 'compare' }, ...check.lines.map((l) => h('div', { class: l.ok ? 'ok' : 'bad' }, `${l.ok ? '✓' : '✗'} you: ${l.guess ?? '—'}   ran: ${l.expected}`))),
      ex.explanation ? h('p', { class: 'explain' }, md(ex.explanation)) : '',
    );
    if (check.correct && progress.status !== 'solved') update({ status: 'solved', solvedAt: new Date().toISOString() });
    // after the reveal, the code becomes a playground: change var to let and run again
    editor.setEditable(true);
  }

  function renderTests(r: RunResult) {
    if (!ex.tests) return;
    const passed = r.tests.filter((t) => t.pass).length;
    const total = r.tests.length;
    tabTests.textContent = total ? `Tests ${passed}/${total}` : 'Tests';
    if (r.error && !total) {
      testsBox.append(h('div', { class: 'test-summary is-fail' }, `Your code threw before the tests could run: ${r.error.text}${r.error.line ? ` (line ${r.error.line})` : ''}`));
      showTab('console');
      return;
    }
    const allPass = total > 0 && passed === total && r.ok;
    testsBox.append(h('div', { class: `test-summary ${allPass ? 'is-pass' : 'is-fail'}` }, allPass ? `✓ All ${total} tests pass. Nice work!` : `${passed} of ${total} tests pass`));
    for (const t of r.tests) {
      add(
        testsBox,
        h('div', { class: `test ${t.pass ? 'pass' : 'fail'}` }, h('span', { class: 'test-icon' }, t.pass ? '✓' : '✕'), h('span', {}, t.name)),
        !t.pass && t.message ? h('div', { class: 'test-detail' }, t.expected !== undefined ? h('div', {}, h('span', { class: 'lbl' }, 'Expected '), t.expected) : null, t.received !== undefined ? h('div', {}, h('span', { class: 'lbl' }, 'Received '), t.received) : null, t.expected === undefined ? t.message : null) : null,
      );
    }
    showTab('tests');
    if (allPass) {
      update({ status: 'solved', solvedAt: progress.solvedAt ?? new Date().toISOString() });
      if (ex.explanation && !testsBox.querySelector('.explain')) testsBox.append(h('p', { class: 'explain' }, md(ex.explanation)));
    }
  }

  function markErrorLine(line: number | null) {
    editorBox.querySelectorAll('.cm-error-line').forEach((el) => el.classList.remove('cm-error-line'));
    if (!line) return;
    const lines = editorBox.querySelectorAll('.cm-line');
    lines[line - 1]?.classList.add('cm-error-line');
  }

  const toolbar = h('div', { class: 'toolbar' }, runBtn, ex.hints.length ? hintBtn : null, solutionBtn, isPredict ? null : resetBtn, h('span', { class: 'spacer' }), meta);
  add(card, header, title, prompt, editorBox, isPredict ? h('label', { class: 'guess-label' }, 'Your prediction', guess) : null, toolbar, hintsList, isPredict ? verdict : null, results, solutionBox);
  host.append(card);
}

// PAGE
const example = `function makeGreeter(greeting) {
  return function (name) {
    return \`\${greeting}, \${name}!\`;
  };
}

const hello = makeGreeter('Hello');
const namaste = makeGreeter('Namaste');

console.log(hello('Naruto'));   // Hello, Naruto!
console.log(namaste('Mikasa')); // Namaste, Mikasa!
console.log({ hero: 'Goku', power: 9001, moves: ['Kamehameha'] });`;

mountExample(document.getElementById('example')!, example);
const list = document.getElementById('exercises')!;
(EXERCISES as Exercise[]).forEach((ex, i) => mountExercise(list, ex, i));
document.getElementById('engine')!.textContent = ENGINE;
