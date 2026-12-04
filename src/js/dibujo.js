// Piezas visuales aprobadas (seguir ESTILO.md). Reutilizar en mapas nuevos.
const D={img:{}};
for(const n in IMGS){D.img[n]=new Image();D.img[n].src=IMGS[n];}
// Mazmorra como en los videos: losetas cuadradas gris-morado, muros de ladrillo oscuro, sombra abajo.
D.ladrillos=function(g,x,y,w,h){const c=C.col,bw=22,bh=8;g.fillStyle=c.mortero;g.fillRect(x,y,w,h);
 for(let j=0;j*bh<h;j++)for(let i=-1;i*bw<w;i++){g.fillStyle=(i*7+j*3)%5?c.ladrillo:c.ladrillo2;
  g.fillRect(x+i*bw+(j%2?bw/2:0)+1,y+j*bh+1,bw-2,bh-2);}
};
D.mapa=function(){
 const o=document.createElement('canvas'),M=C.mundo,s=C.sala,c=C.col,T=C.T;o.width=M.w;o.height=M.h;const g=o.getContext('2d');
 g.save();g.beginPath();g.rect(0,0,M.w,M.h);g.clip();D.ladrillos(g,0,0,M.w,M.h);g.restore();
 for(let j=0;j<C.piso.filas;j++)for(let i=0;i<C.piso.cols;i++){g.fillStyle=(i*5+j*3)%4?c.piso:c.piso2;g.fillRect(s.x+i*T,s.y+j*T,T,T);}
 g.fillStyle=c.junta;for(let i=0;i<=C.piso.cols;i++)g.fillRect(s.x+i*T-1.5,s.y,3,s.h);for(let j=0;j<=C.piso.filas;j++)g.fillRect(s.x,s.y+j*T-1.5,s.w,3);
 let gr=g.createLinearGradient(0,s.y,0,s.y+18);gr.addColorStop(0,'rgba(20,16,30,.5)');gr.addColorStop(1,'rgba(20,16,30,0)');g.fillStyle=gr;g.fillRect(s.x,s.y,s.w,18);
 gr=g.createLinearGradient(0,s.y+s.h-T,0,s.y+s.h);gr.addColorStop(0,'rgba(25,20,36,0)');gr.addColorStop(1,'rgba(25,20,36,.75)');g.fillStyle=gr;g.fillRect(s.x,s.y+s.h-T,s.w,T);
 g.fillStyle='rgba(15,10,22,.55)';g.fillRect(0,s.y+s.h,M.w,M.h-s.y-s.h);
 return o;
};
D.aro=(g,x,y)=>{g.fillStyle=C.col.aroIn;g.beginPath();g.ellipse(x,y,27,9,0,0,7);g.fill();
 g.strokeStyle=C.col.aro;g.lineWidth=2.5;g.beginPath();g.ellipse(x,y,29,10,0,0,7);g.stroke();};
// Dragón: fotogramas ORIGINALES de referencias (herramientas/extraer_sprites.py). Nunca redibujar.
// anim: 'quieto'|'camina'|'aliento'; cuadro 172x140 px, ancla = centro del aro (88,132).
D.dragon=function(g,x,y,face,anim,t){
 D.aro(g,x,y);const im=D.img['dragon_'+anim];if(!im||!im.complete)return;
 const n=im.width/172;let f=0;
 if(anim==='camina')f=Math.floor(t*10)%n;else if(anim==='quieto')f=(t%3.2)>3.05?1:0;
 g.save();g.translate(x,y);g.scale(face,1);g.drawImage(im,f*172,0,172,140,-44,-66,86,70);g.restore();
};
// Héroe con las proporciones de ref-01 (u = 0.45 px de juego por px de la imagen). Ancla = pies.
D.heroe=function(g,x,y,t,mov,flash){
 const c=C.col,u=.45,k=mov?Math.sin(t*12)*2:0,F=v=>flash?'#fff':v;
 const R=(col,px,py,w,h,r)=>{g.fillStyle=F(col);g.beginPath();g.roundRect(x+px*u,y+py*u,w*u,h*u,(r||0)*u);g.fill();};
 g.fillStyle='rgba(20,14,28,.35)';g.beginPath();g.ellipse(x,y,14,4.5,0,0,7);g.fill();
 R(c.pierna,-14,-28+k,11,24);R(c.pierna,3,-28-k,11,24);           // piernas
 R(c.blanco,-15,-6+k,13,7,2);R(c.blanco,2,-6-k,13,7,2);            // zapatos
 R(c.blanco,-27,-70,7,10,2);R(c.blanco,20,-70,7,10,2);             // manos
 R(c.ropa,-20,-74,40,46,14);                                       // túnica
 R(c.cuello,-14,-80,28,9,4);                                       // cuello
 R(c.piel,-18,-95,36,18,6);                                        // cara
 R(c.pelo,-24,-122,48,32,14);R(c.pelo2,-24,-100,48,6,2);           // pelo
 g.fillStyle=F(c.pelo);for(const p of[-16,-4,8])g.fillRect(x+p*u,y-126*u,6*u,6*u);
 g.fillStyle=F('#111');g.fillRect(x-14*u,y-90*u,5*u,6*u);g.fillRect(x+9*u,y-90*u,5*u,6*u);  // ojos
 g.fillStyle='#ccc';g.fillRect(x+12,y-34,3,22);                    // espada
};
D.barra=function(g,x,y,w,p,col,txt){
 g.fillStyle='#221c2a';g.fillRect(x,y,w,12);g.fillStyle=col;g.fillRect(x+2,y+2,(w-4)*Math.max(0,p),8);
 g.fillStyle='#fff';g.font='bold 10px sans-serif';g.textAlign='left';g.fillText(txt,x,y-3);
};
// Fuego como en el video: bolas superpuestas, centro blanco, bordes naranja-rojo; luz cálida en el piso.
D.luz=function(g,x,y,r){const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,170,90,.28)');gr.addColorStop(1,'rgba(255,170,90,0)');
 g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill();};
D.fuego=function(g,x,y,r,t,a){const f=C.col.fuego;g.globalAlpha=a==null?1:a;
 for(let i=0;i<5;i++){const s=r*(1.25-i*.22),o=Math.sin(t*25+i*2)*r*.12;g.fillStyle=f[i];g.beginPath();g.arc(x+o,y-o*.6,s,0,7);g.fill();}
 g.globalAlpha=1;};
D.explosion=function(g,x,y,p){ // p: 0..1
 const f=C.col.fuego;if(p<.55){const q=p/.55;for(let i=0;i<4;i++){g.globalAlpha=1-q*.6;g.fillStyle=f[Math.min(4,i+Math.floor(q*0)+(i?1:0))];
  g.beginPath();g.arc(x+Math.cos(i*1.7)*8*q,y+Math.sin(i*2.3)*6*q,(16-i*3)*(1+q*.8),0,7);g.fill();}}
 else{const q=(p-.55)/.45;g.globalAlpha=1-q;g.fillStyle=C.col.humo;for(let i=0;i<3;i++){g.beginPath();g.arc(x+(i-1)*9,y-q*12-i*3,14+q*8,0,7);g.fill();}}
 g.globalAlpha=1;};
