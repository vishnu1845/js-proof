import { Topic } from '@core/models/topic.model';

export const binaryDataTopic: Topic = {
  id: 30,
  slug: 'binary-data',
  title: 'Typed Arrays & Binary Data',
  part: 'data',
  level: 'advanced',
  outline: [
    'array-buffer',   // ArrayBuffer and views · ES2015
    'typed-arrays',   // Typed arrays · ES2015
    'data-view',      // DataView and byte order · ES2015
    'text-encoder',   // TextEncoder & TextDecoder · Web API
    'base64-and-hex', // Uint8Array to/from Base64 and hex · ES2026
    'blob-and-file',  // Blob, File and object URLs · Web API
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
