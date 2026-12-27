{
const G={a:'Akční',s:'Sci-fi',f:'Fantasy a pohádka',d:'Drama',k:'Krimi a thriller',c:'Komedie',o:'Horor',n:'Animovaný',h:'Historický a válečný',x:'Přidaný'};
// barvy: obloha, světlo, předmět, tmavá
const P={a:['#ff6a2b','#ffd34d','#b3231c','#4d1010'],s:['#1c3f94','#8fd0ff','#ff6f91','#0c1b4a'],f:['#6a3fa0','#ffc6e0','#3c2170','#24124a'],d:['#2f8f9d','#ffe3b0','#e2583e','#0e3d47'],k:['#3b4a5a','#f3e9c8','#1d2733','#11181f'],c:['#ffc928','#ffffff','#e23b3b','#6e2409'],o:['#5a1f3d','#ffb35c','#1c0914','#260c1b'],n:['#4bb8ea','#ffffff','#ff5d5d','#0f4a73'],h:['#d98a4e','#ffe9b8','#8a4322','#47200f'],x:['#d6456a','#ffe0e6','#7d1335','#4a0a20']};
const rays=(n,cx,cy,r,f)=>Array.from({length:n},(_,i)=>{const a=i*2*Math.PI/n,b=a+Math.PI/n;return`<path fill="${f}" d="M${cx} ${cy}L${cx+r*Math.cos(a)} ${cy+r*Math.sin(a)}L${cx+r*Math.cos(b)} ${cy+r*Math.sin(b)}Z"/>`}).join('');
const A={
a:([a,b,c,d])=>`${rays(14,200,190,420,b+'66')}<circle cx="200" cy="190" r="92" fill="${b}"/><path fill="${d}" d="M-60 300H460V460H-60Z"/><path stroke="${b}" stroke-width="8" stroke-dasharray="46 34" d="M-60 352H460"/><path fill="${c}" d="M70 272q4-34 42-38l40-46q8-9 22-9h70q14 0 24 10l38 40q36 4 40 43v18H70z"/><path fill="#fff" opacity=".85" d="M166 200h40v32h-68zM218 200h28l30 32h-58z"/><path fill="#fff" opacity=".25" d="M112 234h184l10 10H100z"/><g fill="#1c0a0a"><circle cx="124" cy="290" r="30"/><circle cx="292" cy="290" r="30"/></g><g fill="${b}"><circle cx="124" cy="290" r="13"/><circle cx="292" cy="290" r="13"/></g>`,
s:([a,b,c,d])=>`<g fill="#fff">${[[40,60],[330,50],[90,190],[366,180],[24,300],[300,330],[180,34],[130,110],[380,290],[250,72]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${2+i%3}"/>`).join('')}</g><circle cx="230" cy="180" r="104" fill="${c}"/><path fill="${d}" opacity=".35" d="M230 76a104 104 0 1 1-80 170 120 120 0 0 0 80-170z"/><path fill="none" stroke="${b}" stroke-width="13" d="M134 214C52 262 40 292 96 284c80-10 268-112 262-164-2-18-34-14-56-6"/><path fill="${d}" d="M-60 340q240-70 520 10v120H-60z"/><g transform="translate(92 118) rotate(28)"><path fill="#fff" d="M0-52q24 26 20 74h-40q-4-48 20-74z"/><circle cy="-10" r="8" fill="${a}"/><path fill="${c}" d="M-20 6l-15 26 15-6zM20 6l15 26-15-6z"/><path fill="#ffd34d" d="M-11 24h22L0 58z"/></g>`,
f:([a,b,c,d])=>`<circle cx="290" cy="110" r="58" fill="${b}"/><path fill="#8b5cc0" d="M-60 300L60 150l70 90 80-130 110 150 60-60 100 120v140H-60z"/><path fill="${c}" d="M96 330V210l-8-4v-16h12v8h10v-8h12v8h10v-8h12v16l-6 4v40h24V150l-8-4v-18h14v9h12v-9h14v9h12v-9h14v18l-8 4v100h24v-50l-6-4v-16h12v8h10v-8h12v8h10v-8h12v16l-8 4v124z"/><path fill="${b}" d="M172 172h12v20h-12zM116 236h10v18h-10zM240 226h10v18h-10zM166 330v-42q14-22 28 0v42z"/><path fill="${c}" d="M150 128l33-54 33 54z"/><path stroke="${c}" stroke-width="3" d="M183 76V50"/><path fill="#ff7bb0" d="M184 50l26 8-26 9z"/><path fill="${d}" d="M-60 330q130-50 250-10t270-20v160H-60z"/>`,
d:([a,b,c,d])=>`<path fill="${b}" opacity=".28" d="M262 92L110 330h310z"/><path fill="${d}" d="M-60 330H460v130H-60z"/><path fill="#1c6672" d="M-60 330V170H20v-40h70v90h50v110zM340 330V150h50v40h70v140z"/><path stroke="${d}" stroke-width="9" fill="none" stroke-linecap="round" d="M322 334V112q0-34-34-34h-22"/><path fill="${d}" d="M236 92q26-28 52 0z"/><circle cx="262" cy="96" r="13" fill="${b}"/><path fill="${c}" d="M84 214q10-72 92-76 82 4 92 76-15-14-30 0-16-14-31 0-16-14-31 0-15-14-31 0-16-14-31 0-15-14-30 0z"/><path stroke="${d}" stroke-width="5" d="M176 138v94"/><path fill="${d}" d="M150 336l6-60q-4-34 22-38 28 4 24 40l4 58z"/><circle cx="178" cy="224" r="17" fill="${d}"/><g stroke="#fff" stroke-width="3" opacity=".6" stroke-linecap="round">${[[40,60],[110,40],[190,60],[330,40],[370,120],[30,150],[60,250],[310,240],[140,96]].map(([x,y])=>`<path d="M${x} ${y}l-8 24"/>`).join('')}</g>`,
k:([a,b,c,d])=>`<g fill="${b}" opacity=".8">${[0,1,2,3,4,5,6,7,8].map(i=>`<path d="M-60 ${20+i*42}L460 ${-20+i*42}v20L-60 ${40+i*42}z"/>`).join('')}</g><path fill="${c}" d="M60 460q4-130 92-150l48 20 48-20q88 20 92 150z"/><path fill="${d}" d="M152 310l48 60 48-60 14 30-62 90-62-90z"/><path fill="#c98f6b" d="M154 190h92v70q-10 50-46 52-36-2-46-52z"/><path fill="${d}" opacity=".6" d="M154 190h92v34h-92z"/><path fill="${c}" d="M84 192q116 38 232 0-10-18-52-20l-12-66q-6-26-52-14-46-12-52 14l-12 66q-42 2-52 20z"/><path fill="#c23b34" d="M138 158q62 20 124 0l3 18q-65 20-130 0z"/>`,
c:([a,b,c,d])=>`<circle cx="200" cy="190" r="160" fill="#ffe07a"/><g fill="#fff4d2" stroke="#e8b04a" stroke-width="4">${[[120,150],[160,120],[205,108],[250,124],[284,152],[146,176],[196,152],[242,166],[270,184],[118,186],[172,190],[222,192],[92,84],[310,76],[214,48]].map(([x,y])=>`<path d="M${x-22} ${y}q-6-22 16-22 8-16 24-4 20 2 12 22 6 20-16 20-14 12-24-2-14 0-12-14z"/>`).join('')}</g><path fill="#fff" d="M94 196h212l-24 176H118z"/><path fill="${c}" d="M94 196h32l16 176h-24zM158 196h28l4 176h-24zM214 196h28l-8 176h-24zM274 196h32l-24 176h-24z"/><path fill="${d}" opacity=".18" d="M240 196h66l-24 176h-52z"/><path fill="${d}" opacity=".85" d="M-60 372H460v90H-60z"/>`,
o:([a,b,c,d])=>`<circle cx="270" cy="130" r="82" fill="${b}"/><path fill="${c}" opacity=".5" d="M-60 170q90-34 170-8t150-4 200 6v24q-120 20-230 6T-60 210z"/><path fill="${c}" d="M-60 350q150-90 270-70 130 0 250 80v100H-60zM130 300V190l-16 4 56-66 24 28V96l-10 2 28-46 28 46-10-2v84l30-26 48 56-14-2v90z"/><path fill="${b}" d="M206 112h12v22h-12zM150 214h18v26h-18zM246 214h18v26h-18zM196 300v-50q14-20 28 0v50z"/><path stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round" d="M52 330V200M52 250L16 206M52 226l36-46M52 206L34 160M16 206l-2-26M88 180l2-28"/><g fill="${c}"><path d="M96 74q12-14 20 0 8-14 20 0-10-2-20 12-10-14-20-12zM330 52q10-12 17 0 7-12 17 0-9-2-17 10-8-12-17-10z"/></g>`,
n:([a,b,c,d])=>`<g fill="#fff"><path d="M-10 150q8-34 44-26 20-32 52-8 38-4 34 34zM270 90q6-26 36-20 18-24 42-6 32-2 28 26z"/></g><path fill="${c}" d="M200 40c76 0 116 52 108 112-6 48-52 84-80 118h-56c-28-34-74-70-80-118C84 92 124 40 200 40z"/><path fill="#ffd34d" d="M200 40c30 0 44 52 42 112-2 48-14 84-24 118h-36c-10-34-22-70-24-118-2-60 12-112 42-112z"/><path fill="${d}" opacity=".16" d="M200 40c76 0 116 52 108 112-6 48-52 84-80 118h-14c60-80 80-160-14-230z"/><path stroke="${d}" stroke-width="4" d="M174 270l8 34M226 270l-8 34"/><path fill="#8a4b22" d="M176 304h48l-6 38h-36z"/><path fill="#5fb65a" d="M-60 392q120-60 250-20t270-26v120H-60z"/><path fill="#fff" d="M280 300q8-22 34-16 14-22 38-4 26-2 24 20z"/>`,
h:([a,b,c,d])=>`<circle cx="200" cy="200" r="130" fill="${b}"/><path fill="${c}" d="M56 150L200 66l144 84v20H56z"/><path fill="${d}" opacity=".35" d="M96 150l104-60 104 60z"/><g fill="${c}">${[72,130,188,246,304].map(x=>`<path d="M${x-4} 176h32v10h-4v128h4v12h-32v-12h4V186h-4z"/>`).join('')}</g><g fill="${d}" opacity=".35">${[72,130,188,246,304].map(x=>`<path d="M${x+14} 186h10v128h-10z"/>`).join('')}</g><path fill="${c}" d="M44 326h312v18H44zM28 344h344v20H28z"/><path fill="${d}" d="M-60 364H460v100H-60z"/>`,
x:([a,b,c,d])=>`<circle cx="200" cy="200" r="140" fill="${b}"/><path fill="${c}" d="M90 180h220v140H90z"/><path fill="${d}" d="M84 134l214-46 8 38-214 46z"/><path fill="#fff" d="M118 127l32-7 14 34-32 7zM182 113l32-7 14 34-32 7zM246 99l32-7 14 34-32 7z"/><path fill="${d}" d="M-60 344H460v120H-60z"/>`};
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const slug=s=>norm(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const F=RAW.split('\n').map(l=>{const[t,o,y,g,r,h,cz,cast]=l.split('|');return{t,o,y:+y,g,r,h,cz:!!cz,cast,id:slug(o||t)+'-'+y}});
if(typeof EXTRA==='object')for(const e of EXTRA)F.push({...e,cz:!!e.cz,id:'tm-'+e.m});
const by=new Map(F.map(f=>[f.id,f]));
const vars=g=>P[g].map((c,i)=>`--c${i+1}:${c}`).join(';');
const art=f=>{let n=0;for(const c of f.id)n=(n*31+c.charCodeAt(0))%997;const z=1+(n%3)*.12;return`<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g transform="translate(200 210) scale(${n%2?-z:z} ${z}) translate(-200 -210)">${A[f.g](P[f.g])}</g></svg>`};
const csfd=f=>'https://www.csfd.cz/hledat/?q='+encodeURIComponent(f.t);

// ---- uložený stav: id -> {s:'seen'|'no'|'want',t,c?}
const LS=k=>{try{return JSON.parse(localStorage.getItem('filmy.'+k))}catch{return null}},SS=(k,v)=>{try{localStorage.setItem('filmy.'+k,JSON.stringify(v))}catch{}};
let duo=null,S=LS('s')||{},ui=LS('ui')||{},view='swipe',tab=['seen','want','no','stat'].includes(ui.tab)?ui.tab:'seen',hist=[];
const film=id=>by.get(id)||(S[id]?.c?{id,t:String(S[id].c.t),o:'',y:+S[id].c.y||'',g:'x',r:'',h:''}:null);
const keep=()=>{SS('s',S)};
function put(id,v){if(v)S[id]=v;else delete S[id];keep();counts();award()}
function counts(){$('na').textContent=ACH.filter(a=>got(a)).length;const v=Object.values(S);$('ns').textContent=v.filter(x=>x.s==='seen').length;$('nw').textContent=v.filter(x=>x.s==='want').length;$('nn').textContent=v.filter(x=>x.s==='no').length}

// ---- odznaky: [id, název, popis, obrázek, cíl, kolik už mám]
const skipD=f=>isSeen(f)&&!S[f.id].again||S[f.id]?.s==='no'&&!!S[f.id].n;
const isSeen=f=>S[f.id]?.s==='seen',nSeen=t=>F.filter(f=>isSeen(f)&&t(f)).length;
const all=()=>Object.values(S),seenAll=()=>all().filter(v=>v.s==='seen').length;
const set=t=>[F.filter(t).length,()=>nSeen(t)],lotr=f=>/^(Pán prstenů|Hobit)/.test(f.t),hp=f=>f.t.startsWith('Harry Potter'),sw=f=>f.t.includes('Star Wars');
const ACH=[
['prvni','První klapka','Označ první viděný film','x',1,seenAll],
['v25','Divák','Viděl jsi 25 filmů','c',25,seenAll],
['v50','Filmový nadšenec','Viděl jsi 50 filmů','c',50,seenAll],
['v100','Filmožrout','Viděl jsi 100 filmů','c',100,seenAll],
['v150','Chodící databáze','Viděl jsi 150 filmů','c',150,seenAll],
['v250','Stálý host kina','Viděl jsi 250 filmů','c',250,seenAll],
['v500','Vlastní sedačka','Viděl jsi 500 filmů','c',500,seenAll],
['h100','Sto hodin ve tmě','100 hodin strávených u filmů','k',100,()=>Math.floor(mins('seen')/60)],
['s100','Rychlý palec','Roztřiď 100 filmů','a',100,()=>all().length],
['s500','Palec z oceli','Roztřiď 500 filmů','a',500,()=>all().length],
['vse','Závěrečné titulky','Roztřiď celou nabídku','x',F.length,()=>F.filter(f=>S[f.id]).length],
['zanry','Všežravec','Aspoň 3 filmy z každého žánru','n',9,()=>Object.keys(G).filter(g=>g!=='x'&&nSeen(f=>f.g===g)>=3).length],
['a','Adrenalin','20 akčních filmů','a',20,()=>nSeen(f=>f.g==='a')],
['s','Kosmonaut','20 sci-fi filmů','s',20,()=>nSeen(f=>f.g==='s')],
['k','Detektiv','15 krimi a thrillerů','k',15,()=>nSeen(f=>f.g==='k')],
['c','Bránice v ohrožení','15 komedií','c',15,()=>nSeen(f=>f.g==='c')],
['d','Kapesníky s sebou','15 dramat','d',15,()=>nSeen(f=>f.g==='d')],
['h','Pamětník bitev','15 historických a válečných','h',15,()=>nSeen(f=>f.g==='h')],
['n','Velké dítě','10 animovaných filmů','n',10,()=>nSeen(f=>f.g==='n')],
['o','Spím při světle','7 hororů','o',7,()=>nSeen(f=>f.g==='o')],
['cz','Zlatý český fond','15 českých filmů','d',15,()=>nSeen(f=>f.cz)],
['retro','Ještě na filmovém pásu','10 filmů starších než rok 1980','k',10,()=>nSeen(f=>f.y<1980)],
['lotr','Tam a zase zpátky','Všechny filmy ze Středozemě','f',...set(lotr)],
['hp','Absolvent Bradavic','Všechny filmy s Harrym Potterem','f',...set(hp)],
['sw','Síla je s tebou','Všechny Star Wars v nabídce','s',...set(sw)],
['nolan','Čas je relativní','Všechny filmy Christophera Nolana v nabídce','s',...set(f=>f.r==='Christopher Nolan')],
['qt','Královský cheeseburger','Všechny filmy Quentina Tarantina v nabídce','k',...set(f=>f.r==='Quentin Tarantino')],
['plan','Plány na zimu','Označ 10 filmů jako Chci vidět','n',10,()=>all().filter(v=>v.s==='want').length],
['fav','Srdcař','Označ 10 filmů jako oblíbené','d',10,()=>all().filter(v=>v.fav).length],
['again','Ještě jednou','Označ 5 filmů, které chceš vidět znova','c',5,()=>all().filter(v=>v.again).length]];
// minuty strávené u filmů v daném seznamu; ručně přidané filmy délku nemají
const mins=s=>Object.entries(S).reduce((n,[i,v])=>n+(v.s===s?Z?.[i]?.r||0:0),0);
const cas=m=>{const h=Math.round(m/60),d=Math.floor(h/24),z=h%24,p=(n,a,b,c)=>n+' '+(n===1?a:n<5&&n?b:c);return[d?p(d,'den','dny','dní'):'',z||!d?p(z,'hodinu','hodiny','hodin'):''].filter(Boolean).join(' a ')};
const got=a=>a[5]()>=a[4],med=a=>`<span class="med" style="${vars(a[3])}">${art({id:a[0],g:a[3]})}</span>`;
// oznámení jen u nově získaných; co už bylo splněné dřív, se zapíše potichu
let known=LS('odznaky'),toastQ=[],toasting=false;
function award(quiet){const now=ACH.filter(got),fresh=now.filter(a=>!(known||[]).includes(a[0]));if(known&&!fresh.length)return;
  known=[...(known||[]),...fresh.map(a=>a[0])];SS('odznaky',known);if(!quiet){toastQ.push(...fresh);toast()}}
function toast(){const a=!toasting&&toastQ.shift();if(!a)return;toasting=true;const t=$('toast');t.className='off';t.innerHTML=med(a)+`<span><small>Nový odznak</small><strong>${a[1]}</strong></span>`;
  requestAnimationFrame(()=>requestAnimationFrame(()=>t.className=''));setTimeout(()=>t.className='off',2800);setTimeout(()=>{t.innerHTML='';toasting=false;toast()},3100)}
function stats(){
  const done=F.filter(f=>S[f.id]).length,s=seenAll(),wn=all().filter(v=>v.s==='want').length,n=all().length,p=(a,b)=>b?Math.round(a/b*100):0,bar=(a,b)=>`<div class="bg"><i style="width:${b?Math.min(100,a/b*100):0}%"></i></div>`;
  const row=(l,t)=>{const b=F.filter(t).length,a=nSeen(t);return`<div class="row"><span>${l}</span>${bar(a,b)}<em>${a} z ${b}</em></div>`};
  const D={};F.filter(isSeen).forEach(f=>f.r.split(', ').forEach(x=>D[x]=(D[x]||0)+1));const dir=Object.entries(D).sort((a,b)=>b[1]-a[1])[0];
  const gs=Object.keys(G).filter(g=>g!=='x').sort((a,b)=>nSeen(f=>f.g===b)-nSeen(f=>f.g===a)),top=gs[0];
  const old=F.filter(isSeen).sort((a,b)=>a.y-b.y)[0],week=all().filter(v=>v.t>Date.now()-6048e5).length;
  const fact=(l,v)=>`<div><span>${l}</span><strong>${v}</strong></div>`;
  $('stat').innerHTML=`<div class="hero"><div class="ring" style="--a:${p(s,n)}%;--b:${p(s+wn,n)}%"><span><b>${p(s,n)} %</b>viděno</span></div><ul class="lg"><li><i style="background:var(--cs)"></i>Viděl<b>${s}</b></li><li><i style="background:var(--cw)"></i>Chci<b>${wn}</b></li><li><i style="background:var(--cn)"></i>Nechci<b>${n-s-wn}</b></li></ul><div class="pg"><p><span>Prošel jsi z nabídky</span><b>${done} z ${F.length}</b></p>${bar(done,F.length)}</div></div>
<div class="time"><b>${Math.round(mins('seen')/60).toLocaleString('cs')} h</b><strong>u filmů</strong><p>${mins('seen')>=1440?`To je ${cas(mins('seen'))} v kuse. `:''}${mins('want')?`Seznam Chci vidět zabere další ${cas(mins('want'))}.`:'Přidej si něco do Chci vidět a spočítám ti, kolik času to zabere.'}</p></div>
<div class="facts">${s&&dir?fact('Nejsledovanější žánr',G[top])+fact('Nejčastější režisér',esc(dir[0])+' ('+dir[1]+'×)')+fact('Nejstarší viděný',esc(old.t)+' ('+old.y+')'):''}${fact('Oblíbené filmy',all().filter(v=>v.fav).length)}${fact('Roztříděno za 7 dní',week)}</div>
<h3>Odznaky: ${ACH.filter(got).length} z ${ACH.length}</h3><div class="ach">${[...ACH].sort((a,b)=>got(b)-got(a)||(got(a)?0:b[5]()/b[4]-a[5]()/a[4])).map(a=>{const o=got(a),v=a[5]();return`<div class="a ${o?'':'no'}">${med(a)}<strong>${a[1]}</strong><small>${a[2]}</small>${o?'<span class="ok">Získáno</span>':`<small>${v} z ${a[4]}</small>${bar(v,a[4])}`}</div>`}).join('')}</div>
<h3>Viděné podle žánru</h3>${gs.map(g=>row(G[g],f=>f.g===g)).join('')}
<h3>Viděné podle období</h3>${[['Do roku 1979',0,1979],['1980–1989',1980,1989],['1990–1999',1990,1999],['2000–2009',2000,2009],['2010–2019',2010,2019],['Od roku 2020',2020,9999]].map(([l,a,b])=>row(l,f=>f.y>=a&&f.y<=b)).join('')}`}

// ---- TMDB
const Z=typeof TM==='object'?TM:null; // připravená data z plakaty.js
if(Z)for(const f of F)if(f.m)Z[f.id]={...Z[f.id],id:f.m,p:f.p};const chunk={};
const status=m=>$('save').textContent=m||(Z?'':'Bez plakátů');
const find=f=>Promise.resolve(Z?.[f.id]||null);
const pic=(p,w)=>'https://image.tmdb.org/t/p/'+w+p;
async function poster(el,f,w){const m=await find(f);if(!m?.p||!el.isConnected)return;const i=new Image();i.alt='';i.draggable=false;i.onload=()=>{if(!el.isConnected)return;el.querySelector('svg')?.replaceWith(i);el.classList.add('p')};i.src=pic(m.p,w)}
async function details(f){const z=Z?.[f.id];if(z?.d)return z.d;if(z?.c>=0){const x=(await(chunk[z.c]??=fetch('info/'+z.c+'.json').then(r=>r.ok?r.json():null).catch(()=>null)))?.[f.id];if(x)return x;delete chunk[z.c]}return null}

// ---- swipování
const order=F.map(f=>[Math.random(),f]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
let cur=null,flying=false;
$('fg').innerHTML='<option value="">Všechny žánry</option><option value="cz">České filmy</option>'+Object.entries(G).filter(([k])=>k!=='x').map(([k,v])=>`<option value="${k}">${v}</option>`).join('');
$('fd').innerHTML='<option value="">Všechny roky</option><option value="2020">Od roku 2020</option><option value="2010">2010–2019</option><option value="2000">2000–2009</option><option value="1990">1990–1999</option><option value="1980">1980–1989</option><option value="0">Do roku 1979</option>';
$('fg').value=ui.g||'';$('fd').value=ui.d||'';
const okF=(f,g=$('fg').value,d=$('fd').value)=>{return(!g||(g==='cz'?f.cz:f.g===g))&&(!d||(d==='0'?f.y<1980:d==='2020'?f.y>=2020:f.y>=+d&&f.y<+d+10))};
const lab=i=>$(i).lastElementChild,buzz=n=>{try{navigator.vibrate?.(n)}catch{}};
const html=f=>`<article class="card" data-id="${esc(f.id)}" data-m="${duo?1:0}" style="${vars(f.g)}">${art(f)}<div class="info"><h2>${esc(f.t)}</h2><span class="ii" aria-hidden="true">i</span></div><span class="st t r">${duo?'Chci':'Chci vidět'}</span><span class="st t l">Nechci</span><span class="st t d">Viděl jsem</span><span class="st t u">Více info</span></article>`;
// karta zezadu se jen posune dopředu, takže plakát při přechodu neproblikne
function deal(a,b){const K=$('stack'),old=[...K.querySelectorAll('.card')],mk=f=>{const e=old.find(x=>x.dataset.id===f.id&&x.dataset.m===(duo?'1':'0')&&!x.dataset.gone);if(e)return e;const t=document.createElement('template');t.innerHTML=html(f);const n=t.content.firstChild;poster(n,f,'w780');return n};
  const A=mk(a),B=b&&mk(b);K.replaceChildren(...(B?[B,A]:[A]));A.className='card on'+(A.querySelector('img')?' p':'');A.removeAttribute('aria-hidden');A.style.transform=A.style.transition='';tint(A,0,0);
  if(B){B.className='card back'+(B.querySelector('img')?' p':'');B.setAttribute('aria-hidden','true');B.style.transform=B.style.transition=''}return A}
// rozostřený plakát za kartou
let ambI=0,ambId='';
function amb(f){if(ambId===f?.id)return;ambId=f?.id;const L=$('amb').children,n=L[ambI^=1],o=L[ambI^1],p=f&&Z?.[f.id]?.p;n.style.background=p?`url(${pic(p,'w92')}) center/cover`:f?P[f.g][0]:'none';n.className='on';o.className=''}
function draw(first){
  if(duo&&view!=='swipe')return;
  const L=duo?duoList():order.filter(f=>!S[f.id]&&okF(f));
  if(first&&(duo?!(first.id in duo.mine)&&duo.deck.includes(first.id):!S[first.id])){const i=L.indexOf(first);if(i>0)L.splice(i,1);if(i)L.unshift(first)}
  cur=L[0]||null;
  amb(cur);{const q=cur&&Z?.[cur.id]?.p;if(q)peekImg.src=pic(q,'w780');else peekImg.removeAttribute('src')}if(!cur)$('stack').innerHTML=`<div class="empty"><h2>${$('fg').value||$('fd').value?'Tenhle výběr máš hotový':'Prošel jsi všechno'}</h2><p>${$('fg').value||$('fd').value?'Zkus jiný žánr nebo období.':'Další filmy si můžeš přidat ručně v profilu.'}</p>${$('fg').value||$('fd').value?'<button class="b" id="clr">Zobrazit všechny filmy</button>':''}</div>`;
  const act=['fg','fd'].filter(i=>$(i).value).map(i=>$(i).selectedOptions[0].text).join(', ');
  if(duo&&!cur)$('stack').innerHTML=`<div class="empty"><h2>${duo.deck.length?'Máš hotovo':'Čekám na filmy'}</h2><p>${duo.deck.length?'Prošel jsi všechny společné filmy. Shody najdeš v tlačítku nad kartou.':'Ukážou se, jakmile se telefony propojí.'}</p></div>`;
  lab('br').textContent=duo?'Chci':'Chci vidět';lab('bl').textContent=duo?'Nechci':'Nechci vidět';$('bs').hidden=$('bf').hidden=!!duo;
  $('dot').hidden=$('chip').hidden=!act||!!duo;$('chip').textContent=act+'  ✕';$('chip').setAttribute('aria-label','Zrušit výběr: '+act);
  if($('clr'))$('clr').onclick=clear;
  for(const b of['bl','bs','br','bf'])$(b).disabled=!cur;$('undo').disabled=!(duo?duo.hist:hist).length;
  if(!cur)return;$('stack').querySelector('.empty')?.remove();drag(deal(cur,L[1]));
  for(const f of L.slice(2,5))find(f).then(m=>{if(m?.p)new Image().src=pic(m.p,'w780')})}
function tint(c,x,y){const dn=!duo&&y>40&&y>Math.abs(x),u=dn||y<-40&&-y>Math.abs(x);c.querySelector('.d').style.opacity=dn?Math.min(1,y/110):0;c.querySelector('.r').style.opacity=!u&&x>0?Math.min(1,x/90):0;c.querySelector('.l').style.opacity=!u&&x<0?Math.min(1,-x/90):0;c.querySelector('.u').style.opacity=u&&!dn?Math.min(1,-y/110):0;const b=$('stack').querySelector('.back');if(b){const p=u?0:Math.min(1,Math.abs(x)/160);b.style.transform=p?`translateY(${14-14*p}px) scale(${.94+.06*p})`:''}}
function decide(s,x2){
  if(!cur||flying)return;flying=true;const f=cur,c=$('stack').querySelector('.on'),x=s==='want'?1:s==='no'?-1:0;
  closeMore();buzz(12);(duo?duo.hist:hist).push(f.id);const bk=$('stack').querySelector('.back');if(bk)bk.style.transition='transform .22s';if(x2)c.querySelector('.d').textContent=x2.fav?'♥ Oblíbený':'↻ Chci znova';tint(c,x*200,x?0:200);if(!x&&bk)bk.style.transform='none';c.dataset.gone=1;
  c.style.transition='transform .24s ease-in';c.style.transform=x?`translate(${x*130}%,20px) rotate(${x*20}deg)`:'translateY(130%)';
  setTimeout(()=>{flying=false;if(duo)vote(f.id,s==='no'?0:1);else put(f.id,{s,t:Date.now(),...(s==='no'?{n:1}:{}),...x2});draw()},matchMedia('(prefers-reduced-motion:reduce)').matches?0:230)}
// podržení prstu ukáže celý plakát bez rozhraní, puštění ho zase schová
let peeking=false;const peekImg=$('peek').firstChild;
function peek(){if(!peekImg.getAttribute('src')||$('more'))return false;peeking=true;buzz(15);document.body.classList.add('peek');return true}
function unpeek(){if(peeking){peeking=false;document.body.classList.remove('peek')}}
addEventListener('blur',e=>{if(e.target===window)unpeek()});document.addEventListener('visibilitychange',unpeek);
// gesta na kartě: do 12 px je to klepnutí nebo podržení, teprve pak se karta začne hýbat
const SLOP=12,HOLD=330;
function drag(c){let p=null,t0=0,timer=0,mv=false,sx=0,sy=0,x=0,y=0,tr=[];
  const back=()=>{c.style.transition='transform .2s';c.style.transform='';tint(c,0,0)};
  c.oncontextmenu=e=>e.preventDefault();
  c.onpointerdown=e=>{if(p!==null||flying||!e.isPrimary||e.button)return;p=e.pointerId;sx=e.clientX;sy=e.clientY;x=y=0;mv=false;t0=e.timeStamp;tr=[[t0,0,0]];
    try{c.setPointerCapture(p)}catch{}c.style.transition='none';clearTimeout(timer);timer=setTimeout(()=>{if(p!==null&&!mv)peek()},HOLD)};
  c.onpointermove=e=>{if(e.pointerId!==p||peeking)return;let dx=e.clientX-sx,dy=e.clientY-sy;
    if(!mv){const d=Math.hypot(dx,dy);if(d<SLOP)return;mv=true;clearTimeout(timer);sx+=dx/d*SLOP;sy+=dy/d*SLOP;dx=e.clientX-sx;dy=e.clientY-sy} // bez poskočení
    x=dx;y=dy;tr.push([e.timeStamp,x,y]);if(tr.length>8)tr.shift();c.style.transform=`translate(${x}px,${y}px) rotate(${x/18}deg)`;tint(c,x,y)};
  const end=e=>{if(e.pointerId!==p)return;p=null;clearTimeout(timer);if(peeking){unpeek();back();return}
    if(e.type!=='pointerup')return back();
    if(!mv){c.style.transform='';if(e.timeStamp-t0<HOLD+120)more();return}
    // stačí i krátké rychlé švihnutí
    const f=tr.find(q=>e.timeStamp-q[0]<160),dt=f?Math.max(16,e.timeStamp-f[0]):1,vx=f?(x-f[1])/dt:0,vy=f?(y-f[2])/dt:0,ax=Math.abs(x),ay=Math.abs(y);
    const far=(d,v,lim)=>Math.abs(d)>lim||Math.abs(d)>32&&Math.abs(v)>.3&&Math.sign(v)===Math.sign(d);
    if(ay>ax){if(y<0&&far(y,vy,90)){back();return more()}if(y>0&&!duo&&far(y,vy,90))return decide('seen')}
    else if(far(x,vx,80))return decide(x>0?'want':'no');
    back()};
  c.onpointerup=c.onpointercancel=c.onlostpointercapture=end}
// společné kousky pro informace o filmu
const row=(k,v)=>v?`<dt>${k}</dt><dd>${esc(v)}</dd>`:'';
const chips=(f,x)=>`<p class="cp">${[x?.runtime?x.runtime+' min':'',f.y||'',f.g==='x'?'':G[f.g]].filter(Boolean).map(t=>`<span>${esc(t)}</span>`).join('')}</p>`;
// ČSFD a IMDb nedovolují jejich hodnocení přebírat, proto vedou odkazy rovnou na stránku filmu
const rates=(f,x)=>{const v=x?.vote_count?+x.vote_average:Z?.[f.id]?.v||0,L=(u,n)=>`<a href="${u}" target="_blank" rel="noopener"><b>${n}</b><span>hodnocení ↗</span></a>`;
  return`<div class="rt"><div><b>${v?v.toLocaleString('cs',{minimumFractionDigits:1,maximumFractionDigits:1}):'–'}</b><span>TMDB</span></div>${L(/^\d+$/.test(x?.csfd)?'https://www.csfd.cz/film/'+x.csfd+'/':csfd(f),'ČSFD')}${L(/^tt\d+$/.test(x?.imdb)?'https://www.imdb.com/title/'+x.imdb+'/':'https://www.imdb.com/find/?s=tt&q='+encodeURIComponent((f.o||f.t)+' '+(f.y||'')),'IMDb')}</div>`};
const facts=(f,x)=>{const c=(x?.credits?.cast||[]).slice(0,8).map(p=>p.name+(ch=>ch?' ('+ch+')':'')(String(p.character||'').replace(/\((voice|uncredited|singing voice|archive footage)[^)]*\)/gi,'').replace(/\s*\/\s*$/,'').trim())).join(', '),o=x?x.original_title:f.o;return row('Originální název',o!==f.t?o:'')+row('Režie',f.r)+row(f.g==='n'?'Hlasy v originále':'Hrají',c||f.cast)+row('Země',(x?.production_countries||[]).map(c=>c.name).join(', '))};
const fill=(f,m)=>details(f).then(x=>{if(!x||!m.isConnected||!m.querySelector('#ov'))return;m.querySelector('#ov').textContent=x.overview||'';m.querySelector('.cp').outerHTML=chips(f,x);m.querySelector('.rt').outerHTML=rates(f,x);m.querySelector('dl').innerHTML=facts(f,x)}).catch(()=>{});
function closeMore(){$('more')?.remove();}
function more(){if(!cur||flying||$('more'))return;const f=cur,m=document.createElement('section');m.id='more';m.style=vars(f.g);m.setAttribute('aria-label','Informace o filmu');
  m.innerHTML=`<button id="grab"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 9 7 7 7-7"/></svg>Zpět na kartu</button><div><div class="hr" style="${Z?.[f.id]?.p?`background-image:url(${pic(Z[f.id].p,'w780')})`:'background:linear-gradient(var(--c1),var(--c4))'}"></div><h2>${esc(f.t)}</h2>${chips(f)}${rates(f)}<p class="h">${esc(f.h)}</p><p id="ov"></p><dl>${facts(f)}</dl></div><div class="fo">${duo?'':'<button class="b" id="fv"><small>Viděl jsem</small>♥ Oblíbený</button><button class="b" id="ag"><small>Viděl jsem</small>↻ Chci znova</button>'}</div>`;
  $('stack').append(m);$('grab').onclick=closeMore;if(!duo){$('fv').onclick=()=>decide('seen',{fav:1});$('ag').onclick=()=>decide('seen',{again:1})}
  fill(f,m);
  let y=null;const g=$('grab');g.onpointerdown=e=>{y=e.clientY;g.setPointerCapture(e.pointerId)};g.onpointermove=e=>{if(y!==null)m.style.transform=`translateY(${Math.max(0,e.clientY-y)}px)`};g.onpointerup=g.onpointercancel=e=>{if(y===null)return;const d=e.clientY-y;y=null;m.style.transform='';if(d>60)closeMore()}}
function undo(){if(flying)return;if(duo){const id=duo.hist.pop();if(id){vote(id,null);draw(by.get(id))}return}if(!hist.length)return;const id=hist.pop();put(id,null);draw(by.get(id))}
$('br').onclick=()=>decide('want');$('bl').onclick=()=>decide('no');$('bs').onclick=()=>decide('seen');$('bf').onclick=()=>decide('seen',{fav:1});$('tw').onclick=$('home').onclick=()=>{closeMore();if(view!=='swipe')history.back()};$('undo').onclick=undo;
function clear(){if(flying)return;$('fg').value=$('fd').value='';saveUi();draw(cur)}$('chip').onclick=clear;
$('fg').onchange=$('fd').onchange=()=>{saveUi();draw()};
addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')||view!=='swipe'||/INPUT|SELECT/.test(e.target.tagName))return;const k={ArrowRight:'want',ArrowLeft:'no'}[e.key];if(e.key==='ArrowUp'){e.preventDefault();more()}else if(e.key==='ArrowDown'&&!$('more')&&!duo){e.preventDefault();if(!e.repeat)decide('seen')}else if(e.key==='ArrowDown'||e.key==='Escape')closeMore();else if(k){e.preventDefault();if(!e.repeat)decide(k)}else if(e.key==='Backspace'){e.preventDefault();undo()}});

// ---- seznamy
function saveUi(){SS('ui',{tab,g:$('fg').value,d:$('fd').value})}
function list(){
  $('ul').className='grid';$('stat').hidden=view!=='stat';amb(null);$('lw').hidden=view==='stat';if(view==='stat')return stats();
  const seen=view==='seen',q=norm($('q').value.trim());
  const all=Object.keys(S).filter(i=>S[i].s===view).map(film).filter(Boolean);
  const nf=all.filter(f=>S[f.id].fav).length,na=all.filter(f=>S[f.id].again).length;if(!seen)flt='';$('flt').hidden=!seen||!all.length;
  $('flt').innerHTML=[['','Vše'],['fav','♥ Oblíbené '+nf],['again','↻ Chci znova '+na]].map(([k,t])=>`<button data-k="${k}" aria-pressed="${flt===k}">${t}</button>`).join('');
  const L=all.filter(f=>(!flt||S[f.id][flt])&&(!q||norm(f.t+' '+f.o+' '+f.r).includes(q))).sort((a,b)=>S[b.id].t-S[a.id].t);
  $('next').hidden=L.length<=max;const M=L.slice(0,max);
  $('ul').innerHTML=M.map(f=>{const n=esc(f.t);const v=S[f.id];return`<li data-id="${esc(f.id)}"><button aria-label="${n}${f.y?' ('+f.y+')':''}, podrobnosti"><span class="sw" style="${vars(f.g)}">${Z?.[f.id]?.p?`<img loading="lazy" alt="" src="${pic(Z[f.id].p,'w185')}">`:art(f)}</span>${v.fav||v.again?`<span class="bd">${v.fav?'♥':''}${v.again?'↻':''}</span>`:''}<b>${n}</b></button></li>`}).join('');
  thumbs(M.filter(f=>!Z?.[f.id]?.p));
  $('none').textContent=L.length?'':flt&&!q?'Tady zatím nic není. Označ film tlačítkem u něj ve výběru Vše.':q?'Nic takového v tomhle seznamu není.':seen?'Zatím nic. Stáhni dolů film, který jsi viděl.':view==='want'?'Zatím nic. Swipni doprava film, který chceš vidět.':'Zatím nic. Swipni doleva film, který vidět nechceš.';
  const od=view==='no'?Object.keys(S).filter(i=>S[i].s==='no'&&!S[i].n):[];$('old').hidden=!od.length;
  if(od.length){$('old').innerHTML=`<p>${od.length} z nich máš z dřívějška jen jako Neviděl. Chceš u nich znovu rozhodnout, jestli je chceš vidět?</p><button class="b">Roztřídit znovu</button>`;$('old').lastElementChild.onclick=()=>{for(const i of od)delete S[i];hist=hist.filter(h=>S[h]);keep();counts();history.back()}}
  $('rnd').hidden=seen?!(flt&&L.length):view!=='want'||!all.length}
let run=0,max=100,flt='';
$('flt').onclick=e=>{const b=e.target.closest('button');if(b){flt=b.dataset.k;max=100;$('pick').hidden=true;list();$('flt').querySelector(`[data-k="${flt}"]`).focus()}};
async function thumbs(L){const me=++run,E=new Map([...$('ul').children].map(li=>[li.dataset.id,li.querySelector('.sw')])),Q=[...L];
  await Promise.all([1,2,3,4].map(async()=>{while(Q.length&&me===run){const f=Q.shift();await poster(E.get(f.id),f,'w185')}}))}
function mark(id,a){const v=S[id]||{};
  if(a==='del'){hist=hist.filter(h=>h!==id);put(id,null)}else if(a==='fav'||a==='again'){const o={...v};if(o[a])delete o[a];else o[a]=1;put(id,o)}
  else if(v.s!==a)put(id,{t:Date.now(),...(v.c?{c:v.c}:{}),s:a,...(a==='no'?{n:1}:{})});
  if(!duo&&S[id])hist=hist.filter(h=>h!==id);if(view!=='swipe')list();else if(!flying)draw(cur)}
$('ul').onclick=e=>{const b=e.target.closest('button');if(b)itemOpen(b.closest('li').dataset.id)};
function itemOpen(id){const f=film(id),E=$('item');if(!f)return;const p=Z?.[id]?.p;
  E.innerHTML=`<div class="it"><span class="po" style="${vars(f.g)}">${p?`<img alt="" src="${pic(p,'w342')}">`:art(f)}</span><div><h2 id="ih" tabindex="-1" autofocus>${esc(f.t)}</h2>${chips(f)}</div></div>${rates(f)}<div class="g" id="ia"></div><p id="ov">${esc(f.h)}</p><dl>${facts(f)}</dl><div class="g"><button class="b gh" data-a="del"${S[id]?'':' hidden'}>Odebrat</button><button class="b" id="ix">Zavřít</button></div>`;
  const acts=()=>{const v=S[id]||{},B=(a,on,t)=>`<button class="b tg" data-a="${a}" aria-pressed="${!!on}">${t}</button>`;$('ia').innerHTML=B('no',v.s==='no','Nechci vidět')+B('seen',v.s==='seen','Viděl jsem')+B('want',v.s==='want','Chci vidět')+(v.s==='seen'?B('fav',v.fav,'♥ Oblíbený')+B('again',v.again,'↻ Chci znova'):'')};acts();
  E.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;mark(id,a);buzz(10);if(a==='del')E.close();else{acts();$('ia').querySelector(`[data-a="${a}"]`).focus()}};
  $('ix').onclick=()=>E.close();fill(f,E);E.showModal();E.scrollTop=0}
