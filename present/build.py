#!/usr/bin/env python3
"""slides.json -> slides.js, with a check of every slide. Run from the site folder: python3 present/build.py [--cues file]"""
import json, os, re, sys
P = os.path.dirname(os.path.abspath(__file__)); SITE = os.path.dirname(P)
bad, note = [], []
d = json.load(open(P + '/slides.json', encoding='utf-8')); S = d['slides']; ids = set()
NEED = dict(picture=['src'], words=['words'], number=['number'], black=[], video=['src'], drawing=['svg'], model=['model'])
KNOWN = set('id type name time ground src alt fit words small side reveal number unit poster loop start more svg model at stops'.split())
def real(s, k):
    f = s.get(k)
    if not f: return
    if '://' in f or f.startswith('/') or '..' in f: bad.append(f"{s['id']}: {k} must be a path inside the site, without ..")
    elif not os.path.isfile(os.path.join(SITE, f)): bad.append(f"{s['id']}: {k} not found: {f}")
    elif os.path.basename(f) not in os.listdir(os.path.dirname(os.path.join(SITE, f))): bad.append(f"{s['id']}: {k}, capital letters are different: {f}")
for n, s in enumerate(S, 1):
    i = s.setdefault('id', ''); t = s.get('type')
    if not re.fullmatch(r'[a-z0-9-]+', i): bad.append(f'slide {n}: id "{i}" is not good'); continue
    if i in ids: bad.append(f'{i}: this id is there twice')
    ids.add(i)
    if t not in NEED: bad.append(f'{i}: type "{t}" does not exist'); continue
    for k in NEED[t]:
        if not s.get(k): bad.append(f'{i}: {k} is missing')
    for k in set(s) - KNOWN: bad.append(f'{i}: I do not know the field "{k}"')
    if 'words' in s and not (isinstance(s['words'], list) and all(isinstance(w, str) for w in s['words'])): bad.append(f'{i}: words must be a list of lines')
    if not isinstance(s.get('time', 0), (int, float)): bad.append(f'{i}: time must be a number of seconds')
    if not s.get('time'): note.append(f'{i}: no planned time')
    for k, ok in dict(ground=('white', 'black'), fit=('contain', 'cover', 'full'), side=('left', 'right', 'below'), start=('now',), model=('hessa', 'rashid', 'saddah', 'waqayan', 'manaei', 'fatima')).items():
        if k in s and s[k] not in ok: bad.append(f'{i}: {k} can only be {", ".join(ok)}')
    if t == 'video' and not s.get('poster'): note.append(f'{i}: a film without poster is black before it plays')
    for k in ('src', 'poster', 'svg'): real(s, k)
    for q in s.get('stops', []):
        if not (isinstance(q, list) and len(q) == 2 and all(isinstance(x, str) for x in q) and re.fullmatch(r'#[a-z0-9@=.,&-]+', q[1])): bad.append(f'{i}: a stop is [words, address on the website that starts with #]')
    for m in s.get('more', []): real({'id': i, 'more': m}, 'more')
    if t == 'drawing' and s.get('svg') and not bad:
        v = open(os.path.join(SITE, s['svg']), encoding='utf-8').read(); v = re.sub(r'<\?xml.*?\?>|<!DOCTYPE.*?>|<!--.*?-->', '', v, flags=re.S).strip()
        if 'viewBox' not in v: bad.append(f'{i}: the svg has no viewBox')
        if re.search(r'<script|\son\w+=|https?://(?!www\.w3\.org)', v): bad.append(f'{i}: the svg has a script or an outside link')
        st = [int(x) for x in re.findall(r'data-step="(\d+)"', v)]; s['svg'] = v; s['steps'] = max(st or [0])
if '--cues' in sys.argv:
    c = open(sys.argv[sys.argv.index('--cues') + 1], encoding='utf-8').read(); k = set(re.findall(r'^#\s+([a-z0-9-]+)\s*$', c, re.M))
    for x in [s['id'] for s in S if s['id'] not in k]: note.append(f'{x}: no cue words')
    for x in sorted(k - ids): note.append(f'cue words "{x}": there is no such slide')
    if c.count('`') != 2 or '${' in c or '\\' in c: bad.append('cue file: exactly two ` signs, no \\ and no ${')
if [f for f in os.listdir(P) if f.startswith('cues')]: note.append('the cue file is inside the site folder: good for the offline copy, NOT for the public site')
for x in note: print('note  ', x)
for x in bad: print('WRONG ', x)
if bad: sys.exit('slides.js was not changed')
open(P + '/slides.js', 'w', encoding='utf-8').write('// made by build.py from slides.json, do not edit\nwindow.PT_SLIDES=' + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + ';\n')
t = sum(s.get('time', 0) for s in S); print(f'{len(S)} slides, {int(t//60)}:{int(t%60):02d} planned. slides.js is new')
