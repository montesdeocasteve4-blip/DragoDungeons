// Sonido sintetizado (WebAudio, sin archivos): música de mazmorra en bucle + efectos básicos. Empieza tras el primer toque. Botón/tecla M = silencio.
const S={ctx:null,mute:false,mus:null,fx:null,fuego:null,paso:0,prox:0};
S.bMute={x:246,y:14,w:22,h:20};
S.init=function(){if(S.ctx){if(S.ctx.state==='suspended')S.ctx.resume();return;}
 const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{S.ctx=new A();}catch(e){return;}
 const c=S.ctx;S.mus=c.createGain();S.mus.gain.value=S.mute?0:.16;S.mus.connect(c.destination);S.fx=c.createGain();S.fx.gain.value=S.mute?0:.5;S.fx.connect(c.destination);
 const n=c.createBuffer(1,c.sampleRate,c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;S.ruido=n;
 S.prox=c.currentTime+.1;setInterval(S.tictac,200);};
S.silencio=function(){S.mute=!S.mute;if(S.ctx){S.mus.gain.value=S.mute?0:.16;S.fx.gain.value=S.mute?0:.5;}};
// Nota suelta: frecuencia, inicio, duración, tipo, volumen.
S.nota=function(f,t,d,tipo,v,dest){const c=S.ctx,o=c.createOscillator(),g=c.createGain();o.type=tipo;o.frequency.value=f;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(dest||S.mus);o.start(t);o.stop(t+d+.05);};
// Música: Lam – Fa – Sol – Mi, bajo grave y arpegio suave (8 corcheas por compás, 4 compases).
S.acordes=[[110,220,261.6,329.6],[87.3,174.6,220,261.6],[98,196,246.9,293.7],[82.4,164.8,207.7,246.9]];
S.tictac=function(){const c=S.ctx;if(!c||c.state!=='running')return;const q=.3; // corchea
 while(S.prox<c.currentTime+.6){const i=S.paso,ac=S.acordes[(i>>3)%4],k=i%8;
  if(k===0)S.nota(ac[0],S.prox,q*7,'triangle',.9);
  if(k===4)S.nota(ac[0]*1.5,S.prox,q*3,'sine',.4);
  S.nota(ac[1+[0,1,2,1,3,2,1,2][k]%3]*(k%2?2:1),S.prox,q*1.6,'sine',.32);
  if((i&31)===16)S.nota(ac[3]*2,S.prox,q*6,'triangle',.22); // melodía lejana
  S.prox+=q;S.paso++;}};
S.ruidoFx=function(dur,ini,fin,vol,tipo,q){const c=S.ctx,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime;s.buffer=S.ruido;s.loop=true;
 f.type=tipo||'lowpass';f.Q.value=q||1;f.frequency.setValueAtTime(ini,t);f.frequency.exponentialRampToValueAtTime(fin,t+dur);
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(S.fx);s.start(t);s.stop(t+dur+.05);};
S.tono=function(f0,f1,dur,tipo,vol){const c=S.ctx,o=c.createOscillator(),g=c.createGain(),t=c.currentTime;o.type=tipo;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(S.fx);o.start(t);o.stop(t+dur+.05);};
const ok=()=>S.ctx&&S.ctx.state==='running';
S.golpe=()=>{if(!ok())return;S.tono(220,70,.12,'square',.25);S.ruidoFx(.1,2500,400,.3);};
S.ale=()=>{if(ok())S.ruidoFx(.5,300,1800,.45,'bandpass',.8);};
S.carga=()=>{if(ok())S.tono(120,700,1,'sawtooth',.18);};
S.boom=()=>{if(!ok())return;S.tono(150,35,.5,'sine',.7);S.ruidoFx(.55,3000,150,.6);};
S.muere=()=>{if(ok())S.tono(300,90,.3,'triangle',.3);};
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
