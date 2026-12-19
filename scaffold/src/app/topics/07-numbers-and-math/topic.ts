import { Topic } from '@core/models/topic.model';

export const numbersAndMathTopic: Topic = {
  id: 7,
  slug: 'numbers-and-math',
  title: 'Numbers & Math',
  part: 'start',
  level: 'core',
  outline: [
    'ieee-754',                 // One number type: 64-bit floats
    'point-one-plus-point-two', // 0.1 + 0.2 and Number.EPSILON · ES2015
    'safe-integers',            // MAX_SAFE_INTEGER and isSafeInteger · ES2015
    'nan-and-infinity',         // NaN, Infinity, isNaN vs Number.isNaN · ES2015
    'parsing-numbers',          // Number(), parseInt (radix!) and parseFloat
    'rounding-and-formatting',  // Rounding, toFixed and Intl.NumberFormat
    'numeric-separators',       // Numeric separators 1_000_000 · ES2021
    'bigint-in-depth',          // BigInt in depth · ES2020
    'math-sum-precise',         // Math.sumPrecise · ES2026
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