// hledání v celé nabídce, i mezi filmy, na které při swipování ještě nedošlo
const plain=s=>norm(s).replace(/[^a-z0-9]+/g,' ').trim();let idx=null;
const TAG={seen:'Viděl',want:'Chci',no:'Nechci'};
function findDraw(){const raw=$('fq').value.trim(),q=plain(raw),W=q.split(' ').filter(Boolean);idx??=F.map(f=>({f,t:plain(f.t),o:plain(f.o),a:' '+plain(f.t+' '+f.o+' '+f.r+' '+f.y)}));
  const own=Object.keys(S).filter(i=>S[i].c).map(film).filter(Boolean).map(f=>({f,t:plain(f.t),o:'',a:' '+plain(f.t+' '+f.y)}));
  const sc=e=>e.t===q||e.o===q?0:e.t.startsWith(q)||e.o.startsWith(q)?1:(' '+e.t+' '+e.o).includes(' '+q)?2:3;
  const L=q.length<2?[]:[...idx,...own].filter(e=>W.every(w=>e.a.includes(' '+w))||q.length>3&&e.a.includes(q)).map(e=>[sc(e),e.f]).sort((a,b)=>a[0]-b[0]||(Z?.[b[1].id]?.v||0)-(Z?.[a[1].id]?.v||0)).map(x=>x[1]);
  $('fn').textContent=q.length<2?'Hledá se ve všech '+F.length+' filmech. Stačí kus názvu, i bez háčků.':L.length?'':'V nabídce ho nemám.';
  $('fl').innerHTML=L.slice(0,40).map(f=>{const v=S[f.id],n=esc(f.t),p=Z?.[f.id]?.p;return`<li data-id="${esc(f.id)}"><button class="fo2" aria-label="${n}${f.y?' ('+f.y+')':''}, podrobnosti"><span class="sw" style="${vars(f.g)}">${p?`<img loading="lazy" alt="" src="${pic(p,'w92')}">`:art(f)}</span><span><strong>${n}</strong><small>${[f.y,f.o&&f.o!==f.t?esc(f.o):''].filter(Boolean).join(' · ')}</small>${v?`<em class="tg-${v.s}">${TAG[v.s]}${v.fav?' ♥':''}</em>`:''}</span></button>${v?.s==='seen'?'':`<button class="b sn" data-s="seen" aria-label="Viděl jsem: ${n}">Viděl jsem</button>`}</li>`}).join('');
  $('fa').innerHTML=q.length>1&&!L.some(f=>plain(f.t)===q||plain(f.o)===q)?`<p>Není to ono? Přidej si <strong>${esc(raw.slice(0,120))}</strong> jako vlastní film:</p><div class="g"><button class="b gh" data-add="seen">Viděl jsem</button><button class="b gh" data-add="want">Chci vidět</button></div>`:''}
