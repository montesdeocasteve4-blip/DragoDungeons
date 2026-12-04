# Recorta los fotogramas ORIGINALES del dragón desde los videos de referencias/ (no redibuja).
# Salida: src/img/dragon_<anim>.png (tira horizontal). Uso: python3 herramientas/extraer_sprites.py
import subprocess,tempfile,pathlib,numpy as np
from PIL import Image
from scipy import ndimage as nd
R=pathlib.Path(__file__).resolve().parent.parent
BOX=(-88,-132,84,8)  # caja relativa al centro del aro
def frames(v):
    d=tempfile.mkdtemp();subprocess.run(['ffmpeg','-v','error','-i',str(R/'referencias'/v),d+'/%02d.png'],check=True)
    return [np.array(Image.open(p).convert('RGB')).astype(int) for p in sorted(pathlib.Path(d).glob('*.png'))]
def centro_aro(a):
    r,g,b=a[...,0],a[...,1],a[...,2];m=(g>r+25)&(b>0.62*g)&(g>110)
    lab,n=nd.label(m);i=np.argmax(nd.sum(m,lab,range(1,n+1)))+1;ys,xs=np.where(lab==i)
    return int((xs.min()+xs.max())/2),int((ys.min()+ys.max())/2)
def recorte(a,xmax=None):
    cx,cy=centro_aro(a);x0,y0,x1,y1=cx+BOX[0],cy+BOX[1],cx+BOX[2],cy+BOX[3]
    c=a[y0:y1,x0:x1];r,g,b=c[...,0],c[...,1],c[...,2];yy,xx=np.mgrid[:c.shape[0],:c.shape[1]]
    lum=(r+g+b)/3
    m=((g>r+30)&(b<0.62*g))|((r>g+60)&(r>110))|((lum>150)&(r>=b))
    if xmax: m&=(xx<xmax-x0)&~((xx>xmax-x0-26)&(lum>195))
    m=nd.binary_closing(m,iterations=1);m=nd.binary_fill_holes(m)
    lab,n=nd.label(m);s=nd.sum(m,lab,range(1,n+1));big=max(s)
    k=np.zeros_like(m)
    for i,v in enumerate(s):
        ys,xs=np.where(lab==i+1)
        if v>big*.5 or (v>8 and ys.max()<c.shape[0]-14): k|=lab==i+1
    al=nd.gaussian_filter(k.astype(float),.5);al=np.clip((al-.2)/.6,0,1)
    return np.dstack([c,al*255]).astype(np.uint8)
def tira(lst,nombre):
    w,h=lst[0].shape[1],lst[0].shape[0];im=Image.new('RGBA',(w*len(lst),h))
    for i,f in enumerate(lst): im.paste(Image.fromarray(f,'RGBA'),(i*w,0))
    im.save(R/'src'/'img'/f'dragon_{nombre}.png');print(nombre,len(lst),w,h)
W=frames('ref-03-dragon_caminando.mp4');F=frames('ref-02-dragon_fuego.mp4')
tira([recorte(W[0]),recorte(W[26])],'quieto')          # quieto + parpadeo
tira([recorte(W[i]) for i in range(8,24,2)],'camina')  # ciclo con alas
cx,cy=centro_aro(F[12]);tira([recorte(F[12],xmax=cx+62)],'aliento')  # ojos cerrados al echar fuego
