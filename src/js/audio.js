// Sonido sintetizado (WebAudio, sin archivos): música de mazmorra en bucle + efectos básicos. Empieza tras el primer toque. Botón/tecla M = silencio.
const S={ctx:null,mute:false,mus:null,fx:null,fuego:null,paso:0,prox:0};
S.bMute={x:246,y:14,w:22,h:20};
S.init=function(){if(S.ctx){if(S.ctx.state==='suspended')S.ctx.resume();return;}
 const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{S.ctx=new A();}catch(e){return;}
 const c=S.ctx;S.mus=c.createGain();S.mus.gain.value=S.mute?0:.2;S.mus.connect(c.destination);S.fx=c.createGain();S.fx.gain.value=S.mute?0:.5;S.fx.connect(c.destination);
 const n=c.createBuffer(1,c.sampleRate,c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;S.ruido=n;
 S.prox=c.currentTime+.1;setInterval(S.tictac,200);};
S.silencio=function(){S.mute=!S.mute;if(S.ctx){S.mus.gain.value=S.mute?0:.2;S.fx.gain.value=S.mute?0:.5;}};
// Nota suelta: frecuencia, inicio, duración, tipo, volumen, destino, ataque (s).
S.nota=function(f,t,d,tipo,v,dest,at){const c=S.ctx,o=c.createOscillator(),g=c.createGain();at=at||.02;o.type=tipo;o.frequency.value=f;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+at);g.gain.setTargetAtTime(0,t+Math.max(at,d*.55),d*.22);o.connect(g);g.connect(dest||S.mus);o.start(t);o.stop(t+d+.3);};
// Música épica y tranquila: Re menor, 66 bpm. Pad cálido, bajo profundo, timbal suave, melodía lenta tipo corno y arpa lejana.
const N=(n)=>440*Math.pow(2,(n-69)/12); // MIDI → Hz
S.prog=[[50,[62,65,69]],[46,[58,62,65]],[53,[60,65,69]],[48,[60,64,67]],[50,[62,65,69]],[46,[58,62,65]],[43,[58,62,67]],[45,[61,64,69]]]; // [bajo, acorde]
S.mel=[[[74,0,2],[72,2,2]],[[70,0,3],[69,3,1]],[[69,0,2],[72,2,2]],[[76,0,4]],[[74,0,2],[77,2,2]],[[74,0,3],[72,3,1]],[[70,0,2],[74,2,2]],[[73,0,3],[69,3,1]]];
S.tictac=function(){const c=S.ctx;if(!c||c.state!=='running')return;const q=.9; // pulso
 while(S.prox<c.currentTime+.8){const m=S.paso%8,[bajo,ac]=S.prog[m],t=S.prox,B=q*4;
  for(const n of ac)S.nota(N(n),t,B+.6,'sine',.2,S.mus,1.1); // pad
  for(const n of ac)S.nota(N(n)*1.003,t,B+.6,'triangle',.07,S.mus,1.4);
  S.nota(N(bajo-12),t,B,'triangle',.7,S.mus,.05);S.nota(N(bajo),t,B,'sine',.35,S.mus,.3);
  const tp=S.ctx.createGain();tp.gain.value=.5;tp.connect(S.mus);const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(95,t);o.frequency.exponentialRampToValueAtTime(48,t+.35);g.gain.setValueAtTime(.55,t);g.gain.exponentialRampToValueAtTime(.001,t+.9);o.connect(g);g.connect(S.mus);o.start(t);o.stop(t+1); // timbal
  if(S.paso%8>=0)for(const[n,i,d]of S.mel[m])S.nota(N(n),t+i*q,d*q,'triangle',.3,S.mus,.35);
  ac.forEach((n,k)=>{for(let j=0;j<2;j++)S.nota(N(n+12+(j?12:0)),t+(k*2+j*4+1)*q*.5,1.4,'sine',.1,S.mus,.01);}); // arpa suave
  S.prox+=B;S.paso++;}};
S.ruidoFx=function(dur,ini,fin,vol,tipo,q){const c=S.ctx,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime;s.buffer=S.ruido;s.loop=true;
 f.type=tipo||'lowpass';f.Q.value=q||1;f.frequency.setValueAtTime(ini,t);f.frequency.exponentialRampToValueAtTime(fin,t+dur);
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(S.fx);s.start(t);s.stop(t+dur+.05);};
S.tono=function(f0,f1,dur,tipo,vol){const c=S.ctx,o=c.createOscillator(),g=c.createGain(),t=c.currentTime;o.type=tipo;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(S.fx);o.start(t);o.stop(t+dur+.05);};
const ok=()=>S.ctx&&S.ctx.state==='running';
S.golpe=()=>{if(!ok())return;S.tono(220,70,.12,'square',.25);S.ruidoFx(.1,2500,400,.3);};
S.ale=()=>{if(ok())S.ruidoFx(.5,300,1800,.45,'bandpass',.8);};
S.carga=()=>{if(!ok()||S.cg)return;const c=S.ctx,t=c.currentTime,g=c.createGain(),o=c.createOscillator(),o2=c.createOscillator();o.type='sine';o2.type='triangle';
 o.frequency.setValueAtTime(70,t);o.frequency.exponentialRampToValueAtTime(130,t+1.86);o2.frequency.setValueAtTime(140,t);o2.frequency.exponentialRampToValueAtTime(260,t+1.86);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.7,t+.12);const g2=c.createGain();g2.gain.value=.25;o2.connect(g2);g2.connect(g);o.connect(g);g.connect(S.fx);o.start(t);o2.start(t);S.cg={o,o2,g};};
