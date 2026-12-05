{
const C={rady:'Číselné a písmenné řady',mat:'Matematika a slovní úlohy',zn:'Početní znaménka',an:'Analogie',slov:'Slovní zásoba a význam slov',log:'Logika',vse:'Všeobecný přehled',pr:'Policie a právo',pros:'Prostorová orientace',sit:'Situační úsudek a etika',pam2:'Krátkodobá paměť',poz:'Pozornost a přesnost',pam:'Paměť'};
const TIP={rady:'Spočítej rozdíly mezi sousedními čísly. Když nedávají smysl, zkus podíly (×, ÷), střídání dvou pravidel nebo dvě prolínající se řady.',
 mat:'Napiš si, co znáš a co hledáš. Procenta převeď na desetinné číslo (15 % = 0,15). „Víc lidí, méně dní“ je nepřímá úměra.',
 zn:'Dosazuj možnosti a počítej s předností: nejdřív × a ÷, potom + a −.',
 an:'„A : B = C : ?“ čti „A se má k B jako C k ?“. Najdi vztah mezi A a B (část a celek, protiklad, nástroj a činnost…) a stejný vztah použij na C.',
 slov:'Hledej vlastnost, kterou má většina slov. Co ji nemá, nepatří. Význam slova si ověř dosazením do věty.',
 log:'Ber jen to, co je napsané, ne co se zdá pravděpodobné. Pořadí nebo situaci si nakresli.',
 vse:'Znalostní otázka. Zapamatuj si správnou odpověď, otázka se ti vrátí v Mých chybách.',
 pr:'Znalostní otázka k policii a právu. Zapamatuj si číslo nebo pojem z vysvětlení.',
 poz:'Porovnávej znak po znaku zleva doprava. Pozor na podobné znaky (8 a B, 1 a 7, 5 a S, 0 a D) a prohozené pořadí.',
 pam:'Při čtení si informace spoj do příběhu nebo obrázku, čísla rozděl do skupin po třech.',
 pam2:'Řadu si v duchu několikrát zopakuj nahlas, slova si spoj do krátkého příběhu (pes našel klíč a mapu k domu).',
 pros:'Představ si to na mapě: sever nahoře, východ vpravo. Doprava = po směru hodinových ručiček (S → V → J → Z).',
 sit:'Hledej odpověď, která je zákonná, bezpečná, pravdivá a přiměřená. Mlčení, zakrývání nebo přehnaná síla bývají špatně.'};
function hint(q){if(q.c!=='an')return'';const m=q.q.match(/^(.+?) : (.+?) = (.+?) : \?/);return m?`<div class="hint">Jaký vztah je mezi slovy <b>${esc(m[1])}</b> a <b>${esc(m[2])}</b>? Najdi slovo, které má stejný vztah ke slovu <b>${esc(m[3])}</b>.</div>`:''}
function fbBox(it){const g=it.a===it.q.o[0];return g?`<div class="fb good"><b>✓ Správně!</b>${esc(it.q.e)}</div>`
 :`<div class="fb wrong"><b>✗ Špatně</b>Tvoje odpověď: <span class="w">${it.a?esc(it.a):'nezodpovězeno'}</span><br>Správně: <span class="c">${esc(it.q.o[0])}</span><p><b>Proč:</b> ${esc(it.q.e)}</p><p><b>Jak na to příště:</b> ${esc(TIP[it.q.c]||'')}</p></div>`}
const Q=Q_RAW.map((x,i)=>({id:i,c:x[0],q:x[1],o:x[2],e:x[3],m:x[4]}));
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const rnd=n=>Math.floor(Math.random()*n);
const load=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};

/* ---------- statistiky otázek a chyby ---------- */
const KEY='klik-pcr-v1';let S=load(KEY)||{};
for(const k in S){const r=S[k];if(r.need===undefined)r.need=r.last===0}
const save=()=>store(KEY,S);
// otázka je v chybách, dokud na ni neodpovíš dvakrát za sebou správně
function record(q,good){
  if(typeof q.id!=='number')return;
  const r=S[q.id]||{ok:0,bad:0,need:false,fix:0};
  if(good){r.ok++;r.last=1;if(r.need){r.fix=(r.fix||0)+1;if(r.fix>=2){r.need=false;r.fix=0}}}
  else{r.bad++;r.last=0;r.need=true;r.fix=0}
  S[q.id]=r;save();
}
const wrong=()=>Q.filter(q=>S[q.id]&&S[q.id].need);