$('fb').onclick=()=>{$('fq').value='';findDraw();$('find').showModal();$('find').scrollTop=0;$('fq').focus()};$('fx').onclick=()=>$('find').close();$('fq').oninput=findDraw;$('fq').onkeydown=e=>{if(e.key==='Enter')$('fq').blur()};
$('fl').onclick=e=>{const b=e.target.closest('button');if(!b)return;const id=b.closest('li').dataset.id;if(b.dataset.s){mark(id,'seen');buzz(12);findDraw()}else itemOpen(id)};
$('fa').onclick=e=>{const s=e.target.closest('[data-add]')?.dataset.add;if(!s)return;const t=$('fq').value.trim().slice(0,120);put(('vlastni-'+(slug(t)||Date.now())).slice(0,180),{s,t:Date.now(),c:{t,y:''}});buzz(12);if(view!=='swipe')list();findDraw()};
$('item').addEventListener('close',()=>{if($('find').open)findDraw()});
$('q').oninput=()=>{max=100;list()};$('next').onclick=()=>{max+=100;list()};
$('rnd').onclick=()=>{let L=Object.keys(S).filter(i=>flt?S[i][flt]:S[i].s==='want');const last=$('pick').dataset.id;if(L.length>1)L=L.filter(i=>i!==last);const f=film(L[Math.floor(Math.random()*L.length)]);if(!f)return;
  $('pick').dataset.id=f.id;$('pick').style=vars(f.g);$('pick').hidden=false;$('pick').innerHTML=`<h2>${esc(f.t)}</h2><p>${[f.y,f.r&&'režie '+esc(f.r)].filter(Boolean).join(', ')}</p><p>${esc(f.h)}</p>`;$('rnd').textContent='Vyber jiný'};
