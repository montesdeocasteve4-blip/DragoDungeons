#!/usr/bin/env python3
"""Bitácora por partes. Uso:
  python3 .claude/skills/bitacora/bitacora.py                      -> lista las partes
  python3 bitacora.py "Parte"              -> imprime solo esa parte
  python3 bitacora.py "Parte" "texto"      -> agrega "- texto" al final de esa parte (la crea si no existe)
Reemplazar una parte entera: editarla con Read(offset/limit) + Edit, solo ese tramo."""
import sys,re,os
F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..','BITACORA.md');s=open(F,encoding='utf-8').read()
m=list(re.finditer(r'^## (.+)$',s,re.M))
def rango(n):
    for i,x in enumerate(m):
        if n.lower() in x.group(1).lower():return x.start(),(m[i+1].start() if i+1<len(m) else len(s)),x.group(1)
if len(sys.argv)<2:print('\n'.join(x.group(1) for x in m))
elif len(sys.argv)==2:
    r=rango(sys.argv[1]);print(s[r[0]:r[1]].rstrip() if r else 'No existe esa parte')
else:
    r=rango(sys.argv[1]);t='- '+sys.argv[2]
    if r:a,b,n=r;s=s[:b].rstrip()+'\n'+t+'\n'+('\n' if b<len(s) else '')+s[b:]
    else:s=s.rstrip()+'\n\n## '+sys.argv[1]+'\n'+t+'\n'
    open(F,'w',encoding='utf-8').write(s);print('Guardado')
