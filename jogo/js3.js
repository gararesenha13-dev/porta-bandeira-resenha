 for(const d of G.drones){d.life-=dt;d.cd-=dt;d.a+=dt*2;d.x=p.x+Math.cos(d.a)*34;d.y=p.y+Math.sin(d.a)*34;if(d.cd<=0){let b=null,bd=320;for(const e of G.en){const q=Math.hypot(e.x-d.x,e.y-d.y);if(q<bd){bd=q;b=e}}if(b){shoot(d.x,d.y,Math.atan2(b.y-d.y,b.x-d.x),{pel:1,spr:.04,sp:850,life:.5,dmg:20*(1+.25*G.st.dd)},0);d.cd=.3/(1+.2*G.st.dr);G.fx.push({x:b.x,y:b.y,r:8,t:0,max:.12})}}}
 G.drones=G.drones.filter(d=>d.life>0);
 G.cs=(G.cs||0)-dt;if(G.pe==='castleS'&&G.cs<=0){const k=!G.al.some(a=>a.k==='a')?'a':!G.al.some(a=>a.k==='w')?'w':null;if(k){G.cs=5;G.al.push({x:BASE.x,y:BASE.y-50,hp:G.pe2==='sL'?220:90,cd:0,k})}}
 for(const a of G.al){if(a.k==='h'){if(Math.hypot(p.x-a.x,p.y-a.y)<130){p.hp=Math.min(G.st.maxhp,p.hp+7*dt);G.hl=.25}a.x+=(p.x-a.x)*dt*.8;a.y+=(p.y-a.y)*dt*.8;continue}let b=null,bd=1e9;for(const e of G.en){const q=Math.hypot(e.x-a.x,e.y-a.y);if(q<bd){bd=q;b=e}}a.cd-=dt;if(b){const q=bd||1;a.hd=Math.atan2(b.y-a.y,b.x-a.x);if(a.k==='a'){if(q<280&&a.cd<=0){shoot(a.x,a.y,Math.atan2(b.y-a.y,b.x-a.x),{pel:1,spr:.03,sp:G.sw>=3?1600:800,life:.5,fz:G.pe2==='sG',bn:G.pe2==='sF',pierce:G.sw>=2,vc:G.sw>=3?'#ff4f6a':undefined,vw:G.sw>=3?3:undefined,vl:G.sw>=3?.12:undefined,dmg:(G.pe2==='sL'?14:22)*(1+.35*G.sw)},1);a.cd=.6-.08*G.sw}if(q<120){a.x-=(b.x-a.x)/q*60*dt;a.y-=(b.y-a.y)/q*60*dt}else if(q>230){a.x+=(b.x-a.x)/q*90*dt;a.y+=(b.y-a.y)/q*90*dt}}else if(q>b.r+8){a.x+=(b.x-a.x)/q*(G.pe2==='sL'?75:110)*dt;a.y+=(b.y-a.y)/q*(G.pe2==='sL'?75:110)*dt}else{if(a.cd<=0){b.hp-=(a.d||18*G.st.dmg)*(G.pe2==='sL'?.7:1)*(1+.4*G.sw);if(G.pe2==='sG'){b.slow=2;b.stun=.3}if(G.pe2==='sF')b.burn=3;if(G.pe2==='sL')b.slow=3;a.cd=.5}a.hp-=b.dmg*dt*1.5}}else{a.x+=(BASE.x+40-a.x)*dt;a.y+=(BASE.y+40-a.y)*dt}}
 G.al=G.al.filter(a=>a.hp>0);
 // enemies
 for(const e of G.en){
  e.cd-=dt;e.ph+=dt*6;e.slow-=dt;e.ab-=dt;
  if(e.t==='atirador'&&e.ab<=0&&Math.hypot(p.x-e.x,p.y-e.y)<340){e.ab=1.6;const tg=G.al.reduce((m,o)=>(!m||Math.hypot(o.x-e.x,o.y-e.y)<Math.hypot(m.x-e.x,m.y-e.y))?o:m,null),T=tg&&Math.hypot(tg.x-e.x,tg.y-e.y)<Math.hypot(p.x-e.x,p.y-e.y)?tg:p;const a=Math.atan2(T.y-e.y,T.x-e.x);for(let k=-1;k<=1;k++)if(k===0||G.wave>=10)G.eb.push({x:e.x,y:e.y,vx:Math.cos(a+k*.25)*330,vy:Math.sin(a+k*.25)*330,life:1.6})}
  e.px=e.x;e.py=e.y;for(const t of G.tur)if(!t.g&&Math.hypot(t.x-e.x,t.y-e.y)<e.r+12)t.hp-=e.dmg*dt*1.2;e.bf-=dt;e.lk-=dt;e.stun-=dt;e.dash-=dt;if(e.burn>0){e.burn-=dt;e.hp-=11*dt}
  if(e.t==='curandeiro')for(const o of G.en)if(o!==e&&o.hp<o.mhp&&Math.hypot(o.x-e.x,o.y-e.y)<110)o.hp=Math.min(o.mhp,o.hp+18*dt);
  if(e.t==='pistoleiro'&&e.ab<=0&&Math.hypot(p.x-e.x,p.y-e.y)<460){e.ab=2.2;const a=Math.atan2(p.y-e.y,p.x-e.x);for(let k=-2;k<=2;k++)G.eb.push({x:e.x,y:e.y,vx:Math.cos(a+k*.2)*300,vy:Math.sin(a+k*.2)*300,life:1.8})}
  if(e.t==='rainha'){if(e.ab<=0){e.ab=6;spawn('mago',e.x+20,e.y);spawn('mago',e.x-20,e.y)}for(const o of G.en)if(o!==e&&o.hp<o.mhp&&Math.hypot(o.x-e.x,o.y-e.y)<160)o.hp=Math.min(o.mhp,o.hp+14*dt)}
  if(e.t==='mago'&&e.ab<=0&&Math.hypot(p.x-e.x,p.y-e.y)<380){e.ab=2.6;const a=Math.atan2(p.y-e.y,p.x-e.x);G.eb.push({x:e.x,y:e.y,vx:Math.cos(a)*240,vy:Math.sin(a)*240,life:1.8,ice:G.wave>=10});if(G.wave>=10)e.col='#6bc4e8'}
  if(e.t==='mago')for(const o of G.en)if(o!==e&&Math.hypot(o.x-e.x,o.y-e.y)<120)o.bf=.3;
  if(e.t==='granadeiro'&&e.ab<=0&&Math.hypot(p.x-e.x,p.y-e.y)<420){e.ab=3;const a=Math.atan2(p.y-e.y,p.x-e.x);G.eb.push({x:e.x,y:e.y,vx:Math.cos(a)*210,vy:Math.sin(a)*210,life:2.4,d:14})}
  if(e.t==='troll'&&e.hp<e.mhp)e.hp=Math.min(e.mhp,e.hp+e.mhp*.025*dt);
  if(e.t==='invocador'&&e.ab<=0){e.ab=5;spawn('corredor',e.x+12,e.y)}
  if(e.t==='saltador'&&e.ab<=0){e.ab=3;e.dash=.35}
  if(G.lago&&e.t!=='fantasma'&&Math.hypot(e.x-BASE.x,e.y-BASE.y)<55+8*G.lago&&Math.abs(e.y-BASE.y)>26){e.lk=.1;if(G.pe==='lagoL')e.burn=2;e.hp-=2.5*G.lago*(G.pe==='lagoA'?3:1)*(G.cards.has('cam')?1.6:1)*dt}
  if(G.st.esp&&Math.hypot(e.x-BASE.x,e.y-BASE.y)<75)e.hp-=22*G.st.esp*dt;
  if(G.pe==='lagoC'&&Math.hypot(e.x-G.cx,e.y-G.cy)<150){e.lk=.1;e.hp-=4*dt}
  if((e.t==='chefe'||e.t==='colosso')&&e.ab<=0){e.ab=6;spawn(e.t==='colosso'?'berserker':'soldado',e.x+20,e.y);spawn(G.wave>=10?'mago':'corredor',e.x-20,e.y);if(e.hp<e.mhp*.5){e.sp=Math.max(e.sp,70);for(let k=0;k<8;k++){const a=k*.785;G.eb.push({x:e.x,y:e.y,vx:Math.cos(a)*220,vy:Math.sin(a)*220,life:2})}}}
  if(e.t==='kamikaze'&&Math.hypot(p.x-e.x,p.y-e.y)<e.r+16){e.hp=0;e.nm=1;G.fx.push({x:e.x,y:e.y,r:60,t:0,max:.3});hurt(25)}
  let tx,ty;
  if(e.car){tx=e.ex.x;ty=e.ex.y}else if(e.t==='kamikaze'){tx=p.x;ty=p.y}else if(e.t==='curandeiro'&&G.en.some(o=>o!==e&&o.hp<o.mhp*.8)){let b=null,bd=1e9;for(const o of G.en)if(o!==e&&o.hp<o.mhp*.8){const d=Math.hypot(o.x-e.x,o.y-e.y);if(d<bd){bd=d;b=o}}tx=b.x;ty=b.y}else if(e.t==='atirador'&&Math.hypot(p.x-e.x,p.y-e.y)<200){tx=e.x-(p.x-e.x);ty=e.y-(p.y-e.y)}else{tx=f.x;ty=f.y}
  const d=Math.hypot(tx-e.x,ty-e.y)||1,sp=e.sp*(e.car?(G.cards.has('ferro')?.6:.8)*(1-.07*G.st.fer):1)*(e.slow>0?.55:1)*(e.bf>0?1.35:1)*(e.t==='berserker'?1+(1-Math.max(0,e.hp)/e.mhp)*1.2:1)*(e.stun>0?0:1)*(e.dash>0?3.2:1)*(e.lk>0?.55:1)*(G.pe==='lagoC'?.85:1)*(G.st.sir&&Math.hypot(e.x-BASE.x,e.y-BASE.y)<230?1-.1*G.st.sir:1);
  e.x+=(tx-e.x)/d*sp*dt+Math.cos(e.ph)*8*dt;
  e.y+=(ty-e.y)/d*sp*dt+Math.sin(e.ph*.8)*8*dt;
  if(G.cards.has('muralhas')&&e.t!=='fantasma'){const hit=(x,y)=>WALLS.some(w=>x>w.x-e.r&&x<w.x+w.w+e.r&&y>w.y-e.r&&y<w.y+w.h+e.r);if(hit(e.x,e.y)){if(!hit(e.x,e.py))e.y=e.py;else if(!hit(e.px,e.y))e.x=e.px;else{e.x=e.px;e.y=e.py}}}
  if(!e.car&&!f.car&&Math.hypot(f.x-e.x,f.y-e.y)<e.r+12){
   f.car=e;e.car=true;
   const m=Math.min(e.x,W-e.x,e.y,H-e.y);
   e.ex=e.x<WW/2?{x:-40,y:WH/2}:{x:WW+40,y:WH/2};
  }
  if(e.cd<=0&&Math.hypot(p.x-e.x,p.y-e.y)<e.r+10){hurt(e.dmg);e.cd=1}
  if(e.car&&(e.x<-20||e.x>WW+20||e.y<-20||e.y>WH+20)){end();return}
 }
 if(p.hp<=0&&G.pe==='cabR'&&!G.rvd){G.rvd=1;G.big=1;p.hp=G.st.maxhp*.7;p.inv=2.5;G.fx.push({x:p.x,y:p.y,r:150,t:0,max:.6,ok:1})}
 if(p.hp<=0&&G.cab&&!G.ls){G.ls=1;p.hp=G.st.maxhp*.25;p.inv=1.5}
 if(p.hp<=0){if(G.cards.has('vida2')&&!G.used){G.used=1;p.hp=G.st.maxhp*.6;p.inv=2.5;G.fx.push({x:p.x,y:p.y,r:120,t:0,max:.6,ok:1})}else{end();return}}
 for(const e of G.en)if(e.hp<=0&&e.ar){e.ar=0;e.hp=e.mhp*.9;e.mhp=e.hp;e.sp=e.sp/.65*1.3;e.col='#8b2f4a';e.r-=3;G.fx.push({x:e.x,y:e.y,r:40,t:0,max:.3})}else if(e.hp<=0&&e.t!=='curandeiro'&&G.wave>=5&&!e.rv&&G.en.some(h=>h!==e&&h.t==='curandeiro'&&h.hp>0&&Math.hypot(h.x-e.x,h.y-e.y)<90)){const h=G.en.find(h=>h!==e&&h.t==='curandeiro'&&h.hp>0&&Math.hypot(h.x-e.x,h.y-e.y)<90);h.hp=0;h.nm=1;e.hp=e.mhp*.5;e.rv=1;G.fx.push({x:e.x,y:e.y,r:55,t:0,max:.6,col:'#5fd17a'});G.fx.push({x:h.x,y:h.y,r:80,t:0,max:.6,col:'#ff6a2a'})}else if(e.hp<=0){G.kills++;G.combo++;G.ct=2.5;snd('coin');G.money+=Math.round(({corredor:8,soldado:14,blindado:40,atirador:20,curandeiro:25,kamikaze:12,chefe:300,bombeiro:22,invocador:30,saltador:16,mago:24,fantasma:28,berserker:26,escudeiro:30,colosso:500,pistoleiro:420,rainha:460,granadeiro:30,troll:50,carrasco:90})[e.t]*(e.nm?0:1)*(e.el?2:1)*(G.cards.has('coracao')?1.3:1)*(1+.06*G.st.ou)*(G.cards.has('ganancia')?1.35:1)*(G.cards.has('avaro')&&e.t==='chefe'?2:1)*(.55+Math.min(G.combo,10)*.02));if(G.cards.has('cadeia'))G.chain.push([e.x,e.y]);if(e.t==='bombeiro'){G.fx.push({x:e.x,y:e.y,r:70,t:0,max:.3});if(Math.hypot(p.x-e.x,p.y-e.y)<70)hurt(22)}if(G.pe==='cabL'&&e.lh&&Math.random()<.05)G.al.push({x:e.x,y:e.y,hp:1,cd:0,d:45,k:e.t==='atirador'?'a':e.t==='curandeiro'?'h':undefined});if(G.cards.has('sangue'))p.hp=Math.min(G.st.maxhp,p.hp+3);if(G.cards.has('coracao'))p.hp=Math.min(G.st.maxhp,p.hp+2);if(e.car)dropFlag(e);G.fx.push({x:e.x,y:e.y,r:e.r+8,t:0,max:.25,dead:1})}
 G.en=G.en.filter(e=>e.hp>0);
 for(const x of G.fx)x.t+=dt;
 G.fx=G.fx.filter(x=>x.t<x.max);
 if(G.bannerT>0)G.bannerT-=dt;G.ct-=dt;if(G.ct<=0)G.combo=0;
 if(G.cards.has('tempestade')){G.tm=(G.tm||0)-dt;if(G.tm<=0){G.tm=18;for(let i=0;i<6;i++)boom(camx+Math.random()*W,camy+Math.random()*H,60,120)}}
 if(G.st.par){G.pr=(G.pr||0)-dt;if(G.pr<=0){G.pr=5;const c=G.en.filter(e=>Math.hypot(e.x-BASE.x,e.y-BASE.y)<300);if(c.length){const e=c[Math.floor(Math.random()*c.length)];e.hp-=70*G.st.par;G.fx.push({x:e.x,y:e.y,r:30,t:0,max:.3,ok:1})}}}
}
function circle(x,y,r,fill,stroke){ctx.beginPath();ctx.arc(x,y,r,0,7);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke()}}
function draw(){ctx.save();ctx.translate(-Math.round(camx),-Math.round(camy));
 // grama com faixas de corte
 {const gp=G.isl&&G.isl!=='orig'?gpatI(ISLD(G.isl)):gpat();if(gp){ctx.fillStyle=gp;ctx.fillRect(camx,camy,W,H)}else for(let i=0;i<30;i++){ctx.fillStyle=i%2?'#6f9a57':'#76a15d';ctx.fillRect(i*62,0,62,WH)}}
 ctx.strokeStyle=ISLD(G.isl).road;ctx.lineWidth=38;ctx.beginPath();ctx.moveTo(0,WH/2);ctx.lineTo(WW,WH/2);ctx.moveTo(WW/2,0);ctx.lineTo(WW/2,WH);ctx.stroke();
 {const I=ISLD(G.isl);ctx.fillStyle=I.edge;ctx.fillRect(0,0,WW,26);ctx.fillRect(0,WH-26,WW,26);ctx.fillRect(0,0,26,WH);ctx.fillRect(WW-26,0,26,WH);if(I.id!=='mis'){ctx.save();ctx.translate(WW/2,150);ctx.scale(2.4,2.4);DK.torii();ctx.restore()}}drawDeco();
 if(G.cards.has('muralhas')){ctx.fillStyle='#8a8f98';ctx.strokeStyle='#22303c';ctx.lineWidth=2;for(const w of WALLS){if(w.w>w.h){if(!spr('t_muro',w.x+w.w/2,w.y+w.h/2,w.w+6,36))ctx.fillRect(w.x,w.y,w.w,w.h)}else{for(let yy=w.y;yy<w.y+w.h-8;yy+=26)if(!sprh('t_pilar',w.x+w.w/2,yy+32,32,{bottom:true})){ctx.fillRect(w.x,w.y,w.w,w.h);break}}}}
 ctx.fillStyle='#22303c';ctx.fillRect(0,WH/2-28,12,56);ctx.fillRect(WW-12,WH/2-28,12,56);ctx.setLineDash([]);ctx.lineWidth=3;if(G.lago){const R=55+8*G.lago;ctx.beginPath();ctx.arc(BASE.x,BASE.y,R,0,7);ctx.fillStyle=wpat()||'rgba(70,150,210,.85)';ctx.fill();if(G.pe==='lagoA'||G.pe==='lagoL'){ctx.globalAlpha=.55;circle(BASE.x,BASE.y,R,G.pe==='lagoA'?'#8cd23c':'#eb6428');ctx.globalAlpha=1}ctx.strokeStyle='#cfe8f8';ctx.lineWidth=3;ctx.beginPath();ctx.arc(BASE.x,BASE.y,R,0,7);ctx.stroke();ctx.fillStyle='#b99b6b';ctx.fillRect(BASE.x-R,BASE.y-26,2*R,52)}
 if(G.st.esp){ctx.setLineDash([4,5]);circle(BASE.x,BASE.y,75,0,'rgba(120,60,30,.8)');ctx.setLineDash([])}
 ctx.strokeStyle='rgba(255,252,240,.8)';ctx.lineWidth=3;ctx.setLineDash([]);
 ctx.strokeRect(6,6,WW-12,WH-12);
 ctx.beginPath();ctx.moveTo(WW/2,6);ctx.lineTo(WW/2,WH-6);ctx.stroke();
 ctx.setLineDash([10,8]);circle(BASE.x,BASE.y,46,0,'rgba(255,252,240,.85)');ctx.setLineDash([]);
 for(const m of G.mines){if(!sprh('i_mina',m.x,m.y,24))circle(m.x,m.y,7,'#3a3a3a','#fff')}
 for(const t of G.tur){const ec=G.evo==='t'?'#8a4fd6':G.evo==='g'?'#6bc4e8':G.evo==='v'?'#5d7a3a':G.evo==='f'?'#e0562a':null;if(ec&&!ok2('tu_n_0')){ctx.globalAlpha=.5;circle(t.x,t.y+6,18,ec);ctx.globalAlpha=1}if(!drawTur(t)&&!sprh(t.cd>(G.evo==='t'?.9:.3)?'f_torreta_fogo':'f_torreta',t.x,t.y+4,36,{flip:Math.cos(t.a||0)<0}))circle(t.x,t.y,11,ec||'#2c4f8f','#fff')}
 if(G.castle){if(!sprh(G.castle>=5?'ca_3':G.castle>=3?'ca_2':'ca_1',BASE.x,BASE.y-30,G.castle>=5?150:G.castle>=3?122:96,{bottom:true})&&!sprh('t_torre',BASE.x,BASE.y-44,70,{bottom:true})){ctx.fillStyle='#8a8f98';ctx.fillRect(BASE.x-22,BASE.y-92,44,44)}ctx.fillStyle='#fff';ctx.fillText('Nv'+G.castle,BASE.x-9,BASE.y-36)}
 
 if(G.cab){if(!sprh('t_tenda',BASE.x+110,BASE.y+24,58,{bottom:true})){ctx.fillStyle='#7a5a3a';ctx.fillRect(BASE.x+95,BASE.y-18,30,36)}ctx.globalAlpha=.4;circle(BASE.x+110,BASE.y,G.big?110:50,0,G.pe==='cabS'?'#f2c230':'#5fd17a');ctx.globalAlpha=1}
 // bandeira
 const f=G.flag,fx=f.car?f.car.x:f.x,fy=f.car?f.car.y-6:f.y;
 if(!sprh('t_bandeira',fx+5,fy+16,f.car?36:54,{bottom:true})){ctx.fillStyle='#f2c230';ctx.fillRect(fx,fy-20,3,32)}
 for(const e of G.en){
  if(e.t==='fantasma')ctx.globalAlpha=G.cards.has('oculos')?.85:.16;if(!drawEn(e))circle(e.x,e.y,e.r,e.col,'#22303c');ctx.globalAlpha=1;if(e.el)circle(e.x,e.y,e.r+2,0,'#f2c230');if(e.burn>0){circle(e.x,e.y-e.r-3,3,'#ff7a2a');circle(e.x+4,e.y-e.r,2,'#ffd24a')}if(e.slow>0){ctx.globalAlpha=.45;circle(e.x,e.y,e.r+4,'#9fe8ff');ctx.globalAlpha=1;circle(e.x,e.y,e.r+4,0,'#e8f8ff');ctx.strokeStyle='#ffffff';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(e.x-e.r,e.y);ctx.lineTo(e.x+e.r,e.y);ctx.moveTo(e.x,e.y-e.r);ctx.lineTo(e.x,e.y+e.r);ctx.stroke()}if(e.stun>0){ctx.fillStyle='#ffffff';ctx.fillRect(e.x-e.r,e.y-e.r-8,e.r*2,4)}
  if(e.t==='curandeiro'){ctx.globalAlpha=.22+Math.sin(G.t*5)*.08;circle(e.x,e.y,110,'#5fd17a');ctx.globalAlpha=1;ctx.fillStyle='#fff';ctx.fillRect(e.x-1.5,e.y-6,3,12);ctx.fillRect(e.x-6,e.y-1.5,12,3)}
  if(e.t==='kamikaze')circle(e.x,e.y,3,'#e0463a');
  if(e.t==='escudeiro'){ctx.strokeStyle='#cfd6dd';ctx.lineWidth=4;ctx.beginPath();ctx.arc(e.x,e.y,e.r+3,0,Math.PI*2);ctx.stroke()}
  if(e.t==='blindado'||e.t==='chefe'||e.t==='colosso'||e.t==='pistoleiro'||e.t==='rainha'){ctx.fillStyle='#22303c';ctx.fillRect(e.x-e.r,e.y-3,e.r*2,6);ctx.fillStyle='#4a1a2a';ctx.fillRect(e.x-e.r,e.y-e.r-7,e.r*2,3);ctx.fillStyle='#fff';ctx.fillRect(e.x-e.r,e.y-e.r-7,e.r*2*Math.max(0,e.hp/e.mhp),3)}
 }
 for(const g of G.gren){if(!sprh(g.D?'f_dinamite':'f_granada',g.x,g.y,g.D?24:20,{rot:G.t*8}))circle(g.x,g.y,5,'#4b5a2e','#fff')}
 for(const b of G.eb)circle(b.x,b.y,b.ice?5:4,b.ice?'#7fd8ff':'#7a4fb5','#fff');
 for(const d of G.drones){const fr=d.cd>.18?'f_drone3':(Math.floor(G.t*8)%2?'f_drone1':'f_drone2');if(!sprh(fr,d.x,d.y,28))circle(d.x,d.y,6,'#f2c230','#fff')}
 for(const a of G.al){const R=G.pe2==='sL'?15:11,col=a.k==='h'?'#5fd17a':G.pe2==='sF'?'#ff8a3c':G.pe2==='sG'?'#7fd8ff':G.pe2==='sL'?'#8a8f98':a.k==='a'?'#e0c05a':null;if(col){ctx.globalAlpha=.4;circle(a.x,a.y+12,R+6,col);ctx.globalAlpha=1}const fl=Math.cos(a.hd||0)<0,fr=Math.floor(G.t*6)%3+1;const nm=a.k==='a'?'f_arq'+(a.cd>.35?3:fr===3?2:1):(a.k==='h'||a.d)?'f_sol'+fr:'f_gue'+(a.cd>.3?3:fr===1?1:2);_el('rgba(0,0,0,.28)',a.x,a.y+30,18,6);if(!sprh(nm,a.x,a.y+8,G.pe2==='sL'?80:66,{flip:fl}))circle(a.x,a.y,R,'#a68e6c','#4a4a4a')};
 for(const b of G.bl){ctx.strokeStyle=b.vc||'#fff3b0';ctx.lineWidth=b.vw||2.5;ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-b.vx*(b.vl||.014),b.y-b.vy*(b.vl||.014));ctx.stroke();if(b.boom)circle(b.x,b.y,b.vw,b.vc)}
 const p=G.p,a=Math.atan2(my-p.y,mx-p.x);
 const PSok=ok2('pl_0');if(!PSok){ctx.strokeStyle='#22303c';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x+Math.cos(a)*18,p.y+Math.sin(a)*18);ctx.stroke()}
 if(G.hl>0){ctx.globalAlpha=.7;circle(p.x,p.y,19+Math.sin(G.t*12)*3,0,'#5fd17a');circle(p.x,p.y-24-Math.sin(G.t*6)*4,4,'#5fd17a');ctx.globalAlpha=1}
 if(PSok){const mv=G.t-(p.mv===undefined?-9:p.mv)<.15,fi=mv?Math.floor(G.t*10)%4:0;_el('rgba(0,0,0,.3)',p.x,p.y+32,22,8);sprh('pl_'+fi,p.x,p.y-2,72,{flip:Math.cos(a)<0});if(p.cd>G.w[G.cur].rate*.55)flash(p.x+Math.cos(a)*40,p.y+Math.sin(a)*12-6,'#ffd24a',16);if(p.hurt>0){ctx.globalAlpha=.5;circle(p.x,p.y,13,'#ffffff');ctx.globalAlpha=1}}else circle(p.x,p.y,11,p.hurt>0?'#ffffff':'#2f6fd6','#22303c');
 for(const x of G.fx){const k=x.t/x.max;if(x.ex){const fi=Math.min(4,Math.floor(k*5));ctx.globalAlpha=k>.8?(1-k)*5:1;sprh('f_ex'+(fi+1),x.x,x.y,Math.max(44,x.r*2.3));ctx.globalAlpha=1;continue}if(x.gx){const fi=Math.min(4,Math.floor(k*5));ctx.globalAlpha=k>.8?(1-k)*5:1;sprh('f_gx'+(fi+1),x.x,x.y,Math.max(30,x.r*2.4));ctx.globalAlpha=1;continue}ctx.globalAlpha=1-k;circle(x.x,x.y,x.r*(x.dead?1+k:.3+k*.7),0,x.col||(x.ok?'#f2c230':x.dead?'#fff':'#ffcf6b'));ctx.lineWidth=4;ctx.globalAlpha=1}
 // HUD
 ctx.fillStyle='rgba(34,48,60,.85)';if(G.pe==='lagoC'){ctx.globalAlpha=.3;circle(G.cx||450,G.cy||450,150,'#6a7f99');ctx.globalAlpha=1}ctx.restore();try{const g=ctx.createRadialGradient(W/2,H/2,H*.38,W/2,H/2,H*.78);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.34)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);const tn={sak:'rgba(255,150,200,.06)',gel:'rgba(120,190,255,.07)',fog:'rgba(255,90,20,.09)',mis:'rgba(0,0,30,.12)'}[G.isl];if(tn){ctx.fillStyle=tn;ctx.fillRect(0,0,W,H)}}catch(e){}ctx.fillStyle='rgba(34,48,60,.85)';
 if(G.pe==='lagoC'){ctx.strokeStyle='rgba(180,210,255,.5)';ctx.lineWidth=1.5;for(let i=0;i<60;i++){const x=(i*97+G.t*320)%W,y=(i*53+G.t*500)%H;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-4,y+12);ctx.stroke()}}
 ctx.fillRect(10,10,240,58);
 ctx.fillStyle='#fff';ctx.font='700 13px Karla,sans-serif';ctx.textBaseline='top';
 ctx.fillText('Onda '+G.wave+'   Derrubados '+G.kills+'   $'+G.money,18,16);
 ctx.fillStyle='#53262c';ctx.fillRect(18,38,224,10);ctx.fillStyle='#5fd17a';ctx.fillRect(18,38,224*Math.max(0,p.hp)/G.st.maxhp,10);
 ctx.fillStyle='#fff';ctx.fillText(G.w[G.cur].n+'  |  '+GD[G.g].n+' x'+G.ch,18,52);
 [...G.cards].forEach((id,i)=>{const c=CARDS.find(x=>x.id===id);ctx.fillStyle='#f2c230';ctx.fillRect(10+i*26,H-34,22,22);ctx.strokeStyle='#22303c';ctx.lineWidth=2;ctx.strokeRect(10+i*26,H-34,22,22);ctx.fillStyle='#22303c';ctx.fillText(c.n[0],16+i*26,H-30);if(sx>10+i*26&&sx<32+i*26&&sy>H-34&&sy<H-12){ctx.fillStyle='#22303c';ctx.fillRect(10,H-70,330,28);ctx.fillStyle='#fff';ctx.fillText(c.n+': '+c.d.slice(0,44),16,H-62)}});
 if(G.combo>1){ctx.font='700 16px Karla,sans-serif';ctx.strokeStyle='#22303c';ctx.lineWidth=4;ctx.strokeText('Combo x'+G.combo,W-130,44);ctx.fillStyle='#fff';ctx.fillText('Combo x'+G.combo,W-130,44);ctx.font='700 13px Karla,sans-serif'}
 ctx.fillStyle='rgba(34,48,60,.85)';ctx.fillRect(W-260,H-30,250,22);ctx.fillStyle='#fff';ctx.fillText('Shift '+(p.dcd>0?p.dcd.toFixed(1)+'s':'pronto')+'   Q '+(p.qcd>0?Math.ceil(p.qcd)+'s':'pronto')+(G.st.met?'   R '+(G.rcd>0?Math.ceil(G.rcd)+'s':'pronto'):''),W-252,H-26);
 // slots das armas
 for(let i=0;i<2;i++){ctx.fillStyle=i===G.cur?'#f2c230':'rgba(34,48,60,.85)';ctx.fillRect(W-130+i*60,10,56,26);ctx.fillStyle=i===G.cur?'#22303c':'#fff';ctx.fillText((i+1)+' '+G.w[i].n.slice(0,5),W-126+i*60,17)}
 if(f.car){ctx.fillStyle='#d9473b';ctx.fillRect(W/2-140,H-38,280,26);ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('Estão levando a bandeira! Derrube quem a carrega',W/2,H-31);ctx.textAlign='left'}
 else if(f.x!==BASE.x||f.y!==BASE.y){ctx.fillStyle='#22303c';ctx.fillRect(W/2-120,H-38,240,26);ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('Bandeira caída: passe por cima para devolver',W/2,H-31);ctx.textAlign='left'}
 if(G.bannerT>0){ctx.globalAlpha=Math.min(1,G.bannerT);ctx.fillStyle='#fff';ctx.strokeStyle='#22303c';ctx.lineWidth=6;ctx.font='48px "Bowlby One",Impact,sans-serif';ctx.textAlign='center';ctx.strokeText(G.banner,W/2,90);ctx.fillText(G.banner,W/2,90);ctx.textAlign='left';ctx.globalAlpha=1}
}
function applySk(){const s=sel.sk,S=G.st;if(s==='veloz')S.spd*=1.15;else if(s==='forte'){S.maxhp+=50;G.p.hp+=50}else if(s==='mira')S.dmg*=1.15;else if(s==='rico')G.money+=120;else if(s==='eng')S.garr=1;else if(s==='escudo')S.esc=1;else if(s==='regen')S.reg=.5;else if(s==='cacador')S.rate*=1.2;else if(s==='tanque'){S.maxhp+=30;G.p.hp+=30;S.arm=2}else if(s==='mira2')S.cr=.1;else if(s==='mochila'){G.money+=60;S.spd*=1.08}}
function showW(w){VW=w;for(const n of [1,2]){const el=$('vi'+n);if(el)el.innerHTML=ico(w,66)+'<b>'+w.n+'</b><small>'+w.d+'</small>'+bars(w)}}
function vdraw(){if(!VW)return;const w=VW,tt=(Date.now()%1500)/1500;for(const n of [1,2]){const c=$('vc'+n);if(!c||!c.getContext)continue;const x=c.getContext('2d'),A=c.width,B=c.height;for(let i=0;i<6;i++){x.fillStyle=i%2?'#4a6b3d':'#527a44';x.fillRect(i*A/6,0,A/6,B)}x.lineWidth=3;x.strokeStyle='#22303c';x.fillStyle='#d9473b';x.beginPath();x.arc(A-34,B/2,15,0,7);x.fill();x.stroke();x.fillStyle='#2f6fd6';x.beginPath();x.arc(30,B/2,15,0,7);x.fill();x.stroke();const px=50+tt*(A-110),m=w.pel>1?Math.min(5,w.pel):1;for(let k=0;k<m;k++){const dy=(k-(m-1)/2)*8*tt*1.6;x.strokeStyle=w.vc||'#fff3b0';x.lineWidth=(w.vw||2.5)*1.6;x.lineCap='round';x.beginPath();x.moveTo(px,B/2+dy);x.lineTo(px-Math.min(90,(w.vl||.014)*w.sp*.6),B/2+dy);x.stroke();if(w.boom){x.fillStyle=w.vc||'#fff';x.beginPath();x.arc(px,B/2+dy,w.vw||4,0,7);x.fill()}}if(w.boom&&tt>.86){x.globalAlpha=1-(tt-.86)/.14;x.strokeStyle='#ffcf6b';x.lineWidth=4;x.beginPath();x.arc(A-34,B/2,w.boom*.7*(tt-.7)*3.3,0,7);x.stroke();x.globalAlpha=1}}}
let VW=null;
let PROF='Jogador',SLOTN=1;try{PROF=localStorage.getItem('gb_profile')||'Jogador'}catch(e){}
const skey=n=>PROF==='Jogador'?'guardaBandeiraSave'+n:'gb:'+PROF+':'+n;
function profs(){const l=['Jogador'];try{for(const n of JSON.parse(localStorage.getItem('gb_profiles')||'[]'))if(!l.includes(n))l.push(n)}catch(e){}return l}
function stats(){try{return JSON.parse(localStorage.getItem('gb:stats:'+PROF))||{g:0,b:0,k:0}}catch(e){return{g:0,b:0,k:0}}}
function slots(){buildIsl();SK=skey(SLOTN);const box=$('o-slot');box.innerHTML='';
 for(let n=1;n<=3;n++){let t='vazio';try{const s=JSON.parse(localStorage.getItem(skey(n)));if(s)t='onda '+s.wave}catch(e){}const b=document.createElement('button');b.className='opt';b.type='button';b.innerHTML='Slot '+n+'<small>'+t+'</small>';b.setAttribute('aria-pressed',n===SLOTN);b.onclick=()=>{SLOTN=n;slots()};box.appendChild(b)}
 let has=false;try{has=!!localStorage.getItem(SK)}catch(e){}$('cont2').hidden=!has;
 const pb=$('o-prof');pb.innerHTML='';for(const nm of profs()){const b=document.createElement('button');b.className='opt';b.type='button';b.textContent=nm;b.setAttribute('aria-pressed',nm===PROF);b.onclick=()=>{PROF=nm;SLOTN=1;try{localStorage.setItem('gb_profile',nm)}catch(e){}slots()};pb.appendChild(b)}
 const st=stats();$('pinfo').textContent=PROF+': melhor onda '+st.b+', '+st.g+' partidas, '+st.k+' inimigos derrubados'}
