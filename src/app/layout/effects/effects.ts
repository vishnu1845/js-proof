import {
  Component,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { Burst, EffectsStore } from '@core/effects/effects-store';
import { ThemeStore } from '@core/theme/theme-store';

const SNOW_TOKENS = ['{}', '=>', ';', '*'];
const CONFETTI_TOKENS = ['{ }', '=>', '( )', 'true', '===', '[ ]', ';', '✓'];
const COLUMN = 6; // px: the snow on the ground is stored as one height per column
const MAX_SNOW = 7; // px: low enough that the last line of text stays readable

interface Flake {
  x: number;
  y: number;
  /** 0 is far away (small, slow, faint), 1 is close. */
  depth: number;
  sway: number;
  token: string | null;
}

interface Piece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  spin: number;
  token: string;
  color: string;
  life: number;
}

/**
 * One transparent canvas over the page for snow and confetti. It never catches clicks, and the
 * loop stops (and the canvas is hidden) as soon as there is nothing left to draw.
 */
@Component({
  host: {
    '(window:resize)': 'resize()',
    '(window:pointermove)': 'blow($event)',
  },
  selector: 'app-effects',
  styles: `
    canvas {
      position: fixed;
      inset: 0;
      z-index: 60;
      width: 100%;
      height: 100%;
      pointer-events: none;
    }
  `,
  template: `<canvas #canvas aria-hidden="true" [hidden]="!active()"></canvas>`,
})
export class Effects {
  private readonly store = inject(EffectsStore);
  private readonly theme = inject(ThemeStore);
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  protected readonly active = signal(false);

  private width = 0;
  private height = 0;
  private wind = 0;
  private flakes: Flake[] = [];
  private pieces: Piece[] = [];
  private ground: number[] = [];
  private frame = 0;
  private last = 0;

  constructor() {
    effect(() => {
      if (this.store.snowing()) this.startSnow();
    });
    effect(() => {
      const burst = this.store.burst();
      if (burst) this.startConfetti(burst);
    });
    inject(DestroyRef).onDestroy(() => cancelAnimationFrame(this.frame));
  }

  // SNOW
  private startSnow(): void {
    this.start();
    const count = Math.min(110, Math.round((this.width * this.height) / 11_000));
    while (this.flakes.length < count)
      this.flakes.push(this.newFlake(-Math.random() * this.height));
  }

  private newFlake(y: number): Flake {
    return {
      x: Math.random() * this.width,
      y,
      depth: Math.random(),
      sway: Math.random() * Math.PI * 2,
      token: Math.random() < 0.08 ? pick(SNOW_TOKENS) : null,
    };
  }

  /** Moving the mouse sideways is a bit of wind. */
  protected blow(event: PointerEvent): void {
    if (this.flakes.length) this.wind = clamp(this.wind + event.movementX * 0.6, -90, 90);
  }

  private moveSnow(seconds: number, snowing: boolean): void {
    this.wind *= 0.96;
    const hurry = snowing ? 1 : 8; // turned off: the last flakes leave quickly

    this.flakes = this.flakes.flatMap((flake) => {
      if (!snowing && flake.y < 0) return []; // not on the screen yet
      flake.sway += seconds;
      flake.x += (Math.sin(flake.sway) * 14 + this.wind) * (0.4 + flake.depth) * seconds;
      flake.x = (flake.x + this.width) % this.width;
      flake.y += (22 + flake.depth * 42) * hurry * seconds;

      const column = Math.floor(flake.x / COLUMN);
      if (flake.y < this.height - (this.ground[column] ?? 0)) return [flake];
      if (!snowing) return [];
      this.land(column, 1 + flake.depth * 2);
      return [this.newFlake(-10)];
    });

    if (!snowing) this.ground = this.ground.map((h) => Math.max(0, h - 12 * seconds)); // melts
  }

  /** A flake lands on its column, and a bit on both neighbours, so the ground stays soft. */
  private land(column: number, size: number): void {
    for (const [i, part] of [
      [column - 1, 0.6],
      [column, 1],
      [column + 1, 0.6],
    ] as const) {
      const height = this.ground[i];
      if (height !== undefined) this.ground[i] = Math.min(MAX_SNOW, height + size * part);
    }
  }

