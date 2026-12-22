// INSTRUMENT
// Turns code into the same code that reports every step it takes: which line runs next, what every
// variable holds, and which function called which. The sandbox records the steps (see "STEPS" in
// public/sandbox/runtime.js) and <app-step-through> plays them back.
//
// Everything is inserted on the line it belongs to, so error line numbers stay correct.
// Framework-free, like the runner: scripts/check-exercises.mjs uses it too.
import { parse } from 'acorn';

/** An acorn node. Its shape depends on `type`, so children are read by name. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Node = any;

interface Scope {
  names: string[];
  /** The function this scope belongs to: its own variables are "local", the rest come from outside. */
  fn: number;
}

interface Context {
  scopes: Scope[];
  fn: number;
  /** Names the current function mentions. Outside variables it never uses are left out. */
  used: Set<string> | null;
  showThis: boolean;
}

export interface Instrumented {
  code: string;
  /** Which variables index into which list: { nums: ['left', 'right'] }. Drawn as pointers. */
  pointers: Record<string, string[]>;
}

const FUNCTIONS = ['FunctionDeclaration', 'FunctionExpression', 'ArrowFunctionExpression'];

/**
 * Null when the code can't be stepped: a syntax error (the engine reports it better), or a Proxy,
 * whose traps would fire each time we look at a variable.
 */
