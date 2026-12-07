#!/usr/bin/env python3
"""Menú de partes del juego. Sin argumentos: lista. Con nombre: imprime SOLO ese tramo de código.
  mapa.py                 → menú
  mapa.py ritual          → código de la parte "ritual"
  mapa.py -b texto        → busca texto en el menú y en todo src/js (archivo:línea, sin leer nada más)
  mapa.py -c              → comprueba que cada parte siga encontrándose y qué archivos no están en el menú"""
import re, sys, os
R = os.path.dirname(os.path.abspath(__file__)); J = os.path.join(R, '..', '..', '..', 'src', 'js')
def partes():
    out = []; sec = ''
    for l in open(os.path.join(R, 'mapa.txt'), encoding='utf-8'):
        l = l.rstrip('\n')
        if l.startswith('## '): sec = l[3:]
        elif l and not l.startswith('#'):
            p = [x.strip() for x in l.split('|', 4)]
            if len(p) == 5: out.append((sec, *p))
    return out
def tramo(p):
    _, n, f, a, b, d = p
    L = open(os.path.join(J, f), encoding='utf-8').read().split('\n')
    if a == '-': return L, 1, len(L)
    i = next((k for k, x in enumerate(L) if re.search(a, x)), None)
    if i is None: return None
    fin = re.compile(b) if b else re.compile(r'^// =====')
    j = next((k for k in range(i + 1, len(L)) if fin.search(L[k])), len(L))
    return L[i:j], i + 1, j
def areas():
    out = []
    for l in open(os.path.join(R, 'areas.txt'), encoding='utf-8'):
        l = l.strip()
        if l and not l.startswith('#'):
            p = [x.strip() for x in l.split('|')]
            if len(p) == 3: out.append((p[0], [x.strip() for x in p[1].split(',')], p[2]))
    return out
a = sys.argv[1:]
P = partes(); A = areas()
if not a:
    for i, (n, ps, d) in enumerate(A, 1): print(f'{i}. {n} — {d}')
    print('\n(Detalle técnico: mapa.py -t · Leer área o parte: mapa.py <nombre>)')
elif a[0] == '-t':
    sec = None
    for p in P:
        if p[0] != sec: sec = p[0]; print('\n' + sec)
        t = tramo(p); n = f'{t[1]}-{t[2]}' if t else 'NO ENCONTRADA'
        print(f'  {p[1]:<12} {p[2]}:{n:<9} {p[5]}')
    print('\nLeer: mapa.py <nombre> · Buscar: mapa.py -b <texto> · Revisar: mapa.py -c')
elif a[0] == '-b' and len(a) > 1:
    q = a[1].lower()
    for p in P:
        if q in (p[1] + p[5]).lower(): print('menú:', p[1], '-', p[5])
    for f in sorted(os.listdir(J)):
        for k, x in enumerate(open(os.path.join(J, f), encoding='utf-8'), 1):
            if q in x.lower(): print(f'{f}:{k}: {x.strip()[:100]}')
elif a[0] == '-c':
    bad = [p[1] for p in P if not tramo(p)]
    usados = {p[2] for p in P}
    libres = [f for f in sorted(os.listdir(J)) if f not in usados]
    enA = {x for _, ps, _ in A for x in ps}; print('Partes sin área (ocultas):', [p[1] for p in P if p[1] not in enA] or 'ninguna')
    print('Partes rotas:', bad or 'ninguna'); print('Archivos sin parte:', libres or 'ninguno')
elif any(a[0].lower() == n.lower() or a[0].isdigit() and int(a[0]) == i for i, (n, _, _) in enumerate(A, 1)):
    n, ps, d = next(x for i, x in enumerate(A, 1) if a[0].lower() == x[0].lower() or a[0] == str(i))
    print(f'Área {n}: partes {", ".join(ps)} (leer cada una con mapa.py <parte>)')
    for p in P:
        if p[1] in ps:
            t = tramo(p); print(f'  {p[1]:<12} {p[2]}:{f"{t[1]}-{t[2]}" if t else "NO ENCONTRADA"}  {p[5]}')
else:
    p = next((x for x in P if x[1] == a[0]), None)
    if not p: sys.exit('No existe esa parte. Ejecuta mapa.py sin argumentos.')
    t = tramo(p)
    if not t: sys.exit('No se encuentra el inicio; actualiza mapa.txt.')
    print(f'// {p[2]} líneas {t[1]}-{t[2]}'); print('\n'.join(t[0]))
