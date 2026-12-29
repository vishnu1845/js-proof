import type { BuildInfo } from './build.model';

// THE 12 BUILDS, in learning order.
export const BUILDS: readonly BuildInfo[] = [
  {
    slug: 'counter',
    title: 'Counter',
    skill: 'State, then draw',
    level: 'easy',
    minutes: 10,
    summary:
      'Plus, minus and two limits. The small one that shows if you keep state and page apart.',
  },
  {
    slug: 'accordion',
    title: 'Accordion',
    skill: 'ARIA and one open item',
    level: 'easy',
    minutes: 15,
    summary: 'Questions that open and close, one at a time, for the mouse and the keyboard.',
  },
  {
    slug: 'star-rating',
    title: 'Star Rating',
    skill: 'Two states, one drawing',
    level: 'easy',
    minutes: 15,
    summary:
      'Stars that preview on hover and stay on click. The hover value and the real value are two things.',
  },
  {
    slug: 'todo-list',
    title: 'Todo List',
    skill: 'Event delegation',
    level: 'medium',
    minutes: 25,
    summary:
      'Add, tick, delete and count. The most asked UI task, with the XSS hole most answers have.',
  },
  {
    slug: 'tabs',
    title: 'Tabs',
    skill: 'Keyboard support',
    level: 'medium',
    minutes: 25,
    summary: 'Tabs that also work with the arrow keys, the way screen readers expect.',
  },
  {
    slug: 'stopwatch',
    title: 'Stopwatch',
    skill: 'Time and timers',
    level: 'medium',
    minutes: 20,
    summary: 'Start, pause and reset. Why counting ticks is wrong and the clock is right.',
  },
  {
    slug: 'traffic-light',
    title: 'Traffic Light',
    skill: 'Async loops',
    level: 'medium',
    minutes: 20,
    summary: 'Red, green, yellow, forever, each with its own time, and a way to stop it.',
  },
  {
    slug: 'otp-input',
    title: 'OTP Input',
    skill: 'Input events and paste',
    level: 'medium',
    minutes: 25,
    summary: 'Four boxes that move on by themselves, go back, and accept a pasted code.',
  },
  {
    slug: 'tic-tac-toe',
    title: 'Tic-Tac-Toe',
    skill: 'Game state',
    level: 'medium',
    minutes: 30,
    summary:
      'Two players, eight winning lines, a draw and a new game, with all rules in one small state.',
  },
  {
    slug: 'modal',
    title: 'Modal',
    skill: 'The dialog element',
    level: 'medium',
    minutes: 20,
    summary:
      'A window that keeps the focus inside, closes in three ways, and needs almost no code today.',
  },
  {
    slug: 'autocomplete',
    title: 'Autocomplete',
    skill: 'Debounce and races',
    level: 'hard',
    minutes: 40,
    summary: 'Search while you type: wait, ignore old answers, and pick with the keyboard.',
  },
  {
    slug: 'nested-checkboxes',
    title: 'Nested Checkboxes',
    skill: 'Recursion on a tree',
    level: 'hard',
    minutes: 35,
    summary: 'Parents tick their children, children update their parents, however deep it goes.',
  },
];

export function findBuild(slug: string): BuildInfo | undefined {
  return BUILDS.find((build) => build.slug === slug);
}
