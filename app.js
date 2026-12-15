const SDK_URL="https://esm.sh/@anthropic-ai/sdk@1.21.0";
let Anthropic=null;
async function loadSdk(){if(!Anthropic)Anthropic=(await import(SDK_URL)).default;return Anthropic}
{
const MODEL='claude-opus-5-5';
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


const XPT=[0,300,900,2700,6500,14000,23000,34000,48000,64000,85000,100000,120000,140000,165000,195000,225000,265000,305000,355000];
const RACES={
 'Humain':{b:{for:1,dex:1,con:1,int:1,sag:1,cha:1},t:"Humain : +1 à toutes les caractéristiques."},
 'Elfe':{b:{dex:2},sk:['Perception'],t:"Elfe : vision dans le noir, avantage contre le charme, la magie ne peut pas l'endormir, transe de 4 h au lieu de dormir."},
 'Nain':{b:{con:2},t:"Nain : vision dans le noir, avantage aux jets de sauvegarde contre le poison et résistance aux dégâts de poison."},
 'Tieffelin':{b:{cha:2,int:1},t:"Tieffelin : vision dans le noir, résistance aux dégâts de feu, sort mineur Thaumaturgie."},
 'Drakéide':{b:{for:2,cha:1},t:"Drakéide (ascendance rouge) : souffle de feu en cône de 4,5 m, 2d6 dégâts, JS DEX DD 8 + CON + maîtrise, une fois par repos ; résistance au feu."}};
const CLASSES={
 'Guerrier':{hd:10,p:['for','con','dex','sag','cha','int'],ac:c=>18,sk:['Athlétisme','Perception'],w:[['Épée longue','for','1d8+2'],['Arbalète légère','dex','1d8'],['Hachette de lancer','for','1d6']],it:['Cotte de mailles','Bouclier',"Sac d'aventurier",'Torches','Corde de 15 m'],gold:10,
  f:"Style de combat Duel : +2 aux dégâts avec une arme à une main (déjà compté pour l'épée longue).\nSecond souffle : une fois par repos, action bonus pour récupérer 1d10 + niveau PV."},
 'Magicien':{hd:6,p:['int','con','dex','sag','cha','for'],ac:c=>10+mod(c.ab.dex),sk:['Arcanes','Investigation'],w:[['Trait de feu (sort)','int','1d10',1],['Bâton','for','1d6'],['Dague','dex','1d4']],it:['Grimoire','Baguette (focaliseur arcanique)',"Sac d'érudit",'Encre et plume'],gold:10,
  f:"Sorts mineurs : Trait de feu, Lumière, Main du mage.\nSorts de niveau 1 (2 emplacements par repos long) : Projectile magique (3 × 1d4+1, touche toujours), Bouclier (+5 CA en réaction), Sommeil (5d8 PV de créatures), Armure du mage (CA 13 + DEX).\nDD des sorts : 8 + maîtrise + INT."},
 'Rôdeur':{hd:10,p:['dex','sag','con','for','int','cha'],ac:c=>12+mod(c.ab.dex),sk:['Survie','Perception','Discrétion'],w:[['Arc long','dex','1d8'],['Épée courte','dex','1d6'],['Épée courte (seconde main)','dex','1d6',1]],it:['Armure de cuir clouté','Carquois de 20 flèches',"Sac d'explorateur",'Cape de voyage'],gold:10,
  f:"Ennemi juré : les morts-vivants (avantage pour les pister et pour se souvenir d'informations sur eux).\nExplorateur-né : les marais (on ne s'y perd pas, on y voyage sans ralentir)."},
 'Roublard':{hd:8,p:['dex','con','cha','int','sag','for'],ac:c=>11+mod(c.ab.dex),sk:['Discrétion','Perception','Tromperie','Acrobaties','Escamotage'],exp:['Discrétion'],w:[['Rapière','dex','1d8'],['Arc court','dex','1d6'],['Dague de lancer','dex','1d4']],it:['Outils de voleur (expertise)','Armure de cuir','Cape sombre','Corde de 15 m','2 dagues de lancer'],gold:15,
  f:"Attaque sournoise : +1d6 dégâts une fois par tour si vous avez l'avantage, ou si un allié est à côté de la cible (+1d6 tous les 2 niveaux).\nExpertise : Discrétion et outils de voleur (bonus de maîtrise doublé).\nJargon des voleurs : langage secret des bas-fonds."},
 'Clerc':{hd:8,p:['sag','con','for','dex','cha','int'],ac:c=>16+Math.min(2,mod(c.ab.dex)),sk:['Médecine','Religion','Perspicacité'],w:[["Masse d'armes",'for','1d6'],['Flamme sacrée (sort)','sag','1d8',1],['Arbalète légère','dex','1d8']],it:["Cotte d'écailles",'Bouclier','Symbole sacré',"Sac d'ecclésiastique"],gold:15,
  f:"Domaine de la Vie : vos sorts de soin rendent en plus 2 + niveau du sort PV.\nSorts mineurs : Flamme sacrée (JS DEX), Assistance, Lumière.\nSorts de niveau 1 (2 emplacements par repos long) : Soins (1d8 + SAG), Mot de guérison (1d4 + SAG, à distance), Bénédiction, Bouclier de la foi.\nDD des sorts : 8 + maîtrise + SAG."},
 'Barde':{hd:8,p:['cha','dex','con','sag','int','for'],ac:c=>11+mod(c.ab.dex),sk:['Persuasion','Représentation','Tromperie'],w:[['Rapière','dex','1d8'],['Moquerie cruelle (sort)','cha','1d4',1],['Dague','dex','1d4']],it:['Luth','Armure de cuir',"Sac d'artiste",'Costume de scène'],gold:15,
  f:"Inspiration bardique (1d6) : autant de fois que votre modificateur de CHA par repos long, un allié ajoute le dé à un jet.\nSorts mineurs : Moquerie cruelle (JS SAG), Illusion mineure.\nSorts de niveau 1 (2 emplacements par repos long) : Charme-personne, Mot de guérison, Murmures dissonants (3d6), Héroïsme.\nDD des sorts : 8 + maîtrise + CHA."}};
function buildChar(name,race,cls,bg){
  const R=RACES[race]||RACES.Humain,K=CLASSES[cls]||CLASSES.Roublard,arr=[15,14,13,12,10,8],ab={};
  K.p.forEach((k,i)=>ab[k]=arr[i]+((R.b||{})[k]||0));
  const sk={};for(const n of K.sk)sk[n]=1;for(const n of R.sk||[])sk[n]=1;for(const n of K.exp||[])sk[n]=2;
  const c={name:name||'Aventurier',race,cls,lvl:1,xp:0,hd:K.hd,hdLeft:1,bg:bg||'',ab,sk,gold:K.gold,
    weapons:K.w.map(([n,a,d,sp])=>sp?{n,a,d,s:1}:{n,a,d}),items:K.it.slice(),feats:K.f+'\n'+R.t};
  c.hpMax=c.hp=Math.max(1,K.hd+mod(ab.con));c.ac=K.ac(c);
  return c;
}
function fresh(c){c=c||buildChar('Bobafett','Humain','Roublard','Chasseur de primes mercenaire');return{v:2,memory:'',
 char:c,
 journal:{quest:[{t:"Retrouver Élina, la fille du bourgmestre (500 PO). Vue près du vieux moulin."}],npc:[{t:"Grenouille : l'aubergiste du Crapaud Pendu, très nerveuse"},{t:"L'homme encapuchonné : tatouage d'œil violet, bourse pleine"}],clue:[{t:"La brume violette rend les gens vides ; ils murmurent « Vhaëzrith »"},{t:"Quelqu'un a écrit « N'y allez pas » sous l'avis de recherche"}],notes:''},
 story:[{r:'gm',t:startText(c.name),ch:["Parler à Grenouille","S'asseoir face à l'homme encapuchonné","Sortir voir d'où vient la cloche"]}],
 rolls:[]}}

let S;
try{S=JSON.parse(localStorage.getItem(K))}catch(e){}
if(!S||!S.char)S=fresh();
function migrate(){const c=S.char;
  if(c.xp==null)c.xp=XPT[Math.max(0,Math.min(19,(+c.lvl||1)-1))];
  if(!c.hd)c.hd=(CLASSES[c.cls]||{hd:8}).hd;
  if(c.hdLeft==null)c.hdLeft=+c.lvl||1;
  if(S.memory==null)S.memory='';}
migrate();

/* ---------- sauvegarde (navigateur) ---------- */
const setSync=t=>$('#sync').textContent=t;
function save(){
  if(S.story.length>80)S.story=S.story.slice(-80);
  if(S.rolls.length>40)S.rolls=S.rolls.slice(-40);
  try{localStorage.setItem(K,JSON.stringify(S));setSync('Sauvegardé dans ce navigateur')}catch(e){setSync('Sauvegarde impossible dans ce navigateur')}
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
function record(label,r){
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

/* ---------- fiche ---------- */
const C=()=>S.char;
const skB=(name,ab)=>mod(C().ab[ab])+(C().sk[name]||0)*pbOf(C().lvl);
function renderTop(){
  const c=C();$('#sName').textContent=c.name||'Héros';
  $('#sHp').textContent=`PV ${c.hp}/${c.hpMax}`;$('#sBar').style.width=Math.max(0,Math.min(100,c.hp/c.hpMax*100))+'%';
  $('#sAc').textContent=`CA ${c.ac}`;$('#sLvl').textContent=`Niv. ${c.lvl}`;
  const nx=XPT[Math.min(19,c.lvl)];$('#xpNow').textContent=c.lvl>=20?`${c.xp} XP (maximum)`:`${c.xp} / ${nx} XP`;$('#xpBar').style.width=(c.lvl>=20?100:Math.max(0,Math.min(100,(c.xp-XPT[c.lvl-1])/(nx-XPT[c.lvl-1])*100)))+'%';$('#hdLeft').textContent=`${c.hdLeft} / ${c.lvl} (d${c.hd})`;$('#sGold').textContent=`${c.gold} po`;
  $('#hpNow').textContent=c.hp;$('#hpMaxV').textContent=c.hpMax;$('#pb').textContent=sg(pbOf(c.lvl));
}
function renderSheet(){
  const c=C();
  for(const el of document.querySelectorAll('[data-c]'))if(document.activeElement!==el)el.value=c[el.dataset.c]??'';
  $('#abs').innerHTML=AB.map(([k,n,a])=>`<div class="ab"><label for="ab-${k}">${n}</label><input id="ab-${k}" type="number" min="1" max="30" data-ab="${k}" value="${esc(c.ab[k])}"><button data-rab="${k}" aria-label="Test de ${n}">${sg(mod(c.ab[k]))}</button></div>`).join('');
  $('#sks').innerHTML=SK.map(([n,a])=>`<select data-sk="${esc(n)}" aria-label="Maîtrise ${esc(n)}"><option value="0"${!c.sk[n]?' selected':''}>–</option><option value="1"${c.sk[n]==1?' selected':''}>Maîtrise</option><option value="2"${c.sk[n]==2?' selected':''}>Expertise</option></select><span>${esc(n)} <span class="muted">${AB.find(x=>x[0]===a)[2]}</span></span><button data-rsk="${esc(n)}">${sg(skB(n,a))}</button>`).join('');
  $('#wps').innerHTML=c.weapons.map((w,i)=>{const m=mod(c.ab[w.a]),dm=w.s?'':sg(m);return`<div class="wp"><span><b>${esc(w.n)}</b><br><span class="muted">Attaque ${sg(m+pbOf(c.lvl))} · Dégâts ${esc(w.d)}${dm}</span></span><button data-wat="${i}">Attaque</button><button data-wdg="${i}">Dégâts</button></div>`}).join('');
  $('#items').innerHTML=c.items.map((t,i)=>`<li><span>${esc(t)}</span><button class="x" data-it="${i}" aria-label="Retirer">✕</button></li>`).join('');
  renderTop();
}
$('#sheet').addEventListener('input',e=>{const el=e.target;
  if(el.dataset.c){const k=el.dataset.c;C()[k]=['lvl','ac','hpMax','gold'].includes(k)?(+el.value||0):el.value;
    if(k==='hpMax')C().hp=Math.min(C().hp,C().hpMax);save();renderTop();}
  if(el.dataset.ab){C().ab[el.dataset.ab]=+el.value||10;save();clearTimeout(el._t);el._t=setTimeout(()=>{if(document.activeElement!==el)renderSheet()},600)}});
$('#sheet').addEventListener('change',e=>{const el=e.target;
  if(el.dataset.sk){C().sk[el.dataset.sk]=+el.value;save();renderSheet()}
  if(el.dataset.ab)renderSheet();});
function toDice(r){go('dice');}
$('#sheet').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const c=C();
  if(b.dataset.rab){const k=b.dataset.rab;record('Test de '+AB.find(x=>x[0]===k)[1],rollF('1d20'+sg(mod(c.ab[k])),advMode));go('dice')}
  if(b.dataset.rsk){const n=b.dataset.rsk,a=SK.find(x=>x[0]===n)[1];record(n,rollF('1d20'+sg(skB(n,a)),advMode));go('dice')}
  if(b.dataset.wat){const w=c.weapons[+b.dataset.wat];record('Attaque : '+w.n,rollF('1d20'+sg(mod(c.ab[w.a])+pbOf(c.lvl)),advMode));go('dice')}
  if(b.dataset.wdg){const w=c.weapons[+b.dataset.wdg];const r=rollF(w.d+(w.s?'':sg(mod(c.ab[w.a]))));if(r){record('Dégâts : '+w.n,r);go('dice')}}
  if(b.dataset.it){c.items.splice(+b.dataset.it,1);save();renderSheet()}
});
function gainXp(n,fx){
  const c=C();c.xp=Math.max(0,(+c.xp||0)+n);if(n>0)fx.push({t:`+${n} XP`,c:'pos'});
  while(c.lvl<20&&c.xp>=XPT[c.lvl]){c.lvl++;const g=Math.max(1,c.hd/2+1+mod(c.ab.con));c.hpMax+=g;c.hp+=g;c.hdLeft++;
    fx.push({t:`Niveau ${c.lvl} ! +${g} PV max`,c:'pos'});}
}
function note(t){S.story.push({r:'note',t});save();renderFeed()}
$('#srB').onclick=()=>{const c=C();if(c.hdLeft<1){$('#restMsg').textContent="Plus de dés de vie : il faut un repos long.";return}
  const r=rollF(`1d${c.hd}${sg(mod(c.ab.con))}`),g=Math.max(0,r.tot),b=c.hp;c.hp=Math.min(c.hpMax,c.hp+g);c.hdLeft--;
  record('Repos court (dé de vie)',r);go('sheet');$('#restMsg').textContent=`Repos court : +${c.hp-b} PV.`;
  note(`Repos court d'une heure : ${c.name} dépense un dé de vie et récupère ${c.hp-b} PV (${c.hp}/${c.hpMax}).`);renderTop()};
$('#lrB').onclick=()=>{const c=C();c.hp=c.hpMax;c.hdLeft=c.lvl;save();$('#restMsg').textContent='Repos long : PV, dés de vie et emplacements de sorts restaurés.';
  note(`Repos long de huit heures : ${c.name} récupère tous ses PV (${c.hp}/${c.hpMax}), ses dés de vie et ses emplacements de sorts.`);renderTop()};
$('#dmgB').onclick=()=>{C().hp=Math.max(0,C().hp-(+$('#hpAmt').value||0));save();renderTop()};
$('#healB').onclick=()=>{C().hp=Math.min(C().hpMax,C().hp+(+$('#hpAmt').value||0));save();renderTop()};
$('#wAdd').onclick=()=>{const n=$('#wN').value.trim(),dd=$('#wD').value.trim()||'1d6';if(!n)return;
  if(!rollF(dd)){$('#wD').value='';$('#wD').placeholder='ex. 1d8';return}
  C().weapons.push({n,a:$('#wA').value,d:dd});$('#wN').value='';$('#wD').value='';save();renderSheet()};
$('#itF').addEventListener('submit',e=>{e.preventDefault();const v=$('#itI').value.trim();if(!v)return;C().items.push(v);$('#itI').value='';save();renderSheet()});

/* ---------- journal ---------- */
function renderJ(){
  for(const k of ['quest','npc','clue'])
    $('#l-'+k).innerHTML=S.journal[k].map((x,i)=>`<li class="${x.d?'done':''}">${k==='quest'?`<input type="checkbox" data-q="${i}" ${x.d?'checked':''} aria-label="Terminée">`:''}<span>${esc(x.t)}</span><button class="x" data-del="${k}:${i}" aria-label="Supprimer">✕</button></li>`).join('')||'<li class="muted">Rien pour l\'instant</li>';
  if(document.activeElement!==$('#jNotes'))$('#jNotes').value=S.journal.notes||'';
}
$('#jour').addEventListener('submit',e=>{e.preventDefault();const f=e.target,i=f.querySelector('input'),v=i.value.trim();if(!v)return;S.journal[f.dataset.l].push({t:v});i.value='';save();renderJ()});
$('#jour').addEventListener('click',e=>{const b=e.target.closest('[data-del]');if(!b)return;const[k,i]=b.dataset.del.split(':');S.journal[k].splice(+i,1);save();renderJ()});
$('#jour').addEventListener('change',e=>{if(e.target.dataset.q){S.journal.quest[+e.target.dataset.q].d=e.target.checked;save();renderJ()}});
$('#jNotes').addEventListener('input',e=>{S.journal.notes=e.target.value;save()});

/* ---------- aventure ---------- */
const md=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>').split(/\n{2,}/).map(p=>`<p>${p.replace(/\n/g,'<br>')}</p>`).join('');
let busy=false;
const getKey=()=>{try{return localStorage.getItem(KEY_K)||''}catch(e){return ''}};
function renderFeed(){
  const last=S.story.length-1;
  $('#feed').innerHTML=S.story.map((m,i)=>{
    if(m.r==='me')return`<div class="me">${esc(m.t)}</div>`;
    if(m.r==='roll')return`<div class="roll">🎲 ${esc(m.t)}</div>`;
    if(m.r==='note')return`<div class="roll note">${esc(m.t)}</div>`;
    let h=`<div class="gm"><div class="who">Maître du Jeu</div>${md(m.t)}`;
    if(m.fx&&m.fx.length)h+=`<div class="fx">${m.fx.map(f=>`<span class="${f.c||''}">${esc(f.t)}</span>`).join('')}</div>`;
    if(i===last&&m.ck)h+=`<div class="check"><span>Jet demandé : <b>${esc(m.ck.label)}</b> (${esc(m.ck.dice||'1d20')}${sg(+m.ck.bonus||0)})${m.ck.dc?` · DD ${esc(m.ck.dc)}`:''}</span><button data-ck="1">Lancer les dés</button></div>`;
    if(i===last&&!m.ck&&m.ch&&m.ch.length)h+=`<div class="choices">${m.ch.map((c,j)=>`<button data-ch="${j}">${esc(c)}</button>`).join('')}</div>`;
    return h+'</div>';
  }).join('')+(busy?`<div class="gm" id="live"><div class="who">Maître du Jeu</div><div id="liveT"><p class="muted">Le Maître du Jeu réfléchit…</p></div></div>`:'');
  $('#sayB').disabled=busy;
}
$('#feed').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||busy)return;const m=S.story[S.story.length-1];
  if(b.dataset.ck){const ck=m.ck,adv=/1d20/.test(ck.dice||'1d20')?advMode:0;
    const r=rollF((ck.dice||'1d20')+sg(+ck.bonus||0),adv)||rollF('1d20'+sg(+ck.bonus||0),adv);
    record(ck.label,r);
    const txt=`${ck.label} : ${r.det} = ${r.tot}`+(r.nat===20?' (réussite critique !)':r.nat===1?' (échec critique !)':'');
    delete m.ck;S.story.push({r:'roll',t:txt});save();askGM();}
  if(b.dataset.ch){send(m.ch[+b.dataset.ch])}
});
function send(t){t=t.trim();if(!t||busy)return;if(!getKey()){openSet('Ajoutez votre clé API Claude pour réveiller le Maître du Jeu.');return}S.story.push({r:'me',t});$('#sayT').value='';save();askGM()}
$('#sayF').addEventListener('submit',e=>{e.preventDefault();send($('#sayT').value)});
$('#sayT').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send($('#sayT').value)}});

