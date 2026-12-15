import {MONSTERS,monFind,monText,monMod} from './monsters.js';
import {RACES,CLASSES,FEATS,SPELLS,RULES,CANTRIPS,KNOWN,slotMax,spellBy,CLASS_LETTER,XPT as _XPT,AB_N,itemInfo,itemPrice,SHOP_BASE,AREA,PREGENS,MAGIC,ACH,maxSpellLvl} from './rules.js';
const SDK_URL="https://esm.sh/@anthropic-ai/sdk@1.21.0";
let Anthropic=null;
async function loadSdk(){if(!Anthropic)Anthropic=(await import(SDK_URL)).default;return Anthropic}
{
const ART=(document.querySelector('meta[name=app-mode]')||{}).content==='artifact';
if(ART)document.body.classList.add('art');
const TIER={'claude-opus-5-5':'complex','claude-sonnet-5-5':'default','claude-haiku-5-5':'quick'};
const TIER_N={'claude-opus-5-5':'Le plus riche (consomme plus de votre forfait)','claude-sonnet-5-5':'Équilibré','claude-haiku-5-5':'Rapide et léger'};
const MODELS={
  'claude-opus-5-5':{n:'Claude Opus 5.5 : le meilleur récit',in:4,out:20,cr:0.2,fb:true},
  'claude-sonnet-5-5':{n:'Claude Sonnet 5.5 : plus rapide, environ 2 fois moins cher',in:2,out:10,cr:0.1,fb:true},
  'claude-haiku-5-5':{n:'Claude Haiku 5.5 : très économique, récit plus simple',in:0.1,out:0.5,cr:0.01,fb:false}};
const CONDS=['À terre','Agrippé','Assourdi','Aveuglé','Charmé','Effrayé','Empoisonné','Entravé','Épuisé','Étourdi','Inconscient','Invisible','Neutralisé','Paralysé','Pétrifié'];
const SET_K='dnd-settings',IDX_K='dnd-campaigns';
let feedAll=false;const FEED_N=8;
let SET={model:'claude-opus-5-5',voice:false,sound:true,autoSend:false,big:false,amb:false,ambV:.6};
const AMB_N={calme:'Silence',taverne:'Taverne',foret:'Forêt',pluie:'Pluie',donjon:'Donjon',ville:'Ville',nuit:'Nuit',feu:'Feu de camp',combat:'Combat'};
let ambCtx=null,ambOut=null,ambNodes=[],ambTimers=[],ambCur='';
let luCur=null;
let recapOffer=false;
let esMvp='';
try{Object.assign(SET,JSON.parse(localStorage.getItem(SET_K))||{})}catch(e){}
if(!MODELS[SET.model])SET.model='claude-opus-5-5';
const saveSet=()=>{try{localStorage.setItem(SET_K,JSON.stringify(SET))}catch(e){}};
const KEY_K='dnd-claude-key';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const AB=[['for','Force','FOR'],['dex','Dextérité','DEX'],['con','Constitution','CON'],['int','Intelligence','INT'],['sag','Sagesse','SAG'],['cha','Charisme','CHA']];
const SK=[['Acrobaties','dex'],['Arcanes','int'],['Athlétisme','for'],['Discrétion','dex'],['Dressage','sag'],['Escamotage','dex'],['Histoire','int'],['Intimidation','cha'],['Investigation','int'],['Médecine','sag'],['Nature','int'],['Perception','sag'],['Perspicacité','sag'],['Persuasion','cha'],['Religion','int'],['Représentation','cha'],['Survie','sag'],['Tromperie','cha']];
const mod=v=>Math.floor(((+v||10)-10)/2);
const sg=n=>(n>=0?'+':'')+n;
const pbOf=l=>2+Math.floor(((+l||1)-1)/4);
const K='dnd-brumecreuse-v1';

const startText=name=>`La pluie tombe dru quand tu pousses la porte de l'**auberge du Crapaud Pendu**, la seule de Brumecreuse. La salle sent la bière tiède et le bois mouillé. Une dizaine de villageois boivent en silence. Personne ne rit.

Derrière le comptoir, l'aubergiste **Grenouille** essuie nerveusement le même verre depuis une minute, les yeux tournés vers la fenêtre qui donne sur les marais.

Dans un coin sombre, un **homme encapuchonné** joue seul aux dés. À sa ceinture pend une bourse bien remplie, et sur sa main tu aperçois un **tatouage d'œil violet**, de la même couleur que la brume.

Sur le panneau d'affichage, l'avis du bourgmestre : *« 500 PO pour le retour de ma fille Élina. Disparue près du vieux moulin. »* En dessous, d'une écriture tremblante : *« N'y allez pas. »*

Dehors, au loin, une **cloche** se met à sonner toute seule. Les villageois se figent. Que fais-tu, ${name} ?`;


const XPT=_XPT;
const PLACES=[
 {id:'auberge',n:'Auberge du Crapaud Pendu',x:190,y:250,d:"La seule auberge du village. Grenouille y sert une bière tiède et beaucoup de silence."},
 {id:'place',n:'Place du village',x:285,y:290,d:"Le puits, le panneau d'affichage et l'avis de recherche pour Élina."},
 {id:'bourgmestre',n:'Maison du bourgmestre',x:350,y:200,d:"Une grande maison à colombages. Le bourgmestre y attend des nouvelles de sa fille."},
 {id:'chapelle',n:'Chapelle à la cloche',x:250,y:130,d:"Une chapelle de pierre dont la cloche sonne parfois toute seule, la nuit."},
 {id:'forge',n:'Forge',x:175,y:370,d:"La forge du village. Le feu y brûle même tard le soir."},
 {id:'cimetiere',n:'Vieux cimetière',x:105,y:125,d:"Des tombes penchées sous les ifs, au bord du village."},
 {id:'ponton',n:'Ponton des pêcheurs',x:445,y:335,d:"Des barques amarrées au bord de la rivière lente."},
 {id:'moulin',n:'Vieux moulin',x:560,y:165,d:"Le moulin abandonné sur la rivière, là où Élina a disparu. Sa roue ne tourne plus."},
 {id:'marais',n:'Marais de la brume',x:640,y:400,d:"Des roseaux, de l'eau noire et, la nuit, la brume violette."},
 {id:'tertre',n:'Tertre englouti',x:720,y:500,d:"Une butte de pierres dressées au cœur du marais, à moitié sous l'eau.",hid:1}];
const placeN=id=>(PLACES.find(p=>p.id===id)||{}).n||'';
function buildChar(name,race,cls,bg){
  const R=RACES[race]||RACES.Humain,K=CLASSES[cls]||CLASSES.Roublard,arr=[15,14,13,12,10,8],ab={};
  K.p.forEach((k,i)=>ab[k]=arr[i]+((R.b||{})[k]||0));
  const sk={};for(const n of K.sk)sk[n]=1;for(const n of R.sk||[])sk[n]=1;for(const n of K.exp||[])sk[n]=2;
  const c={name:name||'Aventurier',race,cls,lvl:1,xp:0,hd:K.hd,hdLeft:1,bg:bg||'',ab,sk,gold:K.gold,
    slotsUsed:[],conds:[],ds:{s:0,f:0},weapons:K.w.map(([n,a,d,sp])=>sp?{n,a,d,s:1}:{n,a,d}),items:K.it.slice(),speed:R.v||9,align:'',player:'',feats:R.t,spells:(K.sp||[]).slice()};
  c.hpMax=c.hp=Math.max(1,K.hd+mod(ab.con)+(R.hp||0)+(cls==='Ensorceleur'?1:0));c.ac=K.ac(c);
  return c;
}
function fresh(c,sc){c=c||buildChar('Bobafett','Humain','Roublard','Chasseur de primes mercenaire');sc=sc||{type:'brume'};
 if(sc.type==='libre')return{v:4,memory:'',scenario:sc,usage:{turns:0,cost:0},party:[c],cur:0,combat:{active:false,round:0,enemies:[],init:{}},map:{at:'',seen:[]},journal:{quest:[],npc:[],clue:[],notes:''},story:[],rolls:[]};
 return{v:4,memory:'',scenario:sc,usage:{turns:0,cost:0},
 party:[c],cur:0,combat:{active:false,round:0,enemies:[],init:{}},map:{at:'auberge',seen:['auberge','place']},
 journal:{quest:[{t:"Retrouver Élina, la fille du bourgmestre (500 PO). Vue près du vieux moulin."}],npc:[{t:"Grenouille : l'aubergiste du Crapaud Pendu, très nerveuse"},{t:"L'homme encapuchonné : tatouage d'œil violet, bourse pleine"}],clue:[{t:"La brume violette rend les gens vides ; ils murmurent « Vhaëzrith »"},{t:"Quelqu'un a écrit « N'y allez pas » sous l'avis de recherche"}],notes:''},
 story:[{r:'gm',t:startText(c.name),ch:["Parler à Grenouille","S'asseoir face à l'homme encapuchonné","Sortir voir d'où vient la cloche"]}],
 rolls:[]}}

let booted=false;const MEM={};
let DB=null,COL=null,dbReady=false,dbT=null,dbBusy=false,dbAgain=false;const imgSent={};

const readCamp=id=>{let v=null;try{v=JSON.parse(localStorage.getItem(keyOf(id)))}catch(e){}return v||(MEM[id]?JSON.parse(JSON.stringify(MEM[id])):null)};
const keyOf=id=>id==='v1'?K:'dnd-camp-'+id;
let IDX=null;try{IDX=JSON.parse(localStorage.getItem(IDX_K))}catch(e){}
if(!IDX||!IDX.list||!IDX.list.length)IDX={cur:'v1',list:[{id:'v1',name:'',at:Date.now()}]};
if(!IDX.list.some(x=>x.id===IDX.cur))IDX.cur=IDX.list[0].id;
let S;
try{S=JSON.parse(localStorage.getItem(keyOf(IDX.cur)))}catch(e){}
if(!S||!(S.party||S.char))S=fresh();
const GW=14,GH=10;
/* obstacles du plan de combat : b = bloque le passage, d = terrain difficile (déplacement ×2), v = bloque la vue, c = abri */
const OBST={mur:{n:'Mur',b:1,v:1,c:'total'},rocher:{n:'Rocher',b:1,c:'partiel'},arbre:{n:'Arbre',b:1,c:'partiel'},colonne:{n:'Colonne',b:1,c:'trois quarts'},
  meuble:{n:'Table, caisses',d:1,c:'partiel'},broussailles:{n:'Broussailles',d:1},eau:{n:'Eau, boue',d:1},feu:{n:'Feu',d:1,h:'1d10 feu à qui y entre ou y commence son tour'},
  fosse:{n:'Fosse, gouffre',b:1,h:'chute'},porte:{n:'Porte'}};
function migrate(){
  if(!S.party){S.party=[S.char];S.cur=0;delete S.char}
  if(!(S.cur>=0&&S.cur<S.party.length))S.cur=0;
  if(!S.combat)S.combat={active:false,round:0,enemies:[],init:{}};
  if(!S.map)S.map={at:'auberge',seen:['auberge','place']};
  if(S.memory==null)S.memory='';
  if(!S.scenario)S.scenario={type:'brume'};
  if(!S.usage)S.usage={turns:0,cost:0};
  if(!S.lore)S.lore=[];
  if(!S.gm)S.gm={tone:'Épique et sombre',diff:'Normale',len:'Moyen',avoid:'',extra:''};
  if(!S.combat.pos)S.combat.pos={};
  if(!S.pending)S.pending=[];
  if(!S.shop)S.shop={open:false,name:'',desc:'',items:[]};
  for(const c of S.party)migrateChar(c);
}
function migrateChar(c){if(c.speed==null)c.speed=(RACES[c.race]||{v:9}).v||9;if(!c.slotsUsed)c.slotsUsed=[];if(!c.spells)c.spells=((CLASSES[c.cls]||{}).sp||[]).slice();if(!c.conds)c.conds=[];if(!c.ds)c.ds={s:0,f:0};
  if(c.xp==null)c.xp=XPT[Math.max(0,Math.min(19,(+c.lvl||1)-1))];
  if(!c.hd)c.hd=(CLASSES[c.cls]||{hd:8}).hd;
  if(c.hdLeft==null)c.hdLeft=+c.lvl||1;
}
migrate();

/* ---------- sauvegarde (navigateur) ---------- */
const campName=()=>(S.scenario&&S.scenario.type==='libre'?'Aventure libre':'Brumecreuse')+' · '+S.party.map(h=>h.name).join(', ');
const setSync=t=>$('#sync').textContent=t;
function save(){
  if(booted)S.lastPlay=Date.now();
  if(S.story.length>80)S.story=S.story.slice(-80);
  if(S.rolls.length>40)S.rolls=S.rolls.slice(-40);
  for(const h of S.party)if(h.hp>0){h.ds={s:0,f:0};h.stable=false;h.dead=false}
  const ent=IDX.list.find(x=>x.id===IDX.cur);if(ent){ent.name=campName();ent.at=Date.now()}
  if(booted)IDX.at=Date.now();MEM[IDX.cur]=S;dbLater();
  try{localStorage.setItem(keyOf(IDX.cur),JSON.stringify(S));localStorage.setItem(IDX_K,JSON.stringify(IDX));setSync('Sauvegardé dans ce navigateur')}catch(e){setSync('Sauvegarde impossible : mémoire du navigateur pleine ?')}
}

/* ---------- dés ---------- */
const d=n=>1+Math.floor(Math.random()*n);
function rollF(f,adv=0){
  const s=String(f).replace(/\s+/g,'').toLowerCase().replace(/^d/,'1d');
  if(!/^[+-]?(\d*d\d+|\d+)([+-](\d*d\d+|\d+))*$/.test(s))return null;
  let tot=0,parts=[],nat=null,onlyD20=true,cnt=0;
  for(const m of s.matchAll(/([+-]?)(\d*)d(\d+)|([+-]?)(\d+)/g)){
    if(m[3]){const sgn=m[1]==='-'?-1:1,n=Math.min(+(m[2]||1),50),f=+m[3];
      for(let i=0;i<n;i++){cnt++;
        if(f===20&&n===1&&adv){const a=d(20),b=d(20),k=adv>0?Math.max(a,b):Math.min(a,b);parts.push(`d20(${a},${b})→${k}`);tot+=sgn*k;nat=k}
        else{const r=d(f);parts.push(`d${f}:${r}`);tot+=sgn*r;if(f===20)nat=r}
        if(f!==20)onlyD20=false}}
    else if(m[5]){const v=(m[4]==='-'?-1:1)*+m[5];tot+=v;parts.push(sg(v))}
  }
  if(!(onlyD20&&cnt===1))nat=null;
  return{tot,det:parts.join(' '),nat};
}
/* animation et son des dés */
let actx=null;
function rattle(){if(!SET.sound)return;try{
  actx=actx||new (window.AudioContext||window.webkitAudioContext)();const t0=actx.currentTime;
  for(let i=0;i<7;i++){const len=0.035,buf=actx.createBuffer(1,actx.sampleRate*len,actx.sampleRate),d=buf.getChannelData(0);
    for(let j=0;j<d.length;j++)d[j]=(Math.random()*2-1)*(1-j/d.length)**2;
    const src=actx.createBufferSource();src.buffer=buf;const f=actx.createBiquadFilter();f.type='bandpass';f.frequency.value=1800+Math.random()*2200;f.Q.value=2;
    const g=actx.createGain();g.gain.value=0.5*(1-i/8);src.connect(f).connect(g).connect(actx.destination);src.start(t0+i*0.07+Math.random()*0.03)}
}catch(e){}}
const calm=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
let dieT=null;
function dieFx(label,r){
  const o=$('#dieFx'),n=$('#dieN');if(!o)return;clearInterval(dieT);clearTimeout(o._h);
  o.hidden=false;o.className=r.nat===20?'crit':r.nat===1?'fail':'';$('#dieL').textContent=label;rattle();
  const end=()=>{n.textContent=r.tot;o.classList.add('done');$('#dieL').textContent=label+(r.nat===20?' · Réussite critique !':r.nat===1?' · Échec critique !':'');o._h=setTimeout(()=>{o.hidden=true},1700)};
  if(calm()){end();return}
  let k=0;o.classList.add('spin');dieT=setInterval(()=>{n.textContent=1+Math.floor(Math.random()*20);if(++k>9){clearInterval(dieT);o.classList.remove('spin');end()}},60);
}
function record(label,r){
  dieFx(label,r);if(r.nat===20||r.nat===1)setTimeout(()=>epic(r.nat===20?'crit':'fail',r.nat===20?'⚡ COUP CRITIQUE !':'💥 ÉCHEC CRITIQUE…'),calm()?0:900);if(r.nat===20){ach('crit');S.sess=S.sess||{};S.sess.crits=(S.sess.crits||0)+1}if(r.nat===1)ach('fumble');
  S.rolls.push({l:label,tot:r.tot,det:r.det,nat:r.nat});save();
  const box=$('#res');box.className='res';void box.offsetWidth;
  box.classList.add('pop');if(r.nat===20)box.classList.add('crit');if(r.nat===1)box.classList.add('fail');
  $('#resN').textContent=r.tot;
  $('#resD').textContent=label+' · '+r.det+(r.nat===20?' · Réussite critique !':r.nat===1?' · Échec critique !':'');
  renderHist();
}
function renderHist(){
  $('#hist').innerHTML=S.rolls.slice().reverse().map(x=>`<li><span>${esc(x.l)}<br><span class="muted">${esc(x.det)}</span></span><b>${esc(x.tot)}</b></li>`).join('')||'<li class="muted">Aucun jet pour l\'instant</li>';
}
let advMode=0;
$('#dBtns').innerHTML=[4,6,8,10,12,20,100].map(f=>`<button data-f="${f}">d${f}</button>`).join('');
$('#dBtns').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  const n=Math.max(1,Math.min(20,+$('#dN').value||1)),m=+$('#dM').value||0,f=+b.dataset.f;
  const form=`${n}d${f}${m?sg(m):''}`;const r=rollF(form,f===20&&n===1?advMode:0);
  record(form+(f===20&&n===1&&advMode?(advMode>0?' (avantage)':' (désavantage)'):''),r);});
$('#adv3').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;advMode=+b.dataset.a;
  for(const x of $('#adv3').children)x.setAttribute('aria-pressed',x===b)});
$('#fF').addEventListener('submit',e=>{e.preventDefault();const f=$('#fI').value;const r=rollF(f,advMode);
  if(!r){$('#resD').textContent='Formule non reconnue. Exemple : 2d6+3';return}record(f,r)});

$('#dieFx').addEventListener('click',()=>{$('#dieFx').hidden=true});

/* voix */
function stopSpeak(){try{speechSynthesis.cancel()}catch(e){}}
/* chaque personnage a sa voix : **Nom** : « … » est lu avec une voix et un ton différents */
function frVoices(){try{const v=speechSynthesis.getVoices();const fr=v.filter(x=>/^fr(-|_)FR/i.test(x.lang));return fr.length?fr:v.filter(x=>/^fr/i.test(x.lang))}catch(e){return[]}}
function voiceFor(name){const V=frVoices();if(!name)return{v:V[0],p:1,r:1};let h=0;for(const ch of name)h=(h*31+ch.charCodeAt(0))>>>0;
  const gruff=/(orc|ogre|nain|naine|géant|troll|seigneur|chef|capitaine|garde|forgeron)/i.test(name),soft=/(dame|fille|reine|elfe|sœur|soeur|enfant|fée)/i.test(name);
  return{v:V.length>1?V[1+h%(V.length-1)]:V[0],p:gruff?0.55+(h%10)/50:soft?1.25+(h%10)/40:0.75+(h%13)/20,r:0.88+(h%7)/40}}
function speakParts(t){const out=[],re=/\*\*([^*\n]{1,40})\*\*\s*:\s*«([^»]+)»/g;let i=0,m;t=String(t);
  while((m=re.exec(t))){if(m.index>i)out.push({w:'',t:t.slice(i,m.index)});out.push({w:m[1].trim(),t:m[2]});i=re.lastIndex}if(i<t.length)out.push({w:'',t:t.slice(i)});
  return out.map(x=>({...x,t:x.t.replace(/\*+/g,'').replace(/\n+/g,' ').trim()})).filter(x=>x.t)}
function speak(t){try{
  if(!('speechSynthesis' in window))return;stopSpeak();
  for(const p of speakParts(t)){const u=new SpeechSynthesisUtterance(p.t);u.lang='fr-FR';const vv=voiceFor(p.w);if(vv.v)u.voice=vv.v;u.pitch=vv.p;u.rate=vv.r;speechSynthesis.speak(u)}
  }catch(e){}}

/* dictée */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let rec=null,recBase='',recSaid='';
function micUI(on){const b=$('#micB');b.setAttribute('aria-pressed',String(on));b.classList.toggle('on',on);b.textContent=on?'■ Arrêter':'🎤 Dicter';
  $('#sayT').placeholder=on?'J\'écoute… parlez maintenant.':`Que fait ${C().name} ?`}
function stopMic(){if(rec){try{rec.stop()}catch(e){}}}
function abortMic(){if(rec){rec.onresult=null;try{rec.abort()}catch(e){}}if(DIC&&dicOn){dicOn=false;DIC.stop().catch(()=>{})}}
let DIC=null,dicOn=false;
function startMic(){if(busy||rec)return;stopSpeak();
  try{rec=new SR()}catch(e){rec=null;return}
  rec.lang='fr-FR';rec.interimResults=true;rec.continuous=!SET.autoSend;rec.maxAlternatives=1;
  recBase=$('#sayT').value.trim();recSaid='';
  rec.onresult=e=>{let f='',i='';for(const r of e.results)r.isFinal?f+=r[0].transcript:i+=r[0].transcript;recSaid=(f+i).trim();$('#sayT').value=(recBase?recBase+' ':'')+recSaid};
  rec.onerror=e=>{const m={'not-allowed':'Micro refusé. Autorisez le micro pour ce site dans les réglages du navigateur.','service-not-allowed':'Micro refusé. Autorisez le micro pour ce site dans les réglages du navigateur.','no-speech':'Je n\'ai rien entendu. Touchez « Dicter » et parlez.','audio-capture':'Aucun micro trouvé sur cet appareil.','network':'La dictée a besoin d\'une connexion Internet.'}[e.error];if(e.error!=='aborted')$('#aiNote').textContent=m||'Dictée interrompue. Réessayez.'};
  rec.onend=()=>{rec=null;micUI(false);if(SET.autoSend&&recSaid&&!busy)send($('#sayT').value)};
  try{rec.start();micUI(true)}catch(e){rec=null;micUI(false)}}
if(ART){$('#aTog').hidden=true;
  /* dans claude.ai, le micro passe par la dictée de Claude (capacité « dictation ») */
  if(window.claude&&window.claude.use)window.claude.use('dictation').then(d=>{if(!d)return;DIC=d;$('#micB').hidden=false;$('#aTog').hidden=false;
    const show=extra=>{$('#sayT').value=[recBase,recSaid,extra].filter(Boolean).join(' ')};
    d.onPartial(({text})=>show(text));
    d.onFinal(({text})=>{recSaid=[recSaid,text].filter(Boolean).join(' ');show('')});
    d.onState(({state})=>{const on=state==='listening';micUI(on);if(on){dicOn=true;return}
      if(dicOn){dicOn=false;if(SET.autoSend&&recSaid&&!busy)send($('#sayT').value)}})}).catch(()=>{});
  $('#micB').onclick=()=>{if(!DIC)return;if(dicOn){DIC.stop().catch(()=>{});return}if(busy)return;stopSpeak();
    recBase=$('#sayT').value.trim();recSaid='';DIC.start().catch(e=>{micUI(false);$('#aiNote').textContent=e&&e.code==='not_granted'?'Dictée refusée : vous pouvez toujours écrire.':'Dictée indisponible pour le moment.'})}}
else if(SR){$('#micB').hidden=false;$('#micB').onclick=()=>rec?stopMic():startMic()}else $('#aTog').hidden=true;

/* jets contre la mort */
function deathSave(c,nat){
  const r=nat?{nat,tot:nat,det:nat+' (dés de la table)'}:rollF('1d20');let t;
  if(r.nat===20){ach('saved');c.hp=1;c.ds={s:0,f:0};c.conds=c.conds.filter(x=>x!=='Inconscient');t=`20 naturel ! ${c.name} reprend connaissance avec 1 PV.`}
  else{if(r.tot>=10)c.ds.s++;else c.ds.f+=r.nat===1?2:1;
    if(c.ds.f>=3){c.dead=true;t=`${c.name} : ${r.tot}. Troisième échec… ${c.name} est mort.`}
    else if(c.ds.s>=3){c.stable=true;ach('saved');t=`${c.name} : ${r.tot}. Troisième réussite : ${c.name} est stable, inconscient mais hors de danger.`}
    else t=`${c.name} : ${r.tot}${r.nat===1?' (1 naturel, deux échecs)':''}. Jets contre la mort : ${c.ds.s} réussite(s), ${c.ds.f} échec(s).`}
  record('Jet contre la mort : '+c.name,r);return t;
}
function dsHtml(c){
  if(c.hp>0)return '';
  const dots=(n,cl)=>[0,1,2].map(i=>`<i class="${i<n?cl:''}"></i>`).join('');
  const st=c.dead?`<b class="neg">${esc(c.name)} est mort.</b> Un sort de résurrection, peut-être ?`:c.stable?`${esc(c.name)} est stable. Un soin le relève.`:`${esc(c.name)} est inconscient.`;
  return `<div class="ds"><p>${st}</p><div class="row"><span>Réussites <span class="dots">${dots(c.ds.s,'ok')}</span></span><span>Échecs <span class="dots">${dots(c.ds.f,'ko')}</span></span>${c.dead||c.stable?'':`<button class="pri" data-ds="${S.party.indexOf(c)}">Jet contre la mort</button>`}</div></div>`;
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ds]');if(!b||busy)return;const c=S.party[+b.dataset.ds];if(!c||c.hp>0||c.dead||c.stable)return;
  const t=deathSave(c);S.story.push({r:'roll',t});save();renderSheet();renderFeed();
  if(S.combat.active&&getKey())askGM()});

