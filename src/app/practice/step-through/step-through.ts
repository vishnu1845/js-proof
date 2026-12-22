import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  computed,
  DestroyRef,
  ElementRef,
  effect,
  inject,
  input,
  linkedSignal,
  PLATFORM_ID,
  resource,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { CodeHighlighter } from '@core/content/code-highlighter';
import { ConsoleView } from '../console-view/console-view';
import type { RunMode, Step, StepVariable } from '../runner/run-code';
import { RunnerService } from '../runner/runner-service';

interface Cell {
  text: string;
  changed: boolean;
  /** Index variables that point at this cell: i, left, right. */
  pointers: string[];
}

interface VariableView {
  name: string;
  outside: boolean;
  kind: StepVariable['value']['kind'];
  text: string;
  changed: boolean;
  cells: Cell[] | null;
  /** Pointers that already left the list (i === nums.length). */
  past: string[];
  entries: { key: string; value: string; changed: boolean }[] | null;
  more: number;
}

const PLAY_SPEED_MS = 900;

/**
 * Watch code run, one step at a time: the line that runs next, every variable, the call stack and
 * the console so far. The code really runs once in the sandbox (RunnerService.record), then this
 * plays the recording, so going back is as easy as going forward.
 *
 * With `call`, the code is a function and the reader can change the input and watch again.
 */
@Component({
  imports: [ConsoleView, NgIcon],
  selector: 'app-step-through',
  host: { '(keydown)': 'onKey($event)' },
  styleUrl: './step-through.scss',
  templateUrl: './step-through.html',
})
export class StepThrough {
  readonly code = input.required<string>();
  readonly mode = input<RunMode>('module');
  /** A call to watch, e.g. "twoSum([2, 7, 11], 9)". Shown in a field the reader can change. */
  readonly call = input<string>();

  private readonly runner = inject(RunnerService);
  private readonly highlighter = inject(CodeHighlighter);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly surface = viewChild<ElementRef<HTMLElement>>('surface');

  /** The call being watched. It changes on Enter, not on every key. */
  protected readonly watched = linkedSignal(() => this.call());
  protected readonly program = computed(() => {
    const call = this.watched()?.trim().replace(/;$/, '');
    return call ? `${this.code().trimEnd()}\n\nconsole.log(${call});` : this.code();
  });

  protected readonly highlighted = resource({
    params: () => (this.isBrowser ? this.program() : undefined),
    loader: ({ params }) => this.highlighter.toHtml(params, 'javascript'),
  });

  // RECORDING
  protected readonly recording = resource({
    params: () => (this.isBrowser ? { code: this.program(), mode: this.mode() } : undefined),
    loader: ({ params }) => this.runner.record(params.code, params.mode),
  });
  private readonly record = computed(() =>
    this.recording.hasValue() ? this.recording.value() : null,
  );
  protected readonly steps = computed<readonly Step[]>(() => this.record()?.steps ?? []);

  // POSITION
  protected readonly index = linkedSignal({ source: this.steps, computation: () => 0 });
  protected readonly step = computed<Step | undefined>(() => this.steps()[this.index()]);
  protected readonly atEnd = computed(() => this.index() >= this.steps().length - 1);
  protected readonly playing = signal(false);
  private timer: ReturnType<typeof setInterval> | undefined;