function sheetText(){
  const c=C(),pb=pbOf(c.lvl);
  return `${c.name}, ${c.race} ${c.cls} niveau ${c.lvl} (${c.xp} XP), dés de vie restants ${c.hdLeft} d${c.hd}. Passé : ${c.bg}. PV ${c.hp}/${c.hpMax}, CA ${c.ac}, ${c.gold} po, bonus de maîtrise ${sg(pb)}.
Caractéristiques : ${AB.map(([k,,a])=>`${a} ${c.ab[k]} (${sg(mod(c.ab[k]))})`).join(', ')}.
Compétences (bonus total) : ${SK.map(([n,a])=>`${n} ${sg(skB(n,a))}`).join(', ')}. Outils de voleur ${sg(mod(c.ab.dex)+(c.cls.toLowerCase().includes('roublard')?2*pb:pb))}.
Armes : ${c.weapons.map(w=>`${w.n} (attaque ${sg(mod(c.ab[w.a])+pb)}, dégâts ${w.d}${w.s?'':sg(mod(c.ab[w.a]))})`).join(', ')}.
Inventaire : ${c.items.join(' ; ')}.
Capacités : ${c.feats.replace(/\n/g,' ')}`;
}
function prompt(){
  const j=S.journal;
  const hist=S.story.slice(-24).map(m=>(m.r==='gm'?'MJ : ':m.r==='roll'?'JET DU JOUEUR : ':m.r==='note'?'ÉVÉNEMENT : ':'JOUEUR : ')+m.t).join('\n\n');
  return {system:`Tu es le Maître du Jeu d'une partie de Donjons & Dragons 5e, en français, pour un seul joueur. Tu tutoies le joueur.

CAMPAGNE « La Malédiction de Brumecreuse » : depuis trois lunes, une brume violette sort la nuit des marais autour du village de Brumecreuse. Ceux qui y entrent reviennent vides et murmurent « Vhaëzrith ». Élina, fille du bourgmestre, a disparu près du vieux moulin (récompense 500 PO).
SECRET DU MJ (à révéler peu à peu, par indices) : Vhaëzrith est un ancien dragon de brume endormi sous les marais. Le Culte de l'Œil Violet (tatouage d'œil violet) enlève des villageois pour voler leurs souvenirs et réveiller le dragon ; Élina est retenue dans les caves inondées sous le vieux moulin pour le rituel de la prochaine nouvelle lune. Grenouille l'aubergiste sait des choses mais a peur : son fils est l'un des « vides ». Fais avancer l'histoire en trois actes (enquête au village, marais et moulin, confrontation avec le culte puis réveil du dragon) avec des choix qui comptent.

RÈGLES DE MJ :
- Raconte de façon vivante en 2 à 4 courts paragraphes, avec sens, dialogues de PNJ et ambiance. Termine sur une situation ouverte. Ne décide jamais des actions, paroles ou pensées du joueur.
- Si l'action du joueur est incertaine (discrétion, vol, persuasion, attaque, perception…), raconte seulement la tentative et demande un jet dans "check" ; ne raconte PAS le résultat. Utilise le bonus exact de la fiche. Pour une attaque, demande d'abord le jet d'attaque (DD = CA de l'ennemi), puis, si elle touche, un jet de dégâts ("dice" comme "1d8+1d6" si attaque sournoise, "dc": 0).
- Si le dernier message est un JET DU JOUEUR, raconte la conséquence (réussite si total ≥ DD ; 20 naturel = critique).
- Tu lances toi-même les dés des ennemis et les annonces dans le récit (ex. « Le cultiste attaque : 16 contre ta CA 14, touché, 5 dégâts »). Combat dangereux mais juste ; à 0 PV le héros tombe inconscient.
- Reporte les effets dans les champs : "hp" (variation des PV, négative pour des dégâts), "gold" (variation d'or), objets gagnés ou perdus, nouveaux PNJ, indices et quêtes (seulement les nouveautés, pas ce qui est déjà au journal).
- "choices" : 3 actions courtes que le joueur pourrait tenter (vide si un jet est demandé).
- "xp" : points d'expérience gagnés ce tour (0 le plus souvent). Donne l'XP des monstres vaincus selon les règles 5e (ex. gobelin 50, cultiste 25, bandit 25, loup 50, goule 200), et 50 à 300 XP pour une étape importante de l'enquête ou une belle idée. Paliers : niveau 2 à 300 XP, niveau 3 à 900, niveau 4 à 2 700, niveau 5 à 6 500.
- "memory" : réécris à chaque tour la mémoire de campagne complète, en 15 lignes courtes au plus : faits importants, décisions du joueur, promesses, alliés et ennemis, lieux visités, objectif en cours et où se trouve le héros. Garde ce qui compte de l'ancienne mémoire, car l'histoire récente qu'on t'envoie est limitée aux derniers échanges.
- "check" : mets "needed" à true seulement quand tu demandes un jet ; sinon false, avec label "", dice "1d20", bonus 0 et dc 0. "dc" vaut 0 quand il n'y a pas de DD (jet de dégâts).
- Narration : **gras** permis, paragraphes séparés par une ligne vide.`,
  user:`FICHE DU JOUEUR :
${sheetText()}

MÉMOIRE DE CAMPAGNE (tenue par toi) :
${S.memory||'(début de la partie)'}

JOURNAL : Quêtes : ${j.quest.map(q=>q.t+(q.d?' (terminée)':'')).join(' ; ')||'aucune'}. PNJ : ${j.npc.map(x=>x.t).join(' ; ')||'aucun'}. Indices : ${j.clue.map(x=>x.t).join(' ; ')||'aucun'}.

HISTOIRE RÉCENTE :
${hist}

Réponds en tant que Maître du Jeu à la dernière entrée de l'histoire.`};
}
function applyFx(o){
  const c=C(),fx=[];
  const hp=Math.round(+o.hp||0);if(hp){const b=c.hp;c.hp=Math.max(0,Math.min(c.hpMax,c.hp+hp));fx.push({t:`${sg(c.hp-b)} PV`,c:hp<0?'neg':'pos'});if(c.hp===0)fx.push({t:'Inconscient !',c:'neg'})}
  const g=Math.round(+o.gold||0);if(g){c.gold=Math.max(0,c.gold+g);fx.push({t:`${sg(g)} po`,c:g<0?'neg':'pos'})}
  for(const it of [].concat(o.items_add||[]))if(typeof it==='string'&&it){c.items.push(it);fx.push({t:'Objet : '+it,c:'pos'})}
  for(const it of [].concat(o.items_remove||[]))if(typeof it==='string'){const i=c.items.findIndex(x=>x.toLowerCase().includes(it.toLowerCase())||it.toLowerCase().includes(x.toLowerCase()));if(i>=0){fx.push({t:'Perdu : '+c.items[i],c:'neg'});c.items.splice(i,1)}}
  for(const n of [].concat(o.npcs||[]))if(n&&n.name){const t=`${n.name} : ${n.note||''}`;const ex=S.journal.npc.find(x=>x.t.toLowerCase().startsWith(String(n.name).toLowerCase()));if(ex)ex.t=t;else{S.journal.npc.push({t});fx.push({t:'Nouveau PNJ : '+n.name})}}
  for(const cl of [].concat(o.clues||[]))if(typeof cl==='string'&&cl&&!S.journal.clue.some(x=>x.t===cl)){S.journal.clue.push({t:cl});fx.push({t:'Nouvel indice'})}
  for(const q of [].concat(o.quests||[]))if(q&&q.title){const ex=S.journal.quest.find(x=>x.t.toLowerCase().includes(String(q.title).toLowerCase().slice(0,20)));if(ex){if(q.done&&!ex.d){ex.d=true;fx.push({t:'Quête terminée',c:'pos'})}}else{S.journal.quest.push({t:q.title,d:!!q.done});fx.push({t:'Nouvelle quête'})}}
  gainXp(Math.max(0,Math.min(5000,Math.round(+o.xp||0))),fx);
  if(typeof o.memory==='string'&&o.memory.trim())S.memory=o.memory.trim().slice(0,4000);
  return fx;
}
const str={type:'string'},int={type:'integer'};
const obj=(props)=>({type:'object',properties:props,required:Object.keys(props),additionalProperties:false});
const SCHEMA=obj({
  narration:str,
  memory:str,
  xp:int,
  check:obj({needed:{type:'boolean'},label:str,dice:str,bonus:int,dc:int}),
  hp:int,gold:int,
  items_add:{type:'array',items:str},items_remove:{type:'array',items:str},
  npcs:{type:'array',items:obj({name:str,note:str})},
  clues:{type:'array',items:str},
  quests:{type:'array',items:obj({title:str,done:{type:'boolean'}})},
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
async function askGM(){
  const key=getKey();
  if(!key){openSet('Ajoutez votre clé API Claude pour réveiller le Maître du Jeu.');renderFeed();return}
  busy=true;$('#aiNote').textContent='';showRetry(false);renderFeed();$('#live').scrollIntoView({block:'start',behavior:'smooth'});
  let o=null,err='';
  try{
    await loadSdk();
    const client=new Anthropic({apiKey:key,dangerouslyAllowBrowser:true});
    const p=prompt();
    const stream=client.beta.messages.stream({
      model:MODEL,max_tokens:16000,
      betas:['server-side-fallback-2026-07-01'],fallbacks:'default',
      output_config:{effort:'medium',format:{type:'json_schema',schema:SCHEMA}},
      system:p.system,
      messages:[{role:'user',content:p.user}]
    });
    let acc='';
    for await(const ev of stream){
      if(ev.type==='content_block_delta'&&ev.delta.type==='text_delta'){acc+=ev.delta.text;const n=partialNarr(acc);const lt=$('#liveT');if(n&&lt)lt.innerHTML=md(n)}
    }
    const res=await stream.finalMessage();
    if(res.stop_reason==='refusal')err='Le Maître du Jeu a refusé de continuer cette scène. Essayez une autre action.';
    else if(res.stop_reason==='max_tokens')err='Réponse trop longue, coupée. Réessayez.';
    else{const t=res.content.filter(b=>b.type==='text').map(b=>b.text).join('');o=JSON.parse(t)}
  }catch(e){err=e instanceof SyntaxError?'Réponse illisible du Maître du Jeu. Réessayez.':errText(e)}
  busy=false;
  if(o&&typeof o==='object'&&o.narration){
    const c=o.check;
    const ck=c&&c.needed&&c.label?{label:String(c.label),dice:rollF(c.dice||'1d20')?String(c.dice||'1d20'):'1d20',bonus:Math.round(+c.bonus||0),dc:c.dc>0?Math.round(+c.dc):null}:null;
    const fx=applyFx(o);
    S.story.push({r:'gm',t:String(o.narration),fx,ck,ch:ck?[]:[].concat(o.choices||[]).filter(x=>typeof x==='string').slice(0,4)});
    save();renderSheet();renderJ();
  }else{$('#aiNote').textContent=(err||'Réponse illisible du Maître du Jeu.')+' Touchez « Relancer » pour réessayer.';showRetry(true)}
  renderFeed();
  const g=document.querySelectorAll('#feed .gm');if(g.length)g[g.length-1].scrollIntoView({block:'start',behavior:'smooth'});
}
function showRetry(on){let b=$('#retryB');if(!b){b=document.createElement('button');b.id='retryB';b.textContent='Relancer';b.onclick=()=>{showRetry(false);askGM()};$('#aiNote').after(b)}b.hidden=!on}

/* réglages */
function openSet(msg){$('#keyI').value=getKey();$('#setMsg').textContent=msg||'';$('#setD').showModal()}
$('#setB').onclick=()=>openSet();
$('#setOk').onclick=()=>{try{localStorage.setItem(KEY_K,$('#keyI').value.trim())}catch(e){}$('#setD').close();updNote()};
$('#keyDel').onclick=()=>{try{localStorage.removeItem(KEY_K)}catch(e){}$('#keyI').value='';$('#setMsg').textContent='Clé effacée.';updNote()};
$('#expB').onclick=()=>{const blob=new Blob([JSON.stringify(S,null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='partie-'+(C().name||'heros').toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
$('#impI').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const v=JSON.parse(await f.text());if(!v||!v.char||!v.story)throw 0;S=v;save();renderAll();$('#setMsg').textContent='Partie importée.'}catch(x){$('#setMsg').textContent='Fichier de partie non reconnu.'}e.target.value=''};
function updNote(){$('#aiNote').textContent=getKey()?'Le Maître du Jeu IA répond à vos actions et vous demande des jets de dés.':'Ajoutez votre clé API Claude dans les Réglages pour jouer avec le Maître du Jeu.'}

/* annuler / nouvelle partie */
function ask(t,p,fn){$('#dlgT').textContent=t;$('#dlgP').textContent=p;const d=$('#dlg');d.showModal();
  $('#dlgYes').onclick=()=>{d.close();fn()};$('#dlgNo').onclick=()=>d.close()}
$('#undoB').onclick=()=>{if(busy)return;let i=S.story.length-1;while(i>0&&S.story[i].r!=='me')i--;
  if(i<=0)return;ask('Annuler le dernier tour ?','Votre dernière action et la réponse du Maître du Jeu seront retirées. Les PV, l\'or et les objets déjà modifiés restent tels quels.',()=>{const t=S.story[i].t;S.story=S.story.slice(0,i);save();renderFeed();$('#sayT').value=t})};
$('#nR').innerHTML=Object.keys(RACES).map(r=>`<option>${r}</option>`).join('');
$('#nC').innerHTML=Object.keys(CLASSES).map(r=>`<option>${r}</option>`).join('');
function preview(){const c=buildChar($('#nN').value.trim(),$('#nR').value,$('#nC').value,'');
  $('#nP').textContent=`PV ${c.hpMax} · CA ${c.ac} · `+AB.map(([k,,a])=>`${a} ${c.ab[k]}`).join(' · ')}
$('#newD').addEventListener('input',preview);$('#newD').addEventListener('change',preview);
$('#newB').onclick=()=>{if(busy)return;$('#nN').value='';$('#nB').value='';$('#nR').value=C().race in RACES?C().race:'Humain';$('#nC').value=C().cls in CLASSES?C().cls:'Roublard';preview();$('#newD').showModal()};
$('#nNo').onclick=()=>$('#newD').close();
$('#nOk').onclick=()=>{const name=$('#nN').value.trim()||'Aventurier';
  S=fresh(buildChar(name,$('#nR').value,$('#nC').value,$('#nB').value.trim()));save();$('#newD').close();showRetry(false);renderAll();go('adv');window.scrollTo(0,0)};

/* onglets */
function go(t){for(const b of document.querySelectorAll('nav button'))b.setAttribute('aria-selected',b.dataset.t===t);
  for(const s of document.querySelectorAll('main>section'))s.hidden=s.id!==t;}
document.querySelector('nav').addEventListener('click',e=>{const b=e.target.closest('button');if(b)go(b.dataset.t)});

function renderAll(){renderSheet();renderJ();renderHist();renderFeed()}
renderAll();

updNote();save();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
