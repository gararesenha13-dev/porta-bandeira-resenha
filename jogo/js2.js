function bars(w){if(!w.rate)return'';const v=[Math.min(1,w.dmg*w.pel/110),Math.min(1,1/w.rate/12),Math.min(1,w.sp*w.life/650)];return v.map(x=>'<span class="bar"><i style="width:'+Math.round(x*100)+'%"></i></span>').join('')}
function build(id,data,key){
 const box=document.getElementById(id);box.innerHTML='';
 for(const k in data){
  const b=document.createElement('button');b.className='opt';b.type='button';
  if(data[k].rate)b.onmouseenter=()=>showW(data[k]);if(key==='sk'){b.title=data[k].n+': '+data[k].d;b.innerHTML=sph('k_'+k,150)}else b.innerHTML=ico(data[k])+data[k].n+'<small>'+data[k].d+'</small>'+bars(data[k]);
  b.setAttribute('aria-pressed',sel[key]===k);
  b.onclick=()=>{if(data[k].rate)showW(data[k]);sel[key]=k;[...box.children].forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true')};
  box.appendChild(b);
 }
}
const ST=Object.fromEntries(Object.entries(WP).filter(([k])=>RAR[k]===0));build('o-w1',ST,'w1');build('o-w2',ST,'w2');build('o-g',GD,'g');build('o-sk',SKS,'sk');

const keys={};let mx=W/2,my=H/2,down=false;
addEventListener('keydown',e=>{if(e.target&&e.target.tagName==='INPUT'||e.target&&e.target.tagName==='TEXTAREA')return;keys[e.key.toLowerCase()]=1;
 if(e.key==='1')G&&(G.cur=0);if(e.key==='2')G&&(G.cur=1);
 if(e.key===' '){e.preventDefault();G&&running&&useGadget()}
 if(e.key==='Shift'&&G&&running&&!G.shop&&G.p.dcd<=0){G.p.inv=G.cards.has('reflexo')?.55:.25;G.p.dv=.2;G.p.dcd=2.5*(G.cards.has('rapido')?.5:1)*Math.pow(.92,G.st.ds)}
 if(e.key.toLowerCase()==='q'&&G&&running&&!G.shop&&G.p.qcd<=0)shock();
 if(e.key.toLowerCase()==='b')toggleShop();
 if(e.key.toLowerCase()==='n')skipWave();
 if(e.key.toLowerCase()==='r'&&G&&!G.shop&&G.st.met&&!(G.rcd>0))meteors()});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=0;if(e.key===' ')e.preventDefault()});document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(b)b.blur()});
cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();sx=(e.clientX-r.left)*W/r.width;sy=(e.clientY-r.top)*H/r.height;mx=sx+camx;my=sy+camy});
cv.addEventListener('pointerdown',e=>{down=true;cv.setPointerCapture(e.pointerId);const r=cv.getBoundingClientRect();sx=(e.clientX-r.left)*W/r.width;sy=(e.clientY-r.top)*H/r.height;mx=sx+camx;my=sy+camy});
addEventListener('pointerup',()=>down=false);
cv.addEventListener('contextmenu',e=>e.preventDefault());

