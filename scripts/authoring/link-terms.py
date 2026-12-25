"""Adds [[glossary]] links to lesson notes. Dry run by default; pass --apply to write.

Usage (from the repo root):  python3 scripts/authoring/link-terms.py '11-*' [--apply]
When you add a glossary term, add its slug, the lesson that defines it, and its patterns to the
top of TERMS (longer phrases first), so the term is not linked inside its own lesson.
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2] / 'src/app/topics'
APPLY = '--apply' in sys.argv

# slug -> (defining topic folder or None, [regex patterns]); longer phrases first overall
TERMS = [
    ('comparator', '24-array-methods/sort', [r'\bcompare functions?\b', r'\bcomparators?\b']),
    ('predicate', '24-array-methods/filter', [r'\bpredicates?\b']),
    ('sparse-array', '23-arrays/length-and-holes', [r'\bsparse arrays?\b', r'\bholes?\b']),
    ('same-value-zero', '23-arrays/finding-items', [r'\bSameValueZero\b']),
    ('proxy', '22-symbols-and-metaprogramming/proxy', [r'\bProxy\b', r'\bproxies\b', r'\bproxy\b']),
    ('reflect', '22-symbols-and-metaprogramming/reflect', [r'\bReflect\b']),
    ('well-known-symbol', '22-symbols-and-metaprogramming/well-known-symbols', [r'\bwell-known symbols?\b']),
    ('reactivity', '22-symbols-and-metaprogramming/reactivity-with-proxy', [r'\breactivity\b']),
    ('class', '21-classes/class-syntax', [r'\bclasses\b', r'\bclass\b']),
    ('class-field', '21-classes/class-fields', [r'\bclass fields?\b']),
    ('private-field', '21-classes/private-fields', [r'\bprivate fields?\b']),
    ('mixin', '21-classes/mixins', [r'\bmixins?\b']),
    ('property-descriptor', '19-property-descriptors/property-flags', [r'\bproperty descriptors?\b', r'\bdescriptors?\b']),
    ('frozen-object', '19-property-descriptors/freeze-seal-prevent', [r'\bfrozen\b']),
    ('destructuring', '18-destructuring-spread-rest/array-destructuring', [r'\bdestructuring\b']),
    ('spread-syntax', '18-destructuring-spread-rest/spread', [r'\bspread syntax\b', r'\bobject spread\b']),
    ('reference', '17-references-and-copying/value-vs-reference', [r'\bby reference\b']),
    ('shallow-copy', '17-references-and-copying/shallow-copy', [r'\bshallow cop(y|ies)\b']),
    ('deep-copy', '17-references-and-copying/deep-copy', [r'\bdeep cop(y|ies)\b']),
    ('mutation', '17-references-and-copying/mutation-traps', [r'\bmutation\b']),
    ('optional-chaining', '16-objects/optional-chaining', [r'\boptional chaining\b']),
    ('computed-key', '16-objects/object-literals', [r'\bcomputed keys?\b']),
    ('accessor-property', '16-objects/object-methods', [r'\bgetters?\b']),
    ('enumerable', '16-objects/keys-values-entries', [r'\benumerable\b']),
    ('recursion', '15-recursion/base-and-recursive-case', [r'\brecursion\b']),
    ('base-case', '15-recursion/base-and-recursive-case', [r'\bbase cases?\b']),
    ('tail-call', '15-recursion/tail-calls', [r'\btail calls?\b']),
    ('pure-function', '14-functional-patterns/pure-functions', [r'\bpure functions?\b']),
    ('side-effect', '14-functional-patterns/pure-functions', [r'\bside effects?\b']),
    ('currying', '14-functional-patterns/currying', [r'\bcurrying\b']),
    ('memoization', '14-functional-patterns/memoization', [r'\bmemoization\b']),
    ('partial-application', '13-call-apply-bind/partial-application', [r'\bpartial application\b']),
    ('array-like', '13-call-apply-bind/method-borrowing', [r'\barray-like\b']),
    ('callback', '09-function-basics/first-class-functions', [r'\bcallbacks?\b']),
    ('higher-order-function', '09-function-basics/first-class-functions', [r'\bhigher-order functions?\b']),
    ('rest-parameter', '09-function-basics/rest-parameters', [r'\brest parameters?\b']),
    ('template-literal', '08-strings/template-literals', [r'\btemplate literals?\b']),
    ('utf-16', '08-strings/unicode-and-length', [r'\bUTF-16\b']),
    ('surrogate-pair', '08-strings/unicode-and-length', [r'\bsurrogate pairs?\b']),
    ('floating-point', '07-numbers-and-math/ieee-754', [r'\bfloating[- ]point\b']),
    ('nan', '07-numbers-and-math/nan-and-infinity', [r'\bNaN\b(?!`)']),
    ('safe-integer', '07-numbers-and-math/safe-integers', [r'\bsafe integers?\b']),
    ('guard-clause', '06-control-flow/guard-clauses', [r'\bguard clauses?\b']),
    ('fall-through', '06-control-flow/switch', [r'\bfall-through\b']),
    ('nullish-coalescing', '04-operators/nullish-coalescing', [r'\bnullish coalescing\b']),
    ('short-circuit', '04-operators/logical-operators', [r'\bshort-circuit(?:s|ing)?\b']),
    ('operator-precedence', '04-operators/precedence', [r'\bprecedence\b']),
    ('promise', '34-promises/why-promises', [r'\bpromises?\b']),
    ('thenable', '34-promises/promise-states', [r'\bthenables?\b']),
    ('unhandled-rejection', '34-promises/unhandled-rejections', [r'\bunhandled rejections?\b']),
    ('microtask', '32-event-loop/microtask-queue', [r'\bmicrotasks?\b']),
    ('macrotask', '32-event-loop/task-queue', [r'\bmacrotasks?\b']),
    ('web-worker', '32-event-loop/single-thread', [r'\bWeb Workers?\b']),
    ('prototype-chain', '20-prototypes/prototype-chain', [r'\bprototype chains?\b']),
    ('prototype-pollution', '20-prototypes/native-prototypes', [r'\bprototype pollution\b']),
    ('own-property', '20-prototypes/shadowing-properties', [r'\bown propert(?:y|ies)\b']),
    ('arrow-function', '12-this-keyword/arrow-this', [r'\barrow functions?\b']),
    ('bound-function', '12-this-keyword/explicit-binding', [r'\bbound functions?\b']),
    ('constructor-function', '12-this-keyword/new-binding', [r'\bconstructor functions?\b']),
    ('execution-context', '10-execution-context/what-is-execution-context', [r'\bexecution contexts?\b']),
    ('call-stack', '10-execution-context/call-stack', [r'\bcall stack\b']),
    ('lexical-environment', '10-execution-context/lexical-environment', [r'\blexical environments?\b']),
    ('stack-overflow', '10-execution-context/stack-overflow', [r'\bstack overflows?\b']),
    ('loose-equality', '05-coercion-and-equality/loose-equality', [r'\bloose equality\b']),
    ('strict-equality', '05-coercion-and-equality/strict-equality', [r'\bstrict equality\b']),
    ('falsy', '05-coercion-and-equality/truthy-and-falsy', [r'\bfalsy\b']),
    ('truthy', '05-coercion-and-equality/truthy-and-falsy', [r'\btruthy\b']),
    ('temporal-dead-zone', '03-variables-and-scope/temporal-dead-zone', [r'\btemporal dead zone\b']),
    ('hoisting', '03-variables-and-scope/hoisting', [r'\bhoisting\b', r'\bhoisted\b']),
    ('global-object', '03-variables-and-scope/global-object', [r'\bglobal object\b']),
    ('type-coercion', '05-coercion-and-equality/what-is-coercion', [r'\btype coercion\b', r'\bcoercion\b']),
    ('primitive', '02-values-and-types/seven-primitives', [r'\bprimitives?\b']),
    ('wrapper-object', '02-values-and-types/wrapper-objects', [r'\bwrapper objects?\b']),
    ('symbol', '02-values-and-types/symbol-basics', [r'\bsymbols?\b']),
    ('bigint', '02-values-and-types/bigint-basics', [r'\bbigints?\b']),
    ('es-module', '01-how-javascript-runs/script-vs-module', [r'\bES modules?\b']),
    ('javascript-engine', '01-how-javascript-runs/engines-and-runtimes', [r'\bJavaScript engines?\b']),
    ('strict-mode', '01-how-javascript-runs/strict-mode', [r'\bstrict mode\b']),
    ('event-loop', '32-event-loop/single-thread', [r'\bevent loop\b']),
    ('ecmascript', '01-how-javascript-runs/ecmascript-and-tc39', [r'\bECMAScript\b']),
    ('tc39', '01-how-javascript-runs/ecmascript-and-tc39', [r'\bTC39\b']),
    ('baseline', '01-how-javascript-runs/baseline-and-support', [r'\bBaseline\b']),
    ('polyfill', '01-how-javascript-runs/baseline-and-support', [r'\bpolyfills?\b']),
    ('transpiler', '01-how-javascript-runs/baseline-and-support', [r'\btranspil(?:er|ers|e|ed|ing)\b']),
    ('garbage-collection', None, [r'\bgarbage collect(?:ion|or)\b']),
    ('lexical-scope', '11-closures/lexical-scope', [r'\*\*lexical scope\*\*', r'\blexical scope\b']),
    ('scope-chain', '11-closures/scope-chain', [r'\*\*scope chain\*\*', r'\bscope chain\b']),
    ('block-scope', None, [r'\bblock scope\b']),
    ('memoization', '11-closures/closure-use-cases', [r'\bmemoi[sz]ation\b']),
    ('closure', '11-closures/what-is-a-closure', [r'\*\*closures?\*\*', r'\bclosures?\b']),
    ('shadowing', '03-variables-and-scope/shadowing', [r'\bshadow(?:s|ing|ed)?\b']),
    ('iife', '11-closures/module-pattern', [r'\bIIFE\b']),
    ('scope', None, [r'\bscopes?\b']),
]

# Pieces of a line we must never touch: inline code, existing [[links]], markdown links, HTML tags
PROTECTED = re.compile(r'(`[^`]*`|\[\[[^\]]+\]\]|\[[^\]]*\]\([^)]*\)|<[^>]+>)')


def link_line(line, linked, allowed):
    """Links the first unlinked match of every allowed term in one line of prose."""
    for slug, patterns in allowed:
        if slug in linked:
            continue
        for pattern in patterns:
            regex = re.compile(pattern)
            parts = PROTECTED.split(line)
            done = False
            for i, part in enumerate(parts):
                if done:
                    break
                if i % 2 == 1:
                    # a code span can be linked whole, when the pattern is a code span
                    if pattern.startswith('`') and regex.fullmatch(part):
                        parts[i] = f'[[{slug}|{part}]]'
                        done = True
                    continue
                if pattern.startswith('`'):
                    continue
                match = regex.search(part)
                if match:
                    text = match.group(0)
                    parts[i] = part[: match.start()] + f'[[{slug}|{text}]]' + part[match.end():]
                    done = True
            if done:
                line = ''.join(parts)
                linked.add(slug)
                break
    return line


def process(path, topic_folder):
    lesson = f'{topic_folder}/{path.parent.name}'
    allowed = [(slug, pats) for slug, home, pats in TERMS if home not in (topic_folder, lesson)]
    original = path.read_text()
    lines = original.split('\n')
    # Terms already linked by hand count as linked
    linked, out = set(re.findall(r'\[\[([a-z0-9-]+)[|\\\]]', original)), []
    in_code = False
    for index, line in enumerate(lines):
        next_line = lines[index + 1] if index + 1 < len(lines) else ''
        is_table_header = line.startswith('|') and re.match(r'^\|[\s:|\-]+\|$', next_line)
        if line.startswith('```'):
            in_code = not in_code
            out.append(line)
            continue
        skip = in_code or line.startswith('#') or not line.strip()
        # Table rows are skipped: a link there needs an escaped pipe, so those are written by hand
        if skip or is_table_header or line.lstrip().startswith('|') or line.startswith('<!--'):
            out.append(line)
            continue
        out.append(link_line(line, linked, allowed))
    text = '\n'.join(out)
    found = re.findall(r'\[\[([^\]|]+)\|([^\]]+)\]\]', text)
    if APPLY:
        path.write_text(text)
    return found


total = 0
for notes in sorted(ROOT.glob((sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith('--') else '*') + '/*/notes.md')):
    topic_folder = notes.parent.parent.name
    found = process(notes, topic_folder)
    total += len(found)
    label = f'{topic_folder}/{notes.parent.name}'
    print(f'{label:52} {len(found):2}  ' + ', '.join(f'{text}->{slug}' for slug, text in found))
print('total links:', total, '(applied)' if APPLY else '(dry run)')
