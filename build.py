import pathlib
r=pathlib.Path(__file__).parent/'src'
orden=['config','dibujo','esqueleto','dragon','controles','habilidades','heroe','tienda','esbirros','paneles','dungeon','audio','juego']
js='\n'.join((r/'js'/f'{n}.js').read_text() for n in orden)
h=(r/'index.html').read_text().replace('/*CSS*/',(r/'css'/'estilo.css').read_text()).replace('/*JS*/',js)
o=pathlib.Path(__file__).parent/'dist'/'index.html';o.write_text(h);print(o,len(h))
