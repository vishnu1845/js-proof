import { TestBed } from '@angular/core/testing';
import { EffectsStore, isSnowSeason } from './effects-store';

describe('EffectsStore', () => {
  beforeEach(() => localStorage.clear());

  it('knows the snow season', () => {
    expect(isSnowSeason(new Date(2026, 11, 1))).toBe(true);
    expect(isSnowSeason(new Date(2027, 0, 15))).toBe(true);
    expect(isSnowSeason(new Date(2027, 0, 16))).toBe(false);
    expect(isSnowSeason(new Date(2026, 10, 30))).toBe(false);
  });

  it('turns snow on and off, and saves the choice', () => {
    const effects = TestBed.inject(EffectsStore);
    const before = effects.snowing();

    effects.toggleSnow();
    expect(effects.snowing()).toBe(!before);
    expect(localStorage.getItem('jsp-snow')).toBe(before ? 'off' : 'on');

    effects.toggleSnow();
    expect(effects.snowing()).toBe(before);
  });

  it('starts the confetti in the middle of the element', () => {
    const effects = TestBed.inject(EffectsStore);
    const button = document.createElement('button');
    button.getBoundingClientRect = () => new DOMRect(100, 200, 40, 20);

    effects.celebrate(button);
    expect(effects.burst()).toEqual({ x: 120, y: 210 });
  });
});