/* ---------- fiche ---------- */
const C=()=>S.party[S.cur]||S.party[0];
const isBrume=()=>!S.scenario||S.scenario.type!=='libre';
const heroBy=n=>S.party.find(h=>h.name.toLowerCase()===String(n||'').toLowerCase().trim());
const skB=(name,ab,c=C())=>mod(c.ab[ab])+(c.sk[name]||0)*pbOf(c.lvl);
function renderTop(){
  const c=C();
  $('#party').innerHTML=S.party.map((h,i)=>`<button class="pc" data-pc="${i}" aria-pressed="${i===S.cur}"><span class="av">${h.img?`<img src="${h.img}" alt="">`:esc(initials(h.name))}</span><b>${esc(h.name)}</b><small>Niv. ${h.lvl} · PV ${h.hp}/${h.hpMax} · CA ${h.ac}${i===S.cur?` · ${h.gold} po`:''}</small>${h.hp<=0?`<small class="neg">${h.dead?'Mort':h.stable?'Stable':'Inconscient'}</small>`:h.conds.length?`<small class="cd">${esc(h.conds.join(', '))}</small>`:''}<span class="hpbar"><i style="width:${Math.max(0,Math.min(100,h.hp/h.hpMax*100))}%"></i></span></button>`).join('')+`<button class="pc add" id="addHero" aria-label="Ajouter un héros">+ Héros</button>`;
  $('#hpNow').textContent=c.hp;$('#hpMaxV').textContent=c.hpMax;$('#pb').textContent=sg(pbOf(c.lvl));
  const nx=XPT[Math.min(19,c.lvl)];$('#xpNow').textContent=c.lvl>=20?`${c.xp} XP (maximum)`:`${c.xp} / ${nx} XP`;$('#xpBar').style.width=(c.lvl>=20?100:Math.max(0,Math.min(100,(c.xp-XPT[c.lvl-1])/(nx-XPT[c.lvl-1])*100)))+'%';$('#hdLeft').textContent=`${c.hdLeft} / ${c.lvl} (d${c.hd})`;
  $('#sayT').placeholder=`Que fait ${c.name} ?`;
  $('#rmHero').hidden=S.party.length<2;
  if(booted&&typeof coinsPc==='function'&&S.party.reduce((a,h)=>a+coinsPc(h),0)>=10000)ach('rich');
}
function setCur(i){if(i<0||i>=S.party.length)return;S.cur=i;save();renderSheet();renderFeed()}
$('#party').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='addHero'){openNew('add');return}setCur(+b.dataset.pc)});
function renderSheet(){
  const c=C();
  for(const el of document.querySelectorAll('[data-c]'))if(document.activeElement!==el){if(el.type==='checkbox')el.checked=!!c[el.dataset.c];else el.value=c[el.dataset.c]??''}
  $('#abs').innerHTML=AB.map(([k,n,a])=>`<div class="ab"><label for="ab-${k}">${n}</label><button data-rab="${k}" aria-label="Test de ${n}">${sg(mod(c.ab[k]))}</button><input id="ab-${k}" type="number" min="1" max="30" data-ab="${k}" value="${esc(c.ab[k])}" aria-label="Valeur de ${n}"></div>`).join('');
  const PF=['○','●','◆'],PFN=['non maîtrisée','maîtrisée','expertise'];
  $('#sks').innerHTML=SK.map(([n,a])=>{const v=c.sk[n]||0;return`<button class="pf" data-skp="${esc(n)}" aria-label="${esc(n)} : ${PFN[v]}. Changer">${PF[v]}</button><button class="bn" data-rsk="${esc(n)}" aria-label="Lancer ${esc(n)}">${sg(skB(n,a))}</button><span>${esc(n)} <span class="muted small">(${AB.find(x=>x[0]===a)[2]})</span></span>`}).join('');
  $('#wps').innerHTML=c.weapons.map((w,i)=>{const m=mod(c.ab[w.a])+(w.b||0),dm=w.s?'':sg(m);return`<div class="wp"><span><button class="itn" data-wi="${i}"><b>${esc(w.n)}</b></button><br><span class="muted">Attaque ${sg(m+pbOf(c.lvl))} · Dégâts ${esc(w.d)}${dm}</span></span><button data-wat="${i}">Attaque</button><button data-wdg="${i}">Dégâts</button></div>`}).join('');
  $('#dsBox').innerHTML=c.hp>0?`<div class="dsmini"><span>Réussites <span class="dots">${[0,1,2].map(i=>`<i class="${i<c.ds.s?'ok':''}"></i>`).join('')}</span></span><span>Échecs <span class="dots">${[0,1,2].map(i=>`<i class="${i<c.ds.f?'ko':''}"></i>`).join('')}</span></span></div>`:dsHtml(c);
  $('#portrait').innerHTML=c.img?`<img src="${c.img}" alt="Portrait de ${esc(c.name)}">`:`<span>${esc(initials(c.name))}</span>`;$('#imgDel').hidden=!c.img;
  $('#conds').innerHTML=c.conds.length?c.conds.map((k,i)=>`<span class="chip">${esc(k)}<button class="x" data-cd="${i}" aria-label="Retirer l'état ${esc(k)}">✕</button></span>`).join(''):'<span class="muted">Aucun état</span>';
  $('#svs').innerHTML=AB.map(([k,n,a])=>{const p=saveProf(c,k);return`<span class="pf" title="${p?'Maîtrisé':'Non maîtrisé'}">${p?'●':'○'}</span><button class="bn" data-rsv="${k}" aria-label="Jet de sauvegarde de ${n}">${sg(svB(c,k))}</button><span>${n}</span>`}).join('');
  $('#pPass').textContent=10+skB('Perception','sag',c);$('#initB').textContent=sg(mod(c.ab.dex));
  renderClassCard(c);
  const sm=slotMax(c);$('#slotsCard').hidden=!sm.length&&!c.spells.length&&!castOf(c).ab;renderMagic(c);
  $('#slots').innerHTML=sm.map((n,l)=>n?`<div class="slr"><span>Niveau ${l+1}</span><span>${Array.from({length:n},(_,k)=>`<input type="checkbox" data-sl="${l}:${k}" aria-label="Emplacement de niveau ${l+1} utilisé" ${k<(c.slotsUsed[l]||0)?'checked':''}>`).join('')}</span><span class="muted">${n-Math.min(n,c.slotsUsed[l]||0)} / ${n}</span></div>`:'').join('');
  $('#items').innerHTML=c.items.map((t,i)=>`<li><button class="itn${itemDesc(c,t)?'':' nodesc'}" data-iv="${i}">${esc(t)}</button><button class="x" data-it="${i}" aria-label="Retirer">✕</button></li>`).join('');
  renderTop();
}
$('#sheet').addEventListener('input',e=>{const el=e.target;
  if(el.dataset.c){const k=el.dataset.c;C()[k]=el.type==='checkbox'?el.checked:['lvl','ac','hpMax','gold','speed','hpTmp','pc','pa','pe','pp'].includes(k)?(+el.value||0):el.value;
    if(k==='hpMax')C().hp=Math.min(C().hp,C().hpMax);save();renderTop();}
  if(el.dataset.ab){C().ab[el.dataset.ab]=+el.value||10;save();clearTimeout(el._t);el._t=setTimeout(()=>{if(document.activeElement!==el)renderSheet()},600)}});
$('#sheet').addEventListener('change',e=>{const el=e.target;
  if(el.dataset.sl){const[l]=el.dataset.sl.split(':').map(Number);const c=C();const n=slotMax(c)[l];c.slotsUsed[l]=Math.max(0,Math.min(n,(c.slotsUsed[l]||0)+(el.checked?1:-1)));save();renderSheet();return}
  if(el.dataset.ab)renderSheet();});
function toDice(r){go('dice');}
$('#sheet').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const c=C();
  if(b.dataset.skp){const n=b.dataset.skp;c.sk[n]=((c.sk[n]||0)+1)%3;save();renderSheet();$(`[data-skp="${CSS.escape(n)}"]`).focus();return}
  if(b.id==='initB'){record('Initiative',rollF('1d20'+sg(mod(c.ab.dex)),advMode));go('dice');return}
  if(b.dataset.rsv){const k=b.dataset.rsv;record('Sauvegarde de '+AB.find(x=>x[0]===k)[1],rollF('1d20'+sg(svB(c,k)),advMode));go('dice')}
  if(b.dataset.sp){openSpell(b.dataset.sp);return}
  if(b.id==='spAdd'){const n=$('#spSel').value;if(n&&!c.spells.includes(n)){c.spells.push(n);save();renderSheet()}return}
  if(b.dataset.rab){const k=b.dataset.rab;record('Test de '+AB.find(x=>x[0]===k)[1],rollF('1d20'+sg(mod(c.ab[k])),advMode));go('dice')}
  if(b.dataset.rsk){const n=b.dataset.rsk,a=SK.find(x=>x[0]===n)[1];record(n,rollF('1d20'+sg(skB(n,a)),advMode));go('dice')}
  if(b.dataset.wat){const w=c.weapons[+b.dataset.wat];record('Attaque : '+w.n,rollF('1d20'+sg(mod(c.ab[w.a])+pbOf(c.lvl)+(w.b||0)),advMode));go('dice')}
  if(b.dataset.wdg){const w=c.weapons[+b.dataset.wdg];const r=rollF(w.d+(w.s?'':sg(mod(c.ab[w.a])+(w.b||0))));if(r){record('Dégâts : '+w.n,r);go('dice')}}
  if(b.dataset.iv){openItem(c.items[+b.dataset.iv]);return}
  if(b.dataset.wi){const w=c.weapons[+b.dataset.wi];openItem(w.n,`Attaque ${sg(mod(c.ab[w.a])+pbOf(c.lvl)+(w.b||0))} · Dégâts ${w.d}${w.s?'':sg(mod(c.ab[w.a])+(w.b||0))}`);return}
  if(b.dataset.it){loseItem(c,+b.dataset.it);save();renderSheet()}
  if(b.dataset.cd){c.conds.splice(+b.dataset.cd,1);save();renderSheet()}
});
/* description d'un objet : note propre au héros (écrite par la table ou le MJ), sinon fiche SRD */
const ikey=t=>norm(t).trim();
function itemDesc(c,t){return (c.inotes||{})[ikey(t)]||(itemInfo(t)||{}).x||''}
let itCur='';
function openItem(t,extra){const c=C();itCur=t;const inf=itemInfo(t),note=(c.inotes||{})[ikey(t)]||'';
  $('#itT').textContent=t;
  $('#itB').innerHTML=(extra?`<p><b>${esc(extra)}</b></p>`:'')+(inf?`<p>${esc(inf.x)}</p>${inf.t.toLowerCase()!==t.toLowerCase()?`<p class="muted small">Fiche : ${esc(inf.t)} (règles 5e)</p>`:''}`:note?'':'<p class="muted">Pas encore de description pour cet objet.</p>');
  $('#itN').value=note;$('#itAsk').disabled=busy;$('#itD').showModal()}
$('#itN').addEventListener('input',()=>{const c=C();c.inotes=c.inotes||{};const v=$('#itN').value.trim();if(v)c.inotes[ikey(itCur)]=v;else delete c.inotes[ikey(itCur)];save()});
$('#itD').addEventListener('close',()=>renderSheet());
$('#itNo').onclick=()=>$('#itD').close();
$('#itAsk').onclick=()=>{if(busy)return;if(!getKey()){$('#itD').close();openSet('Ajoutez votre clé API Claude pour réveiller le Maître du Jeu.');return}const c=C();$('#itD').close();
  S.story.push({r:'note',h:1,t:`${c.name} examine son objet « ${itCur} ». Décris-le dans "item_notes" de ${c.name} (2 phrases au plus : apparence, effet en jeu, valeur ou origine si connue). Dans le récit, une seule phrase, sans faire avancer l'action ; garde la même scène et le même combat.`});save();go('adv');askGM()};
/* dégâts à un héros : PV temporaires, puis forme sauvage, puis PV ; la concentration demande un JS de Constitution */
function hurtHero(c,n){n=Math.max(0,Math.round(n));if(!n)return;const total=n;const tmp=Math.min(+c.hpTmp||0,n);c.hpTmp=(+c.hpTmp||0)-tmp;n-=tmp;
  if(c.ws&&n>0){const a=Math.min(c.ws.hp,n);c.ws.hp-=a;const over=n-a;if(c.ws.hp<=0){const b=c.ws.n;c.ws=null;S.story.push({r:'note',t:`${c.name} reprend sa forme normale (la forme de ${b} tombe à 0 PV)${over?` et subit ${over} dégâts de plus`:''}.`})}n=over}
  c.hp=Math.max(0,c.hp-n);if(c.hp<=0&&S.combat)S.combat.down=1;
  if(c.conc){if(c.hp<=0)endConc(c,'inconscient');else c.concDC=Math.max(c.concDC||0,10,Math.floor(total/2))}
  if(c.hp<=0&&c.ws)c.ws=null}
function healHero(c,n){if(c.hp<=0&&!c.ws&&n>0&&!c.dead)ach('saved');if(c.ws){c.ws.hp=Math.min(c.ws.hpMax,c.ws.hp+n);return}c.hp=Math.min(c.hpMax,c.hp+n)}
function endConc(c,why){if(!c.conc)return;const sp=c.conc.sp;c.conc=null;c.concDC=0;
  if(S.combat&&S.combat.zones)S.combat.zones=S.combat.zones.filter(z=>!(z.by===c.name&&z.conc));
  S.story.push({r:'note',t:`${c.name} perd sa concentration : ${sp} prend fin${why?` (${why})`:''}.`})}
function gainXp(n,fx,c=C(),quiet){
 c.xp=Math.max(0,(+c.xp||0)+n);if(n>0)fx.push({t:`+${n} XP`,c:'pos'});
  while(c.lvl<20&&c.xp>=XPT[c.lvl]){c.lvl++;const g=Math.max(1,c.hd/2+1+mod(c.ab.con)+((RACES[c.race]||{}).hp||0)+(c.cls==='Ensorceleur'?1:0));c.hpMax+=g;c.hp+=g;c.hdLeft++;
    fx.push({t:`Niveau ${c.lvl} ! +${g} PV max`,c:'pos'});if(!quiet){S.lvlq=S.lvlq||[];S.lvlq.push({n:c.name,l:c.lvl,g});ach('level');if(c.lvl>=5)ach('lvl5')}
    for(const f of (FEATS[c.cls]||[]).filter(f=>f[0]===c.lvl))fx.push({t:`Nouvelle aptitude : ${f[1]}`,c:'pos'});
    if(pbOf(c.lvl)>pbOf(c.lvl-1))fx.push({t:`Bonus de maîtrise ${sg(pbOf(c.lvl))}`,c:'pos'});
    const sm=slotMax(c),pm=slotMax({...c,lvl:c.lvl-1});if(sm.length>pm.length)fx.push({t:`Sorts de niveau ${sm.length} débloqués`,c:'pos'});}
}
/* ---------- règles : sauvegardes, classe, magie ---------- */
const castOf=c=>(CLASSES[c.cls]||{}).cast||{};
const saveProf=(c,k)=>((CLASSES[c.cls]||{}).sv||[]).includes(k)||(c.cls==='Roublard'&&k==='sag'&&c.lvl>=15)||(c.cls==='Moine'&&c.lvl>=14);
const magSv=c=>(c.items||[]).reduce((a,t)=>{const i=itemInfo(t);return a+((i&&i.mg&&i.mg.sv)||0)},0);
const svB=(c,k)=>mod(c.ab[k])+(saveProf(c,k)?pbOf(c.lvl):0)+magSv(c);
function spellStats(c){const K=castOf(c);if(!K.ab)return null;const m=mod(c.ab[K.ab]),pb=pbOf(c.lvl);
  const lim=K.k==='known'?(KNOWN[c.cls]||[])[c.lvl-1]:Math.max(1,m+(K.t==='half'?Math.floor(c.lvl/2):c.lvl));
  return{ab:K.ab,dc:8+pb+m,atk:pb+m,can:(CANTRIPS[c.cls]||[])[c.lvl-1]||0,lim,k:K.k}}
function renderClassCard(c){const F=FEATS[c.cls];if(!F){$('#clsSum').textContent='';$('#clsF').innerHTML='';$('#clsN').textContent='';return}const K=CLASSES[c.cls];
  $('#clsSum').textContent=`${K.sum} Dé de vie d${K.hd}. Sauvegardes : ${K.sv.map(k=>AB_N[k]).join(', ')}. ${K.arm}`;
  $('#clsF').innerHTML=F.filter(f=>f[0]<=c.lvl).map(f=>`<details><summary><span class="muted">Niv. ${f[0]}</span> ${esc(f[1])}</summary><p>${esc(f[2])}</p></details>`).join('');
  const nx=F.filter(f=>f[0]===c.lvl+1);$('#clsN').textContent=c.lvl<20?(nx.length?`Au niveau ${c.lvl+1} : ${nx.map(f=>f[1]).join(', ')}.`:`Au niveau ${c.lvl+1} : plus de PV et de puissance.`):'Niveau maximum atteint.'}
const cnt=(l,n,m)=>`<span${n>m?' class="neg" title="Plus que le nombre permis par les règles"':''}>${l} <b>${n} / ${m}</b></span>`;
function renderMagic(c){const st=spellStats(c);
  $('#spSt').innerHTML=st?`<span>Caractéristique <b>${AB_N[st.ab]}</b></span><span>DD des sorts <b>${st.dc}</b></span><span>Attaque de sort <b>${sg(st.atk)}</b></span>${cnt('Sorts mineurs',c.spells.filter(n=>(spellBy(n)||{}).l===0).length,st.can)}${cnt(st.k==='known'?'Sorts connus':'Sorts préparés',c.spells.filter(n=>(spellBy(n)||{l:1}).l>0).length,st.lim)}`:'';
  const by={};for(const n of c.spells){const l=(spellBy(n)||{l:'?'}).l;(by[l]=by[l]||[]).push(n)}
  $('#spL').innerHTML=Object.keys(by).sort().map(l=>`<div class="spl"><span class="lab">${l==='0'?'Sorts mineurs':l==='?'?'Autres':'Niveau '+l}</span><span class="chips">${by[l].map(n=>`<button class="chip" data-sp="${esc(n)}">${esc(n)}</button>`).join('')}</span></div>`).join('')||'<p class="muted">Aucun sort.</p>';
  const L=CLASS_LETTER[c.cls],mx=slotMax(c).length;
  const av=SPELLS.filter(x=>(!L||x.k.includes(L))&&x.l<=mx&&!c.spells.includes(x.n)&&(x.l>0||st));
  $('#spSel').innerHTML=Array.from({length:10},(_,l)=>{const g=av.filter(x=>x.l===l);return g.length?`<optgroup label="${l?'Niveau '+l:'Sorts mineurs'}">${g.map(x=>`<option>${esc(x.n)}</option>`).join('')}</optgroup>`:''}).join('');
  $('#spAddRow').hidden=!av.length}
function spellHtml(x){return`<p class="muted">${x.l?'Niveau '+x.l:'Sort mineur'} · ${esc(x.e)}${x.r?' · rituel':''}${x.c?' · concentration':''}</p><p><b>Incantation</b> ${esc(x.t)} · <b>Portée</b> ${esc(x.p)} · <b>Durée</b> ${esc(x.d)}</p><p>${esc(x.x)}</p><p class="muted">Classes : ${[...x.k].map(k=>Object.keys(CLASS_LETTER).find(c=>CLASS_LETTER[c]===k)).join(', ')}</p>`}
let spOpen=null;
function openSpell(n){spOpen=n;const x=spellBy(n);$('#spT').textContent=n;$('#spB').innerHTML=x?spellHtml(x):'<p class="muted">Sort ajouté à la main.</p>';$('#spDel').hidden=!C().spells.includes(n);$('#spD').showModal()}
$('#spNo').onclick=()=>$('#spD').close();
$('#spDel').onclick=()=>{const c=C();c.spells=c.spells.filter(x=>x!==spOpen);save();renderSheet();$('#spD').close()};
$('#cls-dl').innerHTML=Object.keys(CLASSES).map(k=>`<option value="${k}">`).join('');
$('#race-dl').innerHTML=Object.keys(RACES).map(k=>`<option value="${k}">`).join('');

/* fiche de monstre façon bloc de statistiques */
/* comportement en combat selon l'intelligence (INT) et la nature du monstre */
function monBrain(m){const I=m.ab[3],t=m.t,fear=/Mort-vivant|Créature artificielle|Vase|Plante|Élémentaire/.test(t),beast=/Bête/.test(t);
  let k,x;
  if(I<=3){k='Instinct';x=`attaque la créature la plus proche ou celle qui vient de le blesser ; fonce en ligne droite, ne contourne ni les obstacles ni les zones de sorts tant qu'il ne les sent pas (le feu visible l'effraie s'il est une bête) ; ne fait pas de plan`}
  else if(I<=7){k='Rusé mais simple';x=`vise la cible qui semble la plus faible ou isolée à sa portée ; attaque en meute (tactique de groupe, prise en tenaille) ; évite le feu et les dangers évidents ; recule quand il est blessé`}
  else if(I<=11){k='Tacticien';x=`se met à couvert derrière les obstacles, tire de loin s'il a une arme à distance ; encercle et prend en tenaille ; cible les lanceurs de sorts et les soigneurs ; utilise portes, terrain difficile et passages étroits ; évite les zones de sorts ; se désengage plutôt que de subir des attaques d'opportunité`}
  else{k='Stratège';x=`coordonne ses alliés et donne des ordres ; reste hors de portée de mêlée s'il combat à distance ou lance des sorts ; vise en priorité le héros qui se concentre sur un sort, le soigneur ou le plus dangereux ; utilise le terrain et les zones contre les héros ; garde des ressources, prépare des actions ; négocie, trompe ou fuit quand le combat est perdu`}
  const mor=fear?`ne fuit jamais et ne se rend pas`:beast?`fuit quand il tombe sous la moitié de ses PV ou si le feu le menace`:I>=8?`se rend, négocie ou fuit sous le quart de ses PV ou quand la moitié de son groupe est tombée`:`fuit sous le tiers de ses PV ou si son chef tombe`;
  return {k,x,mor,t:`${k} (INT ${I}) : ${x} ; moral : ${mor}.`}}
function monHtml(m){const AB=['FOR','DEX','CON','INT','SAG','CHA'];
  return `<div class="statb"><p class="muted">${esc(m.t)} · FP ${m.fp} (${m.xp} XP)</p>
  <p><b>CA</b> ${esc(m.ca)} · <b>PV</b> ${m.pv} (${esc(m.dv)}) · <b>Vitesse</b> ${esc(m.v)}</p>
  <div class="sab">${m.ab.map((v,i)=>`<span><b>${AB[i]}</b>${v} (${monMod(v)})</span>`).join('')}</div>
  ${m.d?`<p class="small">${esc(m.d)}</p>`:''}${m.tr?m.tr.map(t=>`<p>${fmtStat(t)}</p>`).join(''):''}
  <p class="brain">🧠 <b>${esc(monBrain(m).k)}</b> : ${esc(monBrain(m).x)}. <i>Moral : ${esc(monBrain(m).mor)}.</i></p>
  <h4>Actions</h4>${m.at.map(t=>`<p>${fmtStat(t)}</p>`).join('')}${m.sp?`<h4>Sorts</h4><p>${esc(m.sp)}</p>`:''}</div>`}
const fmtStat=t=>{const i=t.indexOf(' : ');return i>0&&i<60?`<b><i>${esc(t.slice(0,i))}.</i></b> ${esc(t.slice(i+3))}`:esc(t)};
/* onglet Règles */
const xpTable=()=>`<table class="ft xpt"><thead><tr><th>Niveau</th><th>XP</th><th>Maîtrise</th></tr></thead><tbody>${XPT.map((x,i)=>`<tr><td>${i+1}</td><td>${x.toLocaleString('fr-FR')}</td><td>${sg(pbOf(i+1))}</td></tr>`).join('')}</tbody></table>`;
function renderRules(){const q=norm($('#rQ').value).trim();const hit=t=>!q||norm(t).includes(q);
  const sec=(title,body,open)=>`<details class="card rl"${open?' open':''}><summary><h2>${esc(title)}</h2></summary>${body}</details>`;
  let h=RULES.filter(([t,b])=>hit(t+' '+b)).map(([t,b])=>sec(t,b.split('\n\n').map(p=>p==='[[XP]]'?xpTable():`<p>${esc(p).replace(/\n/g,'<br>')}</p>`).join(''),!!q)).join('');
  const cl=Object.entries(CLASSES).filter(([n,K])=>hit(n+' '+K.sum+' '+(FEATS[n]||[]).map(f=>f[1]+' '+f[2]).join(' ')));
  if(cl.length)h+=sec('Les classes',cl.map(([n,K])=>`<details class="sub"${q?' open':''}><summary><b>${n}</b> <span class="muted">d${K.hd} · ${K.sv.map(k=>AB_N[k]).join('/')}${K.cast?' · magie '+AB_N[K.cast.ab]:''}</span></summary><p>${esc(K.sum)}</p><p class="muted">${esc(K.arm)}</p><table class="ft"><tbody>${(FEATS[n]||[]).filter(f=>hit(n+' '+f[1]+' '+f[2])||hit(n)).map(f=>`<tr><td>${f[0]}</td><td><b>${esc(f[1])}</b><br>${esc(f[2])}</td></tr>`).join('')}</tbody></table></details>`).join(''),!!q);
  const rc=Object.entries(RACES).filter(([n,R])=>hit(n+' '+R.t));
  if(rc.length)h+=sec('Les races',rc.map(([n,R])=>`<p><b>${n}</b> — ${Object.entries(R.b).map(([k,v])=>AB_N[k]+' +'+v).join(', ')}. ${esc(R.t)}</p>`).join(''),!!q);
  const mo=MONSTERS.filter(m=>hit(m.n+' '+m.t+' '+m.at.join(' ')+' '+(m.tr||[]).join(' ')+' '+(m.sp||'')));
  if(mo.length)h+=sec('Le bestiaire',`<p class="muted">Monstres des règles 5e, rangés par facteur de puissance (FP). Le Maître du Jeu s'en sert pour les combats.</p>`+mo.map(m=>`<details class="sub"${q&&mo.length<4?' open':''}><summary><b>${esc(m.n)}</b> <span class="muted">FP ${m.fp} · CA ${esc(String(m.ca).split(' ')[0])} · PV ${m.pv}</span></summary>${monHtml(m)}</details>`).join(''),!!q);
  const cf=$('#rC').value,lf=$('#rL').value;
  const sp=SPELLS.filter(x=>(!cf||x.k.includes(cf))&&(lf===''||x.l===+lf)&&hit(x.n+' '+x.x+' '+x.e));
  $('#rules').innerHTML=h;
  $('#rSp').innerHTML=sp.map(x=>`<details class="sub"><summary><b>${esc(x.n)}</b> <span class="muted">${x.l?'niv. '+x.l:'mineur'} · ${esc(x.e)}${x.c?' · C':''}${x.r?' · R':''}</span></summary>${spellHtml(x)}</details>`).join('')||'<p class="muted">Aucun sort trouvé.</p>';
  $('#rSpD').open=!!q&&sp.length>0;$('#rSpN').textContent=`${sp.length} sort${sp.length>1?'s':''}`}
$('#rC').innerHTML='<option value="">Toutes les classes</option>'+Object.entries(CLASS_LETTER).map(([n,l])=>`<option value="${l}">${n}</option>`).join('');
$('#rL').innerHTML='<option value="">Tous les niveaux</option><option value="0">Sorts mineurs</option>'+[1,2,3,4,5,6,7,8,9].map(l=>`<option value="${l}">Niveau ${l}</option>`).join('');
for(const id of ['#rQ','#rC','#rL'])$(id).addEventListener('input',renderRules);

function note(t){S.story.push({r:'note',t});save();renderFeed()}
$('#srB').onclick=()=>{const c=C();if(c.hdLeft<1){$('#restMsg').textContent="Plus de dés de vie : il faut un repos long.";return}
  const r=rollF(`1d${c.hd}${sg(mod(c.ab.con))}`),g=Math.max(0,r.tot),b=c.hp;c.hp=Math.min(c.hpMax,c.hp+g);c.hdLeft--;c.wsUsed=0;if(castOf(c).t==='pact')c.slotsUsed=[];
  record('Repos court (dé de vie)',r);go('sheet');$('#restMsg').textContent=`Repos court : +${c.hp-b} PV.`;renderSheet();
  note(`Repos court d'une heure : ${c.name} dépense un dé de vie et récupère ${c.hp-b} PV (${c.hp}/${c.hpMax}).`);renderTop()};
$('#lrB').onclick=()=>{const c=C();c.hp=c.hpMax;c.hdLeft=c.lvl;c.slotsUsed=[];c.wsUsed=0;c.ws=null;save();$('#restMsg').textContent='Repos long : PV, dés de vie et emplacements de sorts restaurés.';
  note(`Repos long de huit heures : ${c.name} récupère tous ses PV (${c.hp}/${c.hpMax}), ses dés de vie et ses emplacements de sorts.`);renderSheet()};
$('#rmHero').onclick=()=>{if(S.party.length<2)return;const c=C();ask(`Retirer ${c.name} du groupe ?`,'Sa fiche sera supprimée. Le reste de la partie ne change pas.',()=>{S.party.splice(S.cur,1);S.cur=0;note(`${c.name} quitte le groupe.`);renderSheet()})};
$('#dmgB').onclick=()=>{const c=C();let n=+$('#hpAmt').value||0;const t=Math.min(+c.hpTmp||0,n);c.hpTmp=(+c.hpTmp||0)-t;n-=t;c.hp=Math.max(0,c.hp-n);save();renderSheet()};
$('#healB').onclick=()=>{C().hp=Math.min(C().hpMax,C().hp+(+$('#hpAmt').value||0));save();renderTop()};
$('#wAdd').onclick=()=>{const n=$('#wN').value.trim(),dd=$('#wD').value.trim()||'1d6';if(!n)return;
  if(!rollF(dd)){$('#wD').value='';$('#wD').placeholder='ex. 1d8';return}
  C().weapons.push({n,a:$('#wA').value,d:dd});$('#wN').value='';$('#wD').value='';save();renderSheet()};
$('#imgI').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
  try{const bmp=await createImageBitmap(f);const z=160,cv=document.createElement('canvas');cv.width=cv.height=z;const g=cv.getContext('2d');
    const s0=Math.min(bmp.width,bmp.height);g.drawImage(bmp,(bmp.width-s0)/2,(bmp.height-s0)/2,s0,s0,0,0,z,z);
    C().img=cv.toDataURL('image/jpeg',0.82);save();renderSheet();renderFeed()}catch(x){$('#imgMsg').textContent="Image illisible. Essayez un fichier JPEG ou PNG."}};
$('#imgDel').onclick=()=>{delete C().img;save();renderSheet();renderFeed()};
$('#cSel').innerHTML=CONDS.map(k=>`<option>${k}</option>`).join('');
$('#cAdd').onclick=()=>{const c=C(),k=$('#cSel').value;if(!c.conds.includes(k)){c.conds.push(k);save();renderSheet()}};
$('#itF').addEventListener('submit',e=>{e.preventDefault();const v=$('#itI').value.trim();if(!v)return;const f=gainItem(C(),v);$('#itI').value='';if(f.length)note(`${C().name} : ${f.join(', ')}.`);save();renderSheet()});

/* ---------- journal ---------- */
/* ---------- journal : sous-onglets, recherche, nouveautés ---------- */
const JT=[['quest','🎯 Quêtes'],['npc','👥 PNJ'],['clue','🔎 Indices'],['lore','📚 Fiches'],['chron','📜 Chroniques'],['notes','✏️ Notes']];
let qf='',jEdit='';
const jNew=k=>k==='lore'?S.lore.filter(x=>x.n).length:(S.journal[k]||[]).filter(x=>x.n).length;
function jBadge(){const n=['quest','npc','clue','lore'].reduce((a,k)=>a+jNew(k),0),b=document.querySelector('nav button[data-t=jour]');if(!b)return;
  b.innerHTML='Journal'+(n?` <span class="nbadge" aria-label="${n} nouveautés">${n}</span>`:'')}