S.cargaFin=()=>{const q=S.cg;if(!q)return;S.cg=null;const t=S.ctx.currentTime;q.g.gain.cancelScheduledValues(t);q.g.gain.setValueAtTime(q.g.gain.value,t);q.g.gain.linearRampToValueAtTime(0,t+.08);q.o.stop(t+.1);q.o2.stop(t+.1);};
S.pulso=p=>{if(ok()){S.tono(180+80*p,90,.16,'sine',.9);S.tono(360+160*p,180,.08,'triangle',.25);}};
S.canon=()=>{if(!ok())return;S.tono(260,45,.55,'sawtooth',.55);S.tono(160,40,.7,'sine',1);S.ruidoFx(.45,3500,250,.9);};
S.boom=()=>{if(!ok())return;S.tono(150,35,.6,'sine',1);S.ruidoFx(.6,3000,150,.8);};
S.muere=()=>{if(ok())S.tono(300,90,.3,'triangle',.3);};
S.pocion=()=>{if(!ok())return;const t=S.ctx.currentTime;for(let i=0;i<3;i++)S.nota(300+i*60,t+i*.09,.12,'sine',.35,S.fx);[784,988,1319].forEach((f,i)=>S.nota(f,t+.3+i*.08,.3,'triangle',.25,S.fx));};
S.dash=()=>{if(ok()){S.ruidoFx(.26,500,5200,.8,'bandpass',.8);S.tono(520,140,.2,'sawtooth',.22);S.tono(110,60,.16,'sine',.7);}};
S.dashGolpe=()=>{if(ok()){S.tono(220,70,.14,'square',.4);S.ruidoFx(.1,3000,500,.5);}};
S.choque=()=>{if(ok()){S.tono(180,50,.25,'sine',.9);S.ruidoFx(.15,2000,300,.5);}};
S.reja=()=>{if(!ok())return;S.tono(700,260,.18,'square',.25);S.tono(180,90,.25,'sine',.6);S.ruidoFx(.12,3000,800,.3);};
S.clink=()=>{if(ok()){S.tono(1500,900,.07,'square',.07);S.tono(900,500,.1,'triangle',.1);}};
S.moneda=()=>{if(!ok())return;const t=S.ctx.currentTime;S.nota(988,t,.1,'square',.12,S.fx);S.nota(1319,t+.08,.22,'square',.12,S.fx);};
S.click=()=>{if(ok())S.tono(520,380,.06,'square',.12);};
S.despierta=()=>{if(ok()){S.tono(90,260,.7,'sawtooth',.2);S.ruidoFx(.6,500,2000,.2,'bandpass');}};
S.sala=()=>{if(!ok())return;const t=S.ctx.currentTime;[392,523,659].forEach((f,i)=>S.nota(f,t+i*.09,.3,'triangle',.25,S.fx));};
// Lanzallamas: ruido continuo mientras se mantiene (se actualiza cada cuadro).
S.llamas=function(on){if(!ok())return;const c=S.ctx;
 if(on&&!S.fuego){const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=S.ruido;s.loop=true;f.type='bandpass';f.frequency.value=900;f.Q.value=.6;g.gain.value=.0;g.gain.linearRampToValueAtTime(.35,c.currentTime+.08);s.connect(f);f.connect(g);g.connect(S.fx);s.start();S.fuego={s,g};}
 else if(!on&&S.fuego){const F=S.fuego;S.fuego=null;F.g.gain.cancelScheduledValues(c.currentTime);F.g.gain.setValueAtTime(F.g.gain.value,c.currentTime);F.g.gain.linearRampToValueAtTime(0,c.currentTime+.1);F.s.stop(c.currentTime+.12);}};
S.dibujar=function(g){const b=S.bMute;g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,6);g.fillStyle='#2a2530';g.fill();g.strokeStyle='#7a6a58';g.lineWidth=1.5;g.stroke();
 const x=b.x+8,y=b.y+10;g.fillStyle='#f4ead0';g.beginPath();g.moveTo(x-4,y-2.5);g.lineTo(x-1,y-2.5);g.lineTo(x+3,y-6);g.lineTo(x+3,y+6);g.lineTo(x-1,y+2.5);g.lineTo(x-4,y+2.5);g.closePath();g.fill();
 g.strokeStyle=S.mute?'#ff6a5a':'#f4ead0';g.lineWidth=1.6;g.lineCap='round';g.beginPath();
 if(S.mute){g.moveTo(x+6,y-3);g.lineTo(x+11,y+3);g.moveTo(x+11,y-3);g.lineTo(x+6,y+3);}else{g.arc(x+3,y,5,-.9,.9);g.moveTo(x+11,y-1);g.arc(x+3,y,9,-.8,.8);}g.stroke();};
