import { Topic } from '@core/models/topic.model';

export const howJavascriptRunsTopic: Topic = {
  id: 1,
  slug: 'how-javascript-runs',
  title: 'How JavaScript Runs',
  part: 'start',
  level: 'basic',
  outline: [
    'what-is-javascript',   // What JavaScript is (and is not)
    'engines-and-runtimes', // Engines (V8, SpiderMonkey, JSC) & runtimes (browser, Node)
    'ecmascript-and-tc39',  // ECMAScript, TC39 & the 5 proposal stages
    'es-versions',          // ES5 → ES2027: how editions work
    'running-code',         // Where code runs: console, Node, this site
    'script-vs-module',     // Classic script vs module
    'strict-mode',          // "use strict": what it changes · ES5
    'baseline-and-support', // Baseline: can I use this feature? · Web API
  ],
  // Finished lessons only (same order as outline). Add { slug, title, es } as each one is built,
  // and `content: () => import('./lessons')` with the first one.
  lessons: [],
};