function jItem(k,x,i){const raw=x.t;let body;
  if(jEdit===k+':'+i)return `<li><form class="row jed" data-ed="${k}:${i}" style="flex:1"><input value="${esc(raw)}" style="flex:1" aria-label="Modifier"><button class="pri">OK</button></form></li>`;
  if(k==='npc'){const m=raw.match(/^([^:]{1,60})\s*:\s*(.*)$/s);body=m?`<b>${esc(m[1])}</b>${m[2]?` <span class="muted">${esc(m[2])}</span>`:''}`:esc(raw)}
  else body=(x.h?`<span class="qh">${esc(x.h)}</span> `:'')+esc(raw);
  return `<li class="${x.d?'done':''}${x.n?' new':''}">${k==='quest'?`<input type="checkbox" data-q="${i}" ${x.d?'checked':''} aria-label="Terminée">`:''}<span>${body}${x.n?' <i class="ndot" title="Nouveau"></i>':''}</span><button class="x" data-ed="${k}:${i}" aria-label="Modifier">✎</button><button class="x" data-del="${k}:${i}" aria-label="Supprimer">✕</button></li>`}
function renderJ(){
  if(SET.jt==='ach')SET.jt='quest';const jt=SET.jt||'quest';
  renderLore();
  const Q=S.journal.quest.map((x,i)=>[x,i]),heroes=[...new Set(Q.map(([x])=>x.h).filter(Boolean))];
  if(qf&&qf!=='-'&&!heroes.includes(qf))qf='';
  $('#qHero').innerHTML=heroes.length?[['','Toutes'],['-','Groupe'],...heroes.map(h=>[h,h])].map(([v,l])=>`<button data-qf="${esc(v)}" aria-pressed="${qf===v}">${esc(l)}</button>`).join(''):'';
  const okH=([x])=>!qf||(qf==='-'?!x.h:x.h===qf);
  const act=Q.filter(([x])=>!x.d).filter(okH),done=Q.filter(([x])=>x.d).filter(okH);
  $('#l-quest').innerHTML=act.map(([x,i])=>jItem('quest',x,i)).join('')||'<li class="muted">Aucune quête en cours</li>';
  $('#l-questd').innerHTML=done.map(([x,i])=>jItem('quest',x,i)).join('');$('#qDoneBox').hidden=!done.length;$('#qDoneBox summary').textContent=`Quêtes terminées (${done.length})`;
  for(const k of ['npc','clue'])$('#l-'+k).innerHTML=S.journal[k].map((x,i)=>[x,i]).reverse().map(([x,i])=>jItem(k,x,i)).join('')||'<li class="muted">Rien pour l\'instant</li>';
  renderChron();
  if(document.activeElement!==$('#jNotes'))$('#jNotes').value=S.journal.notes||'';
  const A=S.ach||{},cnt={quest:S.journal.quest.filter(x=>!x.d).length,npc:S.journal.npc.length,clue:S.journal.clue.length,lore:S.lore.length,chron:(S.chron||[]).length,notes:''};
  $('#jTabs').innerHTML=JT.map(([k,l])=>`<button role="tab" data-jt="${k}" aria-selected="${k===jt}">${l}${cnt[k]!==''&&cnt[k]!==0?` <small>${cnt[k]}</small>`:''}${jNew(k)?'<i class="ndot"></i>':''}</button>`).join('');
  {const tb=$('#jTabs'),sel=tb.querySelector('[aria-selected=true]');if(sel&&(sel.offsetLeft<tb.scrollLeft||sel.offsetLeft+sel.offsetWidth>tb.scrollLeft+tb.clientWidth))tb.scrollLeft=sel.offsetLeft-12}
  const q=$('#jQ').value.trim();
  for(const p of document.querySelectorAll('#jour .jp'))p.hidden=!!q||p.dataset.jp!==jt;
  $('#jRes').hidden=!q;if(q)jSearch(q);
  jBadge();
}
/* les nouveautés du panneau affiché sont « vues » : le point disparaît au prochain affichage */
function jSeen(){if($('#jour').hidden)return;const jt=SET.jt||'quest';const L=jt==='lore'?S.lore:S.journal[jt];if(!L||!L.some(x=>x.n))return;for(const x of L)delete x.n;save();jBadge()}
function jSearch(q){const n=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase(),Q=n(q);const hit=t=>n(t).includes(Q);
  const mark=t=>{const T=String(t),i=n(T).indexOf(Q);return i<0?esc(T):esc(T.slice(0,i))+'<mark>'+esc(T.slice(i,i+q.length))+'</mark>'+esc(T.slice(i+q.length))};
  const grp=[['🎯 Quêtes',S.journal.quest.filter(x=>hit(x.t)).map(x=>(x.d?'✔ ':'')+mark(x.t))],['👥 PNJ',S.journal.npc.filter(x=>hit(x.t)).map(x=>mark(x.t))],['🔎 Indices',S.journal.clue.filter(x=>hit(x.t)).map(x=>mark(x.t))],
    ['📚 Fiches',S.lore.filter(c=>hit(c.name+' '+c.keys+' '+c.text)).map(c=>`<b>${mark(c.name)}</b> : ${mark(c.text)}`)],['📜 Chroniques',(S.chron||[]).filter(c=>hit(c.t)).map(c=>{const T=c.t.replace(/\*+/g,''),i=n(T).indexOf(Q);return '… '+mark(T.slice(Math.max(0,i-80),i+120))+' …'})],
    ['✏️ Notes',hit(S.journal.notes)?S.journal.notes.split(/\n+/).filter(hit).map(mark):[]],['📖 Histoire',S.story.filter(m=>!m.h&&m.r==='gm'&&hit(m.t)).slice(-5).map(m=>{const T=m.t.replace(/\*+/g,''),i=n(T).indexOf(Q);return '… '+mark(T.slice(Math.max(0,i-80),i+120))+' …'})]].filter(g=>g[1].length);
  $('#jRes').innerHTML=grp.length?grp.map(([t,L])=>`<h3>${t}</h3><ul class="list">${L.map(x=>`<li><span>${x}</span></li>`).join('')}</ul>`).join(''):`<p class="muted">Rien ne correspond à « ${esc(q)} ».</p>`}
$('#jQ').addEventListener('input',renderJ);
$('#jTabs').addEventListener('click',e=>{const b=e.target.closest('[data-jt]');if(!b)return;jSeen();SET.jt=b.dataset.jt;saveSet();$('#jQ').value='';jEdit='';renderJ();setTimeout(jSeen,50)});
$('#qHero').addEventListener('click',e=>{const b=e.target.closest('[data-qf]');if(!b)return;qf=b.dataset.qf;renderJ()});
$('#jour').addEventListener('submit',e=>{e.preventDefault();const f=e.target;
  if(f.dataset.ed){const[k,i]=f.dataset.ed.split(':'),v=f.querySelector('input').value.trim();if(v&&S.journal[k][+i])S.journal[k][+i].t=v;jEdit='';save();renderJ();return}
  if(!f.dataset.l)return;const i=f.querySelector('input'),v=i.value.trim();if(!v)return;const it={t:v};if(f.dataset.l==='quest'&&qf&&qf!=='-')it.h=qf;S.journal[f.dataset.l].push(it);i.value='';save();renderJ()});
$('#jour').addEventListener('click',e=>{const ed=e.target.closest('button[data-ed]');if(ed){jEdit=ed.dataset.ed;renderJ();const inp=$('#jour form.jed input');if(inp){inp.focus();inp.select()}return}
  const b=e.target.closest('[data-del]');if(!b)return;const[k,i]=b.dataset.del.split(':');const t=S.journal[k][+i];if(!t)return;
  ask('Supprimer ?',`« ${t.t.slice(0,120)} » sera retiré du journal.`,()=>{S.journal[k].splice(+i,1);save();renderJ()})});
$('#jour').addEventListener('change',e=>{if(e.target.dataset.q){const q=S.journal.quest[+e.target.dataset.q];q.d=e.target.checked;delete q.n;save();renderJ();if(q.d)toast('🎯 Quête terminée',q.t)}});
$('#jour').addEventListener('keydown',e=>{if(e.key==='Escape'&&jEdit){jEdit='';renderJ()}});
$('#jNotes').addEventListener('input',e=>{S.journal.notes=e.target.value;save()});

/* ---------- fiches du monde ---------- */
const norm=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const keysOf=c=>[c.name,...String(c.keys||'').split(',')].map(k=>norm(k).trim()).filter(k=>k.length>=3);
function activeLore(){
  const recent=norm(S.story.slice(-8).map(m=>m.t).join(' ')+' '+S.memory);
  return S.lore.filter(c=>c.always||keysOf(c).some(k=>recent.includes(k)));
}
const LORE_TYPES=['PNJ','Lieu','Objet','Faction','Règle','Autre'];
let loreEdit=null;
function renderLore(){
  const act=new Set(activeLore().map(c=>c.id));
  $('#loreL').innerHTML=S.lore.length?S.lore.map(c=>`<li class="lore${act.has(c.id)?' on':''}${c.n?' new':''}"><span><b>${esc(c.name)}</b>${c.n?' <i class="ndot" title="Nouveau"></i>':''} <small class="muted">${esc(c.type||'Autre')}${c.always?' · toujours rappelée':act.has(c.id)?' · rappelée en ce moment':''}${c.by==='gm'?' · par le MJ':''}</small><br>${esc(c.text)}</span><button class="x" data-le="${esc(c.id)}" aria-label="Modifier">Modifier</button></li>`).join(''):'<li class="muted">Aucune fiche. Ajoutez un PNJ, un lieu ou une règle maison que le Maître du Jeu ne doit jamais oublier.</li>';
}
function openLore(id){loreEdit=id||null;const c=S.lore.find(x=>x.id===id)||{name:'',type:'PNJ',keys:'',text:'',always:false};
  $('#lfN').value=c.name;$('#lfT').value=c.type||'Autre';$('#lfK').value=c.keys||'';$('#lfX').value=c.text;$('#lfA').checked=!!c.always;$('#lfDel').hidden=!id;$('#loreD').showModal()}
$('#lfT').innerHTML=LORE_TYPES.map(t=>`<option>${t}</option>`).join('');
$('#loreAdd').onclick=()=>openLore();
$('#loreL').addEventListener('click',e=>{const b=e.target.closest('[data-le]');if(b)openLore(b.dataset.le)});
$('#lfNo').onclick=()=>$('#loreD').close();
$('#lfOk').onclick=()=>{const name=$('#lfN').value.trim(),text=$('#lfX').value.trim();if(!name||!text){$('#lfN').focus();return}
  const d={name,type:$('#lfT').value,keys:$('#lfK').value.trim(),text:text.slice(0,1200),always:$('#lfA').checked};
  const c=S.lore.find(x=>x.id===loreEdit);if(c)Object.assign(c,d);else S.lore.push({id:Date.now().toString(36),by:'me',...d});
  save();renderLore();$('#loreD').close()};
$('#lfDel').onclick=()=>{S.lore=S.lore.filter(x=>x.id!==loreEdit);save();renderLore();$('#loreD').close()};

/* ---------- aventure ---------- */
const md=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>').split(/\n{2,}/).map(p=>`<p>${p.replace(/\n/g,'<br>')}</p>`).join('');
let busy=false;
const getKey=()=>{if(ART)return 'forfait';try{return localStorage.getItem(KEY_K)||''}catch(e){return ''}};
function checkHtml(ck,id){return `<div class="check"><span>Jet demandé${ck.who?` à <b>${esc(ck.who)}</b>`:''} : <b>${esc(ck.label)}</b> (${esc(ck.dice||'1d20')}${sg(+ck.bonus||0)})${ck.dc?` · DD ${esc(ck.dc)}`:''}</span><button data-ck="1">🎲 Lancer ici</button><span class="tbl"><label class="muted" for="${id}">ou vos dés :</label><input id="${id}" type="number" inputmode="numeric" placeholder="${/contre la mort/i.test(ck.label)?'d20':'Total'}"><button data-ckv="1">Valider</button></span></div>`}
function renderFeed(){
  const last=S.story.length-1;
  const vis=S.story.map((m,i)=>m.h?-1:i).filter(i=>i>=0),cut=!feedAll&&vis.length>FEED_N?vis[vis.length-FEED_N]:0;
  $('#feed').innerHTML=(cut?`<div class="more"><button data-more="1">📜 Voir le début de l'histoire (${vis.filter(i=>i<cut).length} messages)</button></div>`:'')+S.story.map((m,i)=>{
    if(m.h||i<cut)return '';
    if(m.r==='me')return`<div class="me">${m.who&&S.party.length>1?`<b>${esc(m.who)} : </b>`:''}${esc(m.t)}</div>`;
    if(m.r==='roll')return`<div class="roll">🎲 ${esc(m.t)}</div>`;
    if(m.r==='note')return`<div class="roll note">${esc(m.t)}</div>`;
    let h=`<div class="gm"><div class="who">Maître du Jeu${'speechSynthesis' in window?`<button class="lis" data-say="${i}">Écouter</button>`:''}</div>${md(m.t)}`;
    if(m.fx&&m.fx.length)h+=`<div class="fx">${m.fx.map(f=>`<span class="${f.c||''}">${esc(f.t)}</span>`).join('')}</div>`;
    if(i===last&&m.ck)h+=checkHtml(m.ck,'ckV');
    if(i===last&&!m.ck&&m.ch&&m.ch.length)h+=`<div class="choices">${m.ch.map((c,j)=>`<button data-ch="${j}">${esc(c)}</button>`).join('')}</div>`;
    return h+'</div>';
  }).join('')+(!busy&&S.story.length&&S.story[last].r!=='gm'&&!S.pending.length?`<div class="choices cont"><button data-go="1" class="pri">Le Maître du Jeu continue ▶</button></div>`:'')+(busy?`<div class="gm" id="live"><div class="who">Maître du Jeu</div><div id="liveT" class="liveT"><p class="muted">Le Maître du Jeu réfléchit…</p></div></div>`:'');
  if(recapOffer&&!busy){$('#feed').insertAdjacentHTML('beforeend',`<div class="recap"><b>Bon retour, aventuriers !</b> Envie d'un rappel avant de reprendre ?<div class="choices"><button data-recap="1" class="pri">📜 Précédemment…</button><button data-recap="0">Non merci</button></div></div>`)}
  $('#sayB').disabled=busy;$('#micB').disabled=busy;renderSay();ambPlay(ambScene());
  renderCombat();renderShop();
  const down=S.party.filter(h=>h.hp<=0&&!h.dead&&!h.stable);$('#death').hidden=!down.length;$('#death').innerHTML=down.map(dsHtml).join('');
}
$('#feed').addEventListener('click',e=>{const b=e.target.closest('button');if(b)gmBtn(b)});
/* boutons du Maître du Jeu (jet demandé, choix), partagés par l'aventure et l'écran de combat */
function gmBtn(b){if(b.dataset.more){const y=document.documentElement.scrollHeight-scrollY;feedAll=true;renderFeed();scrollTo(0,document.documentElement.scrollHeight-y);return true}if(b.dataset.recap){if(b.dataset.recap==='1'&&!busy){if(getKey())recapGo();else openSet('Ajoutez votre clé API Claude pour réveiller le Maître du Jeu.')}else{recapOffer=false;renderFeed()}return true}if(b.dataset.say){speak(S.story[+b.dataset.say].t);return true}if(b.dataset.go){if(!busy)askGM();return true}if(!(b.dataset.ck||b.dataset.ckv||b.dataset.ch))return false;if(busy)return true;const m=S.story[S.story.length-1];if(!m||((b.dataset.ck||b.dataset.ckv)&&!m.ck))return true;
  let tv=null;if(b.dataset.ckv){const inp=b.closest('.check').querySelector('input');tv=parseInt(inp.value,10);if(!Number.isFinite(tv)){inp.focus();return true}}
  if((b.dataset.ck||b.dataset.ckv)&&/contre la mort/i.test(m.ck.label)){const c=heroBy(m.ck.who)||C();if(c.hp<=0&&!c.dead&&!c.stable){if(tv!=null)tv=Math.max(1,Math.min(20,tv));delete m.ck;S.story.push({r:'roll',t:deathSave(c,tv)});save();renderSheet();askGM();return}}
  if(b.dataset.ckv){const ck=m.ck;S.story.push({r:'roll',t:`${ck.who?ck.who+' : ':''}${ck.label} : ${tv} (dés de la table, total annoncé par le joueur)`});delete m.ck;save();askGM();return}
  if(b.dataset.ck){const ck=m.ck,adv=/1d20/.test(ck.dice||'1d20')?advMode:0;
    const r=rollF((ck.dice||'1d20')+sg(+ck.bonus||0),adv)||rollF('1d20'+sg(+ck.bonus||0),adv);
    record((ck.who?ck.who+' : ':'')+ck.label,r);
    const txt=`${ck.who?ck.who+' : ':''}${ck.label} : ${r.det} = ${r.tot}`+(r.nat===20?' (réussite critique !)':r.nat===1?' (échec critique !)':'');
    delete m.ck;S.story.push({r:'roll',t:txt});save();askGM();}
  if(b.dataset.ch){send(m.ch[+b.dataset.ch])}
  return true}
/* tour de table : chaque joueur annonce son action, puis tout part en un seul tour */
function nameLead(t){const n=norm(t).trim();return S.party.filter(h=>!h.dead).sort((a,b)=>b.name.length-a.name.length).find(h=>{const k=norm(h.name);return k&&n.startsWith(k)&&!/[a-z0-9]/.test(n.charAt(k.length))})}
const whoFor=t=>S.party.length>1&&nameLead(t)||C();
function queueAct(){const t=$('#sayT').value.trim();if(!t||busy)return;abortMic();const h=whoFor(t);
  S.pending=S.pending.filter(p=>p.who!==h.name);S.pending.push({who:h.name,t});$('#sayT').value='';
  const nx=S.party.find(x=>!x.dead&&x.hp>0&&!S.pending.some(p=>p.who===x.name));if(nx)S.cur=S.party.indexOf(nx);
  save();renderSheet();renderFeed();$('#sayT').focus()}
function renderSay(){const multi=S.party.length>1;
  $('#whoRow').hidden=!multi;$('#addB').hidden=!multi;
  if(multi)$('#whoCh').innerHTML=S.party.map((h,i)=>`<button type="button" data-who="${i}" aria-pressed="${i===S.cur}" class="${S.pending.some(p=>p.who===h.name)?'done':''}"${h.dead?' disabled':''}>${esc(h.name)}</button>`).join('');
  $('#pend').hidden=!S.pending.length;
  $('#pend').innerHTML=S.pending.map((p,i)=>`<li><span><b>${esc(p.who)} :</b> ${esc(p.t)}</span><button type="button" class="x" data-pd="${i}" aria-label="Retirer l'action de ${esc(p.who)}">✕</button></li>`).join('');
  $('#sayB').textContent=S.pending.length?`Envoyer (${S.pending.length+($('#sayT').value.trim()?1:0)})`:'Agir';
  $('#addB').textContent=`＋ Ajouter l'action de ${C().name} au tour`;}
$('#whoRow').addEventListener('click',e=>{const b=e.target.closest('[data-who]');if(b)setCur(+b.dataset.who)});
$('#pend').addEventListener('click',e=>{const b=e.target.closest('[data-pd]');if(!b)return;const p=S.pending.splice(+b.dataset.pd,1)[0];if(p&&!$('#sayT').value.trim()){$('#sayT').value=p.t;const h=heroBy(p.who);if(h)S.cur=S.party.indexOf(h)}save();renderSheet();renderFeed()});
$('#addB').onclick=queueAct;
$('#sayT').addEventListener('input',()=>{if(S.pending.length)renderSay()});
function send(t){t=(t||'').trim();if((!t&&!S.pending.length)||busy)return;stopSpeak();abortMic();if(!getKey()){openSet('Ajoutez votre clé API Claude pour réveiller le Maître du Jeu.');return}
  const acts=S.pending.slice();if(t){const h=whoFor(t);const i=acts.findIndex(p=>p.who===h.name);if(i>=0)acts.splice(i,1);acts.push({who:h.name,t})}
  for(const a of acts)S.story.push({r:'me',t:a.t,who:a.who});S.pending=[];$('#sayT').value='';save();askGM()}
$('#sayF').addEventListener('submit',e=>{e.preventDefault();send($('#sayT').value)});
$('#sayT').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send($('#sayT').value)}});