  private drawSnow(ctx: CanvasRenderingContext2D): void {
    // White snow can't be seen on a white page
    ctx.fillStyle = this.theme.resolved() === 'light' ? '#7f9cc0' : '#ffffff';

    for (const { x, y, depth, token } of this.flakes) {
      ctx.globalAlpha = 0.25 + depth * 0.55;
      if (token) {
        ctx.font = `${10 + depth * 5}px ${MONO}`;
        ctx.fillText(token, x, y);
      } else {
        ctx.beginPath();
        ctx.arc(x, y, 0.9 + depth * 2.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.globalAlpha = 0.8;
    ctx.beginPath();
    ctx.moveTo(0, this.height);
    this.ground.forEach((h, i) => ctx.lineTo(i * COLUMN, this.height - h));
    ctx.lineTo(this.width, this.height);
    ctx.fill();
  }

  // CONFETTI
  private startConfetti({ x, y }: Burst): void {
    this.start();
    const style = getComputedStyle(document.documentElement);
    const colors = ['--g1', '--g3', '--success', '--text'].map((name) =>
      style.getPropertyValue(name).trim(),
    );

    for (let i = 0; i < 42; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2; // up, in a wide fan
      const speed = 260 + Math.random() * 380;
      this.pieces.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        angle: 0,
        spin: (Math.random() - 0.5) * 8,
        token: pick(CONFETTI_TOKENS),
        color: pick(colors),
        life: 1.4 + Math.random() * 0.8,
      });
    }
  }

  private moveConfetti(seconds: number): void {
    for (const piece of this.pieces) {
      piece.vy += 900 * seconds; // gravity
      piece.vx *= 0.985;
      piece.x += piece.vx * seconds;
      piece.y += piece.vy * seconds;
      piece.angle += piece.spin * seconds;
      piece.life -= seconds;
    }
    this.pieces = this.pieces.filter((piece) => piece.life > 0);
  }

  private drawConfetti(ctx: CanvasRenderingContext2D): void {
    ctx.font = `600 16px ${MONO}`;
    for (const { x, y, angle, token, color, life } of this.pieces) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, life * 2);
      ctx.fillStyle = color;
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillText(token, 0, 0);
      ctx.restore();
    }
  }

  // LOOP
  private start(): void {
    if (this.frame) return;
    this.active.set(true);
    this.resize();
    this.last = performance.now();
    this.frame = requestAnimationFrame((now) => this.step(now));
  }

  private step(now: number): void {
    const seconds = Math.min(0.05, (now - this.last) / 1000); // no jump after a hidden tab
    this.last = now;
    this.moveSnow(seconds, this.store.snowing());
    this.moveConfetti(seconds);

    const ctx = this.canvas().nativeElement.getContext('2d')!;
    ctx.clearRect(0, 0, this.width, this.height);
    this.drawSnow(ctx);
    this.drawConfetti(ctx);

    const busy =
      this.flakes.length > 0 || this.pieces.length > 0 || this.ground.some((height) => height > 0);
    if (busy) {
      this.frame = requestAnimationFrame((next) => this.step(next));
    } else {
      this.frame = 0;
      this.active.set(false);
    }
  }

  protected resize(): void {
    const canvas = this.canvas().nativeElement;
    const scale = Math.min(2, devicePixelRatio);
    this.width = innerWidth;
    this.height = innerHeight;
    canvas.width = this.width * scale;
    canvas.height = this.height * scale;
    const ctx = canvas.getContext('2d')!;
    ctx.scale(scale, scale);
    ctx.textAlign = 'center';

    const columns = Math.ceil(this.width / COLUMN) + 1;
    this.ground = Array.from({ length: columns }, (_, i) => this.ground[i] ?? 0);
  }
}

const MONO = "'Geist Mono Variable', monospace";

function pick<T>(list: readonly T[]): T {
  return list[Math.floor(Math.random() * list.length)]!;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
