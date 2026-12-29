import {
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  input,
  linkedSignal,
  signal,
  untracked,
} from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { EffectsStore } from '@core/effects/effects-store';
import { Markdown } from '@shared/ui/markdown/markdown';
import { checkPrediction, PredictionCheck } from '../check-prediction';
import { ConsoleView } from '../console-view/console-view';
import { CodeEditor } from '../editor/code-editor';
import { injectEngine } from '../engine';
import { LivePreview } from '../live-preview/live-preview';
import type { Exercise, ExerciseKind, ExerciseProgress } from '../exercise.model';
import { PracticeStore } from '../practice-store';
import type { LogLine, RunResult } from '../runner/run-code';
import { RunnerService } from '../runner/runner-service';

const KIND_LABEL: Record<ExerciseKind, string> = {
  predict: 'Predict the output',
  write: 'Write code',
  fix: 'Fix the bug',
  polyfill: 'Polyfill',
};

const STATUS_LABEL = {
  new: 'Not started',
  tried: 'In progress',
  solved: 'Solved',
  help: 'Solved with help',
} as const;

/**
 * One exercise card: prompt, editor, Run (code + hidden tests), hints one at a time, a solution
 * the reader can show and hide, a diff against their own code, and progress saved as they type.
 * predict: the code is read-only until the reader has guessed and run it.
 */
@Component({
  imports: [CodeEditor, ConsoleView, LivePreview, Markdown, NgIcon],
  selector: 'app-code-lab',
  host: { '[attr.aria-labelledby]': 'titleId()' },
  styleUrl: './code-lab.scss',
  templateUrl: './code-lab.html',
})
export class CodeLab {
  readonly exercise = input.required<Exercise>();
  /** Its place in the lesson. Left out when the card stands alone (a problem page). */
  readonly index = input<number>();
  /** "closures/what-is-a-closure": with the exercise id, the key of the saved progress. */
  readonly lessonKey = input.required<string>();

  private readonly store = inject(PracticeStore);
  private readonly runner = inject(RunnerService);
  private readonly effects = inject(EffectsStore);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly engine = injectEngine();

  protected readonly key = computed(() => `${this.lessonKey()}/${this.exercise().id}`);
  protected readonly progress = computed<ExerciseProgress>(() => this.store.get(this.key()));
  protected readonly titleId = computed(() => `exercise-${this.exercise().id}`);
  protected readonly kindLabel = computed(() => KIND_LABEL[this.exercise().kind]);
  protected readonly number = computed(() => {
    const index = this.index();
    return index === undefined ? '' : `${index + 1}. `;
  });
  protected readonly isPredict = computed(() => this.exercise().kind === 'predict');
  protected readonly status = computed(() => {
    const { status, peeked } = this.progress();
    return status === 'solved' && peeked ? 'help' : status;
  });
  protected readonly statusLabel = computed(() => STATUS_LABEL[this.status()]);

  // EDITOR: the saved draft, else the starter (read once per exercise, not on every save)
  protected readonly code = linkedSignal({
    source: this.key,
    computation: (key) => untracked(() => this.store.get(key).draft ?? this.exercise().starter),
  });
  protected readonly guess = signal('');
  /** predict: after the first run the code becomes editable ("change var to let and run again"). */
  protected readonly revealed = signal(false);
  protected readonly locked = computed(() => this.isPredict() && !this.revealed());

  /** UI builds: the code the preview shows. It changes on Run, not on every key. */
  protected readonly previewed = linkedSignal({
    source: this.key,
    computation: () => untracked(() => this.code()),
  });