function sheetText(c){
  const pb=pbOf(c.lvl),sm=slotMax(c);
  return `${c.name}, ${c.race} ${c.cls} niveau ${c.lvl} (${c.xp} XP), dés de vie restants ${c.hdLeft} d${c.hd}. Passé : ${c.bg}. PV ${c.hp}/${c.hpMax}, CA ${c.ac}, ${c.gold} po, bonus de maîtrise ${sg(pb)}.
Caractéristiques : ${AB.map(([k,,a])=>`${a} ${c.ab[k]} (${sg(mod(c.ab[k]))})`).join(', ')}.
Compétences (bonus total) : ${SK.map(([n,a])=>`${n} ${sg(skB(n,a,c))}`).join(', ')}. Outils de voleur ${sg(mod(c.ab.dex)+(c.cls.toLowerCase().includes('roublard')?2*pb:pb))}.
Armes : ${c.weapons.map(w=>`${w.n} (attaque ${sg(mod(c.ab[w.a])+pb+(w.b||0))}, dégâts ${w.d}${w.s?'':sg(mod(c.ab[w.a])+(w.b||0))}${w.b?', magique':''})`).join(', ')}.
Inventaire (ce que le héros possède réellement) : ${c.items.map(t=>{const n=(c.inotes||{})[ikey(t)];return n?`${t} [${n.replace(/\n/g,' ')}]`:t}).join(' ; ')||'vide'}. Pièces : ${c.gold} po${c.pa?`, ${c.pa} pa`:''}${c.pc?`, ${c.pc} pc`:''}.
Vitesse ${c.speed||9} m${c.hpTmp?`, ${c.hpTmp} PV temporaires`:''}${c.align?`, alignement ${c.align}`:''}${c.insp?', a l\'inspiration':''}.${[['Traits',c.pTraits],['Idéaux',c.pIdeals],['Liens',c.pBonds],['Défauts',c.pFlaws]].filter(x=>x[1]).map(x=>` ${x[0]} : ${String(x[1]).replace(/\n/g,' ')}.`).join('')}
Jets de sauvegarde : ${AB.map(([k,,a])=>`${a} ${sg(svB(c,k))}`).join(', ')}.
Aptitudes de classe : ${(FEATS[c.cls]||[]).filter(f=>f[0]<=c.lvl).map(f=>f[1]).join(', ')||'voir capacités'}.${(()=>{const st=spellStats(c);return st?`
Magie : ${AB_N[st.ab]}, DD des sorts ${st.dc}, attaque de sort ${sg(st.atk)}. Sorts : ${c.spells.join(', ')||'aucun'}.`:c.spells.length?`
Sorts : ${c.spells.join(', ')}.`:''})()}
États : ${c.conds.length?c.conds.join(', '):'aucun'}.${c.conc?` CONCENTRATION : maintient ${c.conc.sp}.`:''}${c.ws?`\nFORME SAUVAGE : ${c.name} est un ${c.ws.n} (PV de la bête ${c.ws.hp}/${c.ws.hpMax} ; à 0, il reprend sa forme et le surplus de dégâts passe sur ses propres PV). Fiche de la bête : ${monText(monFind(c.ws.n))}`:''}${c.hp<=0?(c.dead?' MORT.':c.stable?' Inconscient mais STABLE.':` INCONSCIENT, jets contre la mort : ${c.ds.s} réussite(s), ${c.ds.f} échec(s).`):''}
Capacités : ${c.feats.replace(/\n/g,' ')}${sm.length?`
Emplacements de sorts restants : ${sm.map((n,l)=>`niv. ${l+1} ${n-Math.min(n,c.slotsUsed[l]||0)}/${n}`).join(', ')}.`:''}`;
}
function campaignText(){
  if(isBrume())return `CAMPAGNE « La Malédiction de Brumecreuse » : depuis trois lunes, une brume violette sort la nuit des marais autour du village de Brumecreuse. Ceux qui y entrent reviennent vides et murmurent « Vhaëzrith ». Élina, fille du bourgmestre, a disparu près du vieux moulin (récompense 500 PO).
SECRET DU MJ (à révéler peu à peu, par indices) : Vhaëzrith est un ancien dragon de brume endormi sous les marais. Le Culte de l'Œil Violet (tatouage d'œil violet) enlève des villageois pour voler leurs souvenirs et réveiller le dragon ; Élina est retenue dans les caves inondées sous le vieux moulin pour le rituel de la prochaine nouvelle lune. Grenouille l'aubergiste sait des choses mais a peur : son fils est l'un des « vides ». Fais avancer l'histoire en trois actes (enquête au village, marais et moulin, confrontation avec le culte puis réveil du dragon) avec des choix qui comptent.`;
  return `CAMPAGNE LIBRE imaginée par les joueurs : ${S.scenario.pitch||'une aventure de fantasy classique, au choix du MJ'}
Invente un monde cohérent avec ce point de départ : une intrigue en trois actes avec un secret à découvrir peu à peu, des PNJ marquants, des lieux évocateurs et des choix qui comptent. Note dans "memory" les éléments clés (noms, lieux, secret, fil de l'intrigue) pour rester cohérent d'un tour à l'autre. Il n'y a pas de carte : "location" vaut toujours "autre".`;
}
function prompt(){
  const j=S.journal;
  const hist=S.story.slice(-24).map(m=>(m.r==='gm'?'MJ : ':m.r==='roll'?'JET DU JOUEUR : ':m.r==='note'?'ÉVÉNEMENT : ':`JOUEUR${m.who?' ('+m.who+')':''} : `)+m.t).join('\n\n');
  return {system:`Tu es le Maître du Jeu d'une partie de Donjons & Dragons 5e, en français, pour un groupe de 1 à 6 héros, chacun joué par un joueur assis autour de la même table ; une seule personne tient l'appareil et lit ton récit à voix haute aux autres. Tu tutoies le héros à qui tu parles. Quand le groupe compte plusieurs héros, donne à chacun sa place dans la scène et nomme-les, pour que chaque joueur sache quand on parle de lui.

${campaignText()}

RÈGLES DE MJ :
- SOIS BREF : le récit est lu à voix haute à toute la table après chaque action. Va droit à l'essentiel : ce qui se passe, une image forte, une réplique de PNJ si utile, puis la question au joueur. Respecte la longueur demandée (voir INSTRUCTIONS DES JOUEURS) ; en combat, 2 à 4 phrases par réponse, quelle que soit la longueur choisie. Ne répète pas ce que le joueur vient d'annoncer, ne résume pas la scène déjà décrite, n'explique pas les règles. N'écris pas le jet demandé, son bonus ni son DD dans le récit : l'application les affiche déjà. Les dés des ennemis tiennent en une ligne courte (ex. « Goule : 16 contre CA 14, touché, 5 dégâts. »). Termine sur une situation ouverte. Ne décide jamais des actions, paroles ou pensées du joueur.
- Si l'action du joueur est incertaine (discrétion, vol, persuasion, attaque, perception…), raconte seulement la tentative et demande un jet dans "check" ; ne raconte PAS le résultat. Utilise le bonus exact de la fiche. Pour une attaque, demande d'abord le jet d'attaque (DD = CA de l'ennemi), puis, si elle touche, un jet de dégâts ("dice" comme "1d8+1d6" si attaque sournoise, "dc": 0).
- Si le dernier message est un JET DU JOUEUR, raconte la conséquence (réussite si total ≥ DD ; 20 naturel = critique).
- Tu lances toi-même les dés des ennemis et les annonces brièvement dans le récit. Combat dangereux mais juste ; à 0 PV le héros tombe inconscient.
- Reporte dans "npcs", "clues" et "quests" seulement les nouveautés, pas ce qui est déjà au journal.
- "choices" : 3 actions courtes que le joueur pourrait tenter (vide si un jet est demandé).
- XP (dans "heroes") : 0 le plus souvent. Donne l'XP des monstres vaincus selon les règles 5e (ex. gobelin 50, cultiste 25, bandit 25, loup 50, goule 200), et 50 à 300 XP pour une étape importante de l'enquête ou une belle idée. Paliers : niveau 2 à 300 XP, niveau 3 à 900, niveau 4 à 2 700, niveau 5 à 6 500.
- "memory" : réécris à chaque tour la mémoire de campagne complète, en 15 lignes courtes au plus : faits importants, décisions du joueur, promesses, alliés et ennemis, lieux visités, objectif en cours et où se trouve le héros. Garde ce qui compte de l'ancienne mémoire, car l'histoire récente qu'on t'envoie est limitée aux derniers échanges.
- "check" : mets "needed" à true seulement quand tu demandes un jet ; sinon false, avec label "", dice "1d20", bonus 0 et dc 0. "dc" vaut 0 quand il n'y a pas de DD (jet de dégâts).
- "heroes" : une entrée par héros touché ce tour, avec son nom exact, "hp" (variation des PV, négative pour des dégâts), "gold", "xp", objets gagnés ou perdus et "slots_used" (niveau de chaque emplacement de sort dépensé, ex. [1]). Ignore les héros que rien ne touche. L'XP d'un combat ou d'une étape se partage entre les héros présents.
- "check" : remplis "who" avec le nom du héros qui doit lancer, et utilise SON bonus.
- "next" : nom du héros qui doit agir maintenant (en combat, celui dont c'est le tour). Termine la narration en t'adressant à lui.
- "combat" : renvoie à chaque tour l'état du combat. "active" true pendant un combat ; liste chaque ennemi avec "hp" actuels, "hpMax", "ac" et "init" (son jet d'initiative, que tu tires une fois au début). Un ennemi vaincu reste avec hp 0. "round" commence à 1. Hors combat : active false, round 0, enemies []. Dès que tous les ennemis sont vaincus, en fuite ou se rendent, mets active false DANS LA MÊME RÉPONSE, raconte brièvement la fin du combat, accorde l'XP et enchaîne : ne laisse jamais la table sans réponse après un combat. Les initiatives des héros sont tirées par l'application et te sont données ; respecte l'ordre d'initiative et joue chaque ennemi à son tour.
- "lore_cards" : crée une fiche du monde pour chaque PNJ, lieu, objet ou faction IMPORTANT et durable qui apparaît (ou complète une fiche existante en reprenant son nom exact) : "name", "type" (PNJ, Lieu, Objet, Faction, Règle, Autre), "keys" (mots-clés séparés par des virgules, ex. surnoms) et "text" (2 à 4 phrases : apparence, rôle, ce que les héros savent, secrets à garder). Vide le plus souvent.
- Respecte toujours les INSTRUCTIONS DES JOUEURS : ton, difficulté (Facile : ennemis moins nombreux et DD plus bas ; Difficile : ennemis malins, DD plus hauts, ressources rares), longueur (Court : 2 à 4 phrases ; Moyen : 1 ou 2 courts paragraphes ; Long : 3 paragraphes au plus), sujets à éviter.
- En combat, "conditions" de chaque ennemi : ses états actuels (À terre, Effrayé…), liste vide sinon. "next" : nom exact du combattant (héros ou ennemi) dont c'est le tour quand tu t'arrêtes. Les joueurs peuvent corriger à la main PV, états ou initiative : reprends toujours les valeurs données dans COMBAT EN COURS.
- BESTIAIRE : pour tout combat, choisis de préférence des monstres du BESTIAIRE ci-dessous, adaptés au niveau du groupe (FP total raisonnable), et mets son nom exact dans "monster" de chaque ennemi (ex. name « Goule A », monster « Goule »). Utilise exactement ses PV, sa CA, ses attaques (bonus, dégâts, DD), ses capacités et ses sorts : les fiches complètes des monstres en combat te sont données à chaque tour. Joue-les selon leur nature (un gobelin fuit, un zombie avance sans peur, un mage garde ses distances).
- TACTIQUE DES ENNEMIS : chaque fiche donne un COMPORTEMENT calculé d'après l'intelligence (INT) et la nature du monstre. Respecte-le pour choisir à chaque tour son déplacement (cases "x", "y") et sa cible : une bête (INT 1 à 3) fonce sur le plus proche, un gobelin rusé cherche le plus faible et attaque en meute, un hobgobelin ou un bandit se met à couvert et encercle, un mage ou un dragon vise le lanceur de sorts et se tient hors de portée. Utilise les obstacles du plan et les distances données : avance par le chemin le plus court qui contourne les cases bloquées, reste à couvert pour tirer, ne traverse pas une zone de sort si le monstre est assez malin pour l'éviter. Respecte aussi son moral (fuite, reddition). Dis en une courte phrase ce que l'ennemi fait et pourquoi on le comprend (« le gobelin recule derrière la colonne et décoche une flèche vers Ysolde »), sans dévoiler de statistiques. Un monstre absent du bestiaire (créature propre à l'histoire) reste possible : "monster" vide, statistiques cohérentes avec les règles 5e. L'XP d'un monstre vaincu est celle de sa fiche.
- SORTS DES HÉROS : quand l'action dit « emplacement déjà décompté par l'application », ne remets pas ce niveau dans "slots_used". L'application gère la concentration des héros et leurs jets de Constitution pour la garder : ne les demande pas toi-même, une note te donne le résultat. Un sort de zone t'arrive avec ses cases et les créatures prises dedans : résous-le pour chacune (jets de sauvegarde des monstres avec leur fiche, dégâts, états).
- EFFETS DE SORTS EN JEU : la liste te donne les zones actives (mur de feu, toile, esprits gardiens…), leurs cases, leur effet et qui est dedans. Applique-les À CHAQUE TOUR : un monstre qui entre dans la zone, y commence ou y finit son tour (selon le sort) subit l'effet, que tu annonces avec les dégâts et mets à jour ses PV. Les monstres intelligents évitent les zones dangereuses s'ils le peuvent ; une zone qui bloque (mur de pierre, de glace) est infranchissable. Pour un sort de zone durable lancé par un monstre, ajoute-le dans "combat.effects_add" (rectangle x, y, w, h + effet) et retire-le avec "combat.effects_end" quand il prend fin.
- FORME SAUVAGE : un druide transformé utilise la fiche de la bête (PV, CA, attaques) ; il ne lance pas de sorts sauf au niveau 18.
- PLAN DE COMBAT : au début de chaque combat, dessine le terrain dans "combat.obstacles" avec des rectangles (x, y = coin haut gauche, w, h = largeur et hauteur en cases) qui correspondent à la scène décrite : murs d'une pièce, piliers, tables, arbres, rochers, eau, broussailles, feu, fosses, portes. Laisse des passages et de la place pour manœuvrer ; 4 à 12 rectangles suffisent. Ensuite, renvoie une liste vide si le terrain ne change pas, ou la liste COMPLÈTE si quelque chose change (mur détruit, feu qui se propage). Applique les effets : mur, rocher, arbre, colonne, fosse infranchissables ; meuble, broussailles, eau, feu = terrain difficile (chaque case coûte 3 m) ; abri partiel +2 CA et JS DEX, trois quarts +5, total = impossible à cibler ; un mur bloque la ligne de vue ; le feu inflige 1d10.
- En combat, place chaque ennemi sur le plateau ("x", "y") et déplace-les à leur tour ; "heroes_pos" seulement si un héros est déplacé de force (sinon liste vide). Tiens compte des distances (corps à corps : cases voisines, y compris en diagonale).
- "location" : id du lieu où se trouve le groupe (voir LIEUX), ou "autre".
- "heroes" : "item_notes" : quand un héros reçoit un objet magique, rare ou important pour l'histoire, décris-le en 1 ou 2 phrases (apparence, effet en jeu, charges) avec son nom exact ; vide pour l'équipement ordinaire.
- "heroes" : "conditions_add" et "conditions_remove" pour les états 5e (À terre, Empoisonné, Effrayé, Charmé, Agrippé, Entravé, Aveuglé, Étourdi, Paralysé, Neutralisé, Invisible, Épuisé…). Applique leurs effets (avantage, désavantage) dans tes demandes de jets.
- Un héros à 0 PV est inconscient : en combat, à son tour, demande-lui un jet contre la mort ("check" avec label "Jet contre la mort", dice "1d20", bonus 0, dc 10). L'application compte les réussites et les échecs ; un soin le relève.
- TOUR DE TABLE : plusieurs joueurs peuvent annoncer leurs actions en même temps (plusieurs entrées « JOUEUR (nom) » à la suite). Résous-les toutes, dans un ordre logique, en donnant à chaque héros son moment. Un seul jet peut être demandé par réponse : raconte jusqu'à la première action incertaine, demande son jet, et garde les actions restantes pour les réponses suivantes (rappelle-les alors).
- DÉS DE LA TABLE : les joueurs ont souvent leurs fiches papier et leurs vrais dés. Un jet marqué « dés de la table » donne le total annoncé par le joueur : accepte-le tel quel.
- PROJECTEUR : veille à ce que chaque joueur ait sa part. Si des héros sont signalés « en retrait », offre-leur une occasion d'agir (un PNJ qui s'adresse à eux, un détail que seul leur héros remarque, une question directe).
- Hors combat, termine souvent en demandant à tout le groupe ce qu'il fait, et pas toujours au même héros.
- OBJETS ET RESSOURCES : avant de résoudre une action, vérifie dans la fiche du héros qu'il a bien ce qu'il utilise (inventaire, armes, sorts, emplacements de sorts, pièces). S'il veut se servir d'un objet qu'il n'a pas (potion, corde, torche, outils de voleur, flèches…), dis-le-lui en une phrase et laisse-le choisir autre chose ou improviser avec ce qui l'entoure ; un objet banal présent dans la scène peut servir. Les descriptions entre crochets dans l'inventaire font foi (effets, charges). Un objet consommé ou perdu (potion bue, torche brûlée, flèches tirées, corde abandonnée, charge dépensée) est retiré avec "items_remove" ; une dépense d'argent passe par "gold" négatif.
- MARCHAND : quand les héros entrent chez un marchand, rencontrent un colporteur ou veulent acheter quelque chose, ouvre la boutique dans "shop" : open true, "name" (ex. « Forge de Brann »), "desc" (une phrase : le marchand et son humeur) et "items" : 6 à 15 articles cohérents avec le lieu et le marchand, prix en po selon les règles 5e (0.1 = 1 pa, 0.01 = 1 pc), "qty" (-1 si stock illimité) et "desc" (effet en jeu en une phrase). Ensuite, renvoie "items" vide tant que le stock ne change pas, ou la liste COMPLÈTE si tu changes le stock ou les prix (marchandage réussi, réassort). Les joueurs achètent et vendent eux-mêmes dans l'onglet Marchand : l'application gère l'argent et l'inventaire et te le signale ; ne refais pas ces transactions dans "heroes". Quand les héros quittent la boutique, mets open false. Hors boutique : open false, name "", desc "", items [].
- RÈGLES 5e : applique les règles officielles (SRD 5.1). Un héros ne lance que les sorts de sa fiche, en dépensant un emplacement du bon niveau (sauf sorts mineurs) ; respecte la concentration, les DD de sorts et les sauvegardes de la fiche, et les aptitudes de classe de son niveau (Rage, Attaque sournoise, Châtiment divin, Second souffle, Forme sauvage…). Pour un sort qui force une sauvegarde, demande le jet de sauvegarde de l'ennemi toi-même ; pour une attaque de sort, demande au héros son jet d'attaque avec son bonus d'attaque de sort.
- DIALOGUES : écris chaque réplique de PNJ sous la forme **Nom** : « réplique » (le nom en gras, puis la réplique entre guillemets), pour que l'application donne une voix à chaque personnage.
- "ambiance" : l'ambiance sonore de la scène, parmi ${Object.keys(AMB_N).filter(k=>k!=='combat').join(', ')} ; l'application joue sa propre musique pendant les combats.
- MOMENTS ÉPIQUES : sur un 20 naturel, un coup fatal ou un 1 naturel, rends le moment mémorable en une phrase (épique, ou drôle pour un 1), sans allonger le récit.
- QUÊTES PERSONNELLES : tôt dans l'aventure, crée pour chaque héros une quête personnelle liée à son passé, ses liens ou ses défauts (dans "quests" avec "hero" = son nom ; "hero" vide pour une quête du groupe). Fais-les avancer de temps en temps pour que chaque joueur ait son moment.
- TRÉSORS : quand c'est mérité (boss vaincu, coffre caché, quête accomplie), donne un objet magique de la liste OBJETS MAGIQUES (nom exact dans items_add), adapté au niveau : communs et peu communs aux niveaux 1 à 4, rares ensuite ; l'application applique ses effets (CA, sauvegardes, arme +1).
- Narration : **gras** permis, paragraphes séparés par une ligne vide.

OBJETS MAGIQUES (nom, rareté) : ${MAGIC.map(m=>`${m.n} (${m.r})`).join(' ; ')}.

BESTIAIRE (nom, FP, XP, CA, PV) : ${MONSTERS.map(m=>`${m.n} (FP ${m.fp}, ${m.xp} XP, CA ${parseInt(m.ca)}, PV ${m.pv})`).join(' ; ')}.`,
  user:`GROUPE (${S.party.length} héros). Héros qui viennent d'agir : ${lastActors()||C().name}.${quietText()}
${S.party.map(h=>'— '+sheetText(h)).join('\n\n')}

${isBrume()?`LIEUX (id : nom) : ${PLACES.map(p=>p.id+' : '+p.n).join(' ; ')}. Lieu actuel : ${S.map.at}.`:'LIEUX : aventure libre, pas de carte.'}

${combatText()}
${shopText()}

MÉMOIRE DE CAMPAGNE (tenue par toi) :
${S.memory||'(début de la partie)'}

INSTRUCTIONS DES JOUEURS (à respecter) : ton ${S.gm.tone} ; difficulté ${S.gm.diff} ; longueur du récit ${S.gm.len}${S.gm.avoid?` ; à éviter : ${S.gm.avoid}`:''}${S.gm.extra?` ; autres consignes : ${S.gm.extra}`:''}.

FICHES DU MONDE rappelées (faits établis, ne les contredis jamais) :
${activeLore().map(c=>`- ${c.name} (${c.type||'Autre'}) : ${c.text}`).join('\n')||'(aucune)'}
Autres fiches existantes : ${S.lore.filter(c=>!activeLore().includes(c)).map(c=>c.name).join(', ')||'aucune'}.

JOURNAL : Quêtes : ${j.quest.map(q=>q.t+(q.d?' (terminée)':'')).join(' ; ')||'aucune'}. PNJ : ${j.npc.map(x=>x.t).join(' ; ')||'aucun'}. Indices : ${j.clue.map(x=>x.t).join(' ; ')||'aucun'}.

HISTOIRE RÉCENTE :
${hist||'(rien encore)'}

${S.story.length?"Réponds en tant que Maître du Jeu à la dernière entrée de l'histoire.":"L'aventure commence : décris la scène d'ouverture, présente le crochet de l'intrigue et termine en demandant au groupe ce qu'il fait."}`};
}
function heroFx(c,h,fx){
  const tag=S.party.length>1?c.name+' : ':'';const n0=fx.length;
  const hp=Math.round(+h.hp||0);if(hp){const b=c.hp;if(hp<0)hurtHero(c,-hp);else healHero(c,hp);fx.push({t:`${tag}${sg(hp)} PV`,c:hp<0?'neg':'pos'});if(c.hp===0&&b>0)fx.push({t:`${tag}inconscient !`,c:'neg'});if(c.concDC)fx.push({t:`${tag}concentration : JS CON DD ${c.concDC}`,c:'neg'})}
  const g=Math.round(+h.gold||0);if(g){c.gold=Math.max(0,c.gold+g);fx.push({t:`${tag}${sg(g)} po`,c:g<0?'neg':'pos'})}
  for(const it of [].concat(h.items_add||[]))if(typeof it==='string'&&it){const f=gainItem(c,it);fx.push({t:`${tag}objet : ${it}`,c:'pos'});for(const t of f)fx.push({t:tag+t,c:'pos'})}
  for(const it of [].concat(h.item_notes||[]))if(it&&it.name&&it.text){c.inotes=c.inotes||{};c.inotes[ikey(it.name)]=String(it.text).slice(0,500)}
  for(const it of [].concat(h.items_remove||[]))if(typeof it==='string'&&it){const i=c.items.findIndex(x=>x.toLowerCase().includes(it.toLowerCase())||it.toLowerCase().includes(x.toLowerCase()));if(i>=0){fx.push({t:`${tag}perdu : ${c.items[i]}`,c:'neg'});loseItem(c,i)}}
  const sm=slotMax(c);for(const l of [].concat(h.slots_used||[])){const k=Math.round(+l)-1;if(k>=0&&k<sm.length&&(c.slotsUsed[k]||0)<sm[k]){c.slotsUsed[k]=(c.slotsUsed[k]||0)+1;fx.push({t:`${tag}sort de niveau ${k+1}`})}}
  for(const k of [].concat(h.conditions_add||[])){const n=CONDS.find(x=>x.toLowerCase()===String(k).toLowerCase().trim())||String(k).trim();if(n&&!c.conds.includes(n)){c.conds.push(n);fx.push({t:`${tag}état : ${n}`,c:'neg'})}}
  for(const k of [].concat(h.conditions_remove||[])){const i=c.conds.findIndex(x=>x.toLowerCase()===String(k).toLowerCase().trim());if(i>=0){fx.push({t:`${tag}n'est plus ${c.conds[i].toLowerCase()}`,c:'pos'});c.conds.splice(i,1)}}
  const xfx=[];gainXp(Math.max(0,Math.min(5000,Math.round(+h.xp||0))),xfx,c);for(const f of xfx)fx.push({t:tag+f.t,c:f.c});
}
function applyFx(o){
  const fx=[];
  for(const h of [].concat(o.heroes||[])){const c=heroBy(h&&h.name)||(S.party.length===1?S.party[0]:null);if(c)heroFx(c,h,fx)}
  for(const lc of [].concat(o.lore_cards||[]))if(lc&&lc.name&&lc.text){const ex=S.lore.find(x=>norm(x.name)===norm(lc.name));
    const d={type:LORE_TYPES.includes(lc.type)?lc.type:'Autre',keys:String(lc.keys||'').slice(0,200),text:String(lc.text).slice(0,1200)};
    if(ex){if(ex.by==='gm')Object.assign(ex,d)}else{S.lore.push({id:Date.now().toString(36)+S.lore.length,by:'gm',n:1,name:String(lc.name).slice(0,80),always:false,...d});fx.push({t:'Fiche du monde : '+lc.name})}}
  for(const n of [].concat(o.npcs||[]))if(n&&n.name){const t=`${n.name} : ${n.note||''}`;const ex=S.journal.npc.find(x=>x.t.toLowerCase().startsWith(String(n.name).toLowerCase()));if(ex)ex.t=t;else{S.journal.npc.push({t,n:1});fx.push({t:'Nouveau PNJ : '+n.name})}}
  for(const cl of [].concat(o.clues||[]))if(typeof cl==='string'&&cl&&!S.journal.clue.some(x=>x.t===cl)){S.journal.clue.push({t:cl,n:1});fx.push({t:'Nouvel indice'})}
  for(const q of [].concat(o.quests||[]))if(q&&q.title){const ex=S.journal.quest.find(x=>x.t.toLowerCase().includes(String(q.title).toLowerCase().slice(0,20)));if(ex){if(q.done&&!ex.d){ex.d=true;fx.push({t:'Quête terminée',c:'pos'})}}else{const qh=heroBy(q.hero);S.journal.quest.push({t:q.title,d:!!q.done,h:qh?qh.name:'',n:1});fx.push({t:qh?`Quête personnelle de ${qh.name}`:'Nouvelle quête'})}}
  if(typeof o.memory==='string'&&o.memory.trim())S.memory=o.memory.trim().slice(0,4000);
  return fx;
}
/* ---------- combat ---------- */
function updateCombat(cb){
  const was=S.combat.active;
  if(!cb||!cb.active){if(was){if((S.combat.enemies||[]).length&&!S.combat.down&&S.combat.enemies.every(e=>e.hp<=0))ach('flawless');for(const h of S.party){h.conc=null;h.concDC=0}S.combat={active:false,round:0,enemies:[],init:{},pos:{},zones:[]};S.story.push({r:'note',t:'Fin du combat.'})}return}
  if(!was){S.combat.start=S.story.length;S.combat.turn='';S.combat.obs={};S.combat.zones=[]}
  if(!S.combat.zones)S.combat.zones=[];
  for(const z of [].concat(cb.effects_add||[]).filter(z=>z&&z.spell).slice(0,6)){const cells=[];const x0=Math.max(0,Math.round(+z.x||0)),y0=Math.max(0,Math.round(+z.y||0));for(let x=x0;x<Math.min(GW,x0+Math.max(1,Math.round(+z.w||1)));x++)for(let y=y0;y<Math.min(GH,y0+Math.max(1,Math.round(+z.h||1)));y++)cells.push(x+','+y);
    const d=AREA[z.spell]||{};S.combat.zones=S.combat.zones.filter(o=>!(o.sp===z.spell&&o.by===(z.caster||'')));S.combat.zones.push({id:Date.now()+Math.random(),sp:String(z.spell),by:String(z.caster||''),cells,conc:false,tp:d.tp||'magie',e:String(z.effect||d.e||''),foe:1})}
  for(const n of [].concat(cb.effects_end||[]))S.combat.zones=S.combat.zones.filter(z=>norm(z.sp)!==norm(n));
  const ob=[].concat(cb.obstacles||[]).filter(o=>o&&OBST[o.type]);
  if(ob.length){const O={};for(const o of ob.slice(0,60)){const x0=Math.max(0,Math.round(+o.x||0)),y0=Math.max(0,Math.round(+o.y||0)),w=Math.max(1,Math.min(GW,Math.round(+o.w||1))),h=Math.max(1,Math.min(GH,Math.round(+o.h||1)));
    for(let x=x0;x<Math.min(GW,x0+w);x++)for(let y=y0;y<Math.min(GH,y0+h);y++)O[x+','+y]=o.type}S.combat.obs=O}
  if(!S.combat.obs)S.combat.obs={};
  const prevHp={};for(const e of S.combat.enemies||[])prevHp[e.name]=e.hp;
  S.combat.active=true;S.combat.round=Math.max(1,Math.round(+cb.round||1));
  S.combat.enemies=[].concat(cb.enemies||[]).filter(e=>e&&e.name).slice(0,20).map(e=>({name:String(e.name),hp:Math.max(0,Math.round(+e.hp||0)),...(()=>{const m=monFind(e.monster)||monFind(e.name);return {monster:m?m.n:'',hpMax:Math.max(1,Math.round(+e.hpMax||+e.hp||(m?m.pv:1))),ac:Math.round(+e.ac||(m?parseInt(m.ca):10))}})(),init:Math.round(+e.init||0),conds:[].concat(e.conditions||[]).filter(x=>typeof x==='string').slice(0,8)}));
  for(const e of S.combat.enemies)if(e.hp<=0&&prevHp[e.name]>0)onKill(e);
  const P=S.combat.pos=S.combat.pos||{};const cl=v=>(n,m)=>Math.max(0,Math.min(m-1,Math.round(+n||0)));const cx=cl(),cy=cl();
  for(const e of [].concat(cb.enemies||[]))if(e&&e.name&&(e.x||e.y))P[e.name]=[cx(e.x,GW),cy(e.y,GH)];
  for(const h of [].concat(cb.heroes_pos||[])){const hh=heroBy(h&&h.name);if(hh&&(h.x||h.y))P[hh.name]=[cx(h.x,GW),cy(h.y,GH)]}
  // placement par défaut : héros à gauche, ennemis à droite
  const free=(x,y)=>!blockAt(x,y)&&!Object.values(P).some(p=>p[0]===x&&p[1]===y);
  const place=(n,xs)=>{if(P[n]&&!blockAt(...P[n]))return;for(const x of xs)for(let k=0;k<GH;k++){const y=(Math.floor(GH/2)+(k%2?-1:1)*Math.ceil(k/2)+GH)%GH;if(free(x,y)){P[n]=[x,y];return}}};
  S.party.forEach(h=>place(h.name,[1,0,2,3]));S.combat.enemies.forEach(e=>place(e.name,[GW-2,GW-1,GW-3,GW-4]));
  const roll=[];for(const h of S.party)if(S.combat.init[h.name]==null){const r=rollF('1d20'+sg(mod(h.ab.dex)));S.combat.init[h.name]=r.tot;roll.push(`${h.name} ${r.tot}`)}
  if(roll.length)S.story.push({r:'roll',t:'Initiative : '+roll.join(', ')});
}
function order(){
  return [...S.party.map(h=>({n:h.name,hp:h.ws?h.ws.hp:h.hp,hpMax:h.ws?h.ws.hpMax:h.hpMax,ws:h.ws?h.ws.n:'',conc:h.conc?h.conc.sp:'',ac:h.ws?parseInt((monFind(h.ws.n)||{}).ca)||h.ac:h.ac,init:S.combat.init[h.name]??0,hero:1,dex:mod(h.ab.dex),conds:h.conds})),...S.combat.enemies.map(e=>({n:e.name,hp:e.hp,hpMax:e.hpMax,ac:e.ac,init:e.init,dex:0,conds:e.conds||[]}))]
    .sort((a,b)=>b.init-a.init||b.dex-a.dex);
}
const obAt=(x,y)=>(S.combat.obs||{})[x+','+y];
const blockAt=(x,y)=>{const t=obAt(x,y);if(t&&OBST[t].b)return true;const z=(S.combat.zones||[]).length&&zoneAt(x,y);return !!(z&&(AREA[z.sp]||{}).b)};
/* cases d'un sort de zone */
function areaCells(d,org,end,cast){const out=new Set(),add=(x,y)=>{if(x>=0&&y>=0&&x<GW&&y<GH)out.add(x+','+y)};
  if(d.s==='sphere'&&org){const r=d.n;for(let x=org[0]-r;x<=org[0]+r;x++)for(let y=org[1]-r;y<=org[1]+r;y++)if((x-org[0])**2+(y-org[1])**2<=(r+.5)**2)add(x,y)}
  else if(d.s==='cube'&&org){const a=Math.floor((d.n-1)/2);for(let x=org[0]-a;x<org[0]-a+d.n;x++)for(let y=org[1]-a;y<org[1]-a+d.n;y++)add(x,y)}
  else if(d.s==='aura'&&cast){const r=d.n;for(let x=cast[0]-r;x<=cast[0]+r;x++)for(let y=cast[1]-r;y<=cast[1]+r;y++)if(!(x===cast[0]&&y===cast[1]))add(x,y)}
  else if((d.s==='cone'||d.s==='line')&&cast&&org&&(org[0]!==cast[0]||org[1]!==cast[1])){const dx=org[0]-cast[0],dy=org[1]-cast[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L;
    for(let x=cast[0]-d.n;x<=cast[0]+d.n;x++)for(let y=cast[1]-d.n;y<=cast[1]+d.n;y++){const vx=x-cast[0],vy=y-cast[1],t=vx*ux+vy*uy;if(t<=0||t>d.n+.5)continue;const perp=Math.abs(vx*uy-vy*ux);
      if(d.s==='line'?perp<=.5:perp<=t*.5+.5)add(x,y)}}
  else if(d.s==='wall'&&org){const e=end||org,n=Math.max(Math.abs(e[0]-org[0]),Math.abs(e[1]-org[1]));for(let k=0;k<=Math.min(n,d.n-1);k++)add(Math.round(org[0]+(n?(e[0]-org[0])*k/n:0)),Math.round(org[1]+(n?(e[1]-org[1])*k/n:0)))}
  return [...out]}
const zoneCells=z=>z.follow&&(S.combat.pos||{})[z.follow]?areaCells(AREA[z.sp]||{s:'aura',n:3},null,null,S.combat.pos[z.follow]):z.cells;
const zoneAt=(x,y)=>(S.combat.zones||[]).find(z=>zoneCells(z).includes(x+','+y));
function runs(keys){const K=new Set(keys),out=[];for(let y=0;y<GH;y++){let x=0;while(x<GW){if(!K.has(x+','+y)){x++;continue}let e=x;while(e+1<GW&&K.has((e+1)+','+y))e++;out.push(`${x===e?x:x+'-'+e},${y}`);x=e+1}}return out.join(' ; ')}
function zonesText(){const Z=S.combat.zones||[];if(!Z.length)return '';const P=S.combat.pos||{};
  return 'EFFETS DE SORTS EN JEU (applique-les à chaque tour aux créatures concernées) :\n'+Z.map(z=>{const cells=zoneCells(z),inside=Object.entries(P).filter(([n,p])=>cells.includes(p.join())).map(([n])=>n);const c=heroBy(z.by),st=c&&spellStats(c);
    return `— ${z.sp} (lancé par ${z.by||'?'}${z.conc?', concentration':''}${st?`, DD ${st.dc}`:''}) : cases ${runs(cells)}. Effet : ${z.e}.${inside.length?` Dans la zone maintenant : ${inside.join(', ')}.`:''}`}).join('\n')}
function obsText(){const O=S.combat.obs||{};if(!Object.keys(O).length)return 'TERRAIN : aucun obstacle (renvoie des obstacles pour dessiner la scène).';
  const runs=[];for(let y=0;y<GH;y++){let x=0;while(x<GW){const t=O[x+','+y];if(!t){x++;continue}let e=x;while(e+1<GW&&O[(e+1)+','+y]===t)e++;runs.push(`${t} ${x===e?x:x+'-'+e},${y}`);x=e+1}}
  return 'TERRAIN (x,y ; x1-x2,y = cases de x1 à x2 sur la ligne y) : '+runs.join(' ; ')+'.'}
function combatText(){
  if(!S.combat.active)return 'COMBAT : aucun en cours.';
  const P=S.combat.pos||{};
  const ms=[...new Set(S.combat.enemies.map(e=>(monFind(e.monster)||monFind(e.name)||{}).n).filter(Boolean))].map(n=>monFind(n));
  const hs=S.party.filter(h=>h.hp>0&&P[h.name]),dist=S.combat.enemies.filter(e=>e.hp>0&&P[e.name]).map(e=>`${e.name} → ${hs.map(h=>{const d=distM(P[e.name],P[h.name]),c=coverBetween(P[e.name],P[h.name]);return `${h.name} ${String(d).replace('.',',')} m${d<=1.5?' (au contact)':''}${c?` (abri ${c})`:''}`}).join(', ')}`).join(' ; ');
  return `${dist?`DISTANCES ENNEMIS → HÉROS (à vol d'oiseau ; les obstacles peuvent allonger le chemin) : ${dist}.\n`:''}${zonesText()}\n${ms.length?'FICHES DES MONSTRES EN COMBAT (applique-les exactement) :\n'+ms.map(m=>monText(m)+'\n  → COMPORTEMENT '+monBrain(m).t).join('\n')+'\n':''}${obsText()}
COMBAT EN COURS, round ${S.combat.round}${S.combat.turn?`, au tour de ${S.combat.turn}`:''}. Plateau de ${GW} × ${GH} cases de 1,5 m (x de 0 à ${GW-1}, y de 0 à ${GH-1}). Ordre d'initiative : ${order().map(x=>`${x.n} (init ${x.init}, PV ${x.hp}/${x.hpMax}, CA ${x.ac}${x.conds&&x.conds.length?', états : '+x.conds.join('/'):''}${P[x.n]?`, case ${P[x.n][0]},${P[x.n][1]}`:''}${x.hero?', héros':''})`).join(' → ')}.`;
}
let pick=null;
const initials=n=>String(n).split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase();
const hpPct=x=>Math.max(0,Math.min(100,x.hp/Math.max(1,x.hpMax)*100));
function turnOf(){const o=order();if(!o.length)return null;return o.find(x=>x.n===S.combat.turn)||null}
function upcoming(){const o=order().filter(x=>x.hero||x.hp>0);const t=turnOf();if(!t)return o.slice(0,2);const i=o.findIndex(x=>x.n===t.n);return [1,2].map(k=>o[(i+k)%o.length]).filter(x=>x&&x.n!==t.n)}
function stepTurn(dir){const o=order().filter(x=>x.hero?!heroBy(x.n).dead:x.hp>0);if(!o.length)return;let i=o.findIndex(x=>x.n===S.combat.turn);
  if(i<0)i=dir>0?-1:0;let j=i+dir;if(j>=o.length){j=0;S.combat.round++}else if(j<0){j=o.length-1;S.combat.round=Math.max(1,S.combat.round-1)}
  S.combat.turn=o[j].n;const h=heroBy(o[j].n);if(h)S.cur=S.party.indexOf(h);save();renderSheet();renderFeed();
  if(dir>0&&!h&&!busy&&getKey()){S.story.push({r:'note',h:1,t:`Au tour de ${o[j].n} : le Maître du Jeu le fait agir.`});save();askGM()}}
/* cases atteignables : vitesse en cases, terrain difficile ×2, obstacles et ennemis bloquent */
function reach(name){const P=S.combat.pos||{},p=P[name];if(!p)return {};const h=heroBy(name);
  const sp=Math.floor((h?(+h.speed||9):9)/1.5)*(h&&h.conds.some(c=>/Entravé|Agrippé|Paralysé|Étourdi|Inconscient/.test(c))?0:1);
  const foe=n=>!!heroBy(n)!==!!h;const occ={};for(const[n,q]of Object.entries(P))if(n!==name)occ[q.join()]=foe(n)?'f':'a';
  const best={[p.join()]:0},q=[[p[0],p[1],0]];
  while(q.length){q.sort((a,b)=>a[2]-b[2]);const[x,y,c]=q.shift();
    for(const dx of[-1,0,1])for(const dy of[-1,0,1]){if(!dx&&!dy)continue;const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=GW||ny>=GH||blockAt(nx,ny)||occ[nx+','+ny]==='f')continue;
      const t=obAt(nx,ny),nc=c+(t&&OBST[t].d?2:1);if(nc>sp)continue;const k=nx+','+ny;if(best[k]==null||nc<best[k]){best[k]=nc;q.push([nx,ny,nc])}}}
  for(const k in occ)delete best[k];delete best[p.join()];return best}
let terrain=null,placing=null,actSel={};
function placeCells(){if(!placing)return [];const P=S.combat.pos||{};return areaCells(placing.d,placing.a,placing.b,P[placing.by])}
const placeReady=()=>placing&&(placing.d.s==='aura'||!!placing.a);
const placeHits=()=>{const C=new Set(placeCells());return Object.entries(S.combat.pos||{}).filter(([n,p])=>C.has(p.join())&&n!==(placing.d.s==='aura'?placing.by:'')).map(([n])=>n)};
/* lancer un sort depuis l'écran de combat : emplacement, concentration, zone, puis message au MJ */
function castSpell(h,sp,lvl,tg,zone){const x=spellBy(sp)||{l:+lvl||0,c:0};lvl=x.l?Math.max(x.l,+lvl||x.l):0;
  if(lvl){const sm=slotMax(h);if((sm[lvl-1]||0)-(h.slotsUsed[lvl-1]||0)<=0){$('#cbMsg')&&($('#cbMsg').textContent=`Plus d'emplacement de niveau ${lvl}.`);return false}h.slotsUsed[lvl-1]=(h.slotsUsed[lvl-1]||0)+1}
  let prev='';if(x.c){if(h.conc){prev=h.conc.sp;endConc(h,'nouveau sort de concentration');S.story.pop()}h.conc={sp,lvl};h.concDC=0}
  const st=spellStats(h),d=AREA[sp];let zt='';
  if(zone){ach('zone');const P=S.combat.pos||{};if(d&&d.p){S.combat.zones=S.combat.zones||[];S.combat.zones.push({id:Date.now(),sp,by:h.name,cells:d.s==='aura'?[]:zone.cells,follow:d.s==='aura'?h.name:'',conc:!!x.c,tp:d.tp||'magie',e:d.e||''})}
    zt=` : zone ${d.s==='aura'?`autour de ${h.name}`:`cases ${runs(zone.cells)}`} ; créatures prises dedans : ${zone.hits.join(', ')||'aucune'}`}
  const txt=`${h.name} lance ${sp}${lvl>x.l?` au niveau ${lvl}`:''}${!zone&&tg?` sur ${tg}`:''}${zt}.${lvl?` (Emplacement de niveau ${lvl} déjà décompté par l'application.)`:''}${prev?` (Fin de la concentration sur ${prev}.)`:''}${st?` DD des sorts ${st.dc}, attaque de sort ${sg(st.atk)}.`:''}`;
  save();send(txt);return true}
const fpNum=f=>String(f).includes('/')?1/+String(f).split('/')[1]:+f;
function wsBeasts(c){const L=c.lvl,mx=L>=8?1:L>=4?.5:.25;return MONSTERS.filter(m=>/^Bête/.test(m.t)&&fpNum(m.fp)<=mx&&(L>=8||!/vol/.test(m.v))&&(L>=4||!/nage/.test(m.v)))}
const beastAtks=c=>{const m=c.ws&&monFind(c.ws.n);return m?m.at.filter(a=>/\+\d/.test(a)):[]};
const hpc=p=>p>50?'ok':p>25?'mid':'low';
let lastHp={};
/* ligne de visée : du héros dont c'est le tour vers sa cible */
function aimSvg(){const P=S.combat.pos||{},t=turnOf();if(!t||!t.hero||placing)return '';const want=actSel&&actSel.h===t.n&&actSel.t;
  const tg=want&&P[want]&&want!==t.n?want:(S.combat.enemies.find(e=>e.hp>0&&P[e.name])||{}).name;
  const a=P[t.n],b=tg&&P[tg];if(!a||!b)return '';const d=distM(a,b),c=coverBetween(a,b);const x1=a[0]+.5,y1=a[1]+.5,x2=b[0]+.5,y2=b[1]+.5;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="aim${c==='total'?' blk':''}"/><text x="${(x1+x2)/2}" y="${(y1+y2)/2-.3}" class="aimt">${String(d).replace('.',',')} m${c?' · abri '+c:''}</text>`}
function boardHtml(){const P=S.combat.pos||{};const cur=S.combat.turn;const tt=turnOf();const auto=!pick&&!placing&&!terrain&&tt&&tt.hero&&tt.hp>0;const R=pick&&!placing?reach(pick):auto?reach(tt.n):{};const PV=new Set(placing?placeCells():[]);
  const toks=order().map(x=>{const p=P[x.n];if(!p)return '';const h=x.hero?heroBy(x.n):null;const pc=hpPct(x),was=lastHp[x.n],dh=was!=null?x.hp-was:0;
    return `<button class="tok ${x.hero?'hero':'foe'}${x.hp<=0?' down':''}${x.n===cur?' cur':''}${pick===x.n?' sel':''}${dh<0?' hit':''}" style="grid-column:${p[0]+1};grid-row:${p[1]+1};--hp:${pc}" data-hc="${hpc(pc)}" data-tok="${esc(x.n)}" title="${esc(x.n)} · PV ${x.hp}/${x.hpMax}${x.conds&&x.conds.length?' · '+esc(x.conds.join(', ')):''}" aria-label="${esc(x.n)}, case ${p[0]},${p[1]}, PV ${x.hp} sur ${x.hpMax}${x.conds&&x.conds.length?', '+esc(x.conds.join(', ')):''}">${h&&h.img?`<img src="${h.img}" alt="">`:`<span>${esc(initials(x.n))}</span>`}${x.hp<=0&&!x.hero?'<em class="skull">☠</em>':''}${x.conds&&x.conds.length?'<b class="tcd"></b>':''}${dh?`<strong class="dmgf ${dh<0?'neg':'pos'}">${dh>0?'+':''}${dh}</strong>`:''}</button>`}).join('');
  for(const x of order())lastHp[x.n]=x.hp;
  const cells=Array.from({length:GW*GH},(_,i)=>{const x=i%GW,y=Math.floor(i/GW),t=obAt(x,y),k=x+','+y;
    const z=zoneAt(x,y);return `<span class="cell${t?' ob ob-'+t:''}${R[k]!=null?(auto?' rch2':' rch'):''}${z?' zn zn-'+z.tp:''}${PV.has(k)?' zprev':''}" style="grid-column:${x+1};grid-row:${y+1}" data-cell="${k}"${t||z?` title="${esc([t&&OBST[t].n,z&&z.sp].filter(Boolean).join(' · '))}"`:''}></span>`}).join('');
  const zl=(S.combat.zones||[]).map(z=>`<span><i class="zn zn-${z.tp}"></i>${esc(z.sp)}${z.by?` (${esc(z.by)}${z.conc?', concentration':''})`:''}${heroBy(z.by)||!z.by?`<button class="x" data-zend="${z.id}" aria-label="Retirer ${esc(z.sp)}">✕</button>`:''}</span>`).join('');
  const used=[...new Set(Object.values(S.combat.obs||{}))];
  const legend=used.length?`<details class="oleg-d"><summary>Légende du terrain</summary><div class="oleg">${used.map(t=>`<span><i class="ob ob-${t}"></i>${esc(OBST[t].n)}${OBST[t].b?' · infranchissable':OBST[t].d?' · terrain difficile':''}${OBST[t].c?' · abri '+OBST[t].c:''}</span>`).join('')}</div></details>`:'';
  const tools=`<div class="ttool"><button id="terrB" aria-pressed="${!!terrain}">${terrain?'Terminer le terrain':'Modifier le terrain'}</button>${terrain?`<select id="terrT" aria-label="Obstacle à poser">${Object.entries(OBST).map(([k,o])=>`<option value="${k}"${terrain===k?' selected':''}>${esc(o.n)}</option>`).join('')}<option value="x"${terrain==='x'?' selected':''}>Effacer</option></select>`:''}</div>`;
  const help=terrain?'Touchez des cases pour poser l\'obstacle choisi (ou l\'effacer).':pick?`${esc(pick)} : touchez une case verte pour le déplacer (portée de ce tour).`:auto?`Cases vertes : où ${esc(tt.n)} peut aller ce tour. Touchez son pion, puis une case.`:'Touchez un pion pour le déplacer (1 case = 1,5 m).';
  const plc=placing?`<div class="plc"><b>${esc(placing.sp)}</b> : ${placing.d.s==='wall'?(placing.a?(placing.b?'touchez une autre case pour déplacer la fin du mur.':'touchez la case où le mur se termine.'):'touchez la case où le mur commence.'):placing.d.s==='aura'?'la zone entoure le lanceur.':placing.d.s==='cone'||placing.d.s==='line'?'touchez une case dans la direction visée.':'touchez la case visée (centre de la zone).'}${placeReady()?` <span class="muted">Touchés : ${esc(placeHits().join(', ')||'personne')}.</span>`:''}<div class="row"><button class="pri" id="plOk"${placeReady()?'':' disabled'}>Lancer le sort</button><button id="plNo">Annuler</button></div></div>`:'';
  return `${plc}<div class="board${terrain?' edit':''}${placing?' edit':''}" style="grid-template-columns:repeat(${GW},minmax(0,1fr))">${cells}${toks}<svg class="blines" viewBox="0 0 ${GW} ${GH}" preserveAspectRatio="none" aria-hidden="true">${aimSvg()}</svg></div>${zl?`<div class="oleg zleg">${zl}</div>`:''}${legend}<p class="muted small">${help}</p>${tools}`}
let selC=null;
function renderCombat(){
  // résumé dans l'onglet Aventure
  const el=$('#cbt');const nb=document.querySelector('nav button[data-t=combat]');if(nb)nb.classList.toggle('alert',!!S.combat.active);
  if(!S.combat.active){el.hidden=true}else{el.hidden=false;const t=turnOf();
    el.innerHTML=`<div class="row" style="justify-content:space-between"><h3>⚔️ Combat · round ${S.combat.round}${t?` · au tour de ${esc(t.n)}`:''}</h3><button id="toCbt" class="pri">Écran de combat</button></div>
    ${concHtml()}<div class="inis">${order().map(x=>`<span class="ic ${x.hero?'hero':'foe'}${x.hp<=0?' down':''}${t&&x.n===t.n?' cur':''}"><b>${esc(x.n)}</b> ${x.hp}/${x.hpMax}<i style="width:${hpPct(x)}%"></i></span>`).join('')}</div>`}
  renderCombatPage();
}
function renderCombatPage(){const box=$('#cbBody');if(!box)return;
  const addForm=`<form class="card tight" id="foeF"><h3>Ajouter un ennemi</h3><div class="foeg"><input id="fN" list="mon-dl" placeholder="Nom (ex. Gobelin 1)" required aria-label="Nom de l'ennemi"><datalist id="mon-dl">${MONSTERS.map(m=>`<option value="${esc(m.n)}">FP ${m.fp}</option>`).join('')}</datalist><input id="fH" type="number" min="1" placeholder="PV" aria-label="PV"><input id="fA" type="number" min="1" placeholder="CA" aria-label="CA"><input id="fI" type="number" placeholder="Init." aria-label="Initiative (vide = d20)"><button>Ajouter</button></div><p class="muted small">Choisissez un monstre du bestiaire : PV et CA se remplissent seuls. Initiative vide : 1d20 + DEX.</p></form>`;
  if(!S.combat.active){box.innerHTML=`<div class="card"><h2>Aucun combat en cours</h2><p>Quand un combat éclate, le Maître du Jeu l'ouvre ici tout seul : ordre d'initiative, tour en cours, PV de chacun, états et plateau. Toute la table peut le suivre.</p><p class="muted">Vous pouvez aussi suivre un combat à la main, par exemple quand vous jouez une scène sans l'IA.</p><button class="pri" id="cbStart">Commencer un combat</button></div>`;return}
  const t=turnOf(),up=upcoming();
  const det=x=>{if(selC!==x.n)return '';const h=x.hero?heroBy(x.n):null;const cs=x.conds||[];
    return `<div class="cdet"><div class="row"><input id="cdAmt" type="number" min="1" value="1" aria-label="Quantité" style="width:80px"><button data-cdmg="1">Dégâts</button><button data-cheal="1">Soins</button></div>
    <div class="row"><label class="lab">Initiative <input id="cdIni" type="number" value="${x.init}" style="width:80px"></label>${h?'':`<label class="lab">CA <input id="cdAc" type="number" value="${x.ac}" style="width:80px"></label>`}<button data-csave="1">Enregistrer</button></div>
    <div class="chips">${cs.map((k,i)=>`<span class="chip">${esc(k)}<button class="x" data-crm="${i}" aria-label="Retirer ${esc(k)}">✕</button></span>`).join('')||'<span class="muted small">Aucun état</span>'}</div>
    <div class="row"><select id="cdCond" style="flex:1" aria-label="État">${CONDS.map(k=>`<option>${esc(k)}</option>`).join('')}</select><button data-cadd="1">Ajouter l'état</button></div>
    ${!h&&monOf(x.n)?`<details class="mfich"><summary>Fiche du monstre : ${esc(monOf(x.n).n)}</summary>${monHtml(monOf(x.n))}</details>`:''}<div class="row">${h?`<button data-csheet="1">Ouvrir sa fiche</button>`:`<button data-cdel="1">Retirer du combat</button>`}<button data-cturn="1">C'est son tour</button></div></div>`};
  const log=S.story.slice(S.combat.start||0).filter(m=>!m.h).flatMap(m=>m.r==='roll'||m.r==='note'?[`<li class="${m.r}">${m.r==='roll'?'🎲 ':''}${esc(m.t)}</li>`]:m.r==='gm'&&m.fx&&m.fx.length?m.fx.map(f=>`<li class="${f.c||''}">${esc(f.t)}</li>`):m.r==='me'?[`<li class="me">${m.who&&!m.t.startsWith(m.who)?esc(m.who)+' : ':''}${esc(m.t)}</li>`]:[]).slice(-30).reverse().join('');
  const sel=selC&&order().find(x=>x.n===selC);
  const rib=`<div class="card crib"><div class="rib-h"><span class="rd"><span class="lab">Round</span><b>${S.combat.round}</b></span>
      <span class="rib-t">${t?`<span class="lab">Au tour de</span><b class="${t.hero?'hero':'foe'}">${esc(t.n)}</b>`:`<span class="lab">Initiative</span><span class="muted">Touchez « Tour suivant » pour commencer.</span>`}</span>
      <span class="ctl"><button id="cbPrev" aria-label="Tour précédent">◀</button><button class="pri" id="cbNext">Tour suivant ▶</button></span></div>
    <div class="rib" id="rib">${order().map(x=>{const h=x.hero?heroBy(x.n):null,pc=hpPct(x),cs=(x.conds||[]).join(', ');
      return `<button class="ri ${x.hero?'hero':'foe'}${x.hp<=0?' down':''}${t&&x.n===t.n?' cur':''}${selC===x.n?' sel':''}" data-csel="${esc(x.n)}" aria-pressed="${selC===x.n}"><span class="rav" style="--hp:${pc}" data-hc="${hpc(pc)}">${h&&h.img?`<img src="${h.img}" alt="">`:`<span>${esc(initials(x.n))}</span>`}<i class="rini" title="Initiative">${x.init}</i></span><span class="rn">${esc(x.n)}${x.conc?' 🔮':''}</span><span class="rhp">${x.hp<=0?(x.hero?'à terre':'☠ vaincu'):`${x.hp}/${x.hpMax} PV · CA ${x.ac}`}</span>${cs?`<span class="rcd">${esc(cs)}</span>`:''}</button>`}).join('')}</div></div>`;
  const win=S.combat.enemies.length&&S.combat.enemies.every(e=>e.hp<=0)&&!busy?`<div class="card tight win"><h3>🏆 Tous les ennemis sont vaincus</h3><p class="muted small">Le Maître du Jeu peut conclure le combat et reprendre l'histoire.</p><button class="pri" data-act="win">Le Maître du Jeu conclut le combat</button></div>`:'';
  const selCard=sel?`<div class="card tight seld"><div class="row" style="justify-content:space-between"><h3>${sel.hero?'🛡️':'👹'} ${esc(sel.n)}</h3><button class="x" data-csel="${esc(sel.n)}" aria-label="Fermer">✕</button></div>${det(sel)}</div>`:'';
  box.innerHTML=`${rib}<div class="cbx">
    <div class="cb-board"><div class="card tight"><div class="row" style="justify-content:space-between"><h3>Plateau</h3><button id="cbFull" class="small">⛶ Plein écran</button></div>${boardHtml()}</div></div>
    <div class="cb-side">${concHtml()}${win}${gmCard()}${actPanel(t)}${selCard}</div>
    <div class="cb-more">
      <details class="card tight cbmore" data-k="log"${cbOpen.log?' open':''}><summary><h3>📜 Journal du combat</h3></summary><ul class="clog">${log||'<li class="muted">Rien encore.</li>'}</ul></details>
      <details class="card tight cbmore" data-k="tools"${cbOpen.tools?' open':''}><summary><h3>⚙️ Ajouter un ennemi · fin du combat</h3></summary>${addForm.replace('<form class="card tight" id="foeF"><h3>Ajouter un ennemi</h3>','<form id="foeF">')}
        <div class="row" style="margin-top:10px"><button id="endCbt">Fin du combat</button></div></details>
    </div></div>`;
  const cr=$('#rib .ri.cur');if(cr){const r=$('#rib');if(cr.offsetLeft<r.scrollLeft||cr.offsetLeft+cr.offsetWidth>r.scrollLeft+r.clientWidth)r.scrollLeft=cr.offsetLeft-r.clientWidth/2+cr.offsetWidth/2}
  if(t&&t.n!==lastTurnN){lastTurnN=t.n;if(cr&&!calm())cr.classList.add('flash')}
}
let lastTurnN='',cbOpen={};
$('#cbBody').addEventListener('toggle',e=>{const d=e.target;if(d.dataset&&d.dataset.k)cbOpen[d.dataset.k]=d.open},true);
/* dernier récit du Maître du Jeu, pour que l'écran de combat se suffise à lui-même */
function gmCard(){const i=S.story.map(m=>m.r).lastIndexOf('gm');const m=S.story[i];
  if(busy)return `<div class="card tight cgm" aria-live="polite"><div class="who">Maître du Jeu</div><div class="liveT"><p class="muted">Le Maître du Jeu réfléchit…</p></div></div>`;
  if(!m||i<(S.combat.start||0)-1)return '';const last=i===S.story.length-1;
  return `<div class="card tight cgm"><div class="who">Maître du Jeu</div>${md(m.t)}${m.fx&&m.fx.length?`<div class="fx">${m.fx.map(f=>`<span class="${f.c||''}">${esc(f.t)}</span>`).join('')}</div>`:''}${last&&m.ck?checkHtml(m.ck,'ckC'):''}${last&&!m.ck&&m.ch&&m.ch.length?`<div class="choices">${m.ch.map((c,j)=>`<button data-ch="${j}">${esc(c)}</button>`).join('')}</div>`:''}</div>`}
/* ligne de vue et abri entre deux cases (cases traversées, extrémités exclues) */
function coverBetween(a,b){if(!a||!b)return '';const n=Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]));let best='';const rank={'partiel':1,'trois quarts':2,'total':3};
  for(let k=1;k<n;k++){const x=Math.round(a[0]+(b[0]-a[0])*k/n),y=Math.round(a[1]+(b[1]-a[1])*k/n),t=obAt(x,y);if(!t)continue;const c=OBST[t].v?'total':OBST[t].c;if(c&&(rank[c]>(rank[best]||0)))best=c}
  return best}
