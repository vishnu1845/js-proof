import {
  afterNextRender,
  Component,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import { autocompletion, closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete';
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import { javascript } from '@codemirror/lang-javascript';
import { bracketMatching, indentOnInput, syntaxHighlighting } from '@codemirror/language';
import { unifiedMergeView } from '@codemirror/merge';
import { Compartment, EditorState, Prec, StateEffect, StateField } from '@codemirror/state';
import {
  Decoration,
  drawSelection,
  EditorView,
  highlightActiveLine,
  keymap,
  lineNumbers,
  placeholder,
} from '@codemirror/view';
import { editorTheme, highlightStyle } from './editor-theme';

/**
 * CodeMirror 6 with the site's theme: the editor of runnable examples, exercises and the
 * Playground. Heavy (~120 kB gzip), so it's only ever used inside @defer blocks.
 *
 * Ctrl/⌘ + Enter emits runRequested. Tab indents; Esc then Tab leaves the editor (CodeMirror's
 * keyboard escape hatch), so keyboard users are never trapped.
 */
@Component({
  selector: 'app-code-editor',
  host: { class: 'code-editor' },
  template: '',
  styles: `
    :host {
      display: block;
      overflow: hidden;
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      background: var(--code-bg);
    }
  `,
})
export class CodeEditor {
  /** Two-way: the code. Typing updates it; setting it from outside replaces the text. */
  readonly value = model.required<string>();
  readonly readonly = input(false);
  /** The accessible name of the text box, e.g. "Example code". */
  readonly label = input.required<string>();
  /** 1-based line to mark red (where the code threw). */
  readonly errorLine = input<number | null>(null);
  /** Read once, when the editor starts: show the code as a diff against this text. */
  readonly compareWith = input<string | null>(null);
  readonly maxHeight = input('26rem');

  readonly runRequested = output<void>();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly editable = new Compartment();
  private view: EditorView | undefined;

  constructor() {
    afterNextRender(() => this.create());
    inject(DestroyRef).onDestroy(() => this.view?.destroy());

    // OUTSIDE CHANGES: Reset, a restored draft, a shared Playground link
    effect(() => {
      const code = this.value();
      const view = this.view;
      if (view && view.state.doc.toString() !== code) {
        view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: code } });
      }
    });

    effect(() => {
      const locked = this.readonly();
      this.view?.dispatch({ effects: this.editable.reconfigure(editableState(!locked)) });
    });

    effect(() => {
      const line = this.errorLine();
      this.view?.dispatch({ effects: setErrorLine.of(line) });
    });
  }

  focus(): void {
    this.view?.focus();
  }

  private create(): void {
    const original = this.compareWith();
    this.view = new EditorView({
      parent: this.host.nativeElement,
      state: EditorState.create({
        doc: this.value(),
        extensions: [
          lineNumbers(),
          history(),
          drawSelection(),
          indentOnInput(),
          bracketMatching(),
          closeBrackets(),
          autocompletion({ activateOnTyping: false }), // Ctrl+Space only: no popups for beginners
          highlightActiveLine(),
          javascript(),
          syntaxHighlighting(highlightStyle),
          editorTheme,
          EditorView.theme({ '.cm-scroller': { maxHeight: this.maxHeight() } }),
          placeholder('Write your code here…'),
          EditorView.contentAttributes.of({ 'aria-label': this.label() }),
          Prec.highest(
            keymap.of([{ key: 'Mod-Enter', run: () => (this.runRequested.emit(), true) }]),
          ),
          keymap.of([...closeBracketsKeymap, ...defaultKeymap, ...historyKeymap, indentWithTab]),
          EditorView.updateListener.of((update) => {
            if (update.docChanged) this.value.set(update.state.doc.toString());
          }),
          errorLineField,
          this.editable.of(editableState(!this.readonly())),
          original === null
            ? []
            : unifiedMergeView({ original, mergeControls: false, gutter: true }),
        ],
      }),
    });
    this.view.dispatch({ effects: setErrorLine.of(this.errorLine()) });
  }
}

function editableState(on: boolean) {
  return [EditorView.editable.of(on), EditorState.readOnly.of(!on)];
}

// ERROR LINE: a red background on the line where the code threw
const setErrorLine = StateEffect.define<number | null>();
const errorLineMark = Decoration.line({ class: 'cm-error-line' });

const errorLineField = StateField.define({
  create: () => Decoration.none,
  update(marks, transaction) {
    marks = marks.map(transaction.changes);
    for (const effect of transaction.effects) {
      if (!effect.is(setErrorLine)) continue;
      const line = effect.value;
      const doc = transaction.state.doc;
      marks =
        line && line >= 1 && line <= doc.lines
          ? Decoration.set([errorLineMark.range(doc.line(line).from)])
          : Decoration.none;
    }
    // typing on the marked line clears it: the reader is fixing it
    return transaction.docChanged ? Decoration.none : marks;
  },
  provide: (field) => EditorView.decorations.from(field),
});