export function instrument(
  code: string,
  mode: 'module' | 'script' = 'module',
): Instrumented | null {
  let program: Node;
  try {
    program = parse(code, {
      ecmaVersion: 'latest',
      sourceType: mode,
      locations: true,
      allowHashBang: true,
    });
  } catch {
    return null;
  }

  if (madeOf(program, 'NewExpression', (node) => node.callee.name === 'Proxy')) return null;

  // INSERTS: text per position. At one position, closing brackets go before opening ones.
  const opens = new Map<number, string[]>();
  const closes = new Map<number, string[]>();
  const open = (at: number, text: string) => opens.set(at, [...(opens.get(at) ?? []), text]);
  const close = (at: number, text: string) => closes.set(at, [...(closes.get(at) ?? []), text]);

  let functions = 0;
  const pointers = new Map<string, Set<string>>();

  // STATEMENTS

  function statements(list: Node[], ctx: Context): void {
    for (const node of list) statement(node, ctx);
  }

  function block(node: Node, ctx: Context): void {
    statements(node.body, withScope(ctx, declaredIn(node.body)));
  }

  /** The body of an if, else or loop: a lone statement gets braces, so there is room for a step. */
  function body(node: Node, ctx: Context, first = ''): void {
    if (node.type === 'BlockStatement') {
      if (first) open(node.start + 1, first);
      block(node, ctx);
      return;
    }
    open(node.start, '{' + first);
    statement(node, ctx);
    close(node.end, '}');
  }

  function statement(node: Node, ctx: Context, trace = true): void {
    if (node.directive !== undefined) return; // 'use strict' must stay the first thing in its scope
    const step = (kind = 'line') => {
      if (trace) open(node.start, stepCall(node.loc.start.line, ctx, kind));
    };

    switch (node.type) {
      case 'EmptyStatement':
      case 'ImportDeclaration':
      case 'ExportAllDeclaration':
        return;

      case 'FunctionDeclaration':
        return functionNode(node, ctx, node.id?.name);

      case 'ClassDeclaration':
        return expression(node.body, ctx);

      case 'ExportNamedDeclaration':
      case 'ExportDefaultDeclaration':
        if (node.declaration) {
          if (FUNCTIONS.includes(node.declaration.type)) return expression(node.declaration, ctx);
          step();
          expression(node.declaration, ctx);
        }
        return;

      case 'BlockStatement':
        return block(node, ctx);

      case 'IfStatement':
        step();
        expression(node.test, ctx);
        body(node.consequent, ctx);
        if (node.alternate) body(node.alternate, ctx);
        return;

      case 'ForStatement': {
        step();
        const inner = withScope(ctx, node.init ? declaredIn([node.init]) : []);
        for (const part of [node.init, node.test, node.update]) expression(part, inner);
        return body(node.body, inner, stepCall(node.loc.start.line, inner, 'loop'));
      }

      case 'ForInStatement':
      case 'ForOfStatement': {
        step();
        const inner = withScope(ctx, declaredIn([node.left]));
        expression(node.right, ctx);
        return body(node.body, inner, stepCall(node.loc.start.line, inner, 'loop'));
      }

      case 'WhileStatement':
      case 'DoWhileStatement':
        step();
        expression(node.test, ctx);
        return body(node.body, ctx, stepCall(node.loc.start.line, ctx, 'loop'));

      case 'ReturnStatement':
        if (!node.argument) {
          open(node.start, returnCall(node, ctx) + 'undefined);');
          return;
        }
        if (makesCalls(node.argument)) step();
        open(node.argument.start, returnCall(node, ctx) + '(');
        expression(node.argument, ctx);
        close(node.argument.end, '))');
        return;

      case 'TryStatement':
        block(node.block, ctx);
        if (node.handler) {
          block(node.handler.body, withScope(ctx, patternNames(node.handler.param)));
        }
        if (node.finalizer) block(node.finalizer, ctx);
        return;

      case 'SwitchStatement': {
        step();
        expression(node.discriminant, ctx);
        const inner = withScope(ctx, declaredIn(node.cases.flatMap((c: Node) => c.consequent)));
        for (const one of node.cases) {
          expression(one.test, inner);
          statements(one.consequent, inner);
        }
        return;
      }

      case 'LabeledStatement':
        step(); // before the label: `continue label` needs the loop right after it
        return statement(node.body, ctx, false);

      case 'VariableDeclaration':
        // `const add = (a, b) => a + b` only stores a function: not worth a step
        if (!node.declarations.every((d: Node) => d.init && FUNCTIONS.includes(d.init.type))) {
          step();
        }
        return expression(node, ctx);

      default:
        step();
        return expression(node, ctx);
    }
  }

  // EXPRESSIONS: only functions (and the names we give them) and index lookups matter here

  function expression(node: Node, ctx: Context, name?: string): void {
    if (!node || typeof node.type !== 'string') return;
    if (FUNCTIONS.includes(node.type)) return functionNode(node, ctx, node.id?.name ?? name);
    if (node.type === 'StaticBlock') return;
    if (node.type === 'MemberExpression' && node.computed) notePointers(node.object, node.property);
    if (node.type === 'CallExpression') {
      const method = node.callee.property?.name;
      if (['at', 'charAt', 'charCodeAt', 'codePointAt'].includes(method)) {
        notePointers(node.callee.object, node.arguments[0]);
      }
      expression(node.callee, ctx);
      for (const argument of node.arguments) {
        expression(argument, ctx, method ? `${method} callback` : undefined);
      }
      return;
    }
    for (const key of Object.keys(node)) {
      if (key === 'type' || key === 'loc') continue;
      const child = node[key];
      if (Array.isArray(child)) child.forEach((item) => expression(item, ctx, nameFor(node)));
      else if (child && typeof child === 'object') expression(child, ctx, nameFor(node));
    }
  }

  function functionNode(node: Node, outer: Context, name = 'anonymous'): void {
    const fn = ++functions;
    for (const param of node.params) expression(param, outer);
    const names = [...node.params.flatMap(patternNames), ...varNames(node.body)];
    const ctx: Context = {
      scopes: [...outer.scopes, { names, fn }],
      fn,
      used: identifiersIn(node),
      showThis: usesThis(node.body),
    };
    const label = JSON.stringify(name);

    if (node.body.type === 'BlockStatement') {
      const directives = node.body.body.filter((s: Node) => s.directive !== undefined);
      const start = directives.at(-1)?.end ?? node.body.start + 1;
      open(start, `;const __jspF=__jsp.enter(${label});`);
      block(node.body, ctx);
      return;
    }

    // x => expression: enter, evaluate, then report the result as the return value
    const line = node.body.loc.start.line;
    const first = makesCalls(node.body) ? 'true' : 'false';
    const values = variables(ctx);
    open(node.body.start, `__jsp.arrow(__jsp.begin(${line},${label},${values},${first}),${line},(`);
    expression(node.body, ctx);
    close(node.body.end, '))');
  }

  // CALLS INTO THE SANDBOX

  function stepCall(line: number, ctx: Context, kind: string): string {
    return `__jsp.step(${line},${frame(ctx)},${variables(ctx)},'${kind}');`;
  }

  function returnCall(node: Node, ctx: Context): string {
    return `__jsp.ret(${node.loc.start.line},${frame(ctx)},${variables(ctx)},`;
  }

  function notePointers(list: Node, index: Node): void {
    if (list?.type !== 'Identifier' || !index) return;
    const names = indexNames(index).filter((name) => name !== list.name);
    if (!names.length) return;
    const known = pointers.get(list.name) ?? new Set<string>();
    names.forEach((name) => known.add(name));
    pointers.set(list.name, known);
  }

  // THE PROGRAM

  const top: Context = {
    scopes: [{ names: [...varNames(program), ...declaredIn(program.body)], fn: 0 }],
    fn: 0,
    used: null,
    showThis: false,
  };
  statements(program.body, top);
  const lastLine = program.body.at(-1)?.loc.end.line ?? 1;
  close(code.length, `\n;${stepCall(lastLine, top, 'end')}`);

  // Rebuild the code with every insert in place
  const positions = [...new Set([...opens.keys(), ...closes.keys()])].sort((a, b) => a - b);
  let result = '';
  let from = 0;
  for (const at of positions) {
    result +=
      code.slice(from, at) + (closes.get(at) ?? []).join('') + (opens.get(at) ?? []).join('');
    from = at;
  }
  result += code.slice(from);

  return {
    code: result,
    pointers: Object.fromEntries([...pointers].map(([list, names]) => [list, [...names]])),
  };
}

// HELPERS