/* ---------- generované úlohy na pozornost ---------- */
const LET='ABCDEFHIJKLMNPRSTUVXYZ',SIM={'8':'B','B':'8','0':'D','D':'0','1':'7','7':'1','5':'S','S':'5','2':'Z','Z':'2','6':'8','3':'8','E':'F','F':'E','P':'R','R':'P','U':'V','V':'U','M':'N','N':'M','4':'A','A':'4','9':'6'};
function plate(){return rnd(9)+1+LET[rnd(LET.length)]+(Math.random()<.5?LET[rnd(LET.length)]:rnd(10))+' '+String(rnd(10000)).padStart(4,'0')}
function mutate(s){const a=[...s];const idx=a.map((c,i)=>c!==' '?i:-1).filter(i=>i>=0);
  if(Math.random()<.4){const i=idx[rnd(idx.length-1)];const j=a[i+1]===' '?i+2:i+1;if(a[i]!==a[j]){[a[i],a[j]]=[a[j],a[i]];return a.join('')}}
  const i=idx[rnd(idx.length)];const c=a[i];a[i]=SIM[c]||(/\d/.test(c)?String((+c+1+rnd(8))%10):LET[rnd(LET.length)]);return a.join('')}
function genPoz(n){const out=[];for(let k=0;k<n;k++){
  if(k%3===2){const len=24,d=Array.from({length:len},()=>rnd(10)),t=rnd(10),cnt=d.filter(x=>x===t).length;
    const opts=[cnt];for(const v of [cnt+1,cnt-1,cnt+2,cnt-2,cnt+3])if(v>=0&&opts.length<4&&!opts.includes(v))opts.push(v);
    out.push({id:'p'+k,c:'poz',q:`Kolikrát je v řadě číslice ${t}?\n${d.join(' ')}`,o:opts.map(String),e:`Číslice ${t} je v řadě ${cnt}×.`,mono:1})}
  else{const p=plate(),set=new Set([p]);let guard=0;while(set.size<4&&guard++<50)set.add(mutate(p));
    out.push({id:'p'+k,c:'poz',q:`Najdi přesně stejnou registrační značku:\n${p}`,o:[...set],e:'Ostatní varianty se liší jedním znakem nebo prohozeným pořadím.',mono:1})}}
  return out}

/* ---------- navigace ---------- */
let R=null,tick=null,view='psycho';
function route(){
  clearInterval(tick);if(R)clearInterval(R.fi);stopFyz();R=null;
  view=['psycho','chyby','fyzicke'].includes(location.hash.slice(1))?location.hash.slice(1):'psycho';
  document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t===view));
  updBadge();
  ({psycho:home,chyby:errors,fyzicke:fyz})[view]();
  scrollTo(0,0);
}
function updBadge(){const a=document.querySelector('[data-t=chyby]'),n=wrong().length;a.innerHTML='Moje chyby'+(n?`<b>${n}</b>`:'')}
addEventListener('hashchange',route);
document.getElementById('tabs').addEventListener('click',e=>{const t=e.target.closest('a');if(t&&location.hash==='#'+t.dataset.t){e.preventDefault();route()}});

