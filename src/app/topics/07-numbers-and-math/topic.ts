import { Topic } from '@core/models/topic.model';

export const numbersAndMathTopic: Topic = {
  id: 7,
  slug: 'numbers-and-math',
  title: 'Numbers & Math',
  part: 'start',
  level: 'core',
  outline: [
    'ieee-754', // One number type: 64-bit floats
    'point-one-plus-point-two', // 0.1 + 0.2 and Number.EPSILON · ES2015
    'safe-integers', // MAX_SAFE_INTEGER and isSafeInteger · ES2015
    'nan-and-infinity', // NaN, Infinity, isNaN vs Number.isNaN · ES2015
    'parsing-numbers', // Number(), parseInt (radix!) and parseFloat
    'rounding-and-formatting', // Rounding, toFixed and Intl.NumberFormat
    'numeric-separators', // Numeric separators 1_000_000 · ES2021
    'bigint-in-depth', // BigInt in depth · ES2020
    'math-sum-precise', // Math.sumPrecise · ES2026
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'ieee-754', title: 'One number type: 64-bit floats', es: 'es2015' },
    { slug: 'point-one-plus-point-two', title: '0.1 + 0.2 and Number.EPSILON', es: 'es2015' },
    { slug: 'safe-integers', title: 'MAX_SAFE_INTEGER and isSafeInteger', es: 'es2020' },
    { slug: 'nan-and-infinity', title: 'NaN, Infinity, isNaN vs Number.isNaN', es: 'es2015' },
    { slug: 'parsing-numbers', title: 'Number(), parseInt (radix!) and parseFloat', es: 'es2021' },
    {
      slug: 'rounding-and-formatting',
      title: 'Rounding, toFixed and Intl.NumberFormat',
      es: 'es2015',
    },
    { slug: 'numeric-separators', title: 'Numeric separators 1_000_000', es: 'es2021' },
    { slug: 'bigint-in-depth', title: 'BigInt in depth', es: 'es2020' },
    { slug: 'math-sum-precise', title: 'Math.sumPrecise', es: 'es2026' },
  ],
  content: () => import('./lessons'),
};