const distM=(a,b)=>a&&b?Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]))*1.5:null;
function actPanel(t){if(!t)return '';
  if(!t.hero)return t.hp>0?`<div class="card tight acts"><h3>Tour de ${esc(t.n)}</h3><div class="row"><button class="pri" data-act="foe">Le Maître du Jeu fait jouer ${esc(t.n)}</button></div></div>`:'';
  const h=heroBy(t.n);if(!h||h.dead)return '';if(h.hp<=0)return `<div class="card tight acts"><h3>Tour de ${esc(h.name)}</h3><p>${esc(h.name)} est à terre : faites son jet contre la mort (encadré rouge dans l'onglet Aventure).</p></div>`;
  const P=S.combat.pos||{},me=P[h.name];
  const foes=S.combat.enemies.filter(e=>e.hp>0).map(e=>{const d=distM(me,P[e.name]),c=coverBetween(me,P[e.name]);return `<option value="${esc(e.name)}">${esc(e.name)}${d!=null?` · ${String(d).replace('.',',')} m`:''}${c?` · abri ${c}`:''}</option>`}).join('');
  const allies=S.party.filter(x=>x!==h&&!x.dead).map(x=>`<option value="${esc(x.name)}">${esc(x.name)}</option>`).join('');
  const st=spellStats(h),sm=slotMax(h),free=l=>(sm[l-1]||0)-Math.min(sm[l-1]||0,h.slotsUsed[l-1]||0),beast=h.ws&&monFind(h.ws.n);
  const ws=beast?beastAtks(h).map((t,i)=>`<option value="b:${i}">${esc(t.split(' : ')[0])} (${esc((t.match(/\+\d+/)||[''])[0])}, ${esc((t.match(/\((\d+d\d+[^)]*)\)/)||['',''])[1])})</option>`).join(''):h.weapons.map(w=>`<option value="w:${esc(w.n)}">${esc(w.n)} (${sg(mod(h.ab[w.a])+pbOf(h.lvl)+(w.b||0))}, ${esc(w.d)}${w.b?sg(w.b):''})</option>`).join('');
  const sp=beast&&h.lvl<18?'':(h.spells||[]).map(n=>{const x=spellBy(n);const ok=!x||!x.l||[...Array(10).keys()].some(l=>l>=x.l&&free(l)>0);return `<option value="s:${esc(n)}"${ok?'':' disabled'}>${esc(n)}${x?(x.l?` (niv. ${x.l}${AREA[n]?', zone':''})`:' (mineur)'):''}${ok?'':' — plus d\'emplacement'}</option>`}).join('');
  const wv=actSel.h===h.name&&actSel.w?actSel.w:'',tv=actSel.h===h.name?actSel.t:'';
  const sel=(html,v)=>v?html.replace(`value="${esc(v)}"`,`value="${esc(v)}" selected`):html;
  const cur=wv||(ws.match(/value="([^"]+)"/)||[])[1]||'';const spx=cur.startsWith('s:')?spellBy(cur.slice(2)):null,ar=cur.startsWith('s:')&&AREA[cur.slice(2)];
  const lv=spx&&spx.l?[...Array(10).keys()].filter(l=>l>=spx.l&&l<=9&&free(l)>0):[];
  const slotsLine=sm.some(n=>n)?`<p class="slotl">Emplacements : ${sm.map((n,i)=>n?`<span${free(i+1)?'':' class="out"'}>niv. ${i+1} : <b>${free(i+1)}</b>/${n}</span>`:'').filter(Boolean).join(' ')}</p>`:'';
  const spInfo=spx?`<p class="spinf"><b>${esc(spx.n)}</b> · ${esc(spx.t)} · ${esc(spx.p)} · ${esc(spx.d)}${spx.c?' · <b>concentration</b>':''}<br>${esc(spx.x)}</p>`:'';
  const concL=h.conc?`<p class="concl">🔮 Concentration : <b>${esc(h.conc.sp)}</b> <button data-act="concEnd">Arrêter</button></p>`:'';
  const wsL=h.ws?`<p class="concl">🐺 Forme sauvage : <b>${esc(h.ws.n)}</b> · PV ${h.ws.hp}/${h.ws.hpMax} <button data-act="wsEnd">Reprendre sa forme</button></p>`:(/druide/i.test(h.cls)&&h.lvl>=2?`<div class="row wsr"><label class="lab" style="flex:1">Forme sauvage (${Math.max(0,2-(h.wsUsed||0))}/2)<select id="aB">${wsBeasts(h).map(m=>`<option>${esc(m.n)}</option>`).join('')}</select></label><button data-act="ws"${(h.wsUsed||0)>=2?' disabled':''}>Se transformer</button></div>`:'');
  return `<div class="card tight acts"><h3>Que fait ${esc(h.name)} ? <button class="tipb" data-act="tips">💡 Mes options</button></h3>${concL}${wsL}
    <div class="arow"><label class="lab">Avec<select id="aW">${sel(ws,wv)}${sp?`<optgroup label="Sorts${st?` (DD ${st.dc}, attaque ${sg(st.atk)})`:''}">${sel(sp,wv)}</optgroup>`:''}</select></label>
      <label class="lab">Cible<select id="aT"${ar?' disabled':''}>${sel(foes||'<option value="">Aucun ennemi debout</option>',tv)}${allies?`<optgroup label="Alliés">${sel(allies,tv)}</optgroup><option value="${esc(h.name)}"${tv===h.name?' selected':''}>${esc(h.name)} (lui-même)</option>`:`<option value="${esc(h.name)}"${tv===h.name?' selected':''}>${esc(h.name)} (lui-même)</option>`}</select></label></div>
    ${lv.length?`<label class="lab">Niveau du sort <select id="aL">${lv.map(l=>`<option value="${l}"${+actSel.l===l?' selected':''}>Niveau ${l}${l>spx.l?' (amélioré)':''} · ${free(l)} emplacement${free(l)>1?'s':''}</option>`).join('')}</select></label>`:''}
    ${spInfo}${slotsLine}
    <div class="abtn"><button class="pri" data-act="atk">${ar?'🎯 Placer la zone':cur.startsWith('s:')?'✨ Lancer le sort':'⚔️ Attaquer'}</button><button data-act="dash">Foncer</button><button data-act="dis">Se désengager</button><button data-act="dodge">Esquiver</button><button data-act="hide">Se cacher</button><button data-act="help">Aider</button></div>
    <form id="aF" class="row"><input id="aX" placeholder="Autre chose (ex. je renverse la table)" aria-label="Autre action" style="flex:1"><button>Envoyer</button></form>
    <p class="muted small" id="cbMsg" aria-live="polite"></p></div>`}