/* ---------- psychotesty: přehled ---------- */
function home(){
  const seen=Q.filter(q=>S[q.id]).length,okN=Q.filter(q=>S[q.id]&&S[q.id].last===1).length,w=wrong().length;
  app.innerHTML=`<div class="hero">
   <div class="big"><h2>Test nanečisto</h2><p>30 náhodných otázek ze všech okruhů, 30 minut. Jako u skutečného testu uvidíš výsledek až na konci.</p>
    <div class="row"><button class="btn" id="exam">Spustit test</button><button class="btn ghost" id="mix">Procvičovat vše</button></div></div>
   <div class="big"><div class="row" style="gap:28px"><div class="stat"><b>${seen}/${Q.length}</b><span>otázek zkoušeno</span></div><div class="stat"><b>${okN}</b><span>naposledy správně</span></div></div>
    <div class="row" style="margin-top:16px"><a class="btn ${w?'red':'ghost'}" href="#chyby" style="text-decoration:none;display:inline-flex;align-items:center;border-radius:12px">Moje chyby (${w})</a></div></div>
  </div>
  <h2 class="sec">Procvičování po okruzích</h2>
  <div class="grid">${Object.keys(C).filter(k=>k!=='pam').map(k=>{const qs=Q.filter(q=>q.c===k),ok=qs.filter(q=>S[q.id]&&S[q.id].last===1).length;
   return `<button class="cat" data-c="${k}"><h3>${C[k]}</h3><small>${qs.length} otázek · správně ${ok}</small><div class="meter"><i style="width:${Math.round(ok/qs.length*100)}%"></i></div></button>`}).join('')}
   <button class="cat alt" id="poz"><h3>Značky aut a číslice</h3><small>Pozornost: pokaždé nové úlohy, 15 kusů.</small></button>
   <button class="cat alt" id="pam"><h3>${C.pam}: popisy a scény</h3><small>Zapamatuj si text za 45 sekund, pak odpovídej. ${MEM.length} scénářů.</small></button>
   <button class="cat alt" id="dot"><h3>Osobnostní dotazník a pohovor</h3><small>${DOT.length} otázek bez správné odpovědi. Trénink upřímných odpovědí.</small></button>
  </div>
  <details><summary>Jak vypadají přijímačky k Policii ČR</summary>
   <p>Uchazeč musí být občan ČR starší 18 let, bezúhonný a obvykle mít maturitu. Výběr má několik kol: psychologické vyšetření, fyzické testy (4 disciplíny, najdeš je v záložce Fyzické testy), zdravotní prohlídku a prověření.</p>
   <p>Psychotesty mívají tři části. Výkonová část na počítači s časovým limitem obsahuje doplňování vět, analogie, zobecňování, matematiku, číselné řady, početní znaménka, prostorové a logické úlohy, paměť a všeobecné znalosti. Následují osobnostní dotazníky a pohovor s psychologem. Tahle klikačka trénuje výkonovou část.</p>
   <p>Zdroje: <a href="https://policie.gov.cz/moravskoslezsky-kraj/informace-pro-uchazece">policie.gov.cz – informace pro uchazeče</a>, <a href="https://www.kupnisila.cz/psychotesty-k-policii-muze-se-blazen-stat-policistou/">kupnisila.cz – psychotesty k policii</a>.</p>
  </details>
  ${installBox()}
  <p class="note">Otázky jsou cvičné ukázky sestavené podle typů úloh z psychotestů, ne oficiální otázky Policie ČR. Pokrok se ukládá jen v tomto zařízení. <button class="btn ghost sm" id="reset">Smazat pokrok</button></p>`;
  app.querySelector('#exam').onclick=()=>start(shuf(Q).slice(0,30),'exam','Test nanečisto');
  app.querySelector('#mix').onclick=()=>start(shuf(Q),'prac','Všechny okruhy');
  app.querySelector('#poz').onclick=()=>start(genPoz(15),'prac',C.poz);
  app.querySelector('#pam').onclick=()=>memory(rnd(MEM.length));
  app.querySelector('#dot').onclick=dot;
  app.querySelectorAll('.cat[data-c]').forEach(b=>b.onclick=()=>start(shuf(Q.filter(q=>q.c===b.dataset.c)),'prac',C[b.dataset.c]));
  const rs=app.querySelector('#reset');rs.onclick=()=>{if(rs.dataset.k){S={};save();route()}else{rs.dataset.k=1;rs.textContent='Opravdu smazat? Klikni znovu'}};
  bindInstall();
}

/* ---------- moje chyby ---------- */
function errors(){
  const w=wrong().sort((a,b)=>S[b.id].bad-S[a.id].bad);
  if(!w.length){app.innerHTML=`<div class="sheet empty"><h2 style="font-size:32px">Žádné chyby k opakování</h2><p>Každá otázka, kterou zkazíš, se sem uloží. Zmizí, až na ni dvakrát za sebou odpovíš správně.</p><a class="btn" href="#psycho" style="text-decoration:none;display:inline-flex;align-items:center">Jít procvičovat</a></div>`;return}
  const by=Object.keys(C).map(k=>[k,w.filter(q=>q.c===k).length]).filter(x=>x[1]);
  app.innerHTML=`<div class="big"><h2>Moje chyby: ${w.length}</h2><p>Otázka zmizí z chyb, až na ni dvakrát za sebou odpovíš správně.</p>
   <div class="row"><button class="btn red" id="all">Opakovat všechny chyby</button>${w.length>10?'<button class="btn ghost" id="top">10 nejčastějších</button>':''}</div>
   <div class="row" style="margin-top:14px">${by.map(([k,n])=>`<button class="btn ghost sm" data-c="${k}">${C[k]} (${n})</button>`).join('')}</div></div>
   <h2 class="sec" style="margin-top:24px">Seznam</h2>
   <ul class="list">${w.map(q=>{const r=S[q.id];return `<li><span class="tag">${C[q.c]} · špatně ${r.bad}×${r.fix?' · 1 ze 2 správně':''}</span><br><b>${esc(q.q)}</b><br><span class="c">✓ ${esc(q.o[0])}</span><br>${esc(q.e)}<br><span class="tag">Jak na to: ${esc(TIP[q.c])}</span></li>`}).join('')}</ul>`;
  app.querySelector('#all').onclick=()=>start(shuf(w),'prac','Opakování chyb');
  const t=app.querySelector('#top');if(t)t.onclick=()=>start(shuf(w.slice(0,10)),'prac','10 nejčastějších chyb');
  app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>start(shuf(w.filter(q=>q.c===b.dataset.c)),'prac','Chyby: '+C[b.dataset.c]));
}

