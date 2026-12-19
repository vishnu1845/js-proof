import { TestBed } from '@angular/core/testing';
import { NEW_PROGRESS, PracticeStore } from './practice-store';

describe('PracticeStore', () => {
  const key = 'closures/what-is-a-closure/make-counter';

  beforeEach(() => localStorage.clear());

  it('starts every exercise as new', () => {
    expect(TestBed.inject(PracticeStore).get(key)).toEqual(NEW_PROGRESS);
  });

  it('saves progress and reads it back in a new session', () => {
    TestBed.inject(PracticeStore).update(key, { status: 'tried', hintsUsed: 1, draft: 'let a;' });

    TestBed.resetTestingModule();
    expect(TestBed.inject(PracticeStore).get(key)).toEqual({
      ...NEW_PROGRESS,
      status: 'tried',
      hintsUsed: 1,
      draft: 'let a;',
    });
  });

  it('keeps exercises apart', () => {
    const store = TestBed.inject(PracticeStore);
    store.update(key, { peeked: true });

    expect(store.get('closures/what-is-a-closure/fix-once').peeked).toBe(false);
  });

  it('ignores a broken entry', () => {
    localStorage.setItem(`jsp-practice:${key}`, '{not json');

    expect(TestBed.inject(PracticeStore).get(key)).toEqual(NEW_PROGRESS);
  });
});
