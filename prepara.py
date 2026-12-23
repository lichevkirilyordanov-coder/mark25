#!/usr/bin/env python3
"""Da lanciare prima di pubblicare: python3 prepara.py
Aggiorna in sw.js l'elenco dei file da tenere sul telefono e, se il codice è cambiato, alza il numero di versione (?v=)."""
import hashlib, os, re

os.chdir(os.path.dirname(os.path.abspath(__file__)))
FUORI = {'sw.js', 'prepara.py', 'README.md', 'robots.txt', 'index.html'}

def elenco():
    out = {}
    for base, cartelle, file in os.walk('.'):
        cartelle[:] = sorted(d for d in cartelle if not d.startswith('.') and d not in ('kit-effetti', '__pycache__'))
        for f in sorted(file):
            p = os.path.relpath(os.path.join(base, f), '.')
            if f.startswith('.') or f.endswith('.zip') or p in FUORI: continue
            b = open(p, 'rb').read()
            out[p] = (hashlib.sha1(b).hexdigest()[:10], len(b))
    return out

html = open('index.html', encoding='utf-8').read()
sw = open('sw.js', encoding='utf-8').read()
v = int(re.search(r'js/app\.js\?v=(\d+)', html)[1])
prima = dict(re.findall(r"'([^']+\.(?:js|css))': \['(\w+)'", sw))
ora = elenco()
codice = {p: h for p, (h, _) in ora.items() if p.endswith(('.js', '.css'))}
if prima and prima != codice:
    v += 1
    html = re.sub(r'(css/style\.css|js/app\.js)\?v=\d+', rf'\1?v={v}', html)
    open('index.html', 'w', encoding='utf-8').write(html)
peso = sum(n for _, n in ora.values())
righe = '\n'.join(f"  '{p}': ['{h}', {n}]," for p, (h, n) in ora.items())
blocco = f"/*INIZIO*/\nconst VERSIONE = {v};\nconst PESO = {peso};\nconst LISTA = {{\n{righe}\n}};\n/*FINE*/"
sw = re.sub(r'/\*INIZIO\*/.*?/\*FINE\*/', lambda _: blocco, sw, count=1, flags=re.S)
open('sw.js', 'w', encoding='utf-8').write(sw)
print(f'versione {v}, {len(ora)} file, {peso / 1e6:.1f} MB')