let SK='guardaBandeiraSave1';
function saveGame(){try{const s={wave:G.wave,money:G.money,st:G.st,upn:G.upn,cards:[...G.cards],castle:G.castle,lago:G.lago,cab:G.cab,path:G.path,evo:G.evo,pe:G.pe,pe2:G.pe2,ps:G.pspent,sw:G.sw,wl:G.wl,used:G.used,kills:G.kills,g:G.g,ch:G.ch,cur:G.cur,w:G.w.map(o=>Object.keys(WP).find(k=>WP[k]===o)),hp:G.p.hp,isl:G.isl,offer:G.offer,shop:G.inShop?1:0};localStorage.setItem(SK,JSON.stringify(s))}catch(e){}}
function loadGame(){try{const s=JSON.parse(localStorage.getItem(SK));if(!s)return false;sel.g=s.g;sel.isl=s.isl||'orig';reset();Object.assign(G,{wave:s.wave,money:isFinite(s.money)?s.money:0,st:Object.assign({},G.st,s.st),upn:s.upn,cards:new Set(s.cards),castle:s.castle,lago:s.lago,cab:s.cab,path:s.path,evo:s.evo||'',pe:s.pe||'',pe2:s.pe2||'',pspent:s.ps||0,sw:s.sw||0,wl:s.wl||{},used:s.used,kills:s.kills,g:s.g,ch:s.ch,cur:s.cur,w:s.w.map(k=>WP[k]),shopDone:true,offer:s.offer||[],inShop:!!s.shop});G.p.hp=s.hp>0?s.hp:G.st.maxhp;return true}catch(e){return false}}
let AC=null,MUTE=false;const SL={};try{MUTE=localStorage.getItem('gb_mute')==='1'}catch(e){}