function frame(ctx: Context): string {
  return ctx.fn === 0 ? '0' : '__jspF';
}

function withScope(ctx: Context, names: string[]): Context {
  return names.length ? { ...ctx, scopes: [...ctx.scopes, { names, fn: ctx.fn }] } : ctx;
}

/** "{i:()=>i},{seen:()=>seen}": getters for the local variables, then for the outside ones. */
function variables(ctx: Context): string {
  const seen = new Set<string>();
  const local: string[] = [];
  const outside: string[] = [];
  for (const scope of [...ctx.scopes].reverse()) {
    for (const name of scope.names) {
      if (seen.has(name)) continue;
      seen.add(name);
      if (scope.fn === ctx.fn) local.push(name);
      else if (ctx.used?.has(name)) outside.push(name);
    }
  }
  const getters = (names: string[]) => names.map((name) => `${name}:()=>${name}`);
  const own = [...getters(local), ...(ctx.showThis ? ['"this":()=>this'] : [])];
  return `{${own.join(',')}},{${getters(outside).join(',')}}`;
}

/** Names declared by let, const and var statements directly in this list. */
function declaredIn(list: Node[]): string[] {
  return list.flatMap((node) => {
    const declaration = node?.type === 'ExportNamedDeclaration' ? node.declaration : node;
    return declaration?.type === 'VariableDeclaration'
      ? declaration.declarations.flatMap((d: Node) => patternNames(d.id))
      : [];
  });
}

/** Names of every `var` in a function, however deep in its blocks. */
function varNames(node: Node): string[] {
  const names: string[] = [];
  visit(node, (child) => {
    if (FUNCTIONS.includes(child.type)) return false;
    if (child.type === 'VariableDeclaration' && child.kind === 'var')
      names.push(...declaredIn([child]));
    return true;
  });
  return names;
}

function patternNames(pattern: Node): string[] {
  switch (pattern?.type) {
    case 'Identifier':
      return [pattern.name];
    case 'ObjectPattern':
      return pattern.properties.flatMap((p: Node) => patternNames(p.value ?? p.argument));
    case 'ArrayPattern':
      return pattern.elements.flatMap(patternNames);
    case 'AssignmentPattern':
      return patternNames(pattern.left);
    case 'RestElement':
      return patternNames(pattern.argument);
    default:
      return [];
  }
}

function identifiersIn(node: Node): Set<string> {
  const names = new Set<string>();
  visit(node, (child) => {
    if (child.type === 'Identifier') names.add(child.name);
    return true;
  });
  return names;
}

/** Does this function use its own `this`? (Arrows share it, other functions have their own.) */
function usesThis(node: Node): boolean {
  return found(node, 'ThisExpression', ['FunctionDeclaration', 'FunctionExpression']);
}

/** Work worth a step of its own before the value comes back. */
function makesCalls(node: Node): boolean {
  return ['CallExpression', 'NewExpression', 'AwaitExpression', 'YieldExpression'].some((type) =>
    found(node, type, FUNCTIONS),
  );
}

function madeOf(node: Node, type: string, test: (node: Node) => boolean): boolean {
  let hit = false;
  visit(node, (child) => {
    if (child.type === type && test(child)) hit = true;
    return !hit;
  });
  return hit;
}

function found(node: Node, type: string, stopAt: string[]): boolean {
  let hit = false;
  visit(node, (child) => {
    if (child.type === type) hit = true;
    return !hit && !stopAt.includes(child.type);
  });
  return hit;
}

/** Identifiers of a simple index: `i`, `i + 1`, `left - 1`. Anything else isn't a pointer. */
function indexNames(node: Node): string[] {
  if (node.type === 'Identifier') return [node.name];
  if (node.type === 'BinaryExpression' && (node.operator === '+' || node.operator === '-')) {
    const sides = [node.left, node.right];
    if (sides.every((side) => side.type === 'Identifier' || side.type === 'Literal')) {
      return sides.filter((side) => side.type === 'Identifier').map((side) => side.name);
    }
  }
  if (node.type === 'UpdateExpression') return indexNames(node.argument);
  return [];
}

/** The name a function gets from where it's written: a variable, a property, a method. */
function nameFor(parent: Node): string | undefined {
  switch (parent.type) {
    case 'VariableDeclarator':
      return parent.id.name;
    case 'Property':
    case 'MethodDefinition':
    case 'PropertyDefinition':
      return parent.computed ? undefined : (parent.key.name ?? String(parent.key.value));
    case 'AssignmentExpression':
      return parent.left.name ?? parent.left.property?.name;
    default:
      return undefined;
  }
}

/** Walks a tree. `enter` returns false to skip a node's children. */
function visit(node: Node, enter: (node: Node) => boolean): void {
  if (!node || typeof node.type !== 'string' || !enter(node)) return;
  for (const key of Object.keys(node)) {
    const child = node[key];
    if (Array.isArray(child)) child.forEach((item) => visit(item, enter));
    else if (child && typeof child === 'object' && key !== 'loc') visit(child, enter);
  }
}
