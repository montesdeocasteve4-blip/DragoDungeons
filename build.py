import pathlib
r=pathlib.Path(__file__).parent/'src'
orden=['config','dibujo','esqueleto','dragon','controles','botones','habilidades','heroe','tienda','esbirros','paneles','dungeon','mascota','gato','entreno','arbol','misiones','pruebas','eventos','asedio','bufon','presenta','menu','audio','juego']
js='\n'.join((r/'js'/f'{n}.js').read_text() for n in orden)
import base64
def fnt(n,f):return "@font-face{font-family:'%s';src:url(data:font/ttf;base64,%s) format('truetype');font-display:block}"%(n,base64.b64encode((r/'fonts'/f).read_bytes()).decode())
css=fnt('Pixelify Sans','PixelifySans-Medium-s.ttf')+fnt('Erica One','EricaOne-Regular-s.ttf')+fnt('Digitos','Digitos-s.ttf').replace('format(','format(').replace('}','unicode-range:U+0030-0039}',1)+(r/'css'/'estilo.css').read_text()
h=(r/'index.html').read_text().replace('/*CSS*/',css).replace('/*JS*/',js)
o=pathlib.Path(__file__).parent/'dist'/'index.html';o.write_text(h);print(o,len(h))