$('add').onsubmit=e=>{e.preventDefault();const t=$('at').value.trim(),y=$('ay').value.replace(/\D/g,'');if(!t)return $('at').focus();
  const n=norm(t),k=F.find(f=>(norm(f.t)===n||norm(f.o)===n)&&(!y||f.y==y)),id=k?k.id:('vlastni-'+(slug(t)||Date.now())+(y?'-'+y:'')).slice(0,180),v={s:view==='stat'?'seen':view,t:Date.now(),...(view==='no'?{n:1}:{})};
  if(!k)v.c={t,y};put(id,v);$('add').reset();$('q').value='';list()};
function show(v){view=v;max=100;if(v!=='swipe')tab=v;$('swipe').hidden=v!=='swipe';$('list').hidden=v==='swipe';$('pick').hidden=true;$('rnd').textContent='Vyber mi film na večer';
  $('pb').setAttribute('aria-pressed',v!=='swipe');$('tw').setAttribute('aria-pressed',v==='swipe');
  document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));saveUi();v==='swipe'?draw(cur):list()}
document.querySelector('nav').onclick=e=>{const b=e.target.closest('button');if(b){$('q').value='';show(b.dataset.v)}};
// profil je v historii prohlížeče, takže ho zavře i tlačítko Zpět na telefonu
$('pb').onclick=()=>{if(flying)return;if(view!=='swipe')return history.back();history.pushState({p:1},'');$('q').value='';show(tab);scrollTo(0,0)};
addEventListener('popstate',e=>show(e.state?.p?tab:'swipe'));if(history.state?.p)view=tab;