  // RESULTS
  protected readonly running = signal(false);
  protected readonly logs = signal<readonly LogLine[]>([]);
  protected readonly result = signal<RunResult | null>(null);
  protected readonly tab = signal<'console' | 'tests'>('console');
  protected readonly check = signal<PredictionCheck | 'no-guess' | null>(null);
  protected readonly verdict = computed(() => {
    const check = this.check();
    return check && check !== 'no-guess' ? check : null;
  });
  protected readonly passed = computed(
    () => this.result()?.tests.filter((t) => t.pass).length ?? 0,
  );
  protected readonly allPass = computed(() => {
    const result = this.result();
    return (
      !!result && result.ok && result.tests.length > 0 && this.passed() === result.tests.length
    );
  });

  // HINTS AND SOLUTION
  protected readonly hintsShown = computed(() =>
    this.exercise().hints.slice(0, this.progress().hintsUsed),
  );
  protected readonly solutionOpen = signal(false);
  protected readonly comparing = signal(false);

  private saveTimer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.flushDraft());
  }

  protected onCodeChange(code: string): void {
    this.code.set(code);
    clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => this.flushDraft(), 400);
  }

  private flushDraft(): void {
    if (this.saveTimer === undefined) return;
    clearTimeout(this.saveTimer);
    this.saveTimer = undefined;
    const draft = this.code() === this.exercise().starter ? undefined : this.code();
    const { status } = this.progress();
    this.store.update(this.key(), { draft, status: status === 'new' ? 'tried' : status });
  }

  protected async run(): Promise<void> {
    if (this.running()) return;
    const exercise = this.exercise();
    this.running.set(true);
    this.logs.set([]);
    this.result.set(null);
    this.check.set(null);
    this.previewed.set(this.code());

    const result = await this.runner.run(
      {
        code: this.code(),
        tests: exercise.tests,
        mode: exercise.mode,
        env: exercise.env,
        page: exercise.page,
      },
      (line) => this.logs.update((lines) => [...lines, line]),
    );
    this.logs.set(result.logs);
    this.result.set(result);
    this.running.set(false);

    const progress = this.progress();
    this.store.update(this.key(), {
      attempts: progress.attempts + 1,
      status: progress.status === 'solved' ? 'solved' : 'tried',
    });

    if (this.isPredict()) this.judgePrediction(result);
    else if (exercise.tests) this.judgeTests(result);
  }

  private judgePrediction(result: RunResult): void {
    this.revealed.set(true);
    if (!this.guess().trim()) {
      this.check.set('no-guess');
      return;
    }
    // what console.log / console.info printed (errors and warnings aren't part of the answer)
    const printed = result.logs
      .filter((line) => line.level === 'log' || line.level === 'info')
      .map((line) => line.text);
    const check = checkPrediction(this.guess(), printed);
    this.check.set(check);
    if (check.correct) this.markSolved();
  }

  private judgeTests(result: RunResult): void {
    // code that throws before any test runs: the console says why
    this.tab.set(result.tests.length ? 'tests' : 'console');
    if (this.allPass()) this.markSolved();
  }

  private markSolved(): void {
    const progress = this.progress();
    if (progress.status === 'solved') return;
    this.store.update(this.key(), { status: 'solved', solvedAt: new Date().toISOString() });
    this.effects.celebrate(this.host.nativeElement.querySelector('.btn-run')!);
  }

  protected nextHint(): void {
    const progress = this.progress();
    if (progress.hintsUsed >= this.exercise().hints.length) return;
    this.store.update(this.key(), { hintsUsed: progress.hintsUsed + 1 });
  }

  protected toggleSolution(): void {
    const open = !this.solutionOpen();
    this.solutionOpen.set(open);
    if (!open) this.comparing.set(false);
    // Honest, not punishing: opening the solution before solving shows "Solved with help" later
    if (open && this.progress().status !== 'solved')
      this.store.update(this.key(), { peeked: true });
  }

  protected reset(): void {
    this.code.set(this.exercise().starter);
    this.result.set(null);
    this.logs.set([]);
    this.previewed.set(this.code());
    clearTimeout(this.saveTimer);
    this.saveTimer = undefined;
    this.store.update(this.key(), { draft: undefined });
  }
}