/* ---------- osobnostní dotazník a pohovor ---------- */
const DK='klik-pcr-dot';let DA=load(DK)||{};
const LIK=['Rozhodně ano','Spíš ano','Spíš ne','Rozhodně ne'];
function dot(){
  const d=DOT.map((x,i)=>[x,i]).filter(([x])=>x[0]==='d'),pv=DOT.map((x,i)=>[x,i]).filter(([x])=>x[0]==='p');
  app.innerHTML=`<div class="big"><h2>Osobnostní dotazník a pohovor</h2><p>Tady neexistuje správná odpověď. Psycholog hledá upřímnost a soudržnost odpovědí, ne „ideální profil“. Přehnaně dokonalé nebo naučené odpovědi spíš uškodí. Odpovídej pravdivě.</p><button class="btn ghost" id="dback">Zpět na přehled</button></div>
  <h2 class="sec" style="margin-top:24px">Dotazník: jak moc to o tobě platí?</h2>
  <ul class="list">${d.map(([x,i])=>`<li><b>${esc(x[1])}</b><div class="row" style="margin:10px 0 4px">${LIK.map((l,k)=>`<button class="btn sm ${DA[i]===k?'':'ghost'}" data-d="${i}" data-k="${k}">${l}</button>`).join('')}</div><span class="tag">${DA[i]!=null?'Co se tím zjišťuje: '+esc(x[2]):'Po odpovědi uvidíš, co se tím zjišťuje.'}</span></li>`).join('')}</ul>
  <h2 class="sec" style="margin-top:24px">Pohovor s psychologem: připrav si odpovědi</h2>
  <ul class="list">${pv.map(([x,i])=>`<li><b>${esc(x[1])}</b><br><span class="tag">Na co se zaměřit: ${esc(x[2])}</span><textarea data-p="${i}" rows="3" placeholder="Tvoje odpověď (ukládá se jen v tomto zařízení)" style="width:100%;margin-top:8px;font:inherit;font-size:16px;padding:10px;border:2px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink)">${esc(DA['p'+i]||'')}</textarea></li>`).join('')}</ul>
  <p class="note">Otázky pocházejí z tvého PDF „Psychotesty k Policii ČR – 120 modelových otázek“.</p>`;
  app.querySelector('#dback').onclick=route;
  app.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{DA[b.dataset.d]=+b.dataset.k;store(DK,DA);const y=scrollY;dot();scrollTo(0,y)});
  app.querySelectorAll('[data-p]').forEach(t=>t.oninput=()=>{DA['p'+t.dataset.p]=t.value;store(DK,DA)});
  scrollTo(0,0);
}

/* ---------- paměť ---------- */
function memory(i){
  const m=MEM[i];let left=45;
  app.innerHTML=`<div class="qtop"><span>${C.pam} · ${esc(m.t)}</span><span class="timer" id="mt">0:45</span></div>
   <div class="sheet"><div class="num">Zapamatuj si co nejvíc</div><div class="memo">${esc(m.x)}</div>
   <div class="row nav"><button class="btn ghost" id="back">Zpět</button><button class="btn" id="go">Mám zapamatováno</button></div></div>`;
  const go=()=>{clearInterval(tick);start(shuf(m.q).map((x,k)=>({id:'m'+i+'-'+k,c:'pam',q:x[0],o:x.slice(1),e:'V textu: '+m.x.replace(/\n/g,'; ')})),'prac',C.pam+': '+m.t)};
  tick=setInterval(()=>{left--;const t=document.getElementById('mt');if(t){t.textContent='0:'+String(left).padStart(2,'0');t.classList.toggle('low',left<=10)}if(left<=0)go()},1000);
  app.querySelector('#go').onclick=go;app.querySelector('#back').onclick=route;
}

