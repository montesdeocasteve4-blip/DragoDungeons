// SALAS CON TEMA: cada sala de la mazmorra tiene su propia decoración (solo visual, va dentro del mapa en caché).
// 1 TESORO · 2 ARMERÍA · 3 CRIPTA · 4 JARDÍN DE HONGOS · 5 FORJA. Añadir un tema = una entrada en D.temas.
const LN='#1c2019';
const caja=(g,x,y,w,h,r,f,l)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=f;g.fill();g.strokeStyle=l||LN;g.lineWidth=1.8;g.stroke();};
D.dec={
 armas(g,x,y,k){g.save();g.translate(x,y);g.scale(k,k);caja(g,-24,-8,48,16,4,'#6b4a26','#2a1a0a');
  for(let i=0;i<3;i++){const sx=-14+i*14;g.strokeStyle='#d6dce2';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(sx,-8);g.lineTo(sx,-30);g.stroke();g.strokeStyle='#8a5a2a';g.lineWidth=4;g.beginPath();g.moveTo(sx-5,-12);g.lineTo(sx+5,-12);g.stroke();}
  g.beginPath();g.arc(0,2,0,0,7);caja(g,-24,8,48,5,2,'#4a3218','#2a1a0a');g.restore();},
 escudo(g,x,y,k,c){g.save();g.translate(x,y);g.scale(k,k);elip(g,0,0,11,11,c,LN,2);elip(g,0,0,4,4,'#e8d08a',LN,1.5);g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.ellipse(-4,-4,4,2.4,-.7,0,7);g.fill();g.restore();},
 sarcofago(g,x,y,k){g.save();g.translate(x,y);g.scale(k,k);elip(g,2,16,24,6,'rgba(0,0,0,.3)');caja(g,-16,-28,32,48,9,'#8a8c94','#2a2c34');caja(g,-11,-23,22,38,6,'#a3a5ad','#2a2c34');g.strokeStyle='#4a4c56';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(0,-17);g.lineTo(0,6);g.moveTo(-6,-8);g.lineTo(6,-8);g.stroke();g.restore();},
 huesos(g,x,y,k,R){g.save();g.translate(x,y);g.scale(k,k);elip(g,0,6,18,5,'rgba(0,0,0,.28)');
  for(let i=0;i<5;i++){const a=R()*3,bx=(R()-.5)*22,by=(R()-.5)*8;g.save();g.translate(bx,by);g.rotate(a);caja(g,-8,-2,16,4,2,'#ece3cd','#7a7260');g.restore();}
  elip(g,-2,-5,6,5.5,'#f4ecd8','#7a7260',1.5);g.fillStyle='#3a3226';g.beginPath();g.arc(-4,-5,1.5,0,7);g.arc(0,-5,1.5,0,7);g.fill();g.restore();},
 vela(g,x,y,k,t){g.save();g.translate(x,y);g.scale(k,k);caja(g,-3,-9,6,12,2,'#e8e0c8','#8a8270');const gr=g.createRadialGradient(0,-14,1,0,-14,22);gr.addColorStop(0,'rgba(190,150,255,.6)');gr.addColorStop(1,'rgba(190,150,255,0)');g.fillStyle=gr;g.fillRect(-22,-36,44,44);elip(g,0,-13,2.4,3.6,'#cba8ff','#7a4ac0',1);g.restore();},
 hongo(g,x,y,k,c,pt){g.save();g.translate(x,y);g.scale(k,k);elip(g,2,6,16,4,'rgba(0,0,0,.3)');caja(g,-4,-14,8,20,3,'#e8dcc0','#6a5a3a');
  g.beginPath();g.ellipse(0,-16,17,12,0,Math.PI,0);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle=LN;g.lineWidth=2;g.stroke();
  g.fillStyle=pt;for(const[dx,dy,r]of[[-8,-20,2.6],[2,-24,3],[9,-18,2.2]]){g.beginPath();g.arc(dx,dy,r,0,7);g.fill();}g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.ellipse(-7,-23,5,2.4,-.5,0,7);g.fill();g.restore();},
 yunque(g,x,y,k){g.save();g.translate(x,y);g.scale(k,k);elip(g,0,14,24,6,'rgba(0,0,0,.35)');caja(g,-10,0,20,14,3,'#4a4e58','#16181e');g.beginPath();g.moveTo(-26,-12);g.lineTo(24,-12);g.lineTo(16,2);g.lineTo(-14,2);g.closePath();g.fillStyle='#6a6e7a';g.fill();g.strokeStyle='#16181e';g.lineWidth=2;g.stroke();g.fillStyle='rgba(255,255,255,.25)';g.fillRect(-22,-10,34,3);elip(g,-30,-10,5,3,'#ff9a3a');g.restore();},
 grieta(g,x,y,len,R){g.save();g.lineCap='round';g.lineJoin='round';let px=x,py=y;const pts=[[px,py]];for(let i=0;i<7;i++){px+=(R()-.5)*18;py+=len/7;pts.push([px,py]);}
  for(const[w,c]of[[10,'rgba(255,90,30,.22)'],[5,'rgba(255,140,40,.55)'],[2,'#ffd27a']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();}g.restore();}
};
D.temas=[
 {n:'TESORO',c:'255,200,80',a:.10,ico:'#ffd24a'},
 {n:'ARMERÍA',c:'150,90,40',a:.16,ico:'#d6dce2',f(g,R,L,Rr,y0,y1){
   const cx=(L+Rr)/2;caja(g,cx-24,y0+8,48,y1-y0-16,6,'rgba(150,30,40,.5)','rgba(90,10,20,.7)');g.strokeStyle='rgba(230,190,90,.6)';g.lineWidth=2;g.strokeRect(cx-19,y0+13,38,y1-y0-26);
   for(let y=y0+70;y<y1-40;y+=110){D.dec.armas(g,L+30,y,1);D.dec.armas(g,Rr-30,y+34,1);}
   D.dec.escudo(g,L+30,y0+30,1,'#b8323a');D.dec.escudo(g,Rr-30,y1-34,1,'#3a6ab8');}},
 {n:'CRIPTA',c:'90,60,150',a:.22,ico:'#cba8ff',f(g,R,L,Rr,y0,y1,t){
   for(let y=y0+54;y<y1-34;y+=96){D.dec.sarcofago(g,L+30,y,1);D.dec.sarcofago(g,Rr-30,y+30,1);}
   for(let i=0;i<5;i++){D.dec.huesos(g,L+60+R()*(Rr-L-120),y0+30+R()*(y1-y0-60),.8,R);}
   for(let y=y0+30;y<y1-20;y+=80){D.dec.vela(g,L+58,y,1);D.dec.vela(g,Rr-58,y+30,1);}}},
 {n:'HONGOS',c:'60,150,110',a:.2,ico:'#7affc0',f(g,R,L,Rr,y0,y1){
   const cs=['#d8483a','#3ac0a0','#9a5ae0','#e0a03a'];
   for(let i=0;i<14;i++){const left=i%2,x=left?Rr-22-R()*40:L+22+R()*40,y=y0+30+R()*(y1-y0-60);D.dec.hongo(g,x,y,.7+R()*.7,cs[i%4],'#fff6d8');}
   for(let i=0;i<40;i++){g.fillStyle='rgba(150,255,200,'+(.2+R()*.35)+')';g.beginPath();g.arc(L+R()*(Rr-L),y0+R()*(y1-y0),1+R()*1.6,0,7);g.fill();}}},
 {n:'FORJA',c:'200,60,20',a:.2,ico:'#ff9a3a',f(g,R,L,Rr,y0,y1){
   for(let i=0;i<6;i++)D.dec.grieta(g,L+30+R()*(Rr-L-60),y0+10+R()*(y1-y0-120),80+R()*60,R);
   D.dec.yunque(g,L+40,(y0+y1)/2,1);D.dec.yunque(g,Rr-40,(y0+y1)/2+60,1);
   for(let i=0;i<30;i++){g.fillStyle='rgba(255,'+(120+R()*100|0)+',60,'+(.3+R()*.4)+')';g.fillRect(L+R()*(Rr-L),y0+R()*(y1-y0),2,2);}}}
];
// bandas de cada sala (de arriba a abajo) y su cartel en el muro de arriba
D.salasBandas=function(){const s=C.sala,n=C.estado.salas,r=[];for(let j=0;j<n;j++){const top=j===0?s.y:C.divs[j-1],bot=j===n-1?s.y+s.h:C.divs[j]-C.pared,wallY=j===0?0:C.divs[j-1]-C.pared;r.push({k:n-1-j,top,bot,wallY});}return r;};
D.cartel=function(g,x,y,txt,num,col){const w=118,h=30;g.save();g.beginPath();g.moveTo(x+14,y-14);g.lineTo(x+14,y);g.moveTo(x+w-14,y-14);g.lineTo(x+w-14,y);g.strokeStyle='#2a1a0a';g.lineWidth=3;g.stroke();
 caja(g,x,y,w,h,7,'#7a5430','#2a1a0a');g.fillStyle='rgba(255,255,255,.14)';g.fillRect(x+4,y+3,w-8,5);
 g.beginPath();g.arc(x+16,y+h/2,11,0,7);g.fillStyle='#2a1a0a';g.fill();g.strokeStyle=col;g.lineWidth=2;g.stroke();g.fillStyle='#fff3d0';g.font='14px '+FT2;g.textAlign='center';g.fillText(String(num),x+16,y+h/2+5);
 g.fillStyle='#fff3d0';g.font='11px '+FT2;g.textAlign='left';g.strokeStyle='rgba(30,14,4,.9)';g.lineWidth=3;g.strokeText(txt,x+34,y+h/2+4);g.fillText(txt,x+34,y+h/2+4);g.restore();};
D.temasSalas=function(g){if(C.modo==='test')return;const s=C.sala,L=s.x,Rr=s.x+s.w;
 for(const b of D.salasBandas()){const T=D.temas[Math.min(b.k,D.temas.length-1)],R=rng(900+b.k*31);
  g.save();g.beginPath();g.rect(L,b.top,s.w,b.bot-b.top);g.clip();g.fillStyle='rgba('+T.c+','+T.a+')';g.fillRect(L,b.top,s.w,b.bot-b.top);
  if(T.f)T.f(g,R,L+8,Rr-8,b.top+4,b.bot-(b.k===0?60:4),0);g.restore();
  D.cartel(g,L+12,b.wallY+60,T.n,b.k+1,T.ico);}};

// Cartel del calabozo: explica para qué sirve (los presos dan bonos) sin tener que abrir ningún panel.
D.cartelCalabozo=function(g,q){const w=q.x1-q.x0,cw=96*C.prision.cz,ax=q.L?q.x0+cw:q.x0,aw=w-cw,cx=ax+aw/2,bw=Math.min(aw-6,118),x=cx-bw/2,y=q.y0+30;g.save();
 caja(g,x,y,bw,46,7,'#7a5430','#2a1a0a');g.fillStyle='rgba(255,255,255,.14)';g.fillRect(x+4,y+3,bw-8,5);
 g.textAlign='center';g.strokeStyle='rgba(30,14,4,.9)';g.lineWidth=3;g.font='13px '+FT2;g.fillStyle='#fff3d0';g.strokeText('CALABOZO',cx,y+19);g.fillText('CALABOZO',cx,y+19);
 g.font='8px '+FT;g.fillStyle='#ffe0a0';g.lineWidth=2.5;g.strokeText('cada preso da un bono',cx,y+30);g.fillText('cada preso da un bono',cx,y+30);g.strokeText('3 celdas · mira PRESOS',cx,y+40);g.fillText('3 celdas · mira PRESOS',cx,y+40);g.restore();};
