// LOOP PROTECT
// For runs on a page's thread (DOM lessons): every loop checks the clock and throws when it runs too long,
// so `while (true) {}` shows an error instead of freezing the tab. Workers don't need this (we terminate them).
// Inserts code on the same line, so line numbers in errors stay correct.
import { parse } from 'acorn';
import { simple } from 'acorn-walk';

interface LoopNode {
  type: string;
  body: { type: string; start: number; end: number };
}

const LOOPS = [
  'ForStatement',
  'ForInStatement',
  'ForOfStatement',
  'WhileStatement',
  'DoWhileStatement',
];

export function protectLoops(
  code: string,
  limitMs: number,
  mode: 'module' | 'script' = 'module',
): string {
  let ast;
  try {
    ast = parse(code, { ecmaVersion: 'latest', sourceType: mode, allowHashBang: true });
  } catch {
    return code; // a syntax error: let the engine report it with its own message
  }
  const inserts: { at: number; text: string }[] = [];
  const guard = `if(performance.now()-__jspT>${limitMs})throw new RangeError('Loop ran longer than ${limitMs / 1000} s: is it infinite?');`;
  const visitors: Record<string, (node: LoopNode) => void> = {};
  for (const type of LOOPS) {
    visitors[type] = (node) => {
      const body = node.body;
      if (body.type === 'BlockStatement') inserts.push({ at: body.start + 1, text: guard });
      else {
        inserts.push({ at: body.start, text: '{' + guard });
        inserts.push({ at: body.end, text: '}' });
      }
    };
  }
  simple(ast, visitors as never);
  if (!inserts.length) return code;
  let out = code;
  for (const { at, text } of inserts.sort((a, b) => b.at - a.at))
    out = out.slice(0, at) + text + out.slice(at);
  // the clock starts when the program starts; same line as the first line of code
  return `const __jspT=performance.now();` + out;
}