/* ---------- průběh testu ---------- */
function start(list,mode,title){
  if(!list.length)return;clearInterval(tick);if(R)clearInterval(R.fi);
  R={list:list.map(q=>({q,o:shuf(q.o),a:null})),i:0,mode,title,end:mode==='exam'?Date.now()+30*60e3:0};
  if(mode==='exam'){tick=setInterval(()=>{const t=document.getElementById('tm');const left=R.end-Date.now();if(left<=0)return finish();if(t){t.textContent=fmt(left);t.classList.toggle('low',left<5*60e3)}},1000)}
  render();scrollTo(0,0);
}
const fmt=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function render(){
  if(R.list[R.i].q.m&&!R.list[R.i].seen)return flash();
  const it=R.list[R.i],ex=R.mode==='exam',done=it.a!==null,n=R.list.length,mono=it.q.mono?' mono':'';
  const cls=o=>{if(!done)return'';if(ex)return o===it.a?'sel':'';if(o===it.q.o[0])return'ok';return o===it.a?'bad':''};
  app.innerHTML=`<div class="qtop"><span>${esc(R.title)}</span>${ex?`<span class="timer" id="tm">${fmt(R.end-Date.now())}</span>`:`<span>správně ${R.list.filter(x=>x.a!==null&&x.a===x.q.o[0]).length} z ${R.list.filter(x=>x.a!==null).length} zodpovězených</span>`}</div>
  <div class="meter"><i style="width:${(R.i+1)/n*100}%"></i></div>
  <div class="sheet"><div class="num">Otázka ${R.i+1} z ${n} · ${C[it.q.c]}</div><div class="q${mono}">${esc(it.q.q)}</div>${hint(it.q)}
   <div class="opts">${it.o.map((o,k)=>`<button class="opt ${cls(o)}" data-k="${k}" ${done&&!ex?'disabled':''}><kbd>${'ABCD'[k]}</kbd><span class="${mono}">${esc(o)}</span></button>`).join('')}</div>
   ${done&&!ex?fbBox(it):''}
   <div class="row nav"><button class="btn ghost" id="back">${R.i?'Předchozí':'Zpět na přehled'}</button>
    <button class="btn" id="next" ${!done&&!ex?'disabled':''}>${R.i===n-1?(ex?'Odevzdat test':'Výsledek'):'Další'}</button></div></div>`;
  app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>pick(+b.dataset.k));
  app.querySelector('#back').onclick=()=>R.i?(R.i--,render()):route();
  app.querySelector('#next').onclick=next;
}
function flash(){
  const it=R.list[R.i];let left=6;clearTimeout(R.ft);
  const show=()=>{it.seen=1;clearInterval(R.fi);render()};
  app.innerHTML=`<div class="qtop"><span>${esc(R.title)}</span>${R.mode==='exam'?`<span class="timer" id="tm">${fmt(R.end-Date.now())}</span>`:''}</div>
  <div class="meter"><i style="width:${(R.i+1)/R.list.length*100}%"></i></div>
  <div class="sheet"><div class="num">Otázka ${R.i+1} z ${R.list.length} · ${C[it.q.c]} · zapamatuj si</div><div class="memo" style="text-align:center;font-size:clamp(28px,6vw,40px)">${esc(it.q.m)}</div>
  <div class="row nav"><span class="timer" id="ft">0:06</span><button class="btn" id="fgo">Mám zapamatováno</button></div></div>`;
  R.fi=setInterval(()=>{left--;const t=document.getElementById('ft');if(t)t.textContent='0:0'+Math.max(0,left);if(left<=0)show()},1000);
  app.querySelector('#fgo').onclick=show;
}
function pick(k){
  const it=R.list[R.i];if(it.a!==null&&R.mode!=='exam')return;
  it.a=it.o[k];
  if(R.mode!=='exam'){record(it.q,it.a===it.q.o[0]);updBadge()}
  render();
}
function next(){if(R.i<R.list.length-1){R.i++;render();scrollTo(0,0)}else finish()}
function finish(){
  clearInterval(tick);
  if(R.mode==='exam')R.list.forEach(it=>{if(it.a===null)it.a='';record(it.q,it.a===it.q.o[0])});
  updBadge();
  const ok=R.list.filter(x=>x.a===x.q.o[0]).length,pct=Math.round(ok/R.list.length*100),pass=pct>=70;
  const bad=R.list.filter(x=>x.a!==null&&x.a!==x.q.o[0]);
  const by=Object.keys(C).map(k=>{const xs=R.list.filter(x=>x.q.c===k);if(!xs.length)return'';const o=xs.filter(x=>x.a===x.q.o[0]).length;
    return `<div><div class="row" style="justify-content:space-between"><span>${C[k]}</span><span>${o}/${xs.length}</span></div><div class="meter"><i style="width:${o/xs.length*100}%"></i></div></div>`}).join('');
  const own=bad.filter(x=>typeof x.q.id==='number').length;
  app.innerHTML=`<div class="sheet"><div class="num">${esc(R.title)}</div>
   <div><span class="score">${pct} %</span><span class="stamp" style="color:${pass?'var(--ok)':'var(--red)'}">${pass?'Dobrá práce':'Ještě trénovat'}</span></div>
   <p>${ok} správně z ${R.list.length}. Hranice 70 % je jen orientační cíl pro trénink, ne oficiální limit.${own?` ${own} chybných otázek se uložilo do Mých chyb.`:''}</p>
   <div style="display:grid;gap:10px;margin:18px 0">${by}</div>
   <div class="row"><button class="btn" id="again">Na přehled</button>${bad.length?'<button class="btn ghost" id="fix">Opakovat chyby z tohoto kola</button>':''}</div></div>
   ${bad.length?`<h2 class="sec" style="margin-top:28px">Chyby</h2><ul class="list">${bad.map(x=>`<li><b class="${x.q.mono?'mono':''}" style="white-space:pre-line">${esc(x.q.q)}</b>${fbBox(x)}</li>`).join('')}</ul>`:''}`;
  app.querySelector('#again').onclick=route;
  const f=app.querySelector('#fix');if(f)f.onclick=()=>start(shuf(bad.map(x=>x.q)),'prac','Opakování chyb');
  R=null;scrollTo(0,0);
}
document.addEventListener('keydown',e=>{if(!R||e.target.closest('input,textarea'))return;
  const k='1234'.indexOf(e.key)>=0?'1234'.indexOf(e.key):'abcd'.indexOf(e.key.toLowerCase());
  if(k>=0&&R.list[R.i]&&k<R.list[R.i].o.length&&app.querySelector('.opt')){pick(k)}
  else if(e.key==='Enter'){const n=app.querySelector('#next');if(n&&!n.disabled){e.preventDefault();n.click()}}});