function doAct(k){if(k==='tips'){const t=turnOf();openTips(t&&heroBy(t.n)||C());return}if(busy)return;if(k==='win'){endFight('Tous les ennemis sont vaincus.');return}const t=turnOf();if(!t)return;
  if(k==='foe'){if(!getKey()){openSet('Ajoutez votre clé API Claude pour réveiller le Maître du Jeu.');return}S.story.push({r:'note',h:1,t:`Au tour de ${t.n} : le Maître du Jeu le fait agir.`});save();askGM();return}
  const h=heroBy(t.n);if(!h)return;const w=($('#aW')||{}).value||'',tg=($('#aT')||{}).value||'';const P=S.combat.pos||{};
  if(k==='concEnd'){endConc(h,'arrêtée volontairement');save();renderSheet();renderFeed();return}
  if(k==='wsEnd'){h.ws=null;cNote(`${h.name} reprend sa forme normale.`);return}
  if(k==='ws'){const m=monFind(($('#aB')||{}).value);if(!m||(h.wsUsed||0)>=2)return;h.ws={n:m.n,hp:m.pv,hpMax:m.pv};h.wsUsed=(h.wsUsed||0)+1;ach('wild');save();send(`${h.name} utilise Forme sauvage et se transforme en ${m.n} (PV ${m.pv}, CA ${parseInt(m.ca)}).`);return}
  if(k==='atk'&&w.startsWith('s:')){const sp=w.slice(2),d=AREA[sp];const lvl=+(($('#aL')||{}).value||0);
    if(d){placing={sp,lvl,by:h.name,d,a:null,b:null};pick=null;renderCombatPage();$('.plc')&&$('.plc').scrollIntoView({block:'center',behavior:'smooth'});return}
    castSpell(h,sp,lvl,tg);actSel={};return}
  if(k==='atk'&&w.startsWith('b:')){const a=beastAtks(h)[+w.slice(2)];if(a)send(`${h.name} (en forme de ${h.ws.n}) attaque ${tg||'l\'ennemi le plus proche'} : ${a}`);return}
  const ex=()=>{if(!tg)return '';const d=distM(P[h.name],P[tg]),c=coverBetween(P[h.name],P[tg]);return ` (${d!=null?`à ${String(d).replace('.',',')} m`:''}${c?`${d!=null?', ':''}${c==='total'?'pas de ligne de vue':'abri '+c}`:''})`.replace(' ()','')};
  const txt={atk:w.startsWith('s:')?`${h.name} lance ${w.slice(2)}${tg?` sur ${tg}`:''}${ex()}.`:`${h.name} attaque ${tg||'l\'ennemi le plus proche'} avec ${w.slice(2)||'son arme'}${ex()}.`,
    dash:`${h.name} fonce (action Foncer : déplacement doublé).`,dis:`${h.name} se désengage (pas d'attaque d'opportunité ce tour).`,dodge:`${h.name} esquive (attaques contre lui avec désavantage jusqu'à son prochain tour).`,
    hide:`${h.name} tente de se cacher${coverBetween(P[h.name],P[tg])?' derrière un abri':''}.`,help:`${h.name} aide ${tg||'un allié'} (avantage à son prochain jet).`}[k];
  if(txt)send(txt)}
/* fin de combat décidée à la table : le MJ conclut aussitôt (butin, XP, suite) */
function endFight(why){if(busy)return;updateCombat(null);selC=null;pick=null;terrain=null;
  S.story.push({r:'note',h:1,t:`${why} Le combat est terminé : conclus-le brièvement (sort des ennemis, butin éventuel), accorde l'XP et enchaîne sur la suite. Ne relance pas de combat sauf si un nouvel ennemi arrive.`});
  save();renderFeed();go('adv');askGM()}
/* ---------- marchand ---------- */
const coinsPc=c=>Math.round((+c.pp||0)*1000+(+c.gold||0)*100+(+c.pe||0)*50+(+c.pa||0)*10+(+c.pc||0));
const fmtPrice=v=>{const pc=Math.round(v*100);if(!pc)return '0 po';if(pc>=100&&pc%100===0)return (pc/100).toLocaleString('fr-FR')+' po';if(pc>=100)return (pc/100).toLocaleString('fr-FR',{maximumFractionDigits:2})+' po';if(pc%10===0)return pc/10+' pa';return pc+' pc'};
function setCoins(c,rem){const pp=Math.min(+c.pp||0,Math.floor(rem/1000));rem-=pp*1000;const pe=Math.min(+c.pe||0,Math.floor(rem/50));rem-=pe*50;
  c.pp=pp;c.pe=pe;c.gold=Math.floor(rem/100);rem%=100;c.pa=Math.floor(rem/10);c.pc=rem%10}
function updateShop(sh){if(!sh)return;const was=S.shop.open;
  if(!sh.open){if(was){S.shop={open:false,name:'',desc:'',items:[]};S.story.push({r:'note',t:'Les héros quittent la boutique.'})}return}
  const items=[].concat(sh.items||[]).filter(i=>i&&i.name).slice(0,30).map(i=>({name:String(i.name),price:Math.max(0,Math.round((+i.price||0)*100)/100)||itemPrice(i.name)||1,qty:Math.round(+i.qty||0)===0?0:Math.round(+i.qty)<0?-1:Math.round(+i.qty),desc:String(i.desc||'')}));
  S.shop.open=true;if(sh.name)S.shop.name=String(sh.name);if(sh.desc)S.shop.desc=String(sh.desc);
  if(items.length)S.shop.items=items;else if(!was&&!S.shop.items.length)S.shop.items=baseStock();}
const priceOf=t=>{const it=S.shop.items.find(i=>norm(i.name)===norm(t));return it?it.price:itemPrice(t)};
function baseStock(){return SHOP_BASE.map(n=>({name:n,price:itemPrice(n)||1,qty:-1,desc:(itemInfo(n)||{}).x||''}))}
function shopText(){if(!S.shop.open)return 'MARCHAND : aucune boutique ouverte.';
  return `BOUTIQUE OUVERTE : ${S.shop.name}. Stock : ${S.shop.items.map(i=>`${i.name} ${fmtPrice(i.price)}${i.qty>=0?` (×${i.qty})`:''}`).join(' ; ')}.`}
let shopWho=null;
function renderShop(){const nb=document.querySelector('nav button[data-t=shop]');if(nb)nb.classList.toggle('alert-shop',!!S.shop.open);const box=$('#shopBody');if(!box)return;
  if(!S.shop.open){box.innerHTML=`<div class="card"><h2>Aucune boutique ouverte</h2><p>Quand les héros entrent chez un marchand, le Maître du Jeu ouvre sa boutique ici, avec ses articles et ses prix. Le joueur choisit son héros et achète : l'argent et l'inventaire se mettent à jour tout seuls.</p><button class="pri" id="shOpen">Ouvrir une boutique</button></div>`;return}
  const live=S.party.filter(h=>!h.dead);let c=heroBy(shopWho)||C();if(c.dead)c=live[0]||c;shopWho=c.name;const purse=coinsPc(c);
  const sellable=c.items.map((t,i)=>{const p=priceOf(t);return {t,i,p:p!=null?Math.max(0.01,Math.round(p*50)/100):null}});
  box.innerHTML=`<div class="card shophd"><div><h2>${esc(S.shop.name||'Marchand')}</h2>${S.shop.desc?`<p class="muted">${esc(S.shop.desc)}</p>`:''}</div>
    <div class="shwho"><span class="lab">Qui achète ?</span><div class="chips">${live.map(h=>`<button data-shw="${esc(h.name)}" aria-pressed="${h===c}">${esc(h.name)}</button>`).join('')}</div>
    <p class="purse">Bourse de ${esc(c.name)} : <b>${(+c.gold||0)} po</b>${c.pa?` · ${c.pa} pa`:''}${c.pc?` · ${c.pc} pc`:''}${c.pe?` · ${c.pe} pe`:''}${c.pp?` · ${c.pp} pp`:''} <span class="muted small">(${fmtPrice(purse/100)} en tout)</span></p></div></div>
  <div class="card tight"><h3>À vendre</h3><ul class="shl">${S.shop.items.map((it,i)=>{const cost=Math.round(it.price*100),out=it.qty===0,poor=cost>purse;
    return `<li class="${out?'out':''}"><div class="shn"><b>${esc(it.name)}</b>${it.desc?`<span class="muted small">${esc(it.desc)}</span>`:''}</div><span class="shp">${fmtPrice(it.price)}${it.qty>0?`<small>${it.qty} en stock</small>`:''}</span>
    <span class="shb"><button class="pri" data-buy="${i}"${out||poor?' disabled':''}>${out?'Épuisé':poor?'Trop cher':'Acheter'}</button><button data-hag="${i}" aria-label="Marchander ${esc(it.name)}">Marchander</button></span></li>`}).join('')||'<li class="muted">Le marchand n\'a plus rien à vendre.</li>'}</ul></div>
  <div class="card tight"><h3>Vendre un objet de ${esc(c.name)}</h3><p class="muted small">Le marchand rachète à moitié prix ce qu'il connaît ; pour le reste, proposez-le au Maître du Jeu.</p>
    <ul class="shl">${sellable.map(x=>`<li><div class="shn"><b>${esc(x.t)}</b></div><span class="shp">${x.p!=null?fmtPrice(x.p):'?'}</span><span class="shb">${x.p!=null?`<button data-sell="${x.i}">Vendre</button>`:''}<button data-offer="${x.i}">Proposer</button></span></li>`).join('')||'<li class="muted">Inventaire vide.</li>'}</ul></div>
  <form class="card tight" id="shF"><h3>Ajouter un article</h3><div class="foeg"><input id="shN" placeholder="Nom (ex. Potion de soins)" required aria-label="Nom de l'article"><input id="shP" type="number" min="0" step="0.01" placeholder="Prix (po)" aria-label="Prix en pièces d'or"><button>Ajouter</button></div><p class="muted small">Prix vide : prix des règles 5e s'il est connu.</p></form>
  <div class="row"><button id="shClose">Quitter la boutique</button></div>`}
$('#shop').addEventListener('submit',e=>{if(e.target.id!=='shF')return;e.preventDefault();const n=$('#shN').value.trim();if(!n)return;const v=$('#shP').value===''?(itemPrice(n)??1):Math.max(0,+$('#shP').value);
  S.shop.items.push({name:n,price:v,qty:-1,desc:(itemInfo(n)||{}).x||''});save();renderShop()});
function shopNote(t){S.story.push({r:'note',t});save();renderSheet();renderFeed();renderShop()}
$('#shop').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.id==='shOpen'){S.shop={open:true,name:'Marchand',desc:'',items:baseStock()};save();renderShop();return}
  if(b.dataset.shw){shopWho=b.dataset.shw;const h=heroBy(shopWho);if(h)S.cur=S.party.indexOf(h);save();renderSheet();renderShop();return}
  const c=heroBy(shopWho)||C();
  if(b.dataset.buy){const it=S.shop.items[+b.dataset.buy];if(!it||it.qty===0)return;const cost=Math.round(it.price*100),p=coinsPc(c);if(cost>p)return;
    setCoins(c,p-cost);ach('shop');gainItem(c,it.name);{const inf=itemInfo(it.name),d=!(inf&&inf.mg)&&inf&&/^Arme/.test(inf.x)&&inf.x.match(/(\d+d\d+)/);
      if(d&&!c.weapons.some(w=>norm(w.n)===norm(it.name))){const fin=/finesse/i.test(inf.x),dist=/à distance/.test(inf.x);c.weapons.push({n:it.name,a:dist||(fin&&mod(c.ab.dex)>mod(c.ab.for))?'dex':'for',d:d[1]})}}if(it.desc&&!itemInfo(it.name)){c.inotes=c.inotes||{};c.inotes[ikey(it.name)]=it.desc}if(it.qty>0)it.qty--;
    shopNote(`${c.name} achète ${it.name} pour ${fmtPrice(it.price)}.`);return}
  if(b.dataset.sell){const i=+b.dataset.sell,t=c.items[i],pr=priceOf(t);if(t==null||pr==null)return;const v=Math.max(1,Math.round(pr*50));
    ask(`Vendre « ${t} » ?`,`Le marchand en donne ${fmtPrice(v/100)}.`,()=>{loseItem(c,i);if(!c.items.some(x=>norm(x)===norm(t)))c.weapons=c.weapons.filter(w=>norm(w.n)!==norm(t));setCoins(c,coinsPc(c)+v);shopNote(`${c.name} vend ${t} pour ${fmtPrice(v/100)}.`)});return}
  if(b.dataset.offer){const t=c.items[+b.dataset.offer];if(t!=null){go('adv');send(`${c.name} propose de vendre ${t} au marchand. Combien m'en offres-tu ?`)}return}
  if(b.dataset.hag){const it=S.shop.items[+b.dataset.hag];if(it){ach('haggle');go('adv');send(`${c.name} marchande le prix de ${it.name} (${fmtPrice(it.price)}).`)}return}
  if(b.id==='shClose'){ask('Quitter la boutique ?','La page Marchand se ferme ; le Maître du Jeu en sera informé.',()=>{S.shop={open:false,name:'',desc:'',items:[]};shopNote('Les héros quittent la boutique.')});return}
});
const monOf=n=>{const e=S.combat.enemies.find(o=>o.name===n);return e&&(monFind(e.monster)||monFind(e.name))};
/* jets de concentration en attente (après des dégâts) */
function concHtml(){return S.party.filter(c=>c.conc&&c.concDC).map(c=>`<div class="card tight conck" data-ch="${esc(c.name)}"><p>🔮 <b>${esc(c.name)}</b> a été touché : jet de sauvegarde de <b>Constitution DD ${c.concDC}</b> (${sg(svB(c,'con'))}) pour garder <b>${esc(c.conc.sp)}</b>.</p>
  <div class="row"><button class="pri" data-cc="roll">🎲 Lancer ici</button><input type="number" inputmode="numeric" placeholder="Total" aria-label="Total des dés de la table" style="width:90px"><button data-cc="val">Valider</button></div></div>`).join('')}
function concRes(c,tot){const dc=c.concDC;c.concDC=0;if(tot>=dc){ach('conc');S.story.push({r:'note',t:`${c.name} garde sa concentration sur ${c.conc.sp} (JS de Constitution ${tot} contre DD ${dc}).`})}else endConc(c,`JS de Constitution raté : ${tot} contre DD ${dc}`);save();renderSheet();renderFeed()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-cc]');if(!b)return;const box=b.closest('.conck'),c=heroBy(box.dataset.ch);if(!c||!c.concDC)return;
  if(b.dataset.cc==='roll'){const r=rollF('1d20'+sg(svB(c,'con')),advMode);record(`Concentration : ${c.name}`,r);concRes(c,r.tot)}
  else{const v=parseInt(box.querySelector('input').value,10);if(Number.isFinite(v))concRes(c,v);else box.querySelector('input').focus()}});
function cNote(t){S.story.push({r:'note',t});save();renderSheet();renderFeed()}
$('#cbt').addEventListener('click',e=>{if(e.target.id==='toCbt')go('combat')});
$('#combat').addEventListener('submit',e=>{if(e.target.id==='aF'){e.preventDefault();const v=$('#aX').value.trim(),t=turnOf();if(v&&t&&t.hero)send(nameLead(v)?v:`${t.n} : ${v}`);return}
  if(e.target.id!=='foeF')return;e.preventDefault();
  let n=$('#fN').value.trim();if(!n)return;let k=2;const base=n;while(order().some(x=>x.n===n))n=base+' '+k++;
  const mo=monFind(n);const hp=Math.max(1,+$('#fH').value||(mo?mo.pv:10)),ac=Math.max(1,+$('#fA').value||(mo?parseInt(mo.ca):12)),iv=$('#fI').value===''?rollF('1d20'+(mo?sg(Math.floor((mo.ab[1]-10)/2)):'')).tot:+$('#fI').value;
  S.combat.enemies.push({name:n,monster:mo?mo.n:'',hp,hpMax:hp,ac,init:iv,conds:[]});const P=S.combat.pos;const used=new Set(Object.values(P).map(p=>p.join()));
  for(let y=0;y<GH&&!P[n];y++)for(let x=GW-2;x>=0;x--)if(!used.has(x+','+y)){P[n]=[x,y];break}
  cNote(`${n} entre dans le combat (PV ${hp}, CA ${ac}, initiative ${iv}).`)});
$('#combat').addEventListener('change',e=>{if(e.target.id==='terrT'){terrain=e.target.value}
  if(['aW','aT','aL'].includes(e.target.id)){const t=turnOf();actSel={h:t&&t.n,w:($('#aW')||{}).value,t:($('#aT')||{}).value,l:($('#aL')||{}).value};if(e.target.id==='aW'){actSel.l='';renderCombatPage()}else{const sv=$('#cbBody .blines');if(sv)sv.innerHTML=aimSvg()}}});
$('#combat').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&gmBtn(b))return;
  if(b&&b.id==='plNo'){placing=null;renderCombatPage();return}
  if(b&&b.id==='plOk'&&placeReady()){const h=heroBy(placing.by),cells=placeCells(),hits=placeHits(),p=placing;placing=null;if(h)castSpell(h,p.sp,p.lvl,'',{cells,hits});actSel={};renderCombatPage();return}
  if(b&&b.dataset.zend){const z=(S.combat.zones||[]).find(o=>String(o.id)===b.dataset.zend);if(z){const h=heroBy(z.by);if(h&&h.conc&&h.conc.sp===z.sp){endConc(h,'zone retirée');save();renderSheet();renderFeed()}else{S.combat.zones=S.combat.zones.filter(o=>o!==z);cNote(`${z.sp} prend fin.`)}}return}
  if(placing){const cl=e.target.closest('[data-cell]')||(e.target.closest('[data-tok]')&&(()=>{const n=e.target.closest('[data-tok]').dataset.tok,p=(S.combat.pos||{})[n];return p&&{dataset:{cell:p.join()}}})());
    if(cl){const c=cl.dataset.cell.split(',').map(Number);if(placing.d.s==='wall'&&placing.a&&placing.b===null&&!(c[0]===placing.a[0]&&c[1]===placing.a[1]))placing.b=c;else if(placing.d.s==='wall'&&placing.b)placing.b=c;else{placing.a=c}renderCombatPage();return}}
  const tk=e.target.closest('[data-tok]');if(tk){pick=pick===tk.dataset.tok?null:tk.dataset.tok;renderCombatPage();return}
  const cl=e.target.closest('[data-cell]');
  if(cl&&terrain){const k=cl.dataset.cell;S.combat.obs=S.combat.obs||{};if(terrain==='x')delete S.combat.obs[k];else S.combat.obs[k]=terrain;S.combat.terrEdit=true;save();renderCombatPage();return}
  if(cl&&pick){const[x,y]=cl.dataset.cell.split(',').map(Number);
    if(blockAt(x,y)){$('#cbMsg')&&($('#cbMsg').textContent=`Impossible : ${OBST[obAt(x,y)].n.toLowerCase()} infranchissable.`);return}
    const taken=Object.entries(S.combat.pos).some(([n,p])=>n!==pick&&p[0]===x&&p[1]===y);
    if(!taken){const R=reach(pick),k=x+','+y,cost=R[k];const o=S.combat.pos[pick];S.combat.pos[pick]=[x,y];const who=pick;pick=null;const t=obAt(x,y);
      cNote(`${who} se déplace en case ${x},${y}${cost!=null?` (${String(cost*1.5).replace('.',',')} m)`:' (au-delà de sa vitesse normale : Foncer ?)'}${t?`, dans : ${OBST[t].n.toLowerCase()}${OBST[t].h?' ('+OBST[t].h+')':''}`:''}.`)}return}
  if(!b)return;
  if(b.id==='cbStart'){S.combat={active:true,round:1,enemies:[],init:{},pos:{},start:S.story.length,turn:''};updateCombat({active:true,round:1,enemies:[],heroes_pos:[]});cNote('Début du combat. Ajoutez les ennemis ci-dessous.');return}
  if(b.id==='terrB'){if(terrain){terrain=null;if(S.combat.terrEdit){delete S.combat.terrEdit;cNote('Le terrain du plan de combat a été modifié à la main.');return}}else{terrain='mur';pick=null}renderCombatPage();return}
  if(b.dataset.act){doAct(b.dataset.act);return}
  if(b.id==='cbNext'){stepTurn(1);return}
  if(b.id==='cbPrev'){stepTurn(-1);return}
  if(b.id==='cbFull'){const s=$('#combat');if(document.fullscreenElement)document.exitFullscreen();else if(s.requestFullscreen)s.requestFullscreen().catch(()=>{});return}
  if(b.id==='endCbt'){if(busy)return;ask('Terminer le combat ?','Le suivi du combat se ferme et le Maître du Jeu raconte la suite.',()=>{endFight('Les joueurs ont fermé le suivi du combat.')});return}
  if(b.dataset.csel){selC=selC===b.dataset.csel?null:b.dataset.csel;renderCombatPage();return}
  const x=order().find(o=>o.n===selC);if(!x)return;const h=x.hero?heroBy(x.n):null,en=h?null:S.combat.enemies.find(o=>o.name===x.n);const tgt=h||en;
  const amt=Math.max(0,+($('#cdAmt')||{}).value||0);
  if(b.dataset.cdmg){if(h)hurtHero(h,amt);else{const was=tgt.hp;tgt.hp=Math.max(0,tgt.hp-amt);if(was>0&&tgt.hp<=0)onKill(tgt)}const hv=h&&h.ws?h.ws:tgt;cNote(`${x.n} subit ${amt} dégâts (PV ${hv.hp}/${hv.hpMax}).${tgt.hp<=0?(h?` ${x.n} tombe à 0 PV !`:` ${x.n} est vaincu.`):''}`);return}
  if(b.dataset.cheal){if(h)healHero(h,amt);else tgt.hp=Math.min(tgt.hpMax,tgt.hp+amt);const hv=h&&h.ws?h.ws:tgt;cNote(`${x.n} récupère ${amt} PV (PV ${hv.hp}/${hv.hpMax}).`);return}
  if(b.dataset.csave){const iv=+$('#cdIni').value;if(h)S.combat.init[h.name]=iv;else{en.init=iv;const ac=+(($('#cdAc')||{}).value);if(ac>0)en.ac=ac}cNote(`${x.n} : initiative ${iv}${en?`, CA ${en.ac}`:''}.`);return}
  if(b.dataset.cadd){const k=$('#cdCond').value;tgt.conds=tgt.conds||[];if(!tgt.conds.includes(k)){tgt.conds.push(k);cNote(`${x.n} est maintenant : ${k}.`)}return}
  if(b.dataset.crm){const k=(tgt.conds||[]).splice(+b.dataset.crm,1)[0];if(k)cNote(`${x.n} n'est plus : ${k}.`);return}
  if(b.dataset.cdel){S.combat.enemies=S.combat.enemies.filter(o=>o!==en);delete S.combat.pos[x.n];selC=null;cNote(`${x.n} est retiré du combat.`);return}
  if(b.dataset.cturn){S.combat.turn=x.n;if(h)S.cur=S.party.indexOf(h);save();renderSheet();renderFeed();return}
  if(b.dataset.csheet){S.cur=S.party.indexOf(h);save();renderSheet();renderFeed();go('sheet');return}
});