// ---- film dne: jeden na den podle vkusu; den = {d, id, old:[id], ok, seenIt, ask}; ok: 0 nabídka, 1 dnes na něj kouká, 2 dokoukáno
let den=LS('den')||{old:[]};
const dnes=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
// co má kdo rád: žánry a režiséři podle toho, co je oblíbené, chtěné, viděné a odmítnuté
function taste(){const g={},r={};for(const[i,v]of Object.entries(S)){const f=by.get(i);if(!f||v.s==='no'&&!v.n)continue;
    const w=v.s==='no'?-1.2:v.s==='want'?1.2:.4+(v.fav?2.6:0)+(v.again?1.4:0),a=g[f.g]??=[0,0];a[0]+=w;a[1]++;
    for(const n of f.r.split(', ')){const b=r[n]??={w:0,f:''};b.w+=w;if(v.fav)b.f=f.t}}
  return{g:k=>g[k]?Math.max(-1.2,Math.min(1.5,g[k][0]/(g[k][1]+5))):0,r}}
function tip(){const T=taste(),day=dnes(),old=new Set(den.old),n=den.old.length;let best=null,bs=-99;
  const last=den.old.slice(-3).map(i=>by.get(i)?.g); // ať se žánry střídají
 
  for(const f of F){const v=S[f.id];if(skipD(f)||old.has(f.id))continue;const q=Z?.[f.id]?.v||0;
    const p=(q?(q-6.6)*1.1:-1)+T.g(f.g)*1.7+Math.max(-1,Math.min(1.3,...f.r.split(', ').map(x=>(T.r[x]?.w||0)*.35)))+(v?.s==='want'?1.5:0)+(v?.again?.5:0)-last.filter(g=>g===f.g).length*.9+hash(day+n+f.id)/4294967296*2;
    if(p>bs){bs=p;best=f}}
  return best}
function why(f){const v=S[f.id],T=taste(),q=Z?.[f.id]?.v||0,d=f.r.split(', ').find(n=>T.r[n]?.f),W=[];
  if(v?.s==='want')W.push('Máš ho v seznamu Chci vidět.');if(v?.again)W.push('Chceš ho vidět znova.');
  if(d)W.push(`Natočil ho ${d} jako tvůj oblíbený ${T.r[d].f}.`);
  if(T.g(f.g)>.45)W.push(`Sedí k tomu, co sleduješ: ${G[f.g].toLowerCase()}.`);
  if(q>=7.5)W.push(`Diváci na TMDB mu dali ${q.toLocaleString('cs')} z 10.`);
  return W.slice(0,2).join(' ')||(all().length<15?'Čím víc filmů roztřídíš, tím líp ti výběr sedne.':'Něco jiného, než obvykle vybíráš.')}
