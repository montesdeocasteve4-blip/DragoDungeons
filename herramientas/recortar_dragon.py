import numpy as np,sys
from PIL import Image
from scipy import ndimage as nd
X0,Y0=170,225
a=np.array(Image.open('referencias/ref-01-sala-dragon.jpg').convert('RGB').crop((X0,Y0,350,365))).astype(int)
r,g,b=a[...,0],a[...,1],a[...,2];H,W=r.shape;yy,xx=np.mgrid[:H,:W]
verde=(g>r+40)&(g>b+30)
rojo=(r>140)&(r>g+50)&(r>b+50)
lum=(r+g+b)/3
cuerno=(lum>140)&(r>b+15)&(yy<40)&(((xx>=102)&(xx<=117))|((xx>=125)&(xx<=139)))
pata=(lum>200)&(yy>120)&(xx>60)&(xx<125)
m=verde|rojo|cuerno|pata
m&=~((yy>130)&~pata)
m=nd.binary_closing(m,iterations=2)
m=nd.binary_fill_holes(m)
lab,n=nd.label(m);s=nd.sum(m,lab,range(1,n+1))
keep=np.zeros_like(m)
for i,v in enumerate(s):
  if v>12: keep|=lab==i+1
m=nd.binary_opening(keep,iterations=1)|(keep&(rojo|cuerno))
al=nd.gaussian_filter(m.astype(float),0.6);al=np.clip((al-0.15)/0.7,0,1)
out=np.dstack([a.astype(np.uint8),(al*255).astype(np.uint8)])
ys,xs=np.where(al>0);im=Image.fromarray(out,'RGBA').crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1));im.save('src/img/dragon.png');print(im.size,xs.min()+X0,ys.min()+Y0)
bg=Image.new('RGBA',im.size,(255,0,255,255));bg.alpha_composite(im);bg.resize((im.size[0]*3,im.size[1]*3),Image.NEAREST).save('/tmp/claude-0/s/026640239905/scratchpad/sp.png')
