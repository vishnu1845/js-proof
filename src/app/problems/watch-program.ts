import type { ProblemTrack } from './problem.model';

/** The code the step-through plays: the approach, then the call (logic) or the lines that use it (js). */
export function watchProgram(code: string, watch: string, track: ProblemTrack): string {
  return `${code}\n\n${track === 'logic' ? `console.log(${oneLine(watch)});` : watch}`;
}

/** The call as one line for the input field. Prettier may break it over lines and adds a ";". */
export function oneLine(call: string): string {
  if (!call.includes('\n')) return call.replace(/;$/, '');
  return call
    .replace(/\s*\n\s*/g, '')
    .replace(/,([\])])/g, '$1')
    .replace(/,(?=\S)/g, ', ')
    .replace(/;$/, '');
}