function dayNew(){const f=tip();den.id=f?.id||'';if(f)den.old=[...den.old,f.id].slice(-60);den.ok=0;SS('den',den)}
function dayCheck(){const t=dnes();if(den.d!==t){den={d:t,old:den.old||[],ask:den.ok===1&&den.id&&S[den.id]?.s!=='seen'?den.id:''};dayNew()}else if(den.id&&(!by.has(den.id)||!den.ok&&skipD(by.get(den.id))))dayNew(); // mezitím zařazený jinde
  else if(den.ok===1&&S[den.id]?.s==='seen'&&!S[den.id].again)den.ok=2;
  $('dd').hidden=!den.id||!!den.seenIt}
function dayOpen(){dayCheck();den.seenIt=1;SS('den',den);$('dd').hidden=true;dayDraw();if(!$('day').open)$('day').showModal();$('day').scrollTop=0}
function dayDraw(){const E=$('day'),f=by.get(den.id),A=by.get(den.ask),p=f&&Z?.[f.id]?.p,head=`<div class="ph"><h2 id="yh" tabindex="-1" autofocus>${['Film dne','Dnes koukáš na','Dokoukáno'][den.ok||0]}</h2><button class="b gh" id="yx">Zavřít</button></div>`;
  const ask=A?`<div class="ask"><p>Koukal ses na <strong>${esc(A.t)}</strong>?</p><div class="g"><button class="b" data-y="aseen">Viděl jsem</button><button class="b gh" data-y="ano">Ještě ne</button></div></div>`:'';
  E.innerHTML=head+ask+(f?`${p?`<i class="dbg" style="background-image:url(${pic(p,'w92')})"></i>`:''}<span class="po dp" style="${vars(f.g)}">${p?`<img alt="" src="${pic(p,'w500')}">`:art(f)}</span><h3>${esc(f.t)}</h3>${chips(f)}${rates(f)}<p class="wy">${den.ok===2?'Mám ho mezi viděnými. Jak se ti líbil?':den.ok?'Tak si to užij! Až dokoukáš, vrať se sem a označ ho.':esc(why(f))}</p>
<div class="g sm">${den.ok===2?[['fav','♥ Oblíbený'],['again','↻ Chci znova']].map(([k,t])=>`<button class="b tg" data-a="${k}" data-y="${k}" aria-pressed="${!!S[f.id]?.[k]}">${t}</button>`).join(''):den.ok?'<button class="b gh" data-y="seen">Už jsem dokoukal</button><button class="b gh" data-y="undo">Změnit výběr</button>':'<button class="b gh" data-y="seen">Viděl jsem</button><button class="b gh" data-y="no">Nechci vidět</button>'}</div><p id="ov">${esc(f.h)}</p><dl>${facts(f)}</dl><div class="ft">${den.ok===2?'<button class="b go" data-y="next">Vybrat další film</button>':den.ok?'<button class="b go" data-y="close">Hotovo</button>':'<button class="b go" data-y="ok">Dnes koukám na tohle</button><button class="b gh" data-y="next">Jiný</button>'}</div>`:'<p>Už nemám z čeho vybírat. Označ si nějaké filmy jako Chci vidět nebo Chci znova.</p>');
  E.classList.toggle('po2',!!den.ok);
  $('yx').onclick=()=>E.close();if(f)fill(f,E);
  E.onclick=e=>{const a=e.target.closest('[data-y]')?.dataset.y;if(!a)return;buzz(12);
    const set=(i,o)=>{const v=S[i];put(i,{...(v?.c?{c:v.c}:{}),...(o.s==='seen'&&v?.fav?{fav:1}:{}),t:Date.now(),...o});if(!duo){hist=hist.filter(h=>h!==i);if(view==='swipe')draw(cur)}if(view!=='swipe')list()};
    if(a==='aseen'){set(den.ask,{s:'seen'});den.ask=''}else if(a==='ano')den.ask='';
    else if(a==='ok'){den.ok=1;if(S[f.id]?.s!=='seen'&&S[f.id]?.s!=='want')set(f.id,{s:'want'})}
    else if(a==='undo')den.ok=0;else if(a==='next')dayNew();
    else if(a==='close')return E.close();
    else if(a==='fav'||a==='again'){const o={...S[f.id]};if(o[a])delete o[a];else o[a]=1;put(f.id,o);if(view!=='swipe')list();dayDraw();E.querySelector(`[data-y=${a}]`).focus();return}
    else if(a==='seen'){const w=den.ok;set(f.id,{s:'seen'});if(w)den.ok=2;else dayNew()}else{set(f.id,{s:'no',n:1});dayNew()}
    SS('den',den);dayDraw();E.scrollTop=0;$('yh').focus()}}
$('db').onclick=dayOpen;document.addEventListener('visibilitychange',()=>{if(!document.hidden)dayCheck()});

// ---- vybírání ve dvou: hlasy se předávají přes veřejné zprostředkovatele MQTT (stačí, když funguje jeden)
// duo: {code, host, me, deck:[id], mine:{id:1|0}, their:{id:1|0}, skip:[id], hist:[id], shown:[id], mate, seq, t}
const MQ=window.MQ||[['broker.hivemq.com',8884,'/mqtt',true],['test.mosquitto.org',8081,'/mqtt',true]];
const ABC='ABCDEFGHJKMNPQRSTUVWXYZ23456789',rnd=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),x=>ABC[x%ABC.length]).join('');
const okCode=s=>{s=String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');return s.length===5&&[...s].every(x=>ABC.includes(x))?s:''};
let links=[],live=false,heard=0,beat=0,note2='',gen=0,joined=false,talk=0;
const duoSave=()=>{if(duo){duo.t=Date.now();SS('duo',duo)}else try{localStorage.removeItem('filmy.duo')}catch{}};
const matches=()=>duo?duo.deck.filter(i=>duo.mine[i]===1&&duo.their[i]===1):[];
function duoList(){const sk=new Set(duo.skip),L=duo.deck.filter(i=>!(i in duo.mine)&&!sk.has(i)).map(i=>by.get(i));
  // na každý druhý tah přednostně film, který už druhý chce, ať se shody najdou rychleji
  if(Object.keys(duo.mine).length%2){const i=L.findIndex(f=>duo.their[f.id]===1);if(i>0)L.unshift(L.splice(i,1)[0])}return L}
function vote(id,v){if(v===null)delete duo.mine[id];else duo.mine[id]=v;duoSave();tell();duoUi();check()}
function check(){if(!duo)return;const M=$('match'),n=matches().find(i=>!duo.shown.includes(i));if(!n||M.open||$('duel').open)return;
  duo.shown.push(n);duoSave();const f=by.get(n),p=Z?.[n]?.p;
  M.innerHTML=`<h2 id="mh" tabindex="-1" autofocus>Shoda!</h2>${p?`<img alt="" src="${pic(p,'w342')}">`:`<span class="sw" style="${vars(f.g)}">${art(f)}</span>`}<strong>${esc(f.t)} (${f.y})</strong><p>${matches().length>=4&&!playing()?`Shod už je ${matches().length}, můžete z nich vybrat v turnaji.`:'Tenhle film chcete vidět oba.'}</p><div class="g"><button class="b" id="mg">Swipovat dál</button>${matches().length>=4&&!playing()?'<button class="b" id="mt">Spustit turnaj</button>':''}<button class="b gh" id="ms">Zobrazit shody</button></div>`;
  $('mg').onclick=()=>M.close();if($('mt'))$('mt').onclick=()=>{M.close();startT()};$('ms').onclick=()=>{M.close();duoOpen()};if($('duo').open)$('duo').close();buzz([30,60,60]);M.showModal()}
$('match').onclose=()=>setTimeout(check,250);
function duoUi(){const b=$('duob'),n=matches().length;b.hidden=!duo;$('tb').setAttribute('aria-pressed',!!duo);if(!duo)return;
  b.className=live?'':'off';b.textContent=(live?'Propojeno':note2||'Čekám na druhého')+(duo.T?(playing()?' · turnaj běží':' · vítěz vybrán'):' · shody: '+n);
  const s=$('ds');if(s){s.textContent=live?'Jste propojení, můžete swipovat.':note2||(!links.some(l=>l.on)?'Připojuji se…':'Čekám, až se druhý připojí.');$('dn').textContent=n?'Shody: '+n:'Zatím žádná shoda';
    const t=$('tr');t.hidden=!duo.T&&(n<2||!!duo.over);t.textContent=duo.T?(playing()?'Pokračovat v turnaji':'Zobrazit vítěze'):'Spustit turnaj ze shod';t.onclick=()=>{$('duo').close();duo.T?duelOpen():startT()};
    $('dl2').innerHTML=matches().map(i=>{const f=by.get(i);return`<li><span class="sw" style="${vars(f.g)}">${Z?.[i]?.p?`<img loading="lazy" alt="" src="${pic(Z[i].p,'w92')}">`:art(f)}</span><div><strong><a href="${csfd(f)}" target="_blank" rel="noopener">${esc(f.t)}</a></strong><small>${f.y} · ${G[f.g]}</small></div></li>`}).join('')}}
// turnaj: jeden pošle losování (t), každý svoje volby (xh/xg), pavouka si oba telefony spočítají stejně
// duo.T = {id, list:[id], own, mine:{souboj:0|1}, their:{}, joker, tj, seen}
const hash=s=>{let n=2166136261;for(const c of s)n=Math.imul(n^c.charCodeAt(0),16777619);return(n^n>>>15)>>>0};
function bracket(T){let cur=T.list,k=0;const rounds=[];
  while(cur.length>1){const D=[],next=cur.length%2?[cur[cur.length-1]]:[];
    for(let i=0;i+1<cur.length;i+=2){const d={k:k++,a:cur[i],b:cur[i+1]},m=T.mine[d.k],o=T.their[d.k];
      if(m!==undefined&&o!==undefined){let w=m;const mj=T.joker===d.k,oj=T.tj===d.k;if(m===o)d.why='Shodli jste se';else if(mj&&!oj)d.why='Rozhodl tvůj žolík';else if(oj&&!mj){w=o;d.why='Rozhodl žolík druhého'}else{w=hash(T.id+':'+d.k)%2;d.why=mj?'Žolík proti žolíku, rozhodl los':'Neshoda, rozhodl los'}
        d.w=w?d.b:d.a;next.push(d.w)}
      D.push(d)}
    rounds.push(D);if(D.some(d=>!d.w))return{rounds,champ:null};cur=next}
  return{rounds,champ:cur[0]}}
const playing=()=>!!duo?.T&&!bracket(duo.T).champ;
function startT(){const M=matches();if(M.length<2)return;const L=M.map(i=>[Math.random(),i]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]).slice(0,16);
  duo.T={id:Math.max(Date.now(),(duo.T?.id||0)+1),list:L,own:1,mine:{},their:{},joker:-1,tj:-1,seen:0};duoSave();tellT();duoUi();duelOpen()}