/* ---------- fyzické testy ----------
   Disciplíny, provedení a bodové tabulky podle nabor.policie.gov.cz/posouzeni-fyzicke-zpusobilosti-uchazece.
   Body nad 20 podle brožury PČR „Informace k fyzickým testům“. */
const TAB={clun:[16,15.5,15,14.5,14,13.4,12.8,12.3,11.9,11.6,11.4,11.2,11,10.8,10.5,10.3,10.1,9.8,9.6,9.4],
 klik:[12,14,16,18,20,22,24,26,28,30,32,34,36,38,40,41,43,45,47,49],
 beh:[360,345,330,315,300,290,280,270,260,250,240,230,220,210,200,190,185,180,175,170]};
TAB.celo=TAB.klik;
const D=[
 {k:'clun',n:'Člunkový běh 4 × 10 m',t:'time',d:'Dvě mety 10 m od sebe. Start u mety 1, šikmo k metě 2, oběhnout ji, šikmo zpět, oběhnout metu 1, třetí úsek přímo k metě 2, dotek, otočka a zpět. Čas se zastaví dotekem mety 1. Ověřuje rychlost a obratnost.'},
 {k:'klik',n:'Kliky (vzpor ležmo)',t:'count',d:'Z lehu na břiše, dlaně na zemi ve výši ramen. Vzpor, pokrčením paží se hrudníkem lehce dotknout podložky a zpět do vzporu. Trup rovný, pánev nevysazovat ani neprohýbat. Co nejvíc kliků bez přerušení.'},
 {k:'celo',n:'Celomotorický test (2 minuty)',t:'timed',d:'Co nejvíc opakování za 2 minuty. Ze stoje přes dřep do lehu na břiše, zpět přes dřep do stoje, pak přes dřep a sed do lehu na zádech a zpět přes sed a dřep do stoje. Počítá se každý celý cyklus zakončený ve stoji.'},
 {k:'beh',n:'Běh na 1 000 m',t:'time',d:'Co nejrychleji uběhnout 1 000 m, skupinový start. Ověřuje vytrvalost.'}];
function points(k,v){if(v==null||isNaN(v))return 0;const T=TAB[k];let p=0;
  if(k==='clun'||k==='beh'){T.forEach(t=>{if(v<=t+1e-9)p++});if(p===20)p+=Math.floor((T[19]-v)/(k==='clun'?.2:5)+1e-9)}
  else{T.forEach(t=>{if(v>=t)p++});if(p===20)p+=Math.floor((v-49)/2)}
  return p}
