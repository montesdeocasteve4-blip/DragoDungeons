// Piezas visuales aprobadas (seguir ESTILO.md). Reutilizar en mapas nuevos.
const D={};
D.sala=function(){ // se dibuja una vez en un canvas aparte
 const o=document.createElement('canvas');o.width=C.W;o.height=C.H;const g=o.getContext('2d'),s=C.sala,c=C.col;
 g.fillStyle=c.pasto;g.fillRect(0,0,C.W,C.H);
 g.fillStyle=c.piso;g.fillRect(s.x,s.y,s.w,s.h);
 g.strokeStyle=c.junta;g.lineWidth=3;
 for(let j=0,y=s.y;y<s.y+s.h;y+=70,j++){g.beginPath();g.moveTo(s.x,y);g.lineTo(s.x+s.w,y);g.stroke();
  for(let x=s.x+(j%2?40:0);x<s.x+s.w;x+=80){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+70);g.stroke();}}
 g.fillStyle=c.mancha;for(const[p,q,w]of[[90,180,16],[250,330,12],[150,460,14]]){g.beginPath();g.ellipse(p,q,w,w/2,0,0,7);g.fill();}
 // pared superior de madera (frente visible, 3/4)
 g.fillStyle=c.madera;g.fillRect(s.x-8,s.y-60,s.w+16,60);
 g.fillStyle=c.maderaL;for(let y=s.y-52;y<s.y;y+=14)g.fillRect(s.x-8,y,s.w+16,2);
 g.fillStyle=c.crema;for(let x=s.x+6;x<s.x+s.w-20;x+=58)g.fillRect(x,s.y-24,24,16);
 g.fillStyle='rgba(0,0,0,.18)';g.fillRect(s.x,s.y,s.w,8); // sombra plana
 // pared inferior de teja roja
 g.fillStyle=c.teja;g.fillRect(s.x-8,s.y+s.h,s.w+16,40);
 g.fillStyle='rgba(0,0,0,.2)';for(let y=s.y+s.h+10;y<s.y+s.h+40;y+=10)g.fillRect(s.x-8,y,s.w+16,2);
 g.fillStyle=c.madera;g.fillRect(s.x-12,s.y-60,6,s.h+100);g.fillRect(s.x+s.w+6,s.y-60,6,s.h+100);
 return o;
};
D.sombra=(g,x,y,r)=>{g.fillStyle='rgba(40,34,28,.35)';g.beginPath();g.ellipse(x,y+r*.8,r*1.1,r*.45,0,0,7);g.fill();};
D.dragon=function(g,x,y,face,t,mov){
 const c=C.col,b=mov?Math.sin(t*14)*1.5:Math.sin(t*3)*1;
 g.fillStyle=c.aroSombra;g.beginPath();g.ellipse(x,y+16,22,9,0,0,7);g.fill();
 g.strokeStyle=c.aro;g.lineWidth=3;g.beginPath();g.ellipse(x,y+16,25,11,0,0,7);g.stroke();
 g.save();g.translate(x,y+b);g.scale(face,1);
 g.fillStyle=c.dragon; // cola
 g.beginPath();g.moveTo(-8,6);g.quadraticCurveTo(-26,10,-30,-4);g.quadraticCurveTo(-18,4,-8,-2);g.fill();
 g.fillStyle=c.pua;g.beginPath();g.moveTo(-30,-4);g.lineTo(-36,-9);g.lineTo(-30,-12);g.fill();
 for(const p of[-10,-3,4]){g.beginPath();g.moveTo(p-3,-8);g.lineTo(p,-15);g.lineTo(p+3,-8);g.fill();}
 g.fillStyle=c.dragon;g.beginPath();g.ellipse(0,2,15,13,0,0,7);g.fill(); // cuerpo
 g.fillStyle=c.panza;g.beginPath();g.ellipse(3,5,9,9,0,0,7);g.fill();
 g.fillStyle=c.dragonO;g.fillRect(-7,12,6,4);g.fillRect(3,12,6,4); // patas
 g.fillStyle=c.dragon;g.beginPath();g.ellipse(5,-10,15,12,0,0,7);g.fill(); // cabeza
 g.beginPath();g.ellipse(17,-6,8,6,0,0,7);g.fill(); // hocico
 g.fillStyle=c.cuerno;for(const p of[-1,7]){g.beginPath();g.moveTo(p,-18);g.lineTo(p-1,-30);g.lineTo(p+6,-19);g.fill();}
 g.fillStyle='#fff';g.beginPath();g.ellipse(9,-12,5,5.5,0,0,7);g.fill();
 g.fillStyle='#111';g.beginPath();g.arc(10.5,-12,2.5,0,7);g.fill();
 g.fillStyle=c.dragonO;g.fillRect(19,-7,3,2);
 g.restore();
};
D.heroe=function(g,x,y,t,mov,flash){
 const c=C.col,k=mov?Math.sin(t*12)*2:0;D.sombra(g,x,y,10);
 g.fillStyle=flash?'#fff':'#4a3a52';g.fillRect(x-5,y+4,4,8+k);g.fillRect(x+1,y+4,4,8-k);
 g.fillStyle=flash?'#fff':c.ropa;g.fillRect(x-7,y-6,14,12);
 g.fillStyle=flash?'#fff':c.piel;g.fillRect(x-6,y-16,12,10);
 g.fillStyle=flash?'#fff':c.pelo;g.fillRect(x-7,y-19,14,6);g.fillRect(x-7,y-14,3,5);
 g.fillStyle='#ccc';g.fillRect(x+8,y-8,3,16); // espada
};
D.barra=function(g,x,y,w,p,col,txt){
 g.fillStyle=C.col.aroSombra;g.fillRect(x,y,w,12);g.fillStyle=col;g.fillRect(x+2,y+2,(w-4)*Math.max(0,p),8);
 g.fillStyle='#fff';g.font='bold 10px sans-serif';g.textAlign='left';g.fillText(txt,x,y-3);
};
D.fuego=function(g,x,y,r,t){
 g.fillStyle=C.col.fuego;g.beginPath();g.arc(x,y,r+Math.sin(t*30)*1.5,0,7);g.fill();
 g.fillStyle=C.col.fuegoC;g.beginPath();g.arc(x,y,r*.55,0,7);g.fill();
};