/* ---------- carte ---------- */
function renderMap(){
  if(!isBrume()){$('#map').innerHTML='<div class="card"><h2>Pas de carte</h2><p>Cette aventure libre n\'a pas de carte : le Maître du Jeu décrit les lieux dans le récit. Notez-les dans le Journal.</p></div>';$('#plN').textContent='';$('#plD').textContent='';$('#goPl').hidden=true;return}
  const at=S.map.at,seen=S.map.seen;
  const P=PLACES.filter(p=>!p.hid||seen.includes(p.id));
  const roads=[['place','auberge'],['place','bourgmestre'],['place','forge'],['place','chapelle'],['chapelle','cimetiere'],['place','ponton'],['ponton','moulin'],['ponton','marais'],['marais','tertre']];
  const pt=id=>PLACES.find(p=>p.id===id);
  const icon=p=>p.id==='moulin'?`<g transform="translate(${p.x},${p.y})"><rect x="-13" y="-6" width="26" height="22" class="bld"/><path d="M-16 -6 0 -20 16 -6Z" class="roof"/><g class="wheel"><circle cx="20" cy="8" r="12"/><path d="M20 -4V20M8 8H32"/></g></g>`
    :p.id==='chapelle'?`<g transform="translate(${p.x},${p.y})"><rect x="-12" y="-4" width="24" height="20" class="bld"/><path d="M-15 -4 0 -18 15 -4Z" class="roof"/><rect x="-4" y="-34" width="8" height="16" class="bld"/><path d="M-4 -34H4L0 -42Z" class="roof"/></g>`
    :p.id==='cimetiere'?`<g transform="translate(${p.x},${p.y})" class="tomb"><path d="M-14 12V0a5 5 0 0 1 10 0V12ZM2 12V-3a5 5 0 0 1 10 0V12Z"/><path d="M-9 4h0M7 1h0"/></g>`
    :p.id==='marais'?`<g transform="translate(${p.x},${p.y})" class="reed"><path d="M-16 10V-8M-10 10V-14M-4 10V-6M8 10V-12M14 10V-4"/></g>`
    :p.id==='tertre'?`<g transform="translate(${p.x},${p.y})" class="stone"><path d="M-14 10V-6l4-4 4 4V10ZM-2 10V-14l5-4 5 4V10ZM12 10V-4l3-3 3 3V10Z"/></g>`
    :p.id==='ponton'?`<g transform="translate(${p.x},${p.y})"><path d="M-6 -4H22V4H-6Z" class="bld"/><path d="M0 4V12M10 4V12M18 4V12" class="post"/></g>`
    :p.id==='place'?`<g transform="translate(${p.x},${p.y})"><circle r="9" class="bld"/><circle r="4" class="water"/></g>`
    :`<g transform="translate(${p.x},${p.y})"><rect x="-14" y="-4" width="28" height="20" class="bld"/><path d="M-17 -4 0 -18 17 -4Z" class="roof"/>${p.id==='forge'?'<path d="M8 -14v-8h5v12" class="bld"/>':''}</g>`;
  $('#map').innerHTML=`<svg viewBox="0 0 800 560" role="img" aria-label="Carte de Brumecreuse et de ses environs">
  <rect width="800" height="560" class="land"/>
  <path d="M560 300C600 330 660 320 720 340S800 400 800 420V560H500C520 500 540 460 520 420S520 330 560 300Z" class="marsh"/>
  <g class="mist"><ellipse cx="650" cy="420" rx="120" ry="40"/><ellipse cx="720" cy="490" rx="90" ry="34"/><ellipse cx="600" cy="480" rx="80" ry="26"/></g>
  <path d="M500 0C480 90 580 150 545 250S430 380 470 460 560 520 540 560" class="river"/>
  <g class="trees">${[[60,60],[90,40],[40,200],[70,420],[110,480],[330,470],[380,90],[420,40],[680,90],[740,150],[700,230],[60,300]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="16"/>`).join('')}</g>
  <g class="road">${roads.filter(([a,b])=>P.includes(pt(a))&&P.includes(pt(b))).map(([a,b])=>{const A=pt(a),B=pt(b);return`<path d="M${A.x} ${A.y+12}Q${(A.x+B.x)/2+20} ${(A.y+B.y)/2+20} ${B.x} ${B.y+12}"/>`}).join('')}</g>
  ${P.map(p=>`<g class="pl${seen.includes(p.id)?' seen':''}${p.id===at?' here':''}" data-pl="${p.id}" tabindex="0" role="button" aria-label="${esc(p.n)}">${p.id===at?`<circle cx="${p.x}" cy="${p.y+4}" r="34" class="ring"/>`:''}${icon(p)}<text x="${p.x}" y="${p.y+38}" text-anchor="middle">${esc(p.n)}</text></g>`).join('')}
  <text x="24" y="540" class="ttl">Brumecreuse</text>
  </svg>`;
  const cur=PLACES.find(p=>p.id===at);showPlace(cur?cur.id:'auberge');
}
function showPlace(id){const p=PLACES.find(x=>x.id===id);if(!p)return;
  $('#plN').textContent=p.n+(p.id===S.map.at?' · vous êtes ici':'');$('#plD').textContent=S.map.seen.includes(p.id)?p.d:"Vous n'y êtes pas encore allé.";
  $('#goPl').hidden=p.id===S.map.at;$('#goPl').dataset.pl=p.id}
$('#map').addEventListener('click',e=>{const g=e.target.closest('[data-pl]');if(g)showPlace(g.dataset.pl)});
$('#map').addEventListener('keydown',e=>{const g=e.target.closest('[data-pl]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();showPlace(g.dataset.pl)}});
$('#goPl').onclick=()=>{const p=PLACES.find(x=>x.id===$('#goPl').dataset.pl);if(!p)return;$('#sayT').value=`Je me rends à : ${p.n}.`;go('adv');$('#sayT').focus()};

const str={type:'string'},int={type:'integer'},num={type:'number'};
const obj=(props)=>({type:'object',properties:props,required:Object.keys(props),additionalProperties:false});
const SCHEMA=obj({
  narration:str,
  memory:str,
  check:obj({needed:{type:'boolean'},who:str,label:str,dice:str,bonus:int,dc:int}),
  heroes:{type:'array',items:obj({name:str,hp:int,gold:int,xp:int,items_add:{type:'array',items:str},items_remove:{type:'array',items:str},item_notes:{type:'array',items:obj({name:str,text:str})},slots_used:{type:'array',items:int},conditions_add:{type:'array',items:str},conditions_remove:{type:'array',items:str}})},
  combat:obj({active:{type:'boolean'},round:int,enemies:{type:'array',items:obj({name:str,monster:str,hp:int,hpMax:int,ac:int,init:int,x:int,y:int,conditions:{type:'array',items:str}})},heroes_pos:{type:'array',items:obj({name:str,x:int,y:int})},effects_add:{type:'array',items:obj({spell:str,caster:str,x:int,y:int,w:int,h:int,effect:str})},effects_end:{type:'array',items:str},obstacles:{type:'array',items:obj({type:{type:'string',enum:Object.keys(OBST)},x:int,y:int,w:int,h:int})}}),
  location:{type:'string',enum:[...PLACES.map(p=>p.id),'autre']},
  next:str,
  lore_cards:{type:'array',items:obj({name:str,type:str,keys:str,text:str})},
  npcs:{type:'array',items:obj({name:str,note:str})},
  clues:{type:'array',items:str},
  quests:{type:'array',items:obj({title:str,done:{type:'boolean'},hero:str})},
  ambiance:{type:'string',enum:Object.keys(AMB_N)},
  shop:obj({open:{type:'boolean'},name:str,desc:str,items:{type:'array',items:obj({name:str,price:num,qty:int,desc:str})}}),
  choices:{type:'array',items:str}
});
function errText(e){
  if(!Anthropic)return 'Impossible de charger le module Claude. Vérifiez votre connexion Internet.';
  if(e instanceof Anthropic.AuthenticationError)return 'Clé API refusée. Vérifiez-la dans les réglages.';
  if(e instanceof Anthropic.PermissionDeniedError)return 'Cette clé API n\'a pas accès au modèle. Vérifiez votre compte sur console.anthropic.com.';
  if(e instanceof Anthropic.RateLimitError)return 'Trop de demandes. Attendez un moment puis réessayez.';
  if(e instanceof Anthropic.BadRequestError)return 'Demande refusée par l\'API : '+(e.message||'');
  if(e instanceof Anthropic.APIConnectionError)return 'Connexion à Claude impossible. Vérifiez votre réseau.';
  if(e instanceof Anthropic.APIError)return 'Erreur de l\'API Claude ('+(e.status||'?')+'). Réessayez.';
  return 'Le Maître du Jeu n\'a pas pu répondre. Réessayez.';
}
function partialNarr(t){
  const m=t.match(/"narration"\s*:\s*"/);if(!m)return '';
  let i=m.index+m[0].length,o='';
  while(i<t.length){const ch=t[i];
    if(ch==='"')break;
    if(ch==='\\'){const n=t[i+1];if(n===undefined)break;
      if(n==='u'){const h=t.slice(i+2,i+6);if(h.length<4)break;o+=String.fromCharCode(parseInt(h,16));i+=6;continue}
      o+=({n:'\n',t:' ',r:'',b:'',f:''})[n]??n;i+=2;continue}
    o+=ch;i++}
  return o;
}
function lastActors(){const a=[];for(let i=S.story.length-1;i>=0;i--){const m=S.story[i];if(m.r==='gm')break;if(m.r==='me'&&m.who&&!a.includes(m.who))a.unshift(m.who)}return a.join(', ')}
function quietText(){if(S.party.length<2)return '';
  const q=S.party.filter(h=>!h.dead).map(h=>{let n=0;for(let i=S.story.length-1;i>=0;i--){const m=S.story[i];if(m.r==='me'&&m.who===h.name)break;if(m.r==='gm')n++}return[h.name,n]}).filter(([,n])=>n>=3);
  return q.length?`\nHéros EN RETRAIT (réponses du MJ depuis leur dernière action) : ${q.map(([a,n])=>a+' ('+n+')').join(', ')}.`:''}
let lastCost=null;
/* artefact claude.ai : le Maître du Jeu passe par le forfait de la personne (capacité « sample ») */
let smpP=null;const getSample=()=>smpP||(smpP=window.claude&&window.claude.use?window.claude.use('sample'):Promise.resolve(null));
function jsonOf(t){t=String(t||'').replace(/^\s*```(?:json)?/i,'').replace(/```\s*$/,'');const a=t.indexOf('{'),b=t.lastIndexOf('}');if(a<0||b<a)throw new SyntaxError('no json');return JSON.parse(t.slice(a,b+1))}
async function askArt(p){const sample=await getSample();if(!sample)throw {code:'not_granted'};
  const fmt=`FORMAT DE RÉPONSE OBLIGATOIRE : réponds UNIQUEMENT par un objet JSON valide, sans texte avant ni après et sans bloc de code, qui respecte exactement ce schéma JSON (tous les champs sont requis ; mets des listes vides, "" ou 0 quand rien ne s'applique) :\n${JSON.stringify(SCHEMA)}`;
  const r=await sample([{role:'user',content:p.system+'\n\n'+fmt+'\n\n'+p.user}],{modelTier:TIER[SET.model]||'default',cache:false,
    onText:({text})=>{const n=partialNarr(text);if(n)document.querySelectorAll('.liveT').forEach(lt=>lt.innerHTML=md(n))}});
  S.usage.turns++;lastCost=null;
  if(r.truncated)throw {code:'truncated'};
  return jsonOf(r.text)}
function artErr(e){const c=e&&e.code;
  if(c==='not_granted')return "Le Maître du Jeu n'a pas accès à Claude ici. Ouvrez la page sur claude.ai, connecté à votre compte, et acceptez la demande d'autorisation.";
  if(c==='rate_limited')return "Limite d'utilisation de votre forfait atteinte pour le moment. Réessayez un peu plus tard.";
  if(c==='truncated')return 'Réponse trop longue, coupée. Réessayez.';
  return 'Le Maître du Jeu n\'a pas pu répondre. Réessayez.'}
async function askGM(){
  const key=getKey();
  if(!key){openSet('Ajoutez votre clé API Claude pour réveiller le Maître du Jeu.');renderFeed();return}
  busy=true;$('#aiNote').textContent='';showRetry(false);renderFeed();$('#live').scrollIntoView({block:'start',behavior:'smooth'});
  let o=null,err='';
  try{
    const p=prompt();
    if(ART){o=await askArt(p)}else{
    await loadSdk();
    const client=new Anthropic({apiKey:key,dangerouslyAllowBrowser:true});
    const M=MODELS[SET.model];
    const params={
      model:SET.model,max_tokens:16000,
      output_config:{effort:'medium',format:{type:'json_schema',schema:SCHEMA}},
      system:[{type:'text',text:p.system,cache_control:{type:'ephemeral'}}],
      messages:[{role:'user',content:p.user}]
    };
    if(M.fb){params.betas=['server-side-fallback-2026-07-01'];params.fallbacks='default'}
    const stream=client.beta.messages.stream(params);
    let acc='';
    for await(const ev of stream){
      if(ev.type==='content_block_delta'&&ev.delta.type==='text_delta'){acc+=ev.delta.text;const n=partialNarr(acc);if(n)document.querySelectorAll('.liveT').forEach(lt=>lt.innerHTML=md(n))}
    }
    const res=await stream.finalMessage();
    const u=res.usage||{};
    const cost=((u.input_tokens||0)*M.in+(u.output_tokens||0)*M.out+(u.cache_read_input_tokens||0)*M.cr+(u.cache_creation_input_tokens||0)*M.in*1.25)/1e6;
    S.usage.turns++;S.usage.cost+=cost;lastCost=cost;
    if(res.stop_reason==='refusal')err='Le Maître du Jeu a refusé de continuer cette scène. Essayez une autre action.';
    else if(res.stop_reason==='max_tokens')err='Réponse trop longue, coupée. Réessayez.';
    else{const t=res.content.filter(b=>b.type==='text').map(b=>b.text).join('');o=JSON.parse(t)}
    }
  }catch(e){err=e instanceof SyntaxError?'Réponse illisible du Maître du Jeu. Réessayez.':ART?artErr(e):errText(e)}
  busy=false;
  if(o&&typeof o==='object'&&o.narration){
    const c=o.check;
    const ck=c&&c.needed&&c.label?{who:heroBy(c.who)?heroBy(c.who).name:'',label:String(c.label),dice:rollF(c.dice||'1d20')?String(c.dice||'1d20'):'1d20',bonus:Math.round(+c.bonus||0),dc:c.dc>0?Math.round(+c.dc):null}:null;
    const fx=applyFx(o);
    if(o.location&&o.location!=='autre'&&placeN(o.location)){if(o.location!==S.map.at&&!S.map.seen.includes(o.location))fx.push({t:'Nouveau lieu : '+placeN(o.location)});S.map.at=o.location;if(!S.map.seen.includes(o.location))S.map.seen.push(o.location)}
    updateCombat(o.combat);updateShop(o.shop);if(o.ambiance&&AMB_N[o.ambiance])S.amb=o.ambiance;
    if(S.chronNext){const cn=S.chronNext;S.chronNext=null;S.chron=S.chron||[];S.chron.push({at:Date.now(),t:String(o.narration),mvp:cn.mvp,kills:cn.kills,crits:cn.crits});const mh=heroBy(cn.mvp);if(mh)mh.insp=true;S.sess={};ach('session');fx.push({t:'Chronique ajoutée au Journal',c:'pos'})}
    S.story.push({r:'gm',t:String(o.narration),fx,ck,ch:ck?[]:[].concat(o.choices||[]).filter(x=>typeof x==='string').slice(0,4)});
    if(S.combat.active){const t=order().find(x=>norm(x.n)===norm(o.next))||order().find(x=>ck&&ck.who&&x.n===ck.who);if(t)S.combat.turn=t.n}
    const nx=ck&&ck.who?heroBy(ck.who):heroBy(o.next);if(nx)S.cur=S.party.indexOf(nx);
    save();renderSheet();renderJ();renderMap();
    if(SET.voice)speak(String(o.narration));
    setTimeout(nextLevelUp,400);
  }else{$('#aiNote').textContent=(err||'Réponse illisible du Maître du Jeu.')+' Touchez « Relancer » pour réessayer.';showRetry(true)}
  if(o&&o.narration)updNote();
  feedAll=false;renderFeed();toLast(true);
}
/* aller au dernier message du Maître du Jeu, sans avoir à défiler */
function toLast(smooth){if($('#adv').hidden)return;const g=document.querySelectorAll('#feed .gm');const el=g.length?g[g.length-1]:$('#sayF');
  requestAnimationFrame(()=>{el.scrollIntoView({block:'start',behavior:smooth&&!calm()?'smooth':'auto'});endBtn()})}
/* bouton « ⬇ Suite » quand la fin de l'histoire est cachée sous la zone d'action */
function endBtn(){const b=$('#toEnd');if(!b)return;if($('#adv').hidden){b.hidden=true;return}
  const f=$('#feed').getBoundingClientRect(),y=$('#sayF').getBoundingClientRect().top;b.hidden=!(f.bottom>y+60)}
addEventListener('scroll',endBtn,{passive:true});addEventListener('resize',endBtn);
$('#toEnd').onclick=()=>{const f=$('#feed').getBoundingClientRect(),y=$('#sayF').getBoundingClientRect().top;scrollBy({top:f.bottom-y+12,behavior:calm()?'auto':'smooth'})};
function showRetry(on){let b=$('#retryB');if(!b){b=document.createElement('button');b.id='retryB';b.textContent='Relancer';b.onclick=()=>{showRetry(false);askGM()};$('#aiNote').after(b)}b.hidden=!on}

/* réglages */
const fmt$=n=>(n<0.01?'< 0,01':n.toFixed(2).replace('.',','))+' $';
$('#mSel').innerHTML=Object.entries(MODELS).map(([id,m])=>`<option value="${id}">${esc(ART?TIER_N[id]:m.n)}</option>`).join('');
function renderCamps(){
  $('#camps').innerHTML=IDX.list.slice().sort((a,b)=>b.at-a.at).map(x=>`<li${x.id===IDX.cur?' class="cur"':''}><span>${esc(x.name||'Partie')}<br><small class="muted">${x.id===IDX.cur?'Partie en cours':new Date(x.at).toLocaleString('fr-FR',{dateStyle:'short',timeStyle:'short'})}</small></span>${x.id===IDX.cur?'':`<button data-load="${esc(x.id)}">Reprendre</button><button class="x" data-delc="${esc(x.id)}" aria-label="Supprimer cette partie">✕</button>`}</li>`).join('');
  $('#useT').textContent=ART?`Cette partie : ${S.usage.turns} tour(s) du Maître du Jeu.`:`Cette partie : ${S.usage.turns} tour(s) du Maître du Jeu, environ ${fmt$(S.usage.cost)} (estimation selon les tarifs publics de l'API).`;
}
function openSet(msg){$('#gTone').value=S.gm.tone;$('#gDiff').value=S.gm.diff;$('#gLen').value=S.gm.len;$('#gAvoid').value=S.gm.avoid;$('#gExtra').value=S.gm.extra;$('#keyI').value=getKey();$('#mSel').value=SET.model;$('#vChk').checked=SET.voice;$('#ambV').value=SET.ambV??.6;$('#sChk').checked=SET.sound;$('#aChk').checked=SET.autoSend;$('#bChk').checked=SET.big;$('#setMsg').textContent=msg||'';renderCamps();$('#setD').showModal()}
$('#camps').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||busy)return;
  if(b.dataset.load){loadCamp(b.dataset.load);$('#setD').close()}
  if(b.dataset.delc){const id=b.dataset.delc;delete MEM[id];dbDel(id);IDX.list=IDX.list.filter(x=>x.id!==id);try{localStorage.removeItem(keyOf(id));localStorage.setItem(IDX_K,JSON.stringify(IDX))}catch(x){}renderCamps()}});
function loadCamp(id){let v=readCamp(id);
  if(!v||!(v.party||v.char)){$('#setMsg').textContent='Cette partie est illisible.';return}
  IDX.cur!==id&&save();IDX.cur=id;S=v;migrate();checkRecap();save();showRetry(false);lastCost=null;updNote();renderAll();go('adv')}
function newCamp(st){save();const id=Date.now().toString(36);IDX.list.push({id,name:'',at:Date.now()});IDX.cur=id;S=st;save()}
$('#setB').onclick=()=>openSet();
$('#setTop').onclick=()=>openSet();
$('#setOk').onclick=()=>{try{localStorage.setItem(KEY_K,$('#keyI').value.trim())}catch(e){}
  S.gm={tone:$('#gTone').value.trim()||'Épique et sombre',diff:$('#gDiff').value,len:$('#gLen').value,avoid:$('#gAvoid').value.trim().slice(0,300),extra:$('#gExtra').value.trim().slice(0,800)};save();
  SET.model=$('#mSel').value;SET.voice=$('#vChk').checked;SET.sound=$('#sChk').checked;SET.autoSend=$('#aChk').checked;SET.big=$('#bChk').checked;document.body.classList.toggle('big',SET.big);saveSet();if(!SET.voice)stopSpeak();$('#setD').close();updNote();if(!S.story.length&&getKey()&&!busy)askGM()};
