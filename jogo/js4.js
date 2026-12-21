function snd(t){if(MUTE)return;try{const n=performance.now();if(SL[t]&&n-SL[t]<(t==='shot'?70:45))return;SL[t]=n;if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;AC=new C()}if(AC.state==='suspended')AC.resume();const now=AC.currentTime,o=AC.createOscillator(),g=AC.createGain(),P={shot:['square',520,180,.05,.035],hit:['triangle',200,90,.06,.05],boom:['sawtooth',140,30,.35,.1],coin:['square',880,1320,.08,.03],hurt:['sawtooth',180,60,.15,.08],wave:['triangle',330,660,.3,.07],boss:['sawtooth',90,60,.6,.12],buy:['square',660,990,.1,.04]}[t];if(!P)return;o.type=P[0];o.frequency.setValueAtTime(P[1],now);o.frequency.exponentialRampToValueAtTime(Math.max(20,P[2]),now+P[3]);g.gain.setValueAtTime(P[4],now);g.gain.exponentialRampToValueAtTime(.001,now+P[3]);o.connect(g);g.connect(AC.destination);o.start(now);o.stop(now+P[3]+.02)}catch(e){}}
const $=id=>document.getElementById(id);
function hurt(n){const p=G.p;if(p.inv>0)return;n*=(G.cards.has('escudo')?.75:1)*(1-.07*G.st.arm)*(G.pe==='cabS'&&G.inc?.5:1);if(G.shield>0){const a=Math.min(G.shield,n);G.shield-=a;n-=a}p.hp-=n;p.hurt=.2;snd('hurt')}
function meteors(){G.rcd=45;for(let i=0;i<6+G.st.met*2;i++)boom(camx+Math.random()*W,camy+Math.random()*H,70,90+25*G.st.met)}
function shock(){const p=G.p;p.qcd=14*Math.pow(.85,G.st.qk);G.fx.push({x:p.x,y:p.y,r:150,t:0,max:.45});for(const e of G.en){const d=Math.hypot(e.x-p.x,e.y-p.y);if(d<150){e.hp-=45;e.x+=(e.x-p.x)/(d||1)*80;e.y+=(e.y-p.y)/(d||1)*80;e.slow=1.5}}}
function rollOffer(){
 const pool=CARDS.filter(c=>!G.cards.has(c.id)).filter(c=>(!GC[c.id]||GC[c.id]===G.g)&&Math.random()<[1,1,.7,.35,.18][CRAR[c.id]||0]).sort(()=>Math.random()-.5);
 G.offer=pool.slice(0,5).map(c=>c.id);
}
function upCost(u){return u.flat?u.c:Math.round(u.c*(1+.7*(G.upn[u.id]||0)))}
function openShop(msg){G.shop=true;down=false;$('shopmsg').textContent=msg;renderShop();$('shop').hidden=false}
function tint(r,n){r.style.borderColor=['#8a949c','#2f9e5a','#3a86e0','#8a4fd6','#e0903a'][n];r.style.borderWidth='3px';return r}
function row(title,desc,cost,fn){cost=Math.round(cost*1.35*(1+G.wave*.05));if(G.cards.has('oculos'))cost=Math.round(cost*1.25);
 const r=document.createElement('div');r.className='row';
 r.innerHTML='<div>'+title+'<small>'+desc+'</small></div>';
 const b=document.createElement('button');b.textContent='$'+cost;b.disabled=!(G.money>=cost);
 b.onclick=()=>{G.money-=cost;snd('buy');fn();if(G.inShop)saveGame();renderShop()};
 r.appendChild(b);return r;
}
function renderShop(){
 if(!isFinite(G.money))G.money=0;$('cash').textContent='$'+G.money;
 $('mine').innerHTML=G.cards.size?'<b>Suas cartas:</b> '+[...G.cards].map(id=>'<span style="display:inline-block;margin:2px 4px 2px 0;padding:2px 8px;border-radius:12px;border:2px solid '+['#8a949c','#2f9e5a','#3a86e0','#8a4fd6','#e0903a'][CRAR[id]||0]+'" title="'+CARDS.find(c=>c.id===id).d+'">'+CARDS.find(c=>c.id===id).n+'</span>').join(''):'Você ainda não tem cartas.';
 const ups=$('ups');ups.innerHTML='';
 for(const u of UPS)if((G.upn[u.id]||0)>=(u.max||8)){const r=document.createElement('div');r.className='row';r.innerHTML='<div>'+u.n+' (nível máximo)<small>'+u.d+'</small></div>';ups.appendChild(r)}else ups.appendChild(row(u.n+(G.upn[u.id]?' (nível '+G.upn[u.id]+')':''),u.d,upCost(u),()=>{G.upn[u.id]=(G.upn[u.id]||0)+1;u.f(G.st,G)}));
 const df=$('def');df.innerHTML='';$('tw').innerHTML='';
 for(const u of DEFS)if((G.upn[u.id]||0)<u.max&&(!u.ev||(!G.evo&&(G.g==='torreta'||G.st.garr>0))))(u.tw?$('tw'):df).appendChild(row(u.n+(G.upn[u.id]?' (nível '+G.upn[u.id]+')':''),u.d,upCost(u),()=>{G.upn[u.id]=(G.upn[u.id]||0)+1;u.f(G.st,G)}));
 for(const [k,n,d,c0] of [['castle','Castelo','Torre de pedra que atira sozinha',260],['lago','Lago','Água ao redor da base: enrola e fere inimigos',220],['cab','Posto médico','Cura perto da base, solta raios e te salva de uma queda por onda',200]])if(G[k]<5&&(!G.path||G.path===k))df.appendChild(row(G[k]?n+' '+G[k]+' → '+(G[k]+1):n+' (caminho: só um)',d,G[k]?Math.round(c0*.7*G[k]+c0*.3):c0,()=>{G[k]++;G.path=k;G.pspent=(G.pspent||0)+(G[k]>1?Math.round(c0*.7*(G[k]-1)+c0*.3):c0)}));
 if(G.path&&G[G.path]>=3&&!G.pe){const E={castle:[['castleS','Castelo de soldados','T3: um arqueiro e um guerreiro defendem a base'],['castleG','Castelo de gelo','T3: os tiros do castelo congelam'],['castleC','Castelo de canhão','T3: tiros lentos que explodem em área']],lago:[['lagoA','Lago ácido','T3: o lago queima bem mais e os inimigos ficam frágeis'],['lagoC','Chuva','T3: uma nuvem de chuva percorre o mapa; lentidão leve em todos e forte debaixo dela'],['lagoL','Lago de lava','T3: a lava incendeia os inimigos que entram']],cab:[['cabL','Posto da lealdade','T3: 5% dos inimigos que você mata viram aliados de 1 de vida'],['cabR','Reanimador','T3: se você morrer, revive uma vez e a área de cura fica bem maior'],['cabS','Santuário','T3: dentro da área você leva metade do dano e cura mais']]}[G.path];for(const [id,n,d] of E)df.appendChild(row(n,d,300,()=>{G.pe=id;G.pspent=(G.pspent||0)+300}))}
 if(G.pe==='castleS'&&G.castle>=4&&!G.pe2)for(const [id,n,d] of [['sG','Soldados de gelo','T4: seus soldados congelam'],['sF','Soldados de fogo','T4: seus soldados queimam'],['sL','Soldados pesados','T4: armadura pesada (mais vida), mais lentos, deixam inimigos lentos, dano menor']])df.appendChild(row(n,d,350,()=>{G.pe2=id;G.pspent=(G.pspent||0)+350}));
 if(G.pe==='castleS'&&G.sw<3)df.appendChild(row('Armamento dos soldados nível '+G.sw+' → '+(G.sw+1),['Arco reforçado e espada afiada','Flechas perfurantes e lâmina maior','Fuzil laser no lugar do arco e lâmina de energia'][G.sw],200*(G.sw+1),()=>{G.sw++;G.pspent=(G.pspent||0)+200*G.sw}));
 if(G.path)df.appendChild(row('Desfazer caminho','Volta ao início do caminho e devolve 70% do que você gastou nele (castelo, lago ou posto)',0,()=>{G.money+=Math.round((G.pspent||0)*.7);G[G.path]=0;G.path='';G.pe='';G.pe2='';G.pspent=0;G.al=[];G.sw=0}));
 const ar=$('arsenal');ar.innerHTML='';ar.className='opts';
 for(const k in WP){if(G.w.includes(WP[k]))continue;const c=RC[RAR[k]],b=document.createElement('button');b.className='opt';b.style.borderColor=['#8a949c','#2f9e5a','#3a86e0','#8a4fd6'][RAR[k]];b.onmouseenter=()=>showW(WP[k]);b.innerHTML=ico(WP[k])+WP[k].n+' ('+RN[RAR[k]]+') $'+c;b.disabled=G.money<c;b.onclick=()=>{G.money-=c;G.w[G.cur]=WP[k];if(G.inShop)saveGame();renderShop()};ar.appendChild(b)}
 const cd=$('cards');cd.innerHTML='';
 if(!G.offer.length)cd.innerHTML='<p>Você já tem todas as cartas.</p>';
 for(const id of G.offer){const c=CARDS.find(x=>x.id===id);cd.appendChild(tint(row(c.n+' ('+RN[CRAR[c.id]||0]+')',c.d,Math.round(c.c*[1,1.3,1.8,2.6,4][CRAR[c.id]||0]),()=>{G.cards.add(id);G.offer=G.offer.filter(x=>x!==id);if(id==='couraca'){G.st.maxhp+=40;G.p.hp+=40}if(id==='tenaz')G.st.reg+=1;if(id==='sobrecarga')G.st.td*=1.4;if(id==='titan'){G.st.maxhp+=80;G.p.hp+=80;G.st.dmg*=1.25}if(id==='velocista')G.st.spd*=1.15;if(id==='cofrinho')G.money+=60;if(id==='vigor'){G.st.maxhp+=30;G.p.hp+=30}if(id==='mestre')G.st.garr++;if(id==='pacto'){if(G.path&&G[G.path]<5)G[G.path]++;else G.money+=100}}),CRAR[id]||0))}
 const rr=$('reroll');rr.textContent='Trocar cartas ($25)';rr.disabled=G.money<25;
 rr.onclick=()=>{G.money-=25;rollOffer();if(G.inShop)saveGame();renderShop()};
}
try{document.querySelectorAll('.snav button').forEach(b=>b.onclick=()=>{$('shopcard').dataset.tab=b.dataset.t;document.querySelectorAll('.snav button').forEach(x=>x.setAttribute('aria-pressed',x===b))})}catch(e){}
$('cont').onclick=()=>{G.shop=false;G.inShop=false;$('shop').hidden=true;saveGame()};
function skipWave(){if(!running||!G||G.queue>0||G.en.length)return;if(G.wave>0&&!G.shopDone){G.shopDone=true;G.money+=15+G.wave*4+(G.cards.has('fortuna')?25:0);saveGame()}G.shop=false;G.inShop=false;$('shop').hidden=true;G.breakT=0}
function toggleShop(){if(!running||!G)return;if(G.shop){G.shop=false;$('shop').hidden=true}else openShop('Pausa para compras. Aperte B para voltar.')}
$('shopbtn').onclick=toggleShop;
$('autobtn').onclick=()=>{AUTO=!AUTO;$('autobtn').textContent='Auto: '+(AUTO?'ligado':'desligado')};
$('skipbtn').onclick=skipWave;
$('mutebtn').textContent='Som: '+(MUTE?'desligado':'ligado');
$('mutebtn').onclick=()=>{MUTE=!MUTE;try{localStorage.setItem('gb_mute',MUTE?'1':'0')}catch(e){}$('mutebtn').textContent='Som: '+(MUTE?'desligado':'ligado')};
$('quitbtn').onclick=()=>{if(!running||!G)return;const w=G.wave;if(G.en.length||G.queue>0)G.wave--;saveGame();G.wave=w;running=false;$('shop').hidden=true;$('over').hidden=true;$('menu').hidden=false;slots()};
slots();
$('cont2').onclick=()=>{if(loadGame())begin(true)};$('cyes').onclick=()=>{$('confirm').hidden=true;try{localStorage.removeItem(SK)}catch(e){}begin()};
$('cload').onclick=()=>{$('confirm').hidden=true;if(loadGame())begin(true)};
$('cno').onclick=()=>{$('confirm').hidden=true};
$('padd').onclick=()=>{const v=($('pname').value||'').trim().slice(0,14);if(!v||v==='Jogador')return;try{const l=JSON.parse(localStorage.getItem('gb_profiles')||'[]');if(!l.includes(v))l.push(v);localStorage.setItem('gb_profiles',JSON.stringify(l));localStorage.setItem('gb_profile',v)}catch(e){}PROF=v;SLOTN=1;$('pname').value='';slots()};
$('xexp').onclick=()=>{try{const v=localStorage.getItem(SK);$('xcode').value=v?btoa(unescape(encodeURIComponent(v))):'(slot vazio)'}catch(e){}};
$('ximp').onclick=()=>{try{const v=decodeURIComponent(escape(atob($('xcode').value.trim())));const o=JSON.parse(v);if(!o||typeof o.wave!=='number'||!o.st)throw 0;localStorage.setItem(SK,v);slots()}catch(e){$('xcode').value='C\u00f3digo inv\u00e1lido'}};
{const L=document.getElementById('logo');if(L&&SP2.logo){L.innerHTML=sph('logo',110,'Guarda da bandeira');L.style.margin='0 0 4px'}}
showW(WP[sel.w1]);{const vh=setInterval(vdraw,40);if(vh&&vh.unref)vh.unref()}
function loop(ts){
 if(!running)return;
 const dt=Math.min(.05,(ts-last)/1000);last=ts;
 if(!G.shop)update(dt);if(G)draw();
 if(running)requestAnimationFrame(loop);
}
function begin(keep){
 if(!keep){reset();applySk()}
 document.getElementById('menu').hidden=true;document.getElementById('over').hidden=true;
 running=true;last=performance.now();requestAnimationFrame(loop);
 try{window.PB=window.PB||{};if(PB.onStart)PB.onStart({isl:G.isl,wave:G.wave,keep:!!keep})}catch(e){}
 if(keep&&G.inShop)openShop('Loja retomada. Suas ofertas foram mantidas.');
}
document.getElementById('start').onclick=()=>{let has=null;try{has=JSON.parse(localStorage.getItem(SK))}catch(e){}if(has){$('cmsg').textContent='O Slot '+SLOTN+' j\u00e1 tem um jogo salvo (onda '+has.wave+'). Come\u00e7ar um novo jogo apaga esse save.';$('confirm').hidden=false}else begin()};
document.getElementById('again').onclick=()=>{slots();document.getElementById('over').hidden=true;document.getElementById('menu').hidden=false};

/* ===== catalogo de nucleos e fusoes (somente dados, sem efeito no jogo ainda) ===== */