function tellT(){const T=duo?.T;if(!T||!joined)return;if(T.own)send('t',{me:duo.me,g:!duo.host,id:T.id,list:T.list},true);
  T.n=Math.max(Date.now(),(T.n||0)+1);send(duo.host?'xh':'xg',{me:duo.me,id:T.id,n:T.n,p:T.mine,j:T.joker},true)}
function hearT(t,d){if(t==='t'){if(!Number.isFinite(d.id)||d.id<=(duo.T?.id||0)||!Array.isArray(d.list)||d.list.length<2||d.list.length>16||!d.list.every(i=>by.has(i))||new Set(d.list).size!==d.list.length)return;
    duo.T={id:d.id,list:d.list,mine:{},their:{},joker:-1,tj:-1,seen:0};if(duo.X?.id===d.id)applyX(duo.X);duoSave();tellT();duoUi();for(const i of['duo','match','set'])if($(i).open)$(i).close();closeMore();duelOpen();return}
  if(!duo.T||d.id!==duo.T.id){if(!duo.T||d.id>duo.T.id)duo.X={id:d.id,n:d.n,p:d.p,j:d.j};return}
  if(applyX(d)){duoSave();duoUi();if($('duel').open)duelDraw()}}
function applyX(d){const T=duo.T;if(!d.p||typeof d.p!=='object'||d.n<=(T.tn||0))return false;T.tn=+d.n||0;T.their={};for(const k in d.p)if(/^\d{1,2}$/.test(k)&&(d.p[k]===0||d.p[k]===1))T.their[k]=d.p[k];T.tj=Number.isInteger(d.j)?d.j:-1;return true}
function duelOpen(){if(!duo?.T)return;duelDraw();if(!$('duel').open)$('duel').showModal()}
$('duel').onclose=()=>{armed=false;setTimeout(check,250)};let armed=false;
const po=(i,c='')=>{const f=by.get(i),p=Z?.[i]?.p;return`<span class="po ${c}" style="${vars(f.g)}">${p?`<img alt="" src="${pic(p,c?'w342':'w185')}">`:art(f)}</span>`};
function duelDraw(){const T=duo?.T,E=$('duel');if(!T)return E.open&&E.close();const{rounds:B,champ}=bracket(T),name=i=>esc(by.get(i).t),top=t=>`<div class="ph"><h2 id="th" tabindex="-1" autofocus>${t}</h2><button class="b gh" id="tx">Zavřít</button></div>`;
  const lab=n=>B[n].length===1&&T.list.length-B.slice(0,n).reduce((a,r)=>a+r.length,0)===2?'Finále':`${n+1}. kolo`,sum=R=>`<ul>${R.map(d=>`<li>${po(d.w)}<div><strong>${name(d.w)}</strong><small>porazil ${name(d.w===d.a?d.b:d.a)}<br>${d.why}</small></div></li>`).join('')}</ul>`;
  const done=r=>r.every(d=>d.w),last=B.length-1;E.classList.remove('fin');
  // nejdřív výsledky kola, které ještě neviděl
  if(T.seen<B.length&&done(B[T.seen])&&!(champ&&T.seen===last)){E.innerHTML=top(lab(T.seen)+': výsledky')+sum(B[T.seen])+'<button class="b" id="tn" style="width:100%">Další kolo</button>';
    $('tn').onclick=()=>{const u=B[T.seen].find(d=>d.k===T.joker);if(u&&T.mine[u.k]===T.their[u.k])T.joker=-1;T.seen++;duoSave();tellT();duelDraw()}}
  else if(champ){const f=by.get(champ),z=B[last][0];E.classList.add('fin');E.innerHTML=`<h2 id="th" tabindex="-1" autofocus>Dnes večer</h2>${po(champ,'champ')}<strong>${name(champ)} (${f.y})</strong><p>Ve finále porazil ${name(z.w===z.a?z.b:z.a)}. ${z.why}.</p><div class="g"><button class="b" id="tx">Hotovo</button><a class="b" style="display:grid;place-items:center;text-decoration:none" href="${csfd(f)}" target="_blank" rel="noopener">Najít na ČSFD</a><button class="b gh" id="ta">Nový turnaj</button></div>`;
    $('ta').onclick=()=>startT();$('ta').hidden=!!duo.over}
  else{const R=B[last],i=R.findIndex(d=>!(d.k in T.mine)),d=R[i];
    if(d){E.innerHTML=top(lab(last))+`<p>${R.length>1?`Souboj ${i+1} z ${R.length}. `:''}Který chceš vidět víc?</p><div class="vs">${[d.a,d.b].map((x,n)=>`<button data-n="${n}">${po(x)}<span>${name(x)}</span></button>`).join('')}</div><button id="jk" aria-pressed="${armed}" ${T.joker>=0?'disabled':''}>${T.joker>=0?'Žolík už je použitý':armed?'Žolík platí pro tenhle souboj':'Použít žolíka: při neshodě vyhraje tvůj film'}</button>`;
      $('jk').onclick=()=>{armed=!armed;duelDraw();$('jk').focus()};
      E.querySelector('.vs').onclick=e=>{const b=e.target.closest('button');if(!b)return;T.mine[d.k]=+b.dataset.n;if(armed)T.joker=d.k;armed=false;duoSave();tellT();duoUi();duelDraw()}}
    else E.innerHTML=top(lab(last))+`<p>Vybráno. Čekám, až dohlasuje druhý.</p><ul>${R.map(d=>{const x=T.mine[d.k]?d.b:d.a;return`<li>${po(x)}<div><strong>${name(x)}</strong><small>proti ${name(x===d.a?d.b:d.a)}${T.joker===d.k?'<br>s žolíkem':''}</small></div></li>`}).join('')}</ul><small>Můžeš okno zavřít. Otevřeš ho znovu tlačítkem nad kartou.</small>`}
  if($('tx'))$('tx').onclick=()=>E.close()}
const link=()=>location.origin+location.pathname+'#spolu-'+duo.code;
function duoOpen(msg){const d=$('duo'),head=`<div class="ph"><h2 id="dh" tabindex="-1" autofocus>Film ve dvou</h2><button class="b gh" id="dx">Zavřít</button></div>`;
  if(duo){d.innerHTML=head+`${duo.host?`<p>Pošli druhému odkaz, nebo ať zadá tenhle kód:</p><div id="code">${duo.code}</div><div class="g"><button class="b" id="sh2">Poslat odkaz</button></div><hr>`:`<p>Místnost <strong>${duo.code}</strong></p>`}<p id="ds" role="status"></p><button class="b" id="tr" style="width:100%;margin-bottom:14px" hidden></button><strong id="dn"></strong><ul id="dl2"></ul><div class="g" style="margin-top:16px"><button class="b" id="go">Swipovat</button><button class="b gh" id="end">Ukončit</button></div><small>Nemusíte swipovat ve stejnou chvíli. Hlasy se předají, jakmile aplikaci otevře i ten druhý.</small>`;
    if(duo.host)$('sh2').onclick=async()=>{const u=link(),b=$('sh2');try{if(navigator.share)await navigator.share({title:'Nevím, na co koukat',text:'Pojď se mnou vybrat film',url:u});else{await navigator.clipboard.writeText(u);b.textContent='Odkaz zkopírován'}}catch(e){if(e.name!=='AbortError')b.textContent=u}};
    $('go').onclick=()=>{d.close();if(view!=='swipe')history.back()};$('end').onclick=()=>{duoEnd();d.close()};duoUi()}
  else{const g=$('fg').innerHTML,y=$('fd').innerHTML;
    d.innerHTML=head+`<p>Každý swipuje na svém telefonu stejné filmy. Když oba dáte <strong>Chci</strong>, je to shoda. Ze shod pak v turnaji vyberete jeden film na večer.</p><div class="filt"><label>Žánr<select id="d1">${g}</select></label><label>Roky<select id="d2">${y}</select></label></div><div class="g"><button class="b" id="mk">Založit místnost</button></div><hr><form id="jf"><input id="jc" placeholder="Kód" aria-label="Kód místnosti" maxlength="7" autocomplete="off"><button class="b">Připojit</button></form><p id="jm" role="status"></p><small>Vynechají se filmy, které už jeden z vás viděl nebo je vidět nechce. Ty s Chci znova zůstanou. Vaše seznamy se tímhle swipováním nemění. Hlasy jdou přes veřejný server bez jmen, jen pod kódem místnosti.</small>`;
    $('d1').value=$('fg').value;$('d2').value=$('fd').value;$('jm').textContent=msg||'';
    $('mk').onclick=()=>{const deck=order.filter(f=>!skipD(f)&&okF(f,$('d1').value,$('d2').value)).map(f=>f.id);const wa=deck.filter(i=>S[i]?.s==='want'),ot=deck.filter(i=>S[i]?.s!=='want');deck.length=0;while((wa.length||ot.length)&&deck.length<400){if(wa.length)deck.push(wa.shift());if(ot.length)deck.push(ot.shift())}if(deck.length<5){$('jm').textContent='V tomhle výběru zbývá málo filmů. Zkus jiný žánr nebo roky.';return}duoNew(rnd(5),true,deck);duoOpen()};
    $('jf').onsubmit=e=>{e.preventDefault();const k=okCode($('jc').value);if(!k){$('jm').textContent='Kód má 5 znaků.';return}duoNew(k,false,[]);duoOpen()}}
  $('dx').onclick=()=>d.close();if(!d.open)d.showModal()}
$('tb').onclick=()=>duoOpen();$('duob').onclick=()=>duoOpen();
function duoNew(code,host,deck){duoStop();duo={code,host,me:rnd(12),deck,mine:{},their:{},skip:[],hist:[],shown:[]};duoSave();duoUi();draw();connect()}
function duoEnd(msg,quiet){if(!quiet&&joined){send('p',{k:'bye',me:duo.me});for(const t of duo.host?['d','h','g','t','xh','xg']:['g','xg'])send(t,'',true)}
  const old=links;links=[];setTimeout(()=>old.forEach(shut),400);duoStop();duo=null;duoSave();duoUi();if($('duel').open)$('duel').close();if(view==='swipe')draw();if(msg)duoOpen(msg)}
