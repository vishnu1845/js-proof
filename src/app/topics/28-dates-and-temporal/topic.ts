import { Topic } from '@core/models/topic.model';

export const datesAndTemporalTopic: Topic = {
  id: 28,
  slug: 'dates-and-temporal',
  title: 'Dates, Intl & Temporal',
  part: 'data',
  level: 'core',
  outline: [
    'date-basics', // Date: a timestamp in disguise
    'date-pitfalls', // Months from 0, parsing and mutation
    'time-zones', // Time zones and UTC
    'date-math', // Adding days, comparing, differences
    'intl-date-time-format', // Intl.DateTimeFormat & RelativeTimeFormat · Web API
    'temporal-intro', // Temporal: the modern date API · ES2027
    'temporal-types', // PlainDate, ZonedDateTime, Instant, Duration · ES2027
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built.
  lessons: [
    { slug: 'date-basics', title: 'Date: a timestamp in disguise' },
    { slug: 'date-pitfalls', title: 'Months from 0, parsing and mutation' },
    { slug: 'time-zones', title: 'Time zones and UTC' },
    { slug: 'date-math', title: 'Adding days, comparing, differences' },
    { slug: 'intl-date-time-format', title: 'Intl.DateTimeFormat and RelativeTimeFormat' },
    { slug: 'temporal-intro', title: 'Temporal: the modern date API', es: 'es2027' },
    { slug: 'temporal-types', title: 'PlainDate, ZonedDateTime, Instant, Duration', es: 'es2027' },
  ],
  content: () => import('./lessons'),
};