const fmtV=(k,v)=>k==='clun'?v.toFixed(1).replace('.',',')+' s':k==='beh'?Math.floor(v/60)+':'+String(Math.floor(v%60)).padStart(2,'0')+' min':v+'×';
const FK='klik-pcr-fyz';let F=load(FK)||{log:[]};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const last=k=>{for(let i=F.log.length-1;i>=0;i--)if(F.log[i].k===k)return F.log[i];return null};
let fz={},raf=0,actx=null;
function stopFyz(){cancelAnimationFrame(raf);fz={};try{wl&&wl.release()}catch(e){}wl=null}
let wl=null;async function awake(){try{wl=await navigator.wakeLock.request('screen')}catch(e){}}
function beep(ms){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=880;o.connect(g);g.connect(actx.destination);o.start();o.stop(actx.currentTime+ms/1000)}catch(e){}}
function fyz(){
  const cur=D.map(x=>{const l=last(x.k);return {x,l,p:l?points(x.k,l.v):null}});
  const tot=cur.reduce((s,c)=>s+(c.p||0),0),all=cur.every(c=>c.l),okEach=cur.every(c=>c.p!=null&&c.p>=4),pass=all&&okEach&&tot>=36;
  app.innerHTML=`<div class="big"><h2>Fyzické testy k Policii ČR</h2>
   <p>Čtyři disciplíny. Pro splnění je potřeba z každé aspoň 4 body a celkem aspoň 36 bodů. Tabulka je pro všechny uchazeče stejná.</p>
   <div class="sum">${cur.map(c=>`<div><small>${c.x.n.split(' (')[0]}</small><b>${c.p==null?'–':c.p+' b'}</b><small>${c.l?fmtV(c.x.k,c.l.v):'zatím nic'}</small></div>`).join('')}</div>
   <p style="margin:0"><b style="font-size:22px">Celkem ${tot} bodů</b> · ${all?(pass?'<span class="c">splněno</span>':'<span class="w">zatím nesplněno'+(okEach?'':' (některá disciplína má méně než 4 body)')+'</span>'):'zapiš všechny čtyři disciplíny'}</p></div>
  <div class="disc" style="margin-top:16px">${D.map(x=>`<div class="dcard" id="d-${x.k}"><h3>${x.n}</h3><p>${x.d}</p>${tool(x)}
    <div class="row" style="margin-top:12px"><label for="in-${x.k}">Výsledek</label><input type="text" inputmode="decimal" id="in-${x.k}" placeholder="${x.k==='clun'?'např. 11,8':x.k==='beh'?'např. 4:05':'např. 25'}"><span class="pts" id="pt-${x.k}"></span><button class="btn sm" data-save="${x.k}">Uložit</button></div></div>`).join('')}</div>
  <details><summary>Bodové tabulky</summary><div class="scroll"><table><thead><tr><th>Body</th><th>Člunkový běh</th><th>Kliky</th><th>Celomotorický</th><th>Běh 1 000 m</th></tr></thead><tbody>
   ${TAB.clun.map((_,i)=>`<tr><td>${i+1}</td><td>${fmtV('clun',TAB.clun[i])}</td><td>${TAB.klik[i]}</td><td>${TAB.celo[i]}</td><td>${fmtV('beh',TAB.beh[i])}</td></tr>`).join('')}</tbody></table></div>
   <p class="note">Nad 20 bodů: člunkový běh +1 bod za každých dalších 0,2 s, kliky a celomotorický test +1 bod za každá další 2 opakování, běh +1 bod za každých dalších 5 s.<br>Zdroj: <a href="https://nabor.policie.gov.cz/posouzeni-fyzicke-zpusobilosti-uchazece">nabor.policie.gov.cz – Posouzení fyzické způsobilosti uchazeče</a>. Limity si před testem ověř u náborového pracoviště, mohou se změnit.</p></details>
  <details><summary>Historie tréninků (${F.log.length})</summary>${F.log.length?`<ul class="list" style="margin-top:10px">${F.log.slice().reverse().slice(0,60).map(l=>`<li>${esc(l.d)} · ${D.find(x=>x.k===l.k).n.split(' (')[0]} · <b>${esc(fmtV(l.k,l.v))}</b> · ${points(l.k,l.v)} b</li>`).join('')}</ul><p><button class="btn ghost sm" id="fclr">Smazat historii</button></p>`:'<p>Zatím žádný zápis.</p>'}</details>`;
  D.forEach(x=>{const inp=app.querySelector('#in-'+x.k);inp.oninput=()=>showPts(x.k)});
  app.querySelectorAll('[data-save]').forEach(b=>b.onclick=()=>{const k=b.dataset.save,v=parseV(k,app.querySelector('#in-'+k).value);if(v==null){app.querySelector('#pt-'+k).innerHTML='<span class="w">Zadej platný výsledek</span>';return}
    F.log.push({d:today(),k,v});store(FK,F);stopFyz();fyz();document.getElementById('d-'+k).scrollIntoView({block:'center'})});
  const fc=app.querySelector('#fclr');if(fc)fc.onclick=()=>{if(fc.dataset.k){F={log:[]};store(FK,F);fyz()}else{fc.dataset.k=1;fc.textContent='Opravdu smazat? Klikni znovu'}};
  bindTools();
}
function tool(x){
  if(x.t==='time')return `<div class="clock" id="ck-${x.k}">${x.k==='clun'?'0,0':'0:00,0'}</div><div class="row"><button class="btn" data-sw="${x.k}">Start</button><button class="btn ghost" data-rs="${x.k}">Vynulovat</button></div>`;
  if(x.t==='count')return `<div class="clock" id="ck-${x.k}">0</div><button class="tap" data-tap="${x.k}">+1 klik</button><div class="row" style="margin-top:10px"><button class="btn ghost" data-minus="${x.k}">−1</button><button class="btn ghost" data-rs="${x.k}">Vynulovat</button></div>`;
  return `<div class="row" style="justify-content:space-between"><div class="clock" id="cd-${x.k}">2:00</div><div class="clock" id="ck-${x.k}">0×</div></div><button class="tap" data-tap="${x.k}" disabled>Spusť 2 minuty</button><div class="row" style="margin-top:10px"><button class="btn" data-sw="${x.k}">Start 2:00</button><button class="btn ghost" data-minus="${x.k}">−1</button><button class="btn ghost" data-rs="${x.k}">Vynulovat</button></div>`;
}
function parseV(k,s){s=String(s).trim().replace(',','.');if(!s)return null;
  if(k==='beh'){const m=s.match(/^(\d+)[:.](\d{1,2}(?:\.\d)?)$/);let v=m?(+m[1])*60+(+m[2]):+s;return isFinite(v)&&v>0?Math.round(v*10)/10:null}
  if(k==='clun'){const v=+s;return isFinite(v)&&v>0?Math.round(v*10)/10:null}
  const v=Math.round(+s);return isFinite(v)&&v>=0?v:null}
