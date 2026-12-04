import pathlib
r=pathlib.Path(__file__).parent/'src'
orden=['config','dibujo','controles','habilidades','heroe','juego']
js='\n'.join((r/'js'/f'{n}.js').read_text() for n in orden)
h=(r/'index.html').read_text().replace('/*CSS*/',(r/'css'/'estilo.css').read_text()).replace('/*JS*/',js)
import base64,json
h=h.replace('/*IMGS*/',json.dumps({f.stem:'data:image/png;base64,'+base64.b64encode(f.read_bytes()).decode() for f in sorted((r/'img').glob('*.png'))}))
o=pathlib.Path(__file__).parent/'dist'/'index.html';o.write_text(h);print(o,len(h))
