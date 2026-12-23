import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'immutable-date',
    kind: 'write',
    title: 'A date that never changes',
    level: 'medium',
    prompt:
      "Build a tiny version of the idea. Write a class `PlainDate` with `year`, `month` (1–12) and `day`. `PlainDate.from('2026-12-30')` reads ISO text and throws a `RangeError` for impossible dates like `2026-02-30`. `add({ days })` returns a **new** `PlainDate`. `toString()` gives ISO text.",
    starter: `class PlainDate {
  static from(text) {
    const date = new PlainDate();
    [date.year, date.month, date.day] = text.split('-').map(Number);
    return date;
  }

  add({ days }) {
    this.day += days;
    return this;
  }

  toString() {
    return \`\${this.year}-\${this.month}-\${this.day}\`;
  }
}
`,
    solution: `class PlainDate {
  constructor(year, month, day) {
    this.year = year;
    this.month = month;
    this.day = day;
    Object.freeze(this);
  }

  static from(text) {
    const date = new Date(\`\${text}T00:00:00Z\`);
    // An impossible day is invalid, or it rolls over to another date
    if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== text) {
      throw new RangeError(\`Not a date: \${text}\`);
    }
    return PlainDate.#fromUtc(date);
  }

  static #fromUtc(date) {
    return new PlainDate(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate());
  }

  add({ days }) {
    return PlainDate.#fromUtc(new Date(Date.UTC(this.year, this.month - 1, this.day + days)));
  }

  toString() {
    const two = (n) => String(n).padStart(2, '0');
    return \`\${this.year}-\${two(this.month)}-\${two(this.day)}\`;
  }
}
`,
    tests: `test('reads and writes ISO text', () => {
  const date = PlainDate.from('2026-03-05');
  expect([date.year, date.month, date.day]).toEqual([2026, 3, 5]);
  expect(String(date)).toBe('2026-03-05');
});
test('add returns a new date', () => {
  const start = PlainDate.from('2026-12-30');
  expect(String(start.add({ days: 5 }))).toBe('2027-01-04');
  expect(String(start)).toBe('2026-12-30');
});
test('impossible dates throw', () => {
  expect(() => PlainDate.from('2026-02-30')).toThrow(RangeError);
  expect(() => PlainDate.from('hello')).toThrow(RangeError);
});`,
    hints: [
      'Let a `Date` in UTC do the calculation inside, and never show it to the outside.',
      '`Date.UTC(year, month - 1, day + days)` rolls over correctly.',
      'Does the text come back the same after reading it? If not, the date was impossible.',
    ],
    explanation:
      'You hide the old `Date` behind a clean interface: months from 1, no changes, clear errors. That is the idea of Temporal in 30 lines.',
  },
] satisfies Exercise[];
