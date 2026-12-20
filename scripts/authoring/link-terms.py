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
    ('es-module', '01-how-javascript-runs/script-vs-module', [r'\bES modules?\b']),
    ('javascript-engine', '01-how-javascript-runs/engines-and-runtimes', [r'\bJavaScript engines?\b']),
    ('strict-mode', '01-how-javascript-runs/strict-mode', [r'\bstrict mode\b']),
    ('event-loop', None, [r'\bevent loop\b']),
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
    ('shadowing', '11-closures/scope-chain', [r'\bshadow(?:s|ing|ed)?\b']),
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