function showPts(k){const v=parseV(k,app.querySelector('#in-'+k).value),el=app.querySelector('#pt-'+k);el.textContent=v==null?'':points(k,v)+' bodů'}
function setIn(k,v){const i=app.querySelector('#in-'+k);i.value=k==='clun'?v.toFixed(1).replace('.',','):k==='beh'?Math.floor(v/60)+':'+(v%60).toFixed(1).padStart(4,'0').replace('.',','):v;showPts(k)}
function bindTools(){
  app.querySelectorAll('[data-sw]').forEach(b=>b.onclick=()=>{const k=b.dataset.sw,st=fz[k]||(fz[k]={n:0});
    if(k==='celo'){if(st.run)return;st.n=0;st.run=1;st.end=performance.now()+120e3;b.disabled=true;const tap=app.querySelector('[data-tap=celo]');tap.disabled=false;tap.textContent='+1 opakování';beep(150);awake();upd('celo');loop();return}
    if(!st.run){st.run=1;st.t0=performance.now()-(st.el||0);b.textContent='Stop';b.classList.add('red');awake();loop()}
    else{st.run=0;st.el=performance.now()-st.t0;b.textContent='Pokračovat';b.classList.remove('red');setIn(k,Math.round(st.el/100)/10)}});
  app.querySelectorAll('[data-rs]').forEach(b=>b.onclick=()=>{const k=b.dataset.rs;fz[k]={n:0};const sw=app.querySelector(`[data-sw=${k}]`);if(sw){sw.disabled=false;sw.textContent=k==='celo'?'Start 2:00':'Start';sw.classList.remove('red')}
    if(k==='celo'){const t=app.querySelector('[data-tap=celo]');t.disabled=true;t.textContent='Spusť 2 minuty';app.querySelector('#cd-celo').textContent='2:00'}upd(k)});
  app.querySelectorAll('[data-tap]').forEach(b=>b.onclick=()=>{const k=b.dataset.tap,st=fz[k]||(fz[k]={n:0});st.n++;upd(k);setIn(k,st.n)});
  app.querySelectorAll('[data-minus]').forEach(b=>b.onclick=()=>{const k=b.dataset.minus,st=fz[k]||(fz[k]={n:0});st.n=Math.max(0,st.n-1);upd(k);setIn(k,st.n)});
}
function upd(k){const st=fz[k]||{n:0},el=app.querySelector('#ck-'+k);if(!el)return;
  if(k==='klik')el.textContent=st.n;else if(k==='celo')el.textContent=st.n+'×';
  else{const ms=st.run?performance.now()-st.t0:(st.el||0),s=ms/1000;el.textContent=k==='clun'?s.toFixed(1).replace('.',','):Math.floor(s/60)+':'+(s%60).toFixed(1).padStart(4,'0').replace('.',',')}}
function loop(){cancelAnimationFrame(raf);let any=false;
  for(const k in fz){const st=fz[k];if(!st.run)continue;any=true;
    if(k==='celo'){const left=st.end-performance.now(),cd=app.querySelector('#cd-celo');if(cd)cd.textContent=fmt(Math.max(0,left));
      if(left<=0){st.run=0;beep(600);const t=app.querySelector('[data-tap=celo]');if(t){t.disabled=true;t.textContent='Konec, '+st.n+' opakování'}const sw=app.querySelector('[data-sw=celo]');if(sw)sw.disabled=false;setIn('celo',st.n)}}
    else upd(k)}
  if(any)raf=requestAnimationFrame(loop)}

/* ---------- instalace do mobilu ---------- */
let deferred=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;const b=document.getElementById('inst');if(b)b.classList.remove('hide')});
function installBox(){return `<details><summary>Nainstalovat do mobilu</summary>
 <p><button class="btn ${deferred?'':'hide'}" id="inst">Nainstalovat aplikaci</button></p>
 <p><b>Android (Chrome):</b> menu ⋮ → Nainstalovat aplikaci (nebo Přidat na plochu).<br><b>iPhone (Safari):</b> tlačítko Sdílet → Přidat na plochu.<br>Po instalaci nech aplikaci minutu otevřenou s internetem. Potom funguje i offline.</p></details>`}
function bindInstall(){const b=document.getElementById('inst');if(b)b.onclick=async()=>{if(!deferred)return;deferred.prompt();try{await deferred.userChoice}catch(e){}deferred=null;b.classList.add('hide')}}
if('serviceWorker' in navigator&&location.protocol==='https:'||location.hostname==='localhost'){try{navigator.serviceWorker.register('./sw.js').catch(()=>{})}catch(e){}}

route();
}