$('#keyDel').onclick=()=>{try{localStorage.removeItem(KEY_K)}catch(e){}$('#keyI').value='';$('#setMsg').textContent='Clé effacée.';updNote()};
$('#expB').onclick=()=>{if(ART){const t=JSON.stringify(S);navigator.clipboard.writeText(t).then(()=>{$('#setMsg').textContent='Partie copiée. Collez-la dans un fichier texte pour la garder.'},()=>{$('#setMsg').textContent='Copie refusée par le navigateur.'});return}const blob=new Blob([JSON.stringify(S,null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='partie-'+(C().name||'heros').toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
$('#impI').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const v=JSON.parse(await f.text());if(!v||!(v.party||v.char)||!v.story)throw 0;newCamp(v);migrate();save();renderAll();renderCamps();$('#setMsg').textContent='Partie importée comme nouvelle partie.'}catch(x){$('#setMsg').textContent='Fichier de partie non reconnu.'}e.target.value=''};
function updNote(){$('#aiNote').textContent=getKey()?(lastCost!=null&&!ART?`Dernier tour : environ ${fmt$(lastCost)} · cette partie : ${fmt$(S.usage.cost)}`:'Le Maître du Jeu IA répond à vos actions et vous demande des jets de dés.'):'Ajoutez votre clé API Claude dans les Réglages pour jouer avec le Maître du Jeu.'}

/* annuler / nouvelle partie */
function ask(t,p,fn){$('#dlgT').textContent=t;$('#dlgP').textContent=p;const d=$('#dlg');d.showModal();
  $('#dlgYes').onclick=()=>{d.close();fn()};$('#dlgNo').onclick=()=>d.close()}
$('#undoB').onclick=()=>{if(busy)return;let i=S.story.length-1;while(i>0&&S.story[i].r!=='me')i--;while(i>1&&S.story[i-1].r==='me')i--;
  if(i<=0||S.story[i].r!=='me')return;ask('Annuler le dernier tour ?','Les dernières actions et la réponse du Maître du Jeu seront retirées. Les PV, l\'or et les objets déjà modifiés restent tels quels.',()=>{const back=S.story.slice(i).filter(x=>x.r==='me');S.story=S.story.slice(0,i);
    if(back.length===1){$('#sayT').value=back[0].t;S.pending=[]}else S.pending=back.map(x=>({who:x.who||C().name,t:x.t}));save();renderFeed()})};
$('#nR').innerHTML=Object.keys(RACES).map(r=>`<option>${r}</option>`).join('');
$('#nC').innerHTML=Object.keys(CLASSES).map(r=>`<option>${r}</option>`).join('');
function preview(){const c=buildChar($('#nN').value.trim(),$('#nR').value,$('#nC').value,'');
  const K=CLASSES[c.cls];$('#nP').textContent=`${K.sum} PV ${c.hpMax} · CA ${c.ac} · `+AB.map(([k,,a])=>`${a} ${c.ab[k]}`).join(' · ')+(c.spells.length?` · Sorts : ${c.spells.join(', ')}`:'')}
$('#newD').addEventListener('input',preview);$('#newD').addEventListener('change',preview);
let newMode='new';
function openNew(mode){if(busy)return;newMode=mode;$('#nN').value='';$('#nB').value='';$('#nL').value='';$('#nH').value='';$('#nA').value='';$('#nMore').hidden=mode!=='add';$('#nL').placeholder=mode==='add'?String(Math.max(...S.party.map(h=>h.lvl))):'1';$('#nR').value='Humain';$('#nC').value='Guerrier';
  $('#newT').textContent=mode==='add'?'Ajouter un héros':'Nouvelle partie';
  $('#newP').textContent=mode==='add'?'Un nouveau joueur rejoint la table. Son héros arrive au niveau du groupe et entre dans l\'histoire au prochain tour.':'Créez le premier héros et choisissez l\'aventure. La partie en cours reste sauvegardée : vous la retrouverez dans Réglages, Mes parties. Ajoutez ensuite les autres joueurs avec « + Héros ».';
  $('#nOk').textContent=mode==='add'?'Ajouter au groupe':"Commencer l'aventure";$('#scnBox').hidden=mode==='add';$('#quickBox').hidden=mode==='add';$('#nS').value='brume';$('#nPitch').value='';$('#pitchBox').hidden=true;preview();$('#newD').showModal()}
$('#nS').onchange=()=>{$('#pitchBox').hidden=$('#nS').value!=='libre'};
$('#newB').onclick=()=>openNew('new');
$('#nNo').onclick=()=>$('#newD').close();
function paper(c,lvl){const L=Math.max(1,Math.min(20,parseInt($('#nL').value,10)||lvl||1));const fx=[];if(L>1)gainXp(XPT[L-1],fx,c,true);
  const H=parseInt($('#nH').value,10),A=parseInt($('#nA').value,10);if(H>0)c.hpMax=H;if(A>0)c.ac=A;c.hp=c.hpMax;c.hdLeft=c.lvl;return c}
function addHero(){const name=$('#nN').value.trim()||'Aventurier';let nm=name,k=2;while(heroBy(nm))nm=name+' '+k++;
  const c=paper(buildChar(nm,$('#nR').value,$('#nC').value,$('#nB').value.trim()),Math.max(...S.party.map(h=>h.lvl)));
  S.party.push(c);S.cur=S.party.length-1;S.story.push({r:'note',t:`${c.name} (${c.race} ${c.cls}, niveau ${c.lvl}) rejoint le groupe.${c.bg?' Passé : '+c.bg+'.':''}`});save();renderAll();return c}
$('#nMore').onclick=()=>{const c=addHero();openNew('add');$('#newP').textContent=`${c.name} a rejoint le groupe (${S.party.length} héros). Au joueur suivant !`;$('#nN').focus()};
$('#nOk').onclick=()=>{const name=$('#nN').value.trim()||'Aventurier';
  if(newMode==='add'){addHero();$('#newD').close();return}
  const sc=$('#nS').value==='libre'?{type:'libre',pitch:$('#nPitch').value.trim().slice(0,1500)}:{type:'brume'};
  newCamp(fresh(paper(buildChar(name,$('#nR').value,$('#nC').value,$('#nB').value.trim())),sc));$('#newD').close();showRetry(false);lastCost=null;updNote();renderAll();go('adv');window.scrollTo(0,0);
  if(sc.type==='libre'){if(getKey())askGM();else openSet("Ajoutez votre clé API Claude : le Maître du Jeu va écrire la scène d'ouverture.")}};

/* ================= plaisir de jeu ================= */
/* ---------- ambiance sonore générée (aucun fichier) ---------- */
function noiseBuf(type){const c=ambCtx,len=c.sampleRate*2,b=c.createBuffer(1,len,c.sampleRate),d=b.getChannelData(0);let l=0,p0=0,p1=0,p2=0;
  for(let i=0;i<len;i++){const w=Math.random()*2-1;if(type==='brown'){l=(l+0.02*w)/1.02;d[i]=l*3.5}else if(type==='pink'){p0=.997*p0+.029*w;p1=.985*p1+.032*w;p2=.95*p2+.048*w;d[i]=(p0+p1+p2+w*.1)*.6}else d[i]=w}return b}
function aNoise(type,filt,freq,q,gain){const c=ambCtx,s=c.createBufferSource();s.buffer=noiseBuf(type);s.loop=true;const f=c.createBiquadFilter();f.type=filt;f.frequency.value=freq;f.Q.value=q||.7;const g=c.createGain();g.gain.value=gain;s.connect(f).connect(g).connect(ambOut);s.start();ambNodes.push(s,f,g);return{f,g}}
function aDrone(freq,gain){const c=ambCtx,o=c.createOscillator();o.frequency.value=freq;const g=c.createGain();g.gain.value=gain;o.connect(g).connect(ambOut);o.start();ambNodes.push(o,g)}
function aEvery(ms,jit,fn){const sc=ambCur;const loop=()=>{ambTimers.push(setTimeout(()=>{if(ambCur!==sc||!ambOut)return;try{fn()}catch(e){}loop()},ms+Math.random()*jit))};loop()}
function blip(freq,dur,gain,type='sine',slide=0,out){out=out||ambOut;if(!out)return;const c=out.context,t=c.currentTime,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(freq,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(20,freq*slide),t+dur);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(gain,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(out);o.start(t);o.stop(t+dur+.05)}
function burst(gain,len,freq,filt='highpass'){const c=ambCtx,t=c.currentTime,s=c.createBufferSource(),b=c.createBuffer(1,Math.max(1,c.sampleRate*len),c.sampleRate),d=b.getChannelData(0);
  for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**3;s.buffer=b;const f=c.createBiquadFilter();f.type=filt;f.frequency.value=freq;const g=c.createGain();g.gain.value=gain;s.connect(f).connect(g).connect(ambOut);s.start(t)}
function ambStop(){for(const t of ambTimers)clearTimeout(t);ambTimers=[];if(ambOut){const o=ambOut,ns=ambNodes;try{o.gain.setTargetAtTime(0,ambCtx.currentTime,.4)}catch(e){}
  setTimeout(()=>{for(const n of ns){try{n.stop&&n.stop()}catch(e){}try{n.disconnect()}catch(e){}}try{o.disconnect()}catch(e){}},1800)}ambNodes=[];ambOut=null}
const AMB={
 taverne(){aNoise('pink','bandpass',480,.6,.5);aNoise('brown','lowpass',260,.7,.25);aEvery(1500,3500,()=>blip(2300+Math.random()*1900,.3,.04,'triangle'));
   aEvery(2600,2600,()=>{const n=[196,220,247,262,294,330,392],b=n[Math.floor(Math.random()*n.length)];blip(b,1.1,.05,'triangle');setTimeout(()=>blip(b*1.5,.9,.035,'triangle'),260);setTimeout(()=>blip(b*2,.7,.025,'triangle'),520)})},
 foret(){const w=aNoise('pink','bandpass',600,.5,.25);aEvery(2500,5000,()=>{const f=2500+Math.random()*2200;blip(f,.12,.05,'sine',1.4);setTimeout(()=>blip(f*1.12,.1,.04,'sine',1.3),150);setTimeout(()=>blip(f*.95,.14,.035,'sine',1.25),330)});
   aEvery(4000,3000,()=>w.f.frequency.setTargetAtTime(350+Math.random()*700,ambCtx.currentTime,2))},
 pluie(){aNoise('white','highpass',1000,.5,.12);aNoise('pink','lowpass',2500,.5,.3);aEvery(120,300,()=>burst(.05,.02,2500));aEvery(14000,16000,()=>burst(.5,2.8,140,'lowpass'))},
 donjon(){aDrone(55,.07);aDrone(55.6,.05);aNoise('brown','lowpass',180,.7,.3);aEvery(2200,5000,()=>blip(1100+Math.random()*700,.35,.06,'sine',.35));aEvery(9000,12000,()=>blip(82,3,.05,'sawtooth',.9))},
 ville(){aNoise('pink','bandpass',650,.5,.4);aEvery(2500,5000,()=>blip(2800+Math.random()*1500,.1,.03,'sine',1.3));aEvery(1400,2600,()=>burst(.06,.05,900,'bandpass'));aEvery(15000,15000,()=>{blip(660,2.6,.05);blip(990,2.2,.02)})},
 nuit(){aNoise('pink','bandpass',380,.5,.12);aEvery(500,900,()=>{for(let k=0;k<3;k++)setTimeout(()=>blip(4300,.045,.02),k*65)});aEvery(7000,9000,()=>{blip(380,.5,.05,'sine',.92);setTimeout(()=>blip(330,.7,.05,'sine',.92),600)})},
 feu(){aNoise('brown','lowpass',240,.7,.45);aEvery(70,240,()=>burst(.04+Math.random()*.1,.02+Math.random()*.03,1500+Math.random()*2000))},
 combat(){aDrone(73.4,.06);aDrone(110,.035);aEvery(640,0,()=>{blip(95,.35,.4,'sine',.4);setTimeout(()=>blip(95,.22,.22,'sine',.4),320)});
   aEvery(2560,0,()=>{const n=[220,262,247,196];let k=0;for(const f of n)setTimeout(()=>blip(f,.3,.05,'sawtooth',.99),(k++)*160)});aEvery(1280,0,()=>burst(.08,.08,3000))},
};
function ambScene(){return S.combat&&S.combat.active?'combat':(S.amb||'calme')}
function ambPlay(sc){if(!SET.amb||!sc||sc==='calme'||!AMB[sc]){ambStop();ambCur='';renderAmb();return}if(sc===ambCur&&ambOut)return;
  try{ambCtx=ambCtx||new (window.AudioContext||window.webkitAudioContext)();if(ambCtx.state==='suspended')ambCtx.resume()}catch(e){return}
  ambStop();ambCur=sc;ambOut=ambCtx.createGain();ambOut.gain.value=0;ambOut.connect(ambCtx.destination);ambOut.gain.setTargetAtTime(.5*(SET.ambV??.6),ambCtx.currentTime,1.2);AMB[sc]();renderAmb()}
function renderAmb(){const b=$('#ambB');if(!b)return;b.textContent=SET.amb?`🔊 ${AMB_N[ambCur]||'Ambiance'}`:'🔈 Ambiance';b.setAttribute('aria-pressed',String(!!SET.amb));b.title=SET.amb?'Couper l\'ambiance sonore':'Jouer l\'ambiance sonore de la scène'}
$('#ambB').onclick=()=>{SET.amb=!SET.amb;saveSet();ambPlay(ambScene());if(SET.amb&&ambScene()==='calme')toast('🔊 Ambiance activée','Le Maître du Jeu choisira le son de la prochaine scène.')};
$('#ambV').addEventListener('input',e=>{SET.ambV=+e.target.value;saveSet();if(ambOut&&ambCtx)ambOut.gain.setTargetAtTime(.5*SET.ambV,ambCtx.currentTime,.2)});

/* ---------- succès, coups fatals, moments épiques ---------- */
function toast(t,sub){const el=document.createElement('div');el.className='toast';el.setAttribute('role','status');el.innerHTML=`<b>${esc(t)}</b>${sub?`<span>${esc(sub)}</span>`:''}`;
  document.body.appendChild(el);setTimeout(()=>el.classList.add('out'),3800);setTimeout(()=>el.remove(),4500)}
function ach(id){S.ach=S.ach||{};if(S.ach[id])return;const a=ACH.find(x=>x[0]===id);if(!a)return;S.ach[id]=Date.now();save();fanfare(1);toast(`🏆 Succès : ${a[1]}`,a[2]);if(typeof renderAch==='function')renderAch()}
function fanfare(small){if(!SET.sound)return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const n=small?[523,659,784]:[392,523,659,784,1047];n.forEach((f,i)=>setTimeout(()=>blip(f,small?.25:.5,.12,'triangle',0,actx.destination),i*(small?90:120)))}catch(e){}}
function thud(){if(!SET.sound)return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();blip(140,.6,.4,'sine',.3,actx.destination);setTimeout(()=>blip(110,.6,.3,'sine',.3,actx.destination),250)}catch(e){}}
function epic(kind,text){const o=$('#epic');if(!o)return;if(kind!=='kill'){const df=$('#dieFx');if(df)df.hidden=true}clearTimeout(o._t);o.className='epic '+kind;o.innerHTML=`<b>${esc(text)}</b>`;o.hidden=false;
  if(!calm()){if(kind!=='kill'){const cols=kind==='crit'?['#ffd23f','#ff7a1a','#fff3b0','#c0392b']:['#8a8a8a','#5b5048','#b8261f'];
    for(let i=0;i<(kind==='crit'?40:14);i++){const p=document.createElement('i');p.style.left=(Math.random()*100)+'%';p.style.background=cols[i%cols.length];p.style.animationDelay=(Math.random()*.4)+'s';p.style.setProperty('--dx',(Math.random()*160-80)+'px');o.appendChild(p)}}
    document.body.classList.remove('shake');void document.body.offsetWidth;if(kind!=='kill')document.body.classList.add('shake')}
  if(kind==='crit')fanfare();else if(kind==='fail')thud();else fanfare(1);
  o._t=setTimeout(()=>{o.hidden=true;o.innerHTML=''},kind==='kill'?1800:2400)}
$('#epic').addEventListener('click',()=>{$('#epic').hidden=true});
function onKill(e){S.stats=S.stats||{kills:0,undead:0};S.stats.kills++;S.sess=S.sess||{};S.sess.kills=(S.sess.kills||0)+1;const m=monFind(e.monster)||monFind(e.name);
  if(m&&/Mort-vivant/.test(m.t))S.stats.undead++;ach('kill1');if(S.stats.kills>=10)ach('kill10');if(S.stats.kills>=25)ach('kill25');if(S.stats.undead>=5)ach('undead');if(m&&fpNum(m.fp)>=3)ach('boss');
  epic('kill',`⚔️ ${e.name} est vaincu !`)}
function renderAch(){const el=$('#achL');if(!el)return;const A=S.ach||{},n=ACH.filter(a=>A[a[0]]).length;$('#achN').textContent=`${n} / ${ACH.length}`;
  el.innerHTML=ACH.map(([id,t,d])=>`<li class="${A[id]?'got':''}"><span class="ai">${A[id]?'🏆':'🔒'}</span><span><b>${esc(t)}</b><br><span class="muted small">${esc(d)}</span></span></li>`).join('')}

/* ---------- objets : effets des objets magiques ---------- */
function gainItem(c,name){c.items.push(name);const out=[];const inf=itemInfo(name),mg=inf&&inf.mg;if(!mg)return out;ach('magic');
  if(mg.ac){c.ac=(+c.ac||10)+mg.ac;out.push(`CA ${sg(mg.ac)} (${mg.n}) → ${c.ac}`)}
  if(mg.sv)out.push(`${sg(mg.sv)} aux jets de sauvegarde`);
  if(mg.w){const base=itemInfo(mg.w),d=(base&&base.x.match(/(\d+d\d+)/)||[])[1]||'1d8',fin=base&&/finesse/i.test(base.x),dist=base&&/à distance/.test(base.x);
    c.weapons.push({n:mg.n,a:dist||(fin&&mod(c.ab.dex)>mod(c.ab.for))?'dex':'for',d,b:mg.b||0});out.push(`nouvelle arme : ${mg.n}${mg.b?` (${sg(mg.b)} attaque et dégâts)`:''}`)}
  return out}
function loseItem(c,i){const t=c.items[i];if(t==null)return;c.items.splice(i,1);const inf=itemInfo(t),mg=inf&&inf.mg;if(!mg)return;
  if(mg.ac)c.ac=(+c.ac||10)-mg.ac;if(mg.w){const k=c.weapons.findIndex(w=>w.n===mg.n);if(k>=0)c.weapons.splice(k,1)}}

/* ---------- « Que puis-je faire ? » ---------- */
function tipsHtml(c){const st=spellStats(c),sm=slotMax(c),free=l=>(sm[l-1]||0)-Math.min(sm[l-1]||0,c.slotsUsed[l-1]||0),pb=pbOf(c.lvl);const out=[];
  if(c.hp<=0)return `<p><b>${esc(c.name)} est à terre.</b> À son tour, il fait un jet contre la mort (10 ou plus = réussite). Un allié peut le soigner ou le stabiliser (Médecine DD 10).</p>`;
  if(c.ws){const m=monFind(c.ws.n);out.push(`<li>🐺 <b>Forme de ${esc(c.ws.n)}</b> : ${esc(m?m.at.filter(a=>/\+\d/.test(a)).map(a=>a.split(' : ')[0]).join(', '):'')}. Reprendre sa forme : action bonus.</li>`)}
  const best=[...c.weapons].sort((a,b)=>(mod(c.ab[b.a])+(b.b||0))-(mod(c.ab[a.a])+(a.b||0)))[0];
  if(best&&!c.ws)out.push(`<li>⚔️ <b>Attaquer</b> avec ${esc(best.n)} : ${sg(mod(c.ab[best.a])+pb+(best.b||0))} au toucher, ${esc(best.d)}${best.s?'':sg(mod(c.ab[best.a])+(best.b||0))} dégâts.${c.lvl>=5&&/Guerrier|Paladin|Rôdeur|Barbare|Moine/.test(c.cls)?' <b>Deux attaques</b> par action (Attaque supplémentaire).':''}</li>`);
  if(st&&!c.ws){const can=c.spells.filter(n=>{const x=spellBy(n);return x&&!x.l}),lv=c.spells.filter(n=>{const x=spellBy(n);return x&&x.l&&[...Array(10).keys()].some(l=>l>=x.l&&free(l)>0)});
    if(can.length)out.push(`<li>✨ <b>Sorts mineurs</b> (gratuits, à volonté) : ${esc(can.join(', '))}.</li>`);
    if(lv.length)out.push(`<li>🔮 <b>Sorts</b> (un emplacement) : ${esc(lv.slice(0,6).join(', '))}${lv.length>6?'…':''}. Emplacements : ${sm.map((n,i)=>n?`niv. ${i+1} : ${free(i+1)}/${n}`:'').filter(Boolean).join(', ')}. DD ${st.dc}, attaque ${sg(st.atk)}.</li>`);
    else if(sm.some(n=>n))out.push(`<li>🔮 Plus d'emplacement de sort : il faut un repos ${castOf(c).t==='pact'?'court':'long'}.</li>`)}
  if(c.conc)out.push(`<li>🔮 Vous maintenez <b>${esc(c.conc.sp)}</b> : lancer un autre sort de concentration l'arrêtera.</li>`);
  const F=(FEATS[c.cls]||[]).filter(f=>f[0]<=c.lvl&&/action bonus|réaction|par repos|fois|Rage|Attaque sournoise|Second souffle|Fougue|Inspiration|Châtiment|Imposition|Ki|Forme sauvage|Canalisation|Ruse/i.test(f[1]+' '+f[2])).slice(-5);
  for(const f of F)out.push(`<li>⭐ <b>${esc(f[1])}</b> : ${esc(String(f[2]).slice(0,150))}${String(f[2]).length>150?'…':''}</li>`);
  if(c.items.some(t=>/potion/i.test(t)))out.push(`<li>🧪 Boire une <b>potion</b> : ${esc(c.items.filter(t=>/potion/i.test(t)).join(', '))} (une action).</li>`);
  if(c.insp)out.push(`<li>🌟 Vous avez l'<b>inspiration</b> : dépensez-la pour l'avantage à un jet.</li>`);
  out.push(`<li>🏃 Toujours possible : se déplacer (${c.speed||9} m), Foncer, Se désengager, Esquiver, Se cacher, Aider un allié, ou parler, menacer, ruser… tout ce que vous imaginez.</li>`);
  return `<ul class="tips">${out.join('')}</ul>`}
function openTips(c){c=c||C();$('#tipT').textContent=`Que peut faire ${c.name} ?`;$('#tipB').innerHTML=tipsHtml(c);$('#tipD').showModal()}
$('#tipNo').onclick=()=>$('#tipD').close();
$('#tipS').onclick=()=>openTips();

/* ---------- montée de niveau guidée ---------- */
function nextLevelUp(){if(luCur||$('#luD').open)return;const q=S.lvlq||[];while(q.length&&!heroBy(q[0].n))q.shift();if(!q.length)return;luCur=q.shift();save();renderLevelUp()}
function renderLevelUp(){const c=heroBy(luCur.n);if(!c){luCur=null;return}const L=luCur.l,K=CLASSES[c.cls]||{},F=(FEATS[c.cls]||[]).filter(f=>f[0]===L);
  const sm=slotMax({...c,lvl:L}),pm=slotMax({...c,lvl:L-1}),st=spellStats(c);const asi=F.some(f=>/Amélioration/i.test(f[1]));
  const can=(CANTRIPS[c.cls]||[]),kn=(KNOWN[c.cls]||[]),newCan=(can[L-1]||0)-(can[L-2]||0),newKn=castOf(c).k==='known'?(kn[L-1]||0)-(kn[L-2]||0):0,ml=maxSpellLvl?maxSpellLvl(c):sm.length;
  const letter=CLASS_LETTER[c.cls];const avail=l=>SPELLS.filter(x=>x.k.includes(letter)&&(l===0?!x.l:x.l>=1&&x.l<=ml)&&!c.spells.includes(x.n));
  const spellPick=(l,n)=>n>0&&letter?`<div class="lus"><p>${l===0?`Nouveau${n>1?'x':''} sort${n>1?'s':''} mineur${n>1?'s':''}`:`Nouveau${n>1?'x':''} sort${n>1?'s':''} appris`} : <b>${n}</b></p><div class="row"><select id="luSp${l}" style="flex:1">${avail(l).map(x=>`<option>${esc(x.n)}</option>`).join('')}</select><button data-lusp="${l}">Apprendre</button></div></div>`:'';
  $('#luT').textContent=`🎉 ${c.name} passe au niveau ${L} !`;
  $('#luB').innerHTML=`<ol class="lust">
    <li><b>Points de vie</b> : +${luCur.g} PV max (moyenne du dé de vie) → ${c.hpMax}. <button data-lu="hp">🎲 Lancer le dé à la place</button></li>
    ${pbOf(L)>pbOf(L-1)?`<li><b>Bonus de maîtrise</b> : ${sg(pbOf(L))} (attaques, compétences maîtrisées, DD des sorts).</li>`:''}
    ${F.map(f=>`<li><b>${esc(f[1])}</b> : ${esc(f[2])}</li>`).join('')}
    ${asi?`<li><b>Amélioration de caractéristiques</b> : +2 à une caractéristique, ou +1 à deux (maximum 20).<div class="row"><select id="luA1">${AB.map(([k,n])=>`<option value="${k}">${n} (${c.ab[k]})</option>`).join('')}</select><select id="luA2">${AB.map(([k,n])=>`<option value="${k}">${n} (${c.ab[k]})</option>`).join('')}</select><button data-lu="asi">Appliquer</button></div><p class="muted small">Même caractéristique deux fois = +2.</p></li>`:''}
    ${sm.length&&sm.join()!==pm.join()?`<li><b>Emplacements de sorts</b> : ${sm.map((n,i)=>`niv. ${i+1} : ${n}${(pm[i]||0)<n?' ⬆':''}`).join(', ')}.</li>`:''}
    ${spellPick(0,newCan)}${spellPick(1,newKn)}
    ${st&&castOf(c).k==='prepared'?`<li><b>Sorts préparés</b> : ${esc(c.cls)} prépare jusqu'à <b>${st.lim}</b> sorts chaque jour (onglet Personnage, Magie).</li>`:''}
  </ol>${(S.lvlq||[]).length?`<p class="muted">Ensuite : ${esc(S.lvlq.map(x=>x.n+' niv. '+x.l).join(', '))}.</p>`:''}`;
  if(!$('#luD').open)$('#luD').showModal();fanfare()}
$('#luD').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!luCur)return;const c=heroBy(luCur.n);if(!c)return;
  if(b.dataset.lu==='hp'){const r=rollF(`1d${c.hd}${sg(mod(c.ab.con))}`),g=Math.max(1,r.tot);c.hpMax+=g-luCur.g;c.hp=Math.min(c.hpMax,c.hp+g-luCur.g);record(`PV niveau ${luCur.l} : ${c.name}`,r);luCur.g=g;save();renderSheet();renderLevelUp();return}
  if(b.dataset.lu==='asi'){const a=$('#luA1').value,z=$('#luA2').value;if(a===z)c.ab[a]=Math.min(20,c.ab[a]+2);else{c.ab[a]=Math.min(20,c.ab[a]+1);c.ab[z]=Math.min(20,c.ab[z]+1)}b.closest('li').innerHTML=`<b>Amélioration de caractéristiques</b> : ${a===z?`${AB_N[a]} +2`:`${AB_N[a]} +1, ${AB_N[z]} +1`}. ✔`;save();renderSheet();return}
  if(b.dataset.lusp!=null){const n=$('#luSp'+b.dataset.lusp).value;if(n&&!c.spells.includes(n)){c.spells.push(n);save();renderSheet();b.closest('.lus').querySelector('p').insertAdjacentHTML('beforeend',` <span class="pos">✔ ${esc(n)}</span>`);b.previousElementSibling.querySelector(`option[value="${CSS.escape(n)}"]`)?.remove();const o=[...b.previousElementSibling.options].find(x=>x.value===n);if(o)o.remove()}return}
  if(b.id==='luOk'){$('#luD').close()}});
$('#luD').addEventListener('close',()=>{const c=luCur&&heroBy(luCur.n);if(c)note(`${c.name} est maintenant niveau ${luCur.l} (${c.hpMax} PV max).`);luCur=null;setTimeout(nextLevelUp,300)});

/* ---------- partie rapide : 5 héros prêts ---------- */
$('#nQuick').onclick=()=>{const sc=$('#nS').value==='libre'?{type:'libre',pitch:$('#nPitch').value.trim().slice(0,1500)}:{type:'brume'};
  const heroes=PREGENS.map(p=>{const c=buildChar(p.name,p.race,p.cls,p.bg);Object.assign(c,{align:p.align,pTraits:p.pTraits,pIdeals:p.pIdeals,pBonds:p.pBonds,pFlaws:p.pFlaws});return c});
  const st=fresh(heroes[0],sc);st.party=heroes;st.cur=0;newCamp(st);migrate();
  S.story.push({r:'note',t:`La compagnie se forme : ${heroes.map(h=>`${h.name} (${h.race} ${h.cls})`).join(', ')}. Chaque joueur choisit son héros ; tout est déjà prêt sur les fiches.`});
  save();$('#newD').close();showRetry(false);lastCost=null;updNote();renderAll();go('adv');window.scrollTo(0,0);toast('⚡ 5 héros prêts à jouer','Choisissez chacun votre héros en haut de l\'écran.');
  if(sc.type==='libre'){if(getKey())askGM();else openSet("Ajoutez votre clé API Claude : le Maître du Jeu va écrire la scène d'ouverture.")}};

/* ---------- reprise : « Précédemment… » ---------- */
function checkRecap(){recapOffer=S.story.length>=6&&(!S.lastPlay||Date.now()-S.lastPlay>2*3600e3)}
function recapGo(){recapOffer=false;S.story.push({r:'note',h:1,t:`REPRISE DE LA PARTIE après une pause. Commence par « Précédemment… » et résume en 4 phrases au plus ce qui s'est passé (lieu, enjeu, derniers événements, ce que chaque héros a fait de marquant), puis rappelle où en sont les héros et demande au groupe ce qu'il fait. Ne fais pas avancer l'action ; garde le même combat s'il y en a un.`});save();askGM()}

/* ---------- fin de séance : héros de la soirée et chronique ---------- */
function openEnd(){if(busy)return;esMvp='';const ss=S.sess||{};
  $('#esB').innerHTML=`<p>Qui a été le <b>héros de la soirée</b> ? Votez à main levée, puis touchez son nom. Il reçoit l'inspiration.</p>
   <div class="chips" id="esV">${S.party.filter(h=>!h.dead).map(h=>`<button data-mvp="${esc(h.name)}" aria-pressed="false">${esc(h.name)}</button>`).join('')}</div>
   <p class="muted small">Cette séance : ${ss.kills||0} ennemi${(ss.kills||0)>1?'s':''} vaincu${(ss.kills||0)>1?'s':''}, ${ss.crits||0} coup${(ss.crits||0)>1?'s':''} critique${(ss.crits||0)>1?'s':''} (dés de l'application).</p>`;
  $('#esD').showModal()}
$('#esD').addEventListener('click',e=>{const b=e.target.closest('[data-mvp]');if(!b)return;esMvp=b.dataset.mvp;for(const x of $('#esV').children)x.setAttribute('aria-pressed',x===b)});
$('#esNo').onclick=()=>$('#esD').close();
$('#esOk').onclick=()=>{if(busy)return;if(!getKey()){$('#esD').close();openSet('Ajoutez votre clé API Claude pour réveiller le Maître du Jeu.');return}const ss=S.sess||{};$('#esD').close();
  S.chronNext={mvp:esMvp,kills:ss.kills||0,crits:ss.crits||0};
  S.story.push({r:'note',h:1,t:`FIN DE LA SÉANCE. Écris la chronique de la soirée (8 à 12 phrases, au passé, comme un barde qui raconte la légende) : les lieux traversés, les combats, les décisions et un exploit de chaque héros nommé. ${esMvp?`La table a élu ${esMvp} héros de la soirée : salue-le à la fin (il reçoit l'inspiration). `:''}Statistiques : ${ss.kills||0} ennemis vaincus, ${ss.crits||0} coups critiques. Si la séance le mérite, accorde l'XP de fin de séance dans "heroes". Termine par une phrase qui donne envie de revenir (« La prochaine fois… »). Ne fais pas avancer l'action.`});
  if(esMvp)note(`🌟 ${esMvp} est élu héros de la soirée !`);save();go('adv');askGM()};
$('#endS').onclick=openEnd;
function renderChron(){const el=$('#chronL');if(!el)return;const L=(S.chron||[]).slice().reverse();
  el.innerHTML=L.map((x,i)=>`<details class="sub"${i?'':' open'}><summary><b>Séance du ${new Date(x.at).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'})}</b>${x.mvp?` <span class="muted">· 🌟 ${esc(x.mvp)}</span>`:''}</summary>${md(x.t)}<button data-chc="${L.length-1-i}">Copier la chronique</button></details>`).join('')||'<p class="muted">À la fin d\'une soirée, touchez « Fin de séance » dans l\'onglet Aventure : le Maître du Jeu écrit la chronique, et elle apparaît ici.</p>'}
$('#chronL').addEventListener('click',e=>{const b=e.target.closest('[data-chc]');if(!b)return;const x=(S.chron||[])[+b.dataset.chc];if(x)navigator.clipboard.writeText(x.t.replace(/\*\*/g,'')).then(()=>toast('Chronique copiée'),()=>{})});

/* onglets */
/* la feuille s'ajuste à la largeur de l'écran, comme une page qu'on regarde en entier */
let pz=localStorage.getItem('dnd-paper-zoom')||'fit';
function fitPaper(){const w=$('#pwrap').clientWidth;if(!w)return;const z=pz==='fit'?Math.min(1,w/1000):1;$('#paper').style.zoom=z;
  for(const b of document.querySelectorAll('#pZoom button'))b.setAttribute('aria-pressed',b.dataset.z===pz)}
$('#pZoom').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;pz=b.dataset.z;try{localStorage.setItem('dnd-paper-zoom',pz)}catch(x){}fitPaper()});
$('#pPrint').onclick=()=>window.print();
addEventListener('resize',fitPaper);
function go(t){for(const b of document.querySelectorAll('nav button'))b.setAttribute('aria-selected',b.dataset.t===t);
  for(const s of document.querySelectorAll('main>section'))s.hidden=s.id!==t;if(t==='sheet')fitPaper();if(t==='jour'){renderJ();setTimeout(jSeen,50)}else jSeen();
  const hide=stickH();if(t==='adv'){toLast();return}if(scrollY>hide)scrollTo(0,hide)}
/* les onglets restent visibles en haut de l'écran : seul le titre et les héros défilent */
function stickH(){const h=document.querySelector('header'),n=h&&h.querySelector('nav');if(!n)return 0;const hide=Math.max(0,h.offsetHeight-n.offsetHeight-3);
  h.style.top=-hide+'px';document.documentElement.style.setProperty('--navh',(n.offsetHeight+8)+'px');return hide}
addEventListener('resize',stickH);addEventListener('load',stickH);new ResizeObserver(stickH).observe(document.querySelector('header'));
document.querySelector('nav').addEventListener('click',e=>{const b=e.target.closest('button');if(b)go(b.dataset.t)});

document.body.classList.toggle('big',!!SET.big);
function renderAll(){renderShop();renderRules();renderSheet();renderJ();renderHist();renderFeed();renderMap()}
renderAll();

updNote();save();
const GUIDE=[
 ['Bienvenue à la table','Vous jouez à Donjons & Dragons avec un Maître du Jeu IA. Il raconte, fait parler les personnages et vous demande des jets de dés. Vous décidez de tout ce que fait votre héros.'],
 [ART?'1. Votre forfait Claude':'1. Votre clé Claude',ART?"Ici, le Maître du Jeu utilise votre forfait Claude : rien à configurer. La première fois, claude.ai vous demande d'autoriser la page à utiliser Claude. Chaque tour compte dans les limites d'utilisation de votre forfait.":'Le Maître du Jeu utilise votre clé API Claude. Créez-la sur console.anthropic.com (Settings, API Keys), puis collez-la dans Réglages. Elle reste dans ce navigateur.'],
 ['2. Jouer un tour',"Écrivez ce que fait votre héros, dites-le avec « 🎤 Dicter », ou touchez une des actions proposées. Quand le Maître du Jeu demande un jet, touchez « Lancer les dés » : c'est l'application qui lance, pas l'IA."],
 ['3. Toute la table','« + Héros » ajoute chaque joueur ; recopiez niveau, PV et CA de sa fiche papier. Pour un tour, choisissez « Qui agit ? », notez ou dictez son action, touchez « Ajouter au tour », puis passez au joueur suivant. « Envoyer » transmet tout au Maître du Jeu. Pour un jet, lancez ici ou tapez le total de vos vrais dés. En combat, l’onglet Combat montre à toute la table le round, le tour en cours, les PV, les états et le plateau.'],
 ['4. Ne rien oublier','Le Journal garde les quêtes, les PNJ et les indices. Les Fiches du monde sont rappelées au Maître du Jeu dès que leur nom revient. Dans Réglages, choisissez le ton, la difficulté et le modèle.']];
let gi=0;
function showGuide(i){gi=Math.max(0,Math.min(GUIDE.length-1,i));$('#gdT').textContent=GUIDE[gi][0];$('#gdP').textContent=GUIDE[gi][1];
  $('#gdDots').innerHTML=GUIDE.map((_,k)=>`<i class="${k===gi?'on':''}"></i>`).join('');$('#gdPrev').disabled=gi===0;$('#gdNext').textContent=gi===GUIDE.length-1?'Commencer':'Suivant'}
function openGuide(){showGuide(0);$('#guideD').showModal()}
$('#gdPrev').onclick=()=>showGuide(gi-1);
$('#gdNext').onclick=()=>{if(gi<GUIDE.length-1)showGuide(gi+1);else{$('#guideD').close();SET.guided=true;saveSet();if(!getKey())openSet()}};
$('#guideD').addEventListener('close',()=>{SET.guided=true;saveSet()});
$('#guideB').onclick=()=>{$('#setD').close();openGuide()};
if(!SET.guided)openGuide();
if(!ART&&'serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});

/* ---------- artefact claude.ai : parties gardées dans le compte de la personne (capacité « db ») ---------- */
function dbLater(){if(!DB||!dbReady)return;clearTimeout(dbT);dbT=setTimeout(dbSave,1500)}
function campDoc(v){const c=JSON.parse(JSON.stringify(v)),imgs={};for(const h of c.party||[])if(h.img){imgs[h.name]=h.img;delete h.img}
  let n=JSON.stringify(c).length;if(n>240000){c.story=c.story.slice(-30);c.rolls=[]}return{c,imgs}}
async function dbPut(id,v){const{c,imgs}=campDoc(v);await COL.doc('camp-'+id).set(c);
  const k=JSON.stringify(imgs);if(imgSent[id]!==k){if(Object.keys(imgs).length&&k.length<250000)await COL.doc('img-'+id).set(imgs);else if(!Object.keys(imgs).length)await COL.doc('img-'+id).delete();imgSent[id]=k}}
async function dbSave(){if(dbBusy){dbAgain=true;return}dbBusy=true;
  try{await dbPut(IDX.cur,S);await COL.doc('index').set({cur:IDX.cur,list:IDX.list,at:IDX.at||Date.now(),set:SET});setSync('Sauvegardé dans votre compte Claude')}
  catch(e){setSync(e&&e.code==='quota_exceeded'?'Espace de sauvegarde plein : supprimez une ancienne partie.':'Sauvegarde en ligne impossible pour le moment')}
  dbBusy=false;if(dbAgain){dbAgain=false;dbSave()}}
function dbDel(id){if(!COL)return;COL.doc('camp-'+id).delete().catch(()=>{});COL.doc('img-'+id).delete().catch(()=>{});dbLater()}
async function dbInit(){if(!ART||!window.claude||!window.claude.use)return;
  try{const[db,user]=await Promise.all([window.claude.use('db'),window.claude.use('user')]);if(!db||!user)return;const uid=await user.id();if(!uid)return;
    DB=db;COL=db.collection('data/users/'+uid);setSync('Connexion à votre compte…');
    let snap=await COL.doc('index').get();
    if(!snap.exists&&snap.metadata.fromCache){await new Promise(r=>setTimeout(r,3000));snap=await COL.doc('index').get();if(!snap.exists&&snap.metadata.fromCache){setSync('Sauvegardé sur cet appareil');return}}
    const r=snap.exists?snap.data():null;
    if(r&&(r.at||0)>(IDX.at||0)){
      for(const e of r.list||[]){const cs=await COL.doc('camp-'+e.id).get();if(!cs.exists)continue;const v=JSON.parse(JSON.stringify(cs.data()));
        const im=await COL.doc('img-'+e.id).get();if(im.exists){const m=im.data();for(const h of v.party||[])if(m[h.name])h.img=m[h.name];imgSent[e.id]=JSON.stringify(m)}
        MEM[e.id]=v;try{localStorage.setItem(keyOf(e.id),JSON.stringify(v))}catch(x){}}
      IDX={cur:r.cur,list:(r.list||[]).map(x=>({...x})).filter(x=>MEM[x.id]),at:r.at};if(!IDX.list.length)IDX={cur:'v1',list:[{id:'v1',name:'',at:Date.now()}]};
      if(!MEM[IDX.cur])IDX.cur=IDX.list[0].id;
      if(r.set)Object.assign(SET,r.set);saveSet();try{localStorage.setItem(IDX_K,JSON.stringify(IDX))}catch(x){}
      if(MEM[IDX.cur]){S=JSON.parse(JSON.stringify(MEM[IDX.cur]));migrate()}
      dbReady=true;lastCost=null;updNote();renderAll();setSync('Parties récupérées de votre compte Claude');return}
    dbReady=true;
    if(IDX.at){for(const e of IDX.list){const v=e.id===IDX.cur?S:readCamp(e.id);if(v)await dbPut(e.id,v)}
      await COL.doc('index').set({cur:IDX.cur,list:IDX.list,at:IDX.at,set:SET});setSync('Sauvegardé dans votre compte Claude')}
    else setSync('Prêt · sauvegarde dans votre compte Claude')
  }catch(e){setSync('Sauvegardé sur cet appareil')}}
checkRecap();booted=true;dbInit();if(recapOffer)renderFeed();toLast();renderAmb();setTimeout(nextLevelUp,800);
}