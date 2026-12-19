import { inject, Service, signal } from '@angular/core';
import { BrowserStorage } from '@core/platform/browser-storage';
import type { ExerciseProgress } from './exercise.model';

const PREFIX = 'jsp-practice:';

export const NEW_PROGRESS: ExerciseProgress = {
  status: 'new',
  peeked: false,
  hintsUsed: 0,
  attempts: 0,
};

/**
 * Exercise progress, kept in this browser: status, hints used, whether the solution was opened,
 * and the reader's latest code. One localStorage entry per exercise, keyed
 * "jsp-practice:closures/what-is-a-closure/make-counter".
 *
 * Exercise cards only render in the browser (inside @defer), so reading storage on first use
 * can't cause a hydration mismatch.
 */
@Service()
export class PracticeStore {
  private readonly storage = inject(BrowserStorage);
  private readonly entries = signal<Readonly<Record<string, ExerciseProgress>>>({});

  /** Progress of one exercise; reactive when read inside a template or computed(). */
  get(key: string): ExerciseProgress {
    return this.entries()[key] ?? this.read(key);
  }

  update(key: string, patch: Partial<ExerciseProgress>): ExerciseProgress {
    const next = { ...this.get(key), ...patch };
    this.entries.update((all) => ({ ...all, [key]: next }));
    this.storage.set(PREFIX + key, JSON.stringify(next));
    return next;
  }

  private read(key: string): ExerciseProgress {
    try {
      const saved: unknown = JSON.parse(this.storage.get(PREFIX + key) ?? 'null');
      if (isProgress(saved)) return { ...NEW_PROGRESS, ...saved };
    } catch {
      // A broken entry starts fresh
    }
    return NEW_PROGRESS;
  }
}

function isProgress(value: unknown): value is ExerciseProgress {
  if (typeof value !== 'object' || value === null) return false;
  const status = (value as { status?: unknown }).status;
  return status === 'new' || status === 'tried' || status === 'solved';
}