  // WHAT THIS STEP SHOWS
  protected readonly logs = computed(() => {
    const all = this.record()?.logs ?? [];
    return this.atEnd() ? all : all.slice(0, this.step()?.logs ?? 0);
  });
  protected readonly caption = computed(() => {
    const step = this.step();
    if (!step) return '';
    const running = step.stack.at(-1)?.name;
    switch (step.kind) {
      case 'loop':
        return `Line ${step.line}: a new round of the loop starts.`;
      case 'return':
        return `Line ${step.line}: ${running} returns ${step.value}.`;
      case 'end':
        return 'The main code is done.';
      default:
        return `Line ${step.line} runs next.`;
    }
  });
  protected readonly variables = computed<VariableView[]>(() => {
    const step = this.step();
    if (!step) return [];
    const before = this.previousInFrame();
    const pointers = this.record()?.pointers ?? {};
    const numbers = new Map(
      step.vars
        .filter(({ value }) => value.kind === 'value' && /^-?\d+$/.test(value.text))
        .map(({ name, value }) => [name, Number(value.text)]),
    );
    return step.vars.map((variable) => {
      const old = before?.vars.find(({ name }) => name === variable.name)?.value;
      return toView(variable, old, pointers[variable.name] ?? [], numbers);
    });
  });

  constructor() {
    inject(DestroyRef).onDestroy(() => this.pause());

    // Keep the line that runs next in view, inside the code box only (never scroll the page)
    effect(() => {
      const line = this.step()?.line;
      const box = this.surface()?.nativeElement;
      this.highlighted.value();
      if (!line || !box) return;
      const pre = box.querySelector('pre');
      if (!pre) return;
      const height = parseFloat(getComputedStyle(pre).lineHeight);
      const top = (line - 1) * height;
      if (top < box.scrollTop + height || top > box.scrollTop + box.clientHeight - 3 * height) {
        box.scrollTo({ top: top - box.clientHeight / 2 });
      }
    });
  }

  /** The step before this one in the same call, to show what changed. */
  private previousInFrame(): Step | undefined {
    const frame = this.step()?.frame;
    return this.steps()
      .slice(0, this.index())
      .filter((step) => step.frame === frame)
      .at(-1);
  }

  // CONTROLS
  protected go(index: number): void {
    this.pause();
    this.index.set(Math.min(Math.max(index, 0), this.steps().length - 1));
  }

  protected toggle(): void {
    if (this.playing()) {
      this.pause();
      return;
    }
    if (this.atEnd()) this.index.set(0);
    this.playing.set(true);
    this.timer = setInterval(() => {
      if (this.atEnd()) this.pause();
      else this.index.update((i) => i + 1);
    }, PLAY_SPEED_MS);
  }

  private pause(): void {
    clearInterval(this.timer);
    untracked(() => this.playing.set(false));
  }

  protected watch(call: string): void {
    this.pause();
    this.watched.set(call);
  }

  protected onKey(event: KeyboardEvent): void {
    // The slider moves with the arrow keys by itself, and the input field needs them
    if (event.target instanceof HTMLInputElement) return;
    if (event.key === 'ArrowRight') this.go(this.index() + 1);
    else if (event.key === 'ArrowLeft') this.go(this.index() - 1);
    else return;
    event.preventDefault();
  }
}

function toView(
  { name, outside, value }: StepVariable,
  old: StepVariable['value'] | undefined,
  pointers: readonly string[],
  numbers: ReadonlyMap<string, number>,
): VariableView {
  const seen = !!old && old.kind !== 'tdz';
  const listed = value.kind === 'array' || (value.kind === 'string' && pointers.length > 0);
  const at = pointers.filter((pointer) => numbers.has(pointer));
  const size = (value.items?.length ?? 0) + (value.more ?? 0);

  return {
    name,
    outside,
    kind: value.kind,
    text: value.text,
    changed: !!old && old.text !== value.text,
    cells: listed
      ? value.items!.map((text, i) => ({
          text,
          changed: seen && old.items?.[i] !== text,
          pointers: at.filter((pointer) => numbers.get(pointer) === i),
        }))
      : null,
    past: listed ? at.filter((p) => numbers.get(p)! < 0 || numbers.get(p)! >= size) : [],
    entries:
      value.entries?.map(([key, text]) => ({
        key,
        value: text,
        changed: seen && old.entries?.find(([k]) => k === key)?.[1] !== text,
      })) ?? null,
    more: value.more ?? 0,
  };
}