const shut=l=>{l.dead=true;clearTimeout(l.w);try{l.c.disconnect()}catch{}};
function duoStop(){gen++;clearInterval(beat);clearTimeout(talk);live=joined=false;heard=0;note2='';links.forEach(shut);links=[]}
const lib=()=>window.Paho?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='paho-mqtt.min.js';s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.append(s)});
const room=()=>'videl-nevidel/v1/'+duo.code+'/';
function send(t,o,keep){const x=o===''?'':JSON.stringify(o);for(const l of links)if(l.on)try{const q=new Paho.Message(x);q.destinationName=room()+t;q.qos=0;q.retained=!!keep;l.c.send(q)}catch{}}
// celý stav v jednom řetězci: za každý film z balíčku . nic, 0 nechci, 1 chci, 2 už jsem viděl
function tell(){if(!duo||!joined||!duo.deck.length)return;duo.seq=Math.max(Date.now(),(duo.seq||0)+1);
  if(duo.host)send('d',{me:duo.me,deck:duo.deck},true);
  send(duo.host?'h':'g',{me:duo.me,n:duo.seq,s:(duo.raw||duo.deck).map(i=>i in duo.mine?duo.mine[i]:!by.has(i)||skipD(by.get(i))?2:'.').join('')},true)}
async function connect(){if(!duo)return;duoStop();const my=gen,ok=()=>duo&&my===gen;duoUi();
  try{await lib()}catch{if(ok()){note2='Jsi offline, zkouším dál';duoUi();setTimeout(()=>ok()&&connect(),5000)}return}if(!ok())return;
  let bad=0;
  links=MQ.map(([host,port,path,tls])=>{const l={on:false,dead:false};
    const go=()=>{if(l.dead||!ok())return;const c=l.c=new Paho.Client(host,port,path,'vn-'+rnd(14));
      const down=()=>{if(l.dead||!ok()||l.c!==c)return;l.on=false;bad++;if(!links.some(x=>x.on)){live=false;if(bad>=MQ.length)note2='Spojení se nedaří, zkouším dál';duoUi()}clearTimeout(l.w);l.w=setTimeout(go,4000)};
      c.onConnectionLost=down;c.onMessageArrived=q=>{if(!l.dead&&ok())hear(q)};
      c.connect({useSSL:tls,timeout:8,keepAliveInterval:30,cleanSession:true,mqttVersion:4,onFailure:down,onSuccess:()=>{if(l.dead||!ok()){try{c.disconnect()}catch{}return}
        l.on=true;note2='';c.subscribe(room()+'#',{qos:0,onSuccess:()=>{if(!ok()||l.dead)return;send('p',{k:'hi',me:duo.me,g:!duo.host});
          // host místnosti mluví hned; ten druhý nejdřív chvíli poslouchá, jestli už není obsazeno
          if(duo.host||joined){joined=true;tell();tellT()}else{clearTimeout(talk);talk=setTimeout(()=>{if(ok()){joined=true;tell();tellT();duoUi()}},2500)}}});duoUi()}})};
    l.go=go;return l});
  links.forEach(l=>l.go());
  beat=setInterval(()=>{if(!ok())return;if(joined)send('p',{k:'p',me:duo.me,g:!duo.host});if(live&&Date.now()-heard>24000){live=false;note2='Druhý má aplikaci zavřenou';duoUi()}},8000)}
function hear(q){let d;const t=q.destinationName.slice(room().length);try{d=JSON.parse(q.payloadString)}catch{return}
  if(!d||typeof d!=='object'||typeof d.me!=='string'||d.me===duo.me)return;const now=!q.retained;
  // druhý host ve stejné místnosti: kdo ještě nemluvil, odejde
  const guest=t==='g'||t==='xg'||(t==='p'||t==='t')&&d.g;
  if(!duo.host&&guest){if(now&&!joined&&d.k!=='hi')duoEnd('V téhle místnosti už dva jsou. Založte si vlastní.',true);else if(now&&joined)t==='g'?tell():d.k==='hi'&&send('p',{k:'p',me:duo.me,g:true});return}
  if(duo.host&&!guest)return;
  if(duo.host&&duo.mate&&duo.mate!==d.me&&live)return;
  if(t==='p'){if(d.k==='bye'){if(d.me!==duo.mate)return;live=false;heard=0;note2='Druhý skončil';if(playing()){delete duo.T;if($('duel').open)$('duel').close()}if(duo.host)delete duo.mate;else duo.over=1;duoSave();duoUi();return}
    if(d.k==='hi'){if(joined){send('p',{k:'p',me:duo.me,g:!duo.host});tell();tellT()}return}
    if(duo.mate===d.me)alive();return}
  if(t==='t'||t===(duo.host?'xg':'xh')){if(duo.mate&&duo.mate!==d.me)return;if(now&&duo.mate)alive();hearT(t,d);return}
  if(t==='d'&&!duo.host){duo.mate=d.me;if(!duo.deck.length&&Array.isArray(d.deck)){duo.raw=[...new Set(d.deck.filter(i=>typeof i==='string'))].slice(0,400);duo.deck=duo.raw.filter(i=>by.has(i));if(joined)tell();state()}if(now)alive();return}
  if(t===(duo.host?'g':'h')&&typeof d.s==='string'){if(duo.mate===d.me&&d.n<=(duo.last||0)){if(now)alive();return}
    duo.mate=d.me;duo.last=+d.n||0;duo.word=d.s.slice(0,400);if(now)alive();state()}}
function alive(){heard=Date.now();if(!live){live=true;note2='';duoUi()}}
function state(){const w=duo.word||'';duo.their={};const sk=[];(duo.raw||duo.deck).forEach((i,n)=>{if(!by.has(i))return;const x=w[n];if(x==='0'||x==='1')duo.their[i]=+x;if(x==='2'||skipD(by.get(i)))sk.push(i)});duo.skip=sk.filter(i=>!(i in duo.mine));
  duoSave();duoUi();if(view==='swipe'&&!flying&&!$('more')&&(!cur||duo.skip.includes(cur.id)||!duo.deck.includes(cur.id)))draw();check()}
// po návratu do aplikace spojení hned obnovit
document.addEventListener('visibilitychange',()=>{if(document.hidden||!duo||duo.over)return;if(!links.some(l=>l.on))connect();else{send('p',{k:'hi',me:duo.me,g:!duo.host});tell();tellT()}});
function duoLink(){const k=/^#spolu-(.+)$/.exec(location.hash);if(!k)return false;const code=okCode(k[1]);history.replaceState(null,'',location.pathname+location.search);view='swipe';
  if(!code){duoOpen('Odkaz není celý, zkus zadat kód.');return true}
  if(duo?.code===code){if(!live)connect();duoOpen()}else{duoNew(code,false,[]);show('swipe');duoOpen()}return true}
addEventListener('hashchange',duoLink);
function duoStart(){const o=LS('duo');if(o?.code&&Array.isArray(o.deck)&&Date.now()-o.t<432e5&&!o.over){duo={...o,deck:o.deck.filter(i=>by.has(i)),hist:o.hist.filter(i=>by.has(i))}}else duoSave();
  if(duoLink())return true;if(duo){duoUi();draw();connect();return true}return false}

// ---- nastavení a záloha
const D=$('set');
$('sb').onclick=()=>{$('im2').textContent='';ask(false);D.showModal()};for(const E of[D,$('duo'),$('item'),$('day'),$('find')])E.addEventListener('click',e=>{if(e.target!==E)return;const q=E.getBoundingClientRect();if(e.clientX<q.left||e.clientX>q.right||e.clientY<q.top||e.clientY>q.bottom)E.close()});$('cl').onclick=()=>D.close();
// odkaz pro nové lidi: čistá adresa bez místnosti a bez dalších údajů
{const u=/^https?:$/.test(location.protocol)?location.origin+location.pathname.replace(/index\.html$/,''):'https://vestik.github.io/filmy/',I=$('iv'),B=$('ic');let t=0;I.value=u;I.onclick=()=>I.select();
  const ok=m=>{B.textContent=m;clearTimeout(t);t=setTimeout(()=>B.textContent='Kopírovat odkaz',2500)};
  B.onclick=async()=>{try{await navigator.clipboard.writeText(u);buzz(12);ok('Zkopírováno ✓')}catch{I.focus();I.select();let k=false;try{k=document.execCommand('copy')}catch{}ok(k?'Zkopírováno ✓':'Podrž odkaz a zkopíruj ho')}};
  if(navigator.share){$('is').hidden=false;$('is').onclick=()=>navigator.share({title:'Nevím, na co koukat',text:'Swipuj filmy a měj přehled, co jsi viděl. Dá se vybírat i ve dvou:',url:u}).catch(()=>{})}}
// vymazání paměti: nejdřív potvrdit, pak smazat jen data téhle aplikace
function ask(on){const n=all().length;$('wa').hidden=on;$('wc').hidden=!on;$('wn').textContent=n?'všechno včetně zařazených filmů ('+n+')':'všechno'}
$('wm').onclick=()=>{ask(true);$('wn0').focus();$('wc').scrollIntoView({block:'end'})};$('wn0').onclick=()=>{ask(false);$('wm').focus()};
$('wy').onclick=()=>{if(duo)duoEnd();$('wy').disabled=true;setTimeout(()=>{try{for(const k of Object.keys(localStorage))if(k.startsWith('filmy.'))localStorage.removeItem(k)}catch{}location.replace(location.pathname)},600)};
$('ex').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,1)],{type:'application/json'}));a.download='filmy-zaloha.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
$('im').onclick=()=>$('fi').click();
$('fi').onchange=async()=>{const f=$('fi').files[0];$('fi').value='';if(!f)return;try{const j=JSON.parse(await f.text());let n=0;for(const[i,v]of Object.entries(j))if(v&&['seen','no','want'].includes(v.s)){S[i]={s:v.s,t:+v.t||0,...(v.n?{n:1}:{}),...(v.fav?{fav:1}:{}),...(v.again?{again:1}:{}),...(v.c?{c:{t:String(v.c.t),y:String(v.c.y||'')}}:{})};n++}
  keep();counts();award(true);view==='swipe'?draw():list();$('im2').textContent='Načteno filmů: '+n}catch{$('im2').textContent='Tenhle soubor není záloha z aplikace.'}};
// ručně přidaný film, který mezitím přibyl do nabídky, se s ní spojí
{let n=0;for(const[i,v]of Object.entries(S))if(v.c){const t=norm(v.c.t),f=F.find(f=>(norm(f.t)===t||norm(f.o)===t)&&+v.c.y===f.y);if(f){if(!S[f.id]){const{c:_,...o}=v;S[f.id]=o}delete S[i];n++}}if(n)keep()}
status();counts();if(!known)award(true);show(view);dayCheck();duoStart();try{for(const k of['key','tmdb'])localStorage.removeItem('filmy.'+k)}catch{}
}