const TYPES={
 corredor:{hp:32,sp:125,r:9,col:'#f08a3c',dmg:8},
 soldado:{hp:70,sp:86,r:11,col:'#d9473b',dmg:12},
 blindado:{hp:250,sp:54,r:16,col:'#8b2f4a',dmg:20},
 atirador:{hp:55,sp:80,r:10,col:'#7a4fb5',dmg:10},
 curandeiro:{hp:50,sp:75,r:10,col:'#4fb59a',dmg:5},
 kamikaze:{hp:28,sp:150,r:9,col:'#2a2a2a',dmg:0},
 chefe:{hp:1300,sp:42,r:26,col:'#3b1f4a',dmg:20},
 mago:{hp:90,sp:70,r:11,col:'#3a5fd0',dmg:8},
 fantasma:{hp:90,sp:120,r:11,col:'rgba(220,230,255,.6)',dmg:10},
 bombeiro:{hp:80,sp:70,r:12,col:'#e08a2c',dmg:12},
 invocador:{hp:110,sp:60,r:12,col:'#a0447a',dmg:8},
 saltador:{hp:60,sp:90,r:10,col:'#3aa0a0',dmg:10},
 berserker:{hp:100,sp:80,r:12,col:'#c23b3b',dmg:16},
 escudeiro:{hp:140,sp:60,r:13,col:'#7a7f8a',dmg:12},
 colosso:{hp:2200,sp:36,r:32,col:'#1f2f4a',dmg:26},
 pistoleiro:{hp:1500,sp:60,r:24,col:'#7a3a1f',dmg:24},
 rainha:{hp:1800,sp:45,r:26,col:'#8a3a8a',dmg:22},
 granadeiro:{hp:75,sp:70,r:11,col:'#c28a2a',dmg:10},
 troll:{hp:260,sp:62,r:14,col:'#4f7a3a',dmg:16},
 carrasco:{hp:620,sp:48,r:18,col:'#6a1f1f',dmg:30}
};
const CRAR={sangue:0,ganancia:0,perf:2,explo:1,ferro:1,escudo:0,gelo:1,vampiro:2,couraca:0,critico:1,eterna:0,gemeas:2,cadeia:3,rapido:1,vida2:3,longo:0,agil:1,tenaz:1,avaro:0,trovao:2,fortuna:0,oculos:2,minaforte:1,estoque:1,brasa:1,muralha:0,duelo:2,pesado:1,sobrecarga:1,reflexo:1,muralhas:4,rajada:4,tempestade:4,titan:4,velocista:0,cofrinho:0,vigor:0,cam:3,pacto:3,mestre:3,furia:3,coracao:4,eclipse:4};
const GC={eterna:'torreta',gemeas:'torreta',minaforte:'minas',sobrecarga:'torreta',mestre:'torreta'};
const DEFS=[
 {id:'bat',n:'Bateria da torreta',d:'+4s de duração',c:55,max:6,tw:1,f:s=>s.tl+=4},
 {id:'cal',n:'Calibre da torreta',d:'+30% de dano das torretas',c:70,max:6,tw:1,f:s=>s.td*=1.3},
 {id:'gar',n:'Guarnição',d:'+1 torreta fixa ao redor da bandeira, a cada onda',c:120,max:5,tw:1,f:s=>s.garr++},
 {id:'evt',ev:1,n:'Torreta Tesla',d:'Evolução (só uma): raios que paralisam inimigos',c:150,max:1,tw:1,f:(s,g)=>g.evo='t'},
 {id:'evg',ev:1,n:'Torreta de gelo',d:'Evolução (só uma): tiros que congelam',c:150,max:1,tw:1,f:(s,g)=>g.evo='g'},
 {id:'evv',ev:1,n:'Torreta vigia',d:'Evolução (só uma): enxerga e atinge fantasmas',c:150,max:1,tw:1,f:(s,g)=>g.evo='v'},
 {id:'evf',ev:1,n:'Torreta lança-chamas',d:'Evolução (só uma): alcance curto, fogo contínuo que queima',c:150,max:1,tw:1,f:(s,g)=>g.evo='f'},
 {id:'sir',n:'Sirene',d:'Inimigos perto da bandeira andam 10% mais devagar',c:90,max:5,f:s=>s.sir++},
 {id:'fer',n:'Bandeira pesada',d:'Quem carrega a bandeira anda 7% mais devagar',c:100,max:5,f:s=>s.fer++},
 {id:'par',n:'Pára-raios',d:'A cada 5s, um raio atinge um inimigo perto da base',c:130,max:5,f:s=>s.par++},
 {id:'dg',n:'Drone de guarda',d:'+1 drone permanente que atira nos inimigos',c:140,max:4,f:s=>s.dg++},
 {id:'dr1',n:'Drones velozes',d:'Seus drones atiram 20% mais rápido',c:90,max:5,f:s=>s.dr++},
 {id:'dr2',n:'Drones potentes',d:'+25% de dano dos drones',c:100,max:5,f:s=>s.dd++},
 {id:'dr3',n:'Bateria do drone',d:'+6s de duração do drone do equipamento',c:80,max:5,f:s=>s.dl++},
 {id:'minas',n:'Campo minado',d:'+4 minas ao redor da bandeira a cada onda',c:90,max:5,f:s=>s.mn+=4},
 {id:'esp',n:'Espinhos',d:'Fere inimigos que chegam perto da bandeira',c:100,max:5,f:s=>s.esp++},
 {id:'arm',n:'Armadura',d:'Você sofre 7% menos dano',c:90,max:6,f:s=>s.arm++},
 {id:'esc',n:'Escudo de energia',d:'+40 de escudo recarregado a cada onda',c:100,max:5,f:s=>s.esc++},
 {id:'qk',n:'Choque rápido',d:'A onda de choque (Q) recarrega 15% mais rápido',c:80,max:5,f:s=>s.qk++},
 {id:'ret',n:'Resgate',d:'A bandeira caída volta sozinha mais rápido',c:90,max:4,f:s=>s.ret++},
 {id:'met',n:'Meteoros (tecla R)',d:'Chuva de meteoros, mais forte a cada nível',c:200,max:5,f:s=>s.met++}
];
const UPS=[
 {id:'dmg',n:'Dano',d:'+15% em todas as armas',c:60,max:99,f:s=>s.dmg*=1.15},
 {id:'rate',n:'Cadência',d:'+12% de tiros por segundo',c:60,f:s=>s.rate*=1.12},
 {id:'hp',n:'Colete',d:'+25 de vida máxima e cura 25',c:50,f:(s,g)=>{s.maxhp+=25;g.p.hp+=25}},
 {id:'spd',n:'Botas',d:'+8% de velocidade',c:45,f:s=>s.spd*=1.08},
 {id:'afia',n:'Afiar arma',d:'+25% de dano da arma em mãos',c:70,f:(s,g)=>{const n=g.w[g.cur].n;g.wl[n]=(g.wl[n]||1)*1.25}},
 {id:'crit',n:'Ponta afiada',d:'+4% de chance de tiro crítico (dano dobrado)',c:75,f:s=>s.cr+=.04},
 {id:'alc',n:'Alcance',d:'Seus tiros vão 8% mais longe',c:60,f:s=>s.al++},
 {id:'dash',n:'Esquiva rápida',d:'A esquiva (Shift) recarrega 8% mais rápido',c:65,f:s=>s.ds++},
 {id:'ouro',n:'Garimpo',d:'+6% de dinheiro por inimigo',c:80,f:s=>s.ou++},
 {id:'ex',n:'Estilhaços',d:'Explosões 10% maiores',c:70,f:s=>s.ex++},
 {id:'reg',n:'Regeneração',d:'+0,4 de vida por segundo',c:80,max:3,f:s=>s.reg+=.4}
];
const CARDS=[
 {id:'sangue',n:'Sangue frio',d:'Cura 3 de vida a cada inimigo derrubado',c:140},
 {id:'ganancia',n:'Ganância',d:'+35% de dinheiro por inimigo',c:120},
 {id:'perf',n:'Perfurante',d:'Todo tiro atravessa mais um inimigo',c:180},
 {id:'explo',n:'Pavio curto',d:'Explosões 40% maiores',c:130},
 {id:'ferro',n:'Mastro pesado',d:'Quem leva a bandeira anda bem mais devagar',c:150},
 {id:'escudo',n:'Pele grossa',d:'Você sofre 25% menos dano',c:140},
 {id:'gelo',n:'Balas geladas',d:'Tiros deixam inimigos lentos por 1,2s',c:160},
 {id:'vampiro',n:'Vampirismo',d:'Rouba vida: cura 4% do dano que você causa',c:170},
 {id:'couraca',n:'Couraça',d:'+40 de vida máxima na hora',c:110},
 {id:'critico',n:'Mira de ouro',d:'15% de chance de tiro crítico (dano dobrado)',c:150},
 {id:'eterna',n:'Torre eterna',d:'Torretas duram 60% mais',c:130},
 {id:'gemeas',n:'Torretas gêmeas',d:'Cada torreta que você põe vira duas',c:160},
 {id:'cadeia',n:'Corpos explosivos',d:'Inimigos derrubados explodem',c:190},
 {id:'rapido',n:'Pés de vento',d:'A esquiva recarrega na metade do tempo',c:100},
 {id:'vida2',n:'Segunda chance',d:'Ao cair, você revive uma vez com 60% da vida',c:220},
 {id:'longo',n:'Cano longo',d:'Tiros alcançam 25% mais longe',c:130},
 {id:'agil',n:'Mão ágil',d:'+20% de cadência de tiro',c:140},
 {id:'tenaz',n:'Tenaz',d:'Regenera 1 de vida por segundo',c:150},
 {id:'avaro',n:'Cofre',d:'Chefes dão o dobro de dinheiro',c:120},
 {id:'trovao',n:'Trovão',d:'Tiros têm 10% de chance de explodir',c:170},
 {id:'fortuna',n:'Bolso fundo',d:'+25 de dinheiro ao fim de cada onda',c:110},
 {id:'oculos',n:'Óculos espectrais',d:'Você enxerga fantasmas, mas tudo na loja fica 25% mais caro',c:100},
 {id:'minaforte',n:'Minas reforçadas',d:'Suas minas explodem maiores e mais fortes (só com Minas)',c:120},
 {id:'estoque',n:'Estoque',d:'+2 cargas de equipamento a cada onda',c:130},
 {id:'brasa',n:'Brasa',d:'Tiros queimam inimigos por alguns segundos',c:150},
 {id:'muralha',n:'Muralha',d:'+60 de escudo no começo de cada onda',c:120},
 {id:'duelo',n:'Caçador de gigantes',d:'+50% de dano em blindados e chefes',c:170},
 {id:'pesado',n:'Munição pesada',d:'+35% de dano, mas atira 15% mais devagar',c:130},
 {id:'sobrecarga',n:'Sobrecarga',d:'Suas torretas causam +40% de dano (só com torreta)',c:140},
 {id:'reflexo',n:'Reflexo',d:'A esquiva (Shift) te protege por mais tempo',c:110},
 {id:'muralhas',n:'Muralhas',d:'Ergue muralhas de pedra ao redor da base, com 4 passagens',c:160},
 {id:'rajada',n:'Chuva de balas',d:'12% de chance de disparar 8 tiros em todas as direções',c:150},
 {id:'tempestade',n:'Tempestade',d:'A cada 18s, 6 raios caem no campo',c:160},
 {id:'titan',n:'Titã',d:'+80 de vida máxima e +25% de dano',c:170},
 {id:'velocista',n:'Velocista',d:'+15% de velocidade',c:70},
 {id:'cofrinho',n:'Cofrinho',d:'Ganha $60 agora',c:30},
 {id:'vigor',n:'Vigor',d:'+30 de vida máxima',c:60},
 {id:'cam',n:'Camaleão',d:'Se adapta: deixa seu castelo, lago ou posto 60% mais fortes',c:160},
 {id:'pacto',n:'Pacto',d:'+1 nível no seu caminho (castelo, lago ou posto); sem caminho, +$100',c:150},
 {id:'mestre',n:'Mestre das torres',d:'+1 torreta fixa por onda (só com torreta)',c:150},
 {id:'furia',n:'Fúria',d:'Com menos de 40% de vida, você atira bem mais rápido',c:140},
 {id:'coracao',n:'Coração de ouro',d:'Cada inimigo derrubado cura 2 e dá +30% de dinheiro',c:170},
 {id:'eclipse',n:'Eclipse',d:'Todos os inimigos sofrem +25% de dano',c:180}
];
let G=null,last=0,running=false,AUTO=false;
const BASE={x:WW/2,y:WH/2};
const SOL=new Image();SOL.src='@@IMG2@@';
const WALLS=[[-190,-130,115,18],[75,-130,115,18],[-190,112,115,18],[75,112,115,18],[-190,-130,18,95],[172,-130,18,95],[-190,35,18,95],[172,35,18,95]].map(([a,b,c,d])=>({x:BASE.x+a,y:BASE.y+b,w:c,h:d}));
const DN=['t_arvoreS1','t_arvoreS2','t_pinheiro','t_arbusto_g','t_arbusto1','t_arbusto2','t_pedra1','t_pedra2','t_pedra3','t_pedra4','t_toco','t_tronco','t_caixa','t_barril','t_flor1','t_flor2','t_flor3','t_flor4','t_flor5','t_cogumelo','t_arbusto3','t_arbusto4','t_arbusto5','t_cerca','t_fogueira'],DH={t_arvoreS1:64,t_arvoreS2:68,t_pinheiro:86,t_arbusto_g:34,t_arbusto1:26,t_arbusto2:26,t_pedra1:26,t_pedra2:28,t_pedra3:22,t_pedra4:22,t_toco:24,t_tronco:20,t_caixa:24,t_barril:24,t_flor1:22,t_flor2:22,t_flor3:22,t_flor4:22,t_flor5:22,t_cogumelo:18,t_arbusto3:26,t_arbusto4:30,t_arbusto5:28,t_cerca:24,t_fogueira:26};
let DECO=[];
function reset(){
 G={p:{x:BASE.x,y:BASE.y+60,hp:140,cd:0,hurt:0,inv:0,dcd:0,dv:0,qcd:0},cur:0,
 w:[WP[sel.w1],WP[sel.w2]],g:sel.g,ch:GD[sel.g].max,
 bl:[],en:[],mines:[],tur:[],gren:[],fx:[],
 flag:{x:BASE.x,y:BASE.y,car:null},
 wave:0,queue:0,spawnT:0,breakT:1.5,kills:0,banner:'',bannerT:0,t:0,
 money:100,st:{dmg:1,rate:1,maxhp:140,spd:1,gmax:0,tl:0,td:1,garr:0,reg:0,mn:0,esp:0,arm:0,qk:0,ret:0,met:0,esc:0,tes:0,gel:0,sir:0,fer:0,par:0,dg:0,cr:0,al:0,ds:0,ou:0,ex:0,dr:0,dd:0,dl:0},castle:0,lago:0,cab:0,path:'',used:0,cc:0,eb:[],drones:[],wl:{},evo:'',pe:'',pe2:'',sw:0,al:[],chain:[],combo:0,ct:0,boss:false,upn:{},cards:new Set(),offer:[],shop:false,shopDone:false,isl:sel.isl||'orig'};buildDeco(sel.isl||'orig');
}
function startWave(){
 G.wave++;G.queue=5+Math.round(G.wave*3);G.spawnT=0;G.boss=G.wave%5===0;
 G.shield=G.st.esc*40+(G.cards.has('muralha')?60:0);G.ls=0;
 for(let i=0;i<G.st.mn&&G.mines.length<28;i++){const a=i/G.st.mn*6.283;G.mines.push({x:BASE.x+Math.cos(a)*130,y:BASE.y+Math.sin(a)*130})}
 G.drones=G.drones.filter(d=>!d.g);for(let i=0;i<G.st.dg;i++)G.drones.push({life:1e9,cd:0,a:i*2,g:1});
 G.tur=G.tur.filter(t=>!t.g);
 for(let i=0;i<G.st.garr;i++){const a=i/G.st.garr*6.283+.5;G.tur.push({x:BASE.x+Math.cos(a)*85,y:BASE.y+Math.sin(a)*85,life:1e9,cd:0,g:1})}
 for(let i=0;i<G.st.tes+G.st.gel;i++){const a=i/(G.st.tes+G.st.gel)*6.283+1.2,k=i<G.st.tes?'t':'g';G.tur.push({x:BASE.x+Math.cos(a)*115,y:BASE.y+Math.sin(a)*115,life:1e9,cd:0,g:1,k})}
 G.ch=Math.min(GD[G.g].max+G.st.gmax,G.ch+2+(G.cards.has('estoque')?2:0));
 G.p.hp=Math.min(G.st.maxhp,G.p.hp+60);
 G.banner=G.boss?'Chefe na onda '+G.wave:'Onda '+G.wave;G.bannerT=2;snd(G.boss?'boss':'wave');
}
function spawn(tt,px,py){
 const s=Math.floor(Math.random()*4);let x,y;
 {const a0=Math.random()*6.283,R=560+Math.random()*120;x=Math.max(-12,Math.min(WW+12,BASE.x+Math.cos(a0)*R));y=Math.max(-12,Math.min(WH+12,BASE.y+Math.sin(a0)*R))}
 const r=Math.random(),w=G.wave;
 let t='soldado';
 if(r<.35)t='corredor';
 if(w>=3&&r>.85)t='blindado';
 if(w>=5&&r>.72)t='blindado';
 if(w>=4&&r>.4&&r<.48)t='kamikaze';if(w>=2&&r>.55&&r<.65)t='atirador';if(w>=3&&r>.65&&r<.72)t='curandeiro';if(w>=4&&r>.48&&r<.55)t='mago';if(w>=4&&r>.84)t='fantasma';const r2=Math.random();if(w>=3&&r2<.08)t='bombeiro';else if(w>=5&&r2<.15)t='invocador';else if(w>=3&&r2<.24)t='saltador';else if(w>=10&&r2<.32)t='berserker';else if(w>=8&&r2<.38)t='escudeiro';else if(w>=12&&r2<.46)t='granadeiro';else if(w>=15&&r2<.54)t='troll';else if(w>=20&&r2<.58)t='carrasco';
 if(G.boss&&!tt){tt=['chefe','colosso','pistoleiro','rainha'][Math.round(G.wave/5-1)%4];G.boss=false}if(tt)t=tt;if(px!==undefined){x=px;y=py}
 const T=TYPES[t];
 G.en.push({x,y,t,hp:T.hp*(1+w*.05+w*w*.0015)*(w>30?Math.pow(1.045,w-30):1),mhp:T.hp*(1+w*.05+w*w*.0015)*(w>30?Math.pow(1.045,w-30):1),sp:T.sp*(t==='corredor'&&w>=10?1.35+Math.min(.5,(w-10)*.03):1)*(1+Math.random()*.15+Math.min(.3,w*.008)),r:T.r,col:T.col,dmg:T.dmg*(1+w*.012)*(w>30?1+(w-30)*.02:1),nm:px!==undefined,cd:0,ab:2+Math.random()*2,car:false,ex:null,ph:Math.random()*6});if(t==='blindado'&&w>=4){const q=G.en[G.en.length-1];q.ar=1;q.sp*=.65;q.col='#5a5f68';q.r+=3}if(w>=20&&Math.random()<.15&&!['chefe','colosso','pistoleiro','rainha'].includes(t)){const q=G.en[G.en.length-1];q.el=1;q.hp*=2.2;q.mhp=q.hp;q.dmg*=1.3}
}
function boom(x,y,r,dmg){snd('boom');if(G.cards.has('explo'))r*=1.4;r*=1+.1*G.st.ex;
 G.fx.push({x,y,r,t:0,max:.5,ex:1});
 for(const e of G.en){if(Math.hypot(e.x-x,e.y-y)<r+e.r)e.hp-=dmg}
}
function useGadget(){
 if(G.ch<=0||G.shop)return;
 G.ch--;const p=G.p;
 if(G.g==='minas')G.mines.push({x:p.x,y:p.y});
 else if(G.g==='tesla')G.tur.push({x:p.x,y:p.y,life:12+G.st.tl,cd:0,k:'t'});
 else if(G.g==='escudoeq'){p.inv=4;G.fx.push({x:p.x,y:p.y,r:60,t:0,max:.5,ok:1})}
 else if(G.g==='aereo'){for(let i=0;i<3;i++)boom(mx+(Math.random()-.5)*90,my+(Math.random()-.5)*90,80,150)}
 else if(G.g==='drone')G.drones.push({life:16+6*G.st.dl,cd:0,a:0,x:p.x,y:p.y});
 else if(G.g==='gelo'){G.fx.push({x:mx,y:my,r:130,t:0,max:.6,gx:1});for(const e of G.en)if(Math.hypot(e.x-mx,e.y-my)<130){e.slow=3.5;e.hp-=20}}
 else if(G.g==='torreta'){const L=(10+G.st.tl)*(G.cards.has('eterna')?1.6:1);G.tur.push({x:p.x,y:p.y,life:L,cd:0,hp:70});if(G.cards.has('gemeas'))G.tur.push({x:p.x+26,y:p.y,life:L,cd:0,hp:70})}
 else{const a=Math.atan2(my-p.y,mx-p.x),d=Math.min(260,Math.hypot(mx-p.x,my-p.y));
  {const D=G.g==='dinamite';G.gren.push({x:p.x,y:p.y,vx:Math.cos(a)*d/.7,vy:Math.sin(a)*d/.7,t:D?1.2:.7,D})}}
}
function shoot(x,y,a,w,fromTurret){
 for(let i=0;i<w.pel;i++){
  const aa=a+(Math.random()-.5)*2*w.spr;
  G.bl.push({x,y,vx:Math.cos(aa)*w.sp,vy:Math.sin(aa)*w.sp,life:w.life*(G.cards.has('longo')?1.25:1)*(1+.08*G.st.al),au:fromTurret,vc:w.fz?'#9fe8ff':w.vc,bn:w.bn,vw:w.vw,vl:w.vl,sg:G.evo==='v',fz:(G.evo==='g'&&fromTurret)||w.fz,dmg:w.dmg*(G.wl[w.n]||1)*G.st.dmg*(G.cards.has('pesado')?1.35:1)*(Math.random()<G.st.cr+(G.cards.has('critico')?.15:0)?2:1),pl:(w.pierce?99:0)+(G.cards.has('perf')?1:0),boom:w.boom,hit:new Set()});
 }
}
function dropFlag(e){G.flag.car=null;G.flag.x=e.x;G.flag.y=e.y}
function end(){try{localStorage.removeItem(SK)}catch(e){}try{const st=stats();st.g++;const pb=st.b;st.b=Math.max(st.b,G.wave);G.newIsl=ISL.filter(i=>i.lvl>pb&&i.lvl<=st.b);st.k+=G.kills;localStorage.setItem('gb:stats:'+PROF,JSON.stringify(st))}catch(e){}
 running=false;try{if(window.PB&&PB.onEnd)PB.onEnd({isl:G.isl,wave:G.wave,kills:G.kills})}catch(e){}
 document.getElementById('os').textContent='Você segurou até a onda '+G.wave+' e derrubou '+G.kills+' invasores.'+(G.newIsl&&G.newIsl.length?' Nova ilha desbloqueada: '+G.newIsl.map(i=>i.name).join(', ')+'.':'');
 document.getElementById('ot').textContent=G.p.hp<=0?'Você caiu':'Bandeira perdida';
 document.getElementById('over').hidden=false;
}
function update(dt){
 const p=G.p;G.t+=dt;G.cx=WW/2+Math.sin(G.t*.5)*(WW/2-120);G.cy=WH/2+Math.sin(G.t*.31)*(WH/2-140);for(const c of G.chain)boom(c[0],c[1],55,45);G.chain=[];
 let dx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),dy=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);
 if(dx||dy)p.mv=G.t;if(dx||dy){const l=Math.hypot(dx,dy);const k=190*G.st.spd*(p.dv>0?2.8:1)*(p.slow>0?.55:1)*dt;p.x+=dx/l*k;p.y+=dy/l*k}
 p.x=Math.max(12,Math.min(WW-12,p.x));p.y=Math.max(12,Math.min(WH-12,p.y));camx=Math.max(0,Math.min(WW-W,p.x-W/2));camy=Math.max(0,Math.min(WH-H,p.y-H/2));mx=sx+camx;my=sy+camy;
 p.cd-=dt;p.hurt-=dt;p.inv-=dt;p.dcd-=dt;p.dv-=dt;p.qcd-=dt;p.slow-=dt;G.rcd-=dt;
 const inCab=G.cab&&Math.hypot(p.x-BASE.x-110,p.y-BASE.y)<(G.big?110:50);if(inCab)G.hl=.25;G.inc=inCab;G.hl-=dt;p.hp=Math.min(G.st.maxhp,p.hp+(G.st.reg+(inCab?(8+6*G.cab)*(G.cards.has('cam')?1.6:1)*(G.pe==='cabS'?1.6:1):0))*dt);
 const ang=Math.atan2(my-p.y,mx-p.x),w=G.w[G.cur];
 if(down&&p.cd<=0){shoot(p.x+Math.cos(ang)*14,p.y+Math.sin(ang)*14,ang,w);snd('shot');if(G.cards.has('rajada')&&Math.random()<.12)for(let k=0;k<8;k++)shoot(p.x,p.y,k*.785,w);p.cd=w.rate/G.st.rate/(G.cards.has('agil')?1.2:1)*(G.cards.has('pesado')?1.15:1)*(G.cards.has('furia')&&p.hp<G.st.maxhp*.4?.65:1)}
 // flag return
 const f=G.flag;
 if(!f.car&&(f.x!==BASE.x||f.y!==BASE.y)&&Math.hypot(p.x-f.x,p.y-f.y)<22){f.x=BASE.x;f.y=BASE.y;G.fx.push({x:f.x,y:f.y,r:50,t:0,max:.5,ok:1})}
 if(!f.car&&(f.x!==BASE.x||f.y!==BASE.y)){G.dt2=(G.dt2||0)+dt;if(G.st.ret&&G.dt2>13-2.5*G.st.ret){f.x=BASE.x;f.y=BASE.y;G.dt2=0}}else G.dt2=0;
 // waves
 if(G.queue>0){G.spawnT-=dt;if(G.spawnT<=0){spawn();G.queue--;G.spawnT=Math.max(.3,1.2-G.wave*.05)}}
 else if(!G.en.length){
  if(G.wave>0&&!G.shopDone){G.shopDone=true;const bn=15+G.wave*4+(G.cards.has('fortuna')?25:0);G.money+=bn;rollOffer();G.inShop=!AUTO;saveGame();if(!AUTO){openShop('Onda '+G.wave+' limpa. Bônus de $'+bn+'.');return}}
  G.breakT-=dt;if(G.breakT<=0){G.shopDone=false;startWave();G.breakT=3}}
 // bullets
 for(const b of G.bl){
  b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;
  for(const e of G.en){
   if(b.life<=0)break;
   if(b.hit.has(e)||Math.hypot(e.x-b.x,e.y-b.y)>e.r+3||(b.au&&!b.sg&&e.t==='fantasma'))continue;
   e.hp-=b.dmg*(e.bf>0?.75:1)*(e.t==='escudeiro'?.5:1)*(e.lk>0&&G.pe==='lagoA'?1.3:1)*(G.cards.has('eclipse')?1.25:1)*(G.cards.has('duelo')&&(e.t==='chefe'||e.t==='blindado')?1.5:1);b.hit.add(e);if(b.bn)e.burn=3;if(!b.au)e.lh=1;if(b.fz){e.slow=2.5;e.stun=.12;G.fx.push({x:e.x,y:e.y,r:16,t:0,max:.3,gx:1})}if(G.cards.has('brasa'))e.burn=2.5;if(G.cards.has('trovao')&&Math.random()<.1)boom(e.x,e.y,45,b.dmg);if(G.cards.has('gelo'))e.slow=1.2;if(G.cards.has('vampiro'))G.p.hp=Math.min(G.st.maxhp,G.p.hp+b.dmg*.04);
   if(b.boom){boom(b.x,b.y,b.boom,b.dmg);b.life=0}
   else if(b.pl--<=0)b.life=0;
  }
  if(b.boom&&b.life<=0&&!b.exploded){b.exploded=1;if(![...b.hit].length)boom(b.x,b.y,b.boom,b.dmg)}
 }
 G.bl=G.bl.filter(b=>b.life>0&&b.x>-20&&b.x<WW+20&&b.y>-20&&b.y<WH+20);
 // mines
 G.mines=G.mines.filter(m=>{
  if(G.en.some(e=>Math.hypot(e.x-m.x,e.y-m.y)<e.r+8)){boom(m.x,m.y,G.cards.has('minaforte')?105:72,G.cards.has('minaforte')?180:110);return false}return true});
 // grenades
 G.gren=G.gren.filter(g=>{g.x+=g.vx*dt;g.y+=g.vy*dt;g.t-=dt;if(g.t<=0){boom(g.x,g.y,g.D?130:90,g.D?260:150);return false}return true});
 // turrets
 for(const t of G.tur){
  t.life-=dt;t.cd-=dt;
  if(t.k==='t'){if(t.cd<=0){t.cd=.9;let n=0;for(const e of G.en)if(n<3&&Math.hypot(e.x-t.x,e.y-t.y)<170){e.hp-=16*G.st.td*G.st.dmg;n++;G.fx.push({x:e.x,y:e.y,r:12,t:0,max:.2})}}continue}
  if(t.k==='g'){for(const e of G.en)if(Math.hypot(e.x-t.x,e.y-t.y)<150)e.slow=.4;continue}
  if(t.cd<=0){
   let best=null,bd=G.evo==='f'?150:230;
   for(const e of G.en){if(e.t==='fantasma'&&G.evo!=='v')continue;const d=Math.hypot(e.x-t.x,e.y-t.y);if(d<bd){bd=d;best=e}}
   if(best){t.a=Math.atan2(best.y-t.y,best.x-t.x);shoot(t.x,t.y,t.a,{pel:1,spr:G.evo==='f'?.3:.05,sp:G.evo==='f'?400:800,life:G.evo==='f'?.35:.5,bn:G.evo==='f',vc:G.evo==='f'?'#ff6a1f':undefined,dmg:(G.evo==='f'?5:12)*G.st.td},1);t.cd=G.evo==='f'?.15:G.evo==='t'?1.1:.45;if(G.evo==='t'){let n=0;for(const e of G.en)if(n<3&&Math.hypot(e.x-t.x,e.y-t.y)<170){e.hp-=16*G.st.td;e.stun=.3;n++;G.fx.push({x:e.x,y:e.y,r:12,t:0,max:.2})}}}
  }
 }
 G.tur=G.tur.filter(t=>t.life>0&&(t.hp===undefined||t.hp>0));
 if(G.castle){G.cc-=dt;if(G.cc<=0){let best=null,bd=480;for(const e of G.en){if(e.t==='fantasma')continue;const d=Math.hypot(e.x-BASE.x,e.y-BASE.y+70);if(d<bd){bd=d;best=e}}
  if(best){const a=Math.atan2(best.y-BASE.y+70,best.x-BASE.x);for(let k=0;k<(G.castle>=3?2:1);k++)shoot(BASE.x,BASE.y-70,a+(k?.1:0),{pel:1,spr:.03,sp:G.pe==='castleC'?600:900,life:1.1,fz:G.pe==='castleG',boom:G.pe==='castleC'?70:undefined,vc:G.pe==='castleC'?'#555a66':undefined,vw:G.pe==='castleC'?8:undefined,dmg:(30+12*G.castle)*(G.cards.has('cam')?1.6:1)*(G.pe==='castleC'?2.2:1)},1);G.cc=(G.pe==='castleC'?2:1)/(1.2+.3*G.castle)}}}
 for(const b of G.eb){b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;for(const a of G.al)if(Math.hypot(a.x-b.x,a.y-b.y)<11){a.hp-=9;b.life=0}for(const t of G.tur)if(!t.g&&Math.hypot(t.x-b.x,t.y-b.y)<12){t.hp-=9;b.life=0}if(Math.hypot(p.x-b.x,p.y-b.y)<13){hurt(b.d||(b.ice?6:8));p.slow=b.ice?2:.6;b.life=0}}
 G.eb=G.eb.filter(b=>b.life>0);
 if(G.cab){G.cz=(G.cz||0)-dt;if(G.cz<=0){let b=null,bd=240;for(const e of G.en){const q=Math.hypot(e.x-BASE.x-110,e.y-BASE.y);if(q<bd){bd=q;b=e}}if(b){b.hp-=22*G.cab*(G.cards.has('cam')?1.6:1);G.fx.push({x:b.x,y:b.y,r:18,t:0,max:.25,ok:1});G.cz=1.4}}}
