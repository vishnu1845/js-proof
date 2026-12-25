import { Topic } from '@core/models/topic.model';
import { howJavascriptRunsTopic } from './01-how-javascript-runs/topic';
import { valuesAndTypesTopic } from './02-values-and-types/topic';
import { variablesAndScopeTopic } from './03-variables-and-scope/topic';
import { operatorsTopic } from './04-operators/topic';
import { coercionAndEqualityTopic } from './05-coercion-and-equality/topic';
import { controlFlowTopic } from './06-control-flow/topic';
import { numbersAndMathTopic } from './07-numbers-and-math/topic';
import { stringsTopic } from './08-strings/topic';
import { functionBasicsTopic } from './09-function-basics/topic';
import { executionContextTopic } from './10-execution-context/topic';
import { closuresTopic } from './11-closures/topic';
import { thisKeywordTopic } from './12-this-keyword/topic';
import { callApplyBindTopic } from './13-call-apply-bind/topic';
import { functionalPatternsTopic } from './14-functional-patterns/topic';
import { recursionTopic } from './15-recursion/topic';
import { objectsTopic } from './16-objects/topic';
import { referencesAndCopyingTopic } from './17-references-and-copying/topic';
import { destructuringSpreadRestTopic } from './18-destructuring-spread-rest/topic';
import { propertyDescriptorsTopic } from './19-property-descriptors/topic';
import { prototypesTopic } from './20-prototypes/topic';
import { classesTopic } from './21-classes/topic';
import { symbolsAndMetaprogrammingTopic } from './22-symbols-and-metaprogramming/topic';
import { arraysTopic } from './23-arrays/topic';
import { arrayMethodsTopic } from './24-array-methods/topic';
import { mapAndSetTopic } from './25-map-and-set/topic';
import { iteratorsAndGeneratorsTopic } from './26-iterators-and-generators/topic';
import { jsonTopic } from './27-json/topic';
import { datesAndTemporalTopic } from './28-dates-and-temporal/topic';
import { regularExpressionsTopic } from './29-regular-expressions/topic';
import { binaryDataTopic } from './30-binary-data/topic';
import { errorsAndDebuggingTopic } from './31-errors-and-debugging/topic';
import { eventLoopTopic } from './32-event-loop/topic';
import { callbacksAndTimersTopic } from './33-callbacks-and-timers/topic';
import { promisesTopic } from './34-promises/topic';
import { promiseCombinatorsTopic } from './35-promise-combinators/topic';
import { asyncAwaitTopic } from './36-async-await/topic';
import { fetchAndAbortTopic } from './37-fetch-and-abort/topic';
import { modulesTopic } from './38-modules/topic';
import { toolingAndRuntimesTopic } from './39-tooling-and-runtimes/topic';
import { domTopic } from './40-dom/topic';
import { eventsTopic } from './41-events/topic';
import { browserStorageTopic } from './42-browser-storage/topic';
import { observersAndWorkersTopic } from './43-observers-and-workers/topic';
import { pageLifecycleTopic } from './44-page-lifecycle/topic';
import { memoryTopic } from './45-memory/topic';
import { performanceTopic } from './46-performance/topic';
import { securityTopic } from './47-security/topic';
import { whatsNewTopic } from './48-whats-new/topic';
import { outputPuzzlesTopic } from './49-output-puzzles/topic';
import { polyfillsTopic } from './50-polyfills/topic';
import { problemPatternsTopic } from './51-problem-patterns/topic';
import { designPatternsTopic } from './52-design-patterns/topic';

/** All 52 topics, in learning order. Routes, sidebar, search and prev/next come from this list. */
export const TOPICS: readonly Topic[] = [
  howJavascriptRunsTopic,
  valuesAndTypesTopic,
  variablesAndScopeTopic,
  operatorsTopic,
  coercionAndEqualityTopic,
  controlFlowTopic,
  numbersAndMathTopic,
  stringsTopic,
  functionBasicsTopic,
  executionContextTopic,
  closuresTopic,
  thisKeywordTopic,
  callApplyBindTopic,
  functionalPatternsTopic,
  recursionTopic,
  objectsTopic,
  referencesAndCopyingTopic,
  destructuringSpreadRestTopic,
  propertyDescriptorsTopic,
  prototypesTopic,
  classesTopic,
  symbolsAndMetaprogrammingTopic,
  arraysTopic,
  arrayMethodsTopic,
  mapAndSetTopic,
  iteratorsAndGeneratorsTopic,
  jsonTopic,
  datesAndTemporalTopic,
  regularExpressionsTopic,
  binaryDataTopic,
  errorsAndDebuggingTopic,
  eventLoopTopic,
  callbacksAndTimersTopic,
  promisesTopic,
  promiseCombinatorsTopic,
  asyncAwaitTopic,
  fetchAndAbortTopic,
  modulesTopic,
  toolingAndRuntimesTopic,
  domTopic,
  eventsTopic,
  browserStorageTopic,
  observersAndWorkersTopic,
  pageLifecycleTopic,
  memoryTopic,
  performanceTopic,
  securityTopic,
  whatsNewTopic,
  outputPuzzlesTopic,
  polyfillsTopic,
  problemPatternsTopic,
  designPatternsTopic,
];
