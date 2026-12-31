{
const {DATA,ACH,RENAMED={},IMG,IMG_BASE,INFO,ICON,ICON_G,MAP,LEGS,ARROW={},GO={},GATE={},CAP={}}=window;
const $=i=>document.getElementById(i), esc=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');
const slug=s=>s.toLowerCase().replace(/'/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
// category: label, glyph, colour class
const CAT={'tool-r':['Red tool','pin','r'],'tool-b':['Blue tool','ring','b'],'tool-y':['Yellow tool','gem','y'],mask:['Mask shard','mask',''],spool:['Spool fragment','spool',''],crest:['Crest','crest','r'],skill:['Silk Skill','skill','b'],abil:['Ability','wing','r'],move:['Movement, 0%','wing',''],needle:['Needle upgrade','needle',''],kit:['Kit or pouch','pouch','y'],heart:['Silk Heart','heart','r'],flea:['Flea','flea','y'],locket:['Memory Locket','locket','b'],metal:['Craftmetal','metal',''],key:['Key item','key','y'],boss:['Boss','boss','r'],wish:['Wish','scroll',''],gate:['Point of no return','gate','r'],secret:['Secret area','door','b'],pick:['Pickup','gem',''],map:['Map','map',''],stop:['Station or bell','bell',''],todo:['To do','talk','r']};
const G={talk:'M4 5h16v11H11l-5 4v-4H4zM8 9h8M8 12h5',map:'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',bell:'M12 3v2M6 17c2-2 1-6 2-9 1-4 7-4 8 0 1 3 0 7 2 9zM10 20h4',pin:'M4 20 17 7M14 4l6 6M12 12l3 3',ring:'M12 5a7 7 0 1 0 .01 0M12 9v6M9 12h6',gem:'M12 3l7 7-7 11L5 10zM5 10h14',mask:'M5 4c3 2 11 2 14 0 1 8-2 14-7 17C7 18 4 12 5 4M9 10v3M15 10v3',spool:'M6 4h12M6 20h12M8 4v16M16 4v16M8 9l8-2M8 13l8-2M8 17l8-2',crest:'M12 21V9M12 9C9 9 5 7 5 3M12 9c3 0 7-2 7-6M7 14c2 2 8 2 10 0',skill:'M3 12c5-7 13 7 18 0M3 17c5-7 13 7 18 0M3 7c5-7 13 7 18 0',wing:'M4 19C4 9 10 5 20 4c0 6-4 8-8 9 3 0 5 0 6 0-3 5-9 6-14 6',needle:'M3 21 21 3M14 6l4 4M6 21c-2-1-3-2-3-3',pouch:'M8 4h8l-2 4c5 3 6 13-2 13S5 11 10 8zM9 8h6',heart:'M12 20C2 13 4 5 9 5c2 0 3 2 3 3 0-1 1-3 3-3 5 0 7 8-3 15',flea:'M6 14a6 5 0 1 1 12 0 6 5 0 1 1-12 0M8 19l-2 2M16 19l2 2M10 9 8 4M14 9l2-5M10 13v1M14 13v1',locket:'M8 8a4 4 0 0 1 8 0M12 9c5 0 6 4 6 6a6 6 0 0 1-12 0c0-2 1-6 6-6M12 12v6',metal:'M4 16l3-8h10l3 8zM7 8l3 8M14 8v8',key:'M8 4a4 4 0 1 0 .01 0M8 12v9M8 17h4M8 20h3',boss:'M4 4c1 5 3 6 5 7M20 4c-1 5-3 6-5 7M7 13c0-6 10-6 10 0 0 4-2 7-5 7s-5-3-5-7M10 14l1 1M14 14l-1 1',scroll:'M6 4h12v16H6zM9 8h6M9 12h6M9 16h3',gate:'M5 21V10a7 7 0 0 1 14 0v11M12 3v18',door:'M4 4h16v16H4zM4 9h6M14 9h6M4 15h5M15 15h5M10 4v5l3 3-2 3 2 5',cup:'M7 4h10v6a5 5 0 0 1-10 0zM12 15v5M8 20h8M7 6H4c0 4 2 5 3 5M17 6h3c0 4-2 5-3 5'};
const icon=k=>`<svg class="g" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${G[k]}"/></svg>`;
// Game icon from the wiki on a dark chip. The drawn glyph underneath shows until it loads, or if it can't.
const chip=(path,glyph,wide)=>`<span class="ic${wide?' wide':''}">${icon(glyph)}${path?`<img src="${IMG_BASE+path}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">`:''}</span>`;
const iconOf=i=>chip(ICON[i.id],(CAT[i.cat]||['','cup'])[1],i.cat=='crest');
document.addEventListener('load',e=>{if(e.target.matches?.('.ic img'))e.target.parentNode.classList.add('ok')},true);
// a failed picture may have been kept by the service worker: drop it so the next try is fresh
const forget=(c,u)=>window.caches?.open(c).then(k=>k.delete(u)).catch(()=>{});
document.addEventListener('error',e=>{if(e.target.matches?.('.ic img')){forget('silk-icons-v1',e.target.src);e.target.remove()}},true);
const AB={SS:'Swift Step',DC:"Drifter's Cloak",CG:'Cling Grip',ND:'Needolin',CL:'Clawline',FC:'Faydown Cloak',SO:'Silk Soar',KEY:'Simple Key'};
const PCT=new Set('tool-r tool-b tool-y crest skill abil needle kit heart mask spool'.split(' '));
const areas=[],items=[];let cur,sub='';
for(const l of DATA.trim().split('\n')){if(l[0]=='#'){cur=l.slice(2);sub='';areas.push(cur);continue}if(l[0]=='@'){sub=l.slice(2);continue}
 let [id,act,cat,name,how,needs,miss]=l.split('|');const dlc=cat[0]=='d';if(dlc)cat=cat.slice(1);
 items.push({id,act,cat,name,how,area:cur,sub,dlc,needs:needs?needs.split(','):[],miss:miss?miss.replace(/^m:/,''):''})}
const ach=[];for(const l of ACH.trim().split('\n')){if(l[0]=='#'){cur=l.slice(2);continue}const [id,name,how]=l.split('|');ach.push({id,name,how,area:cur,dlc:cur=='Sea of Sorrow',cat:'ach',needs:[],miss:'',act:''})}
const byId=Object.fromEntries([...items,...ach].map(i=>[i.id,i]));
const GROUPS=[['Tools',['tool-r','tool-b','tool-y'],'pin'],['Masks',['mask'],'mask',4],['Spools',['spool'],'spool',2],['Crests',['crest'],'crest'],['Skills',['skill'],'skill'],['Abilities',['abil'],'wing'],['Needle',['needle'],'needle'],['Kits',['kit'],'pouch'],['Hearts',['heart'],'heart'],['Fleas',['flea'],'flea',0]];
const TYPES=[['Red tools',['tool-r']],['Blue tools',['tool-b']],['Yellow tools',['tool-y']],['Mask Shards',['mask']],['Spool Fragments',['spool']],['Crests',['crest']],['Silk Skills',['skill']],['Abilities',['abil','move']],['Needle upgrades',['needle']],['Kits and pouches',['kit']],['Silk Hearts',['heart']],['Lost fleas',['flea']],['Memory Lockets',['locket']],['Craftmetal',['metal']],['Keys and key items',['key','gate']],['Bosses',['boss']],['Wishes',['wish']],['Secret areas',['secret']],['Relics and pickups',['pick']],['Maps',['map']],['Stations and bellshrines',['stop']],['To do',['todo']]];

const store={get(k,d){try{return JSON.parse(localStorage.getItem('silk.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('silk.'+k,JSON.stringify(v))}catch{}}};
let openItem,showOnMap,mapFirst;
let slot=store.get('slot',0),dlcOn=store.get('dlcOn',true),F=store.get('filters',{}),shut=store.get('shut',{}),view='route';
// Saved ticks: a list of item ids per slot. Unknown ids are kept, never dropped, so no update can erase progress.
const current=id=>{for(let n=0;RENAMED[id]&&n<20;n++)id=RENAMED[id];return id};
const load=i=>{const v=store.get('s'+i,[]);return new Set((Array.isArray(v)?v:[]).map(current))};
let sets=[0,1,2].map(load);
const has=id=>sets[slot].has(id), live=i=>dlcOn||!i.dlc;

// Read again before each write: another tab or the installed app may have saved since.
function mark(id,on){sets[slot]=load(slot);on?sets[slot].add(id):sets[slot].delete(id);store.set('s'+slot,[...sets[slot]])}
function replace(ids){sets[slot]=new Set(ids.filter(x=>/^[a-z0-9-]{1,80}$/.test(x)).map(current));store.set('s'+slot,[...sets[slot]]);sync()}
addEventListener('storage',e=>{if(e.key===null||/^silk\.s\d$/.test(e.key)){sets=[0,1,2].map(load);sync()}});

const enc=encodeURIComponent;
const WIKI='https://hollowknight.wiki/w/',PAGE={mask:'Mask_Shard_(Silksong)',spool:'Spool_Fragment',locket:'Memory_Locket',metal:'Craftmetal',flea:'Flea#Locations'};
const TITLE={'twin-isles-binoculars':'Twin Isles','clambite-cove-binoculars':'Clambite Cove','sharpshoal-chime-puzzle':'Sharpshoal Reef','fort-binoculars':"Scourer's Fort",'the-threefold-song':'Threefold Melody','ensnare-grand-mother-silk':'Grand Mother Silk','flea-30-vog':'Vog','simple-key-squill':'Simple Key (Silksong)'};
function link(i){if(i.cat=='todo')return WIKI+'Special:Search?search='+enc(i.name.replace(/^(Talk to|Meet|Find|Free|Visit|Cross|Open|Wake|Claim|Read|Check|Stop at|Pay your way into|Pay for|Ride|Start|Sell relics to) (the |your |new )*/,'').replace(/ (and|for|in|to) .*/,''));if(i.cat=='stop'||/^(moss|pollip-h)/.test(i.id)&&i.cat=='pick')return WIKI+(i.id.startsWith('bellway')?'Fast_Travel_(Silksong)':i.cat=='stop'?'Bellshrine':i.name.replace(/ \d$/,'').replace(' ','_'));if(i.cat=='ach')return WIKI+'Achievements_(Silksong)';if(PAGE[i.cat])return WIKI+PAGE[i.cat];
 // secrets have no page of their own: open the area's page
 if(i.cat=='secret'){const a=/Manor/.test(i.area)?'Saltbreak Manor':/Fort/.test(i.area)?"Scourer's Fort":/Depths/.test(i.area)?'Drowned Depths':/Act 3/.test(i.area)?'The Abyss':/Underworks/.test(i.area)?'Underworks':i.area.split(/ and |,| \(/)[0];return WIKI+'Special:Search?go=Go&search='+encodeURIComponent(a)}
 // "Go" search opens the page with this exact title, or lists matches if there is none
 const n=TITLE[i.id]||(i.name.startsWith('Simple Key')?'Simple Key (Silksong)':i.cat=='needle'?'Needle (Silksong)':i.cat=='heart'?'Silk Heart':i.cat=='kit'?i.name.replace(/ \d$/,''):i.name.replace(/^Map: (the )?/,'').replace(/ \(.*|, evolved|:.*| \d$/g,'').replace('Conchflies','Conchfly').replace('Signis and','Signis &').replace(/^(Squib Jig) \d$/,'$1'));
 return WIKI+'Special:Search?go=Go&search='+enc(n)}
const PLAIN=new Set('mask spool flea locket metal heart'.split(' '));
const tags=i=>(PCT.has(i.cat)&&i.cat!='mask'&&i.cat!='spool'?'<span class="tag p">1%</span>':'')+(CAT[i.cat]?`<span class="tag">${CAT[i.cat][0]}</span>`:'')+(i.act?`<span class="tag">Act ${i.act}</span>`:'')+i.needs.map(n=>`<span class="tag need" data-n="${n}">Needs ${AB[n]}</span>`).join('');
function row(i,route){const c=CAT[i.cat]||['','cup','y'],[does,steps]=INFO[i.id],more=i.cat=='ach'||PLAIN.has(i.cat)?steps[0]:does;
 return `<li data-id="${i.id}" class="${i.dlc?'s':c[2]}"><label><input type="checkbox" id="c-${i.id}">${iconOf(i)}<span class="t"><b>${esc(i.name)}</b><p class="${route?'go':''}">${route&&ARROW[i.id]?`<span class="dir" style="rotate:${ARROW[i.id][0]}deg">${DIR}</span>`:''}${esc(route?goText(i):i.how)}</p><p class="x">${esc(more)}</p>${i.miss?`<p class="m">${esc(i.miss)}</p>`:''}${tags(i)}</span></label><button class="mag" data-open="${i.id}" aria-label="More about ${esc(i.name)}${IMG[i.id]?', with a picture':''}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M10.500 4a6.500 6.500 0 1 0 .01 0M15.500 15.500 20.500 20.500"/></svg></button></li>`}
function groups(){if(view=='route')return[...new Set([...VISITS.map(v=>v.area).filter(a=>!a.startsWith('Sea')),...areas])].map(a=>[a,VISITS.filter(v=>v.area==a).flatMap(v=>v.ids.map(id=>byId[id]))]);if(view=='types')return TYPES.map(([n,c])=>[n,items.filter(i=>c.includes(i.cat))]);return[...new Set(ach.map(i=>i.area))].map(a=>[a,ach.filter(i=>i.area==a)])}
// visits: one per trip to a region, in play order. In the route view each region lists its visits
const VISITS=[],RT={on:false,id:'',ids:[]};{const n={};for(const [note,way,place,all] of LEGS){const ids=all.map(id=>{while(RENAMED[id])id=RENAMED[id];return id}).filter(id=>byId[id]);if(!ids.length)continue;const area=byId[ids[0]].area,t=area.replace(/ \(.*/,''),k=n[area]=(n[area]||0)+1;
 const v={note,way,area,ids,k,name:place||t,why:(place?'Act 3 · '+place:k>1?'Back to '+t:t)+(note?' · '+note:'')};v.n=VISITS.push(v)-1;for(const id of ids){byId[id].v=v;byId[id].sub=''}}
 // a check the route does not know yet still shows, at the end of its region
 for(const i of items)if(!i.v){const v=VISITS.filter(v=>v.area==i.area).pop();if(v){v.ids.push(i.id);i.v=v}}
 for(const v of VISITS)v.head=v.area.startsWith('Act 3')&&v.name!=v.area?v.name:n[v.area]>1||v.note?(v.k>1?'Back again':'First visit')+(v.note?', '+v.note:''):'Getting there'}
const NOGATE=new Set(['map-greymoor']);
const DIR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
const goText=i=>GO[i.id]||(ARROW[i.id]?.[1]?ARROW[i.id][1]+' ':'')+i.how;
const following=v=>{for(let n=v.n+1;n<VISITS.length;n++)if(VISITS[n].ids.some(id=>live(byId[id])))return VISITS[n]};
let G0=[],mapSync=()=>{},routeAt=()=>{},routeSync=()=>{},here='';
function draw(){const help=view=='help';$('help').hidden=!help;$('tools').hidden=$('list').hidden=help;if(help){$('none').hidden=true;return sync()}
 G0=groups();$('act').hidden=$('chips').hidden=view=='achievements';
 $('list').innerHTML=G0.map(([n,l])=>{const k=slug(n);return`<section id="sec-${k}" class="${/Sea of Sorrow/.test(n)?'sea':''}"><div class="shw${MAP.box[k]&&view=='route'?' hm':''}"><button class="sh" aria-expanded="${!shut[k]}" data-k="${k}"><h2>${esc(n)}</h2><span class="n"></span><span class="chev"></span><span class="pb"><i></i></span></button>${MAP.box[k]&&view=='route'?`<button class="rm" data-map="${k}" aria-label="Map of ${esc(n)}">${icon('map')}</button>`:''}</div><ul ${shut[k]?'hidden':''}>${view=='route'?l.map((i,x)=>(i.v!=l[x-1]?.v?`<li class="sub" id="v-${i.v.n}"><h3>${esc(i.v.head)}</h3><p>${esc(i.v.way)}</p>${wants(i.v).length?`<p class="need">You need ${wants(i.v).map(k=>`<span data-ab="${k=='KEY'?'':slug(AB[k])}">${esc(k=='KEY'?'a Simple Key':AB[k])}</span>`).join(' ')}</p>`:''}</li>`:'')+row(i,1)+(i.v!=l[x+1]?.v?`<li class="nx"><button data-next="${i.v.n}"></button></li>`:'')).join(''):l.map(i=>row(i)).join('')}</ul></section>`}).join('');
 $('jump').innerHTML='<option value="">Jump to section</option>'+G0.map(([n])=>`<option value="${slug(n)}">${esc(n)}</option>`).join('');sync()}
const reach=i=>(i.act!='3'||i.id=='silk-soar'||has('silk-soar'))&&[...i.needs,...(NOGATE.has(i.id)?[]:GATE[i.area]||[])].every(n=>n=='KEY'||has(slug(AB[n])));
const wants=v=>Object.keys(AB).filter(k=>v.ids.some(id=>byId[id].needs.includes(k))||(k!='KEY'&&(GATE[v.area]||[]).includes(k)&&v.ids.some(id=>!NOGATE.has(id))));
function show(i){if(!live(i))return false;if(i.id==here&&view=='route')return true;const q=$('q').value.trim().toLowerCase();
 if(q&&!(i.name+' '+i.how+' '+INFO[i.id][0]+' '+INFO[i.id][1].join(' ')+' '+i.area+' '+(GO[i.id]||'')+' '+(CAT[i.cat]?.[0]||'')).toLowerCase().includes(q))return false;
 if(view=='achievements')return true;
 return!(F.done&&has(i.id)||F.pct&&!PCT.has(i.cat)||F.reach&&!reach(i)||F.miss&&!i.miss||F.sec&&i.cat!='secret'||F.dlc&&!i.dlc||F.act&&i.act!=F.act)}
function points(test){let p=0;for(const [,c,,d] of GROUPS){if(d===0)continue;const n=items.filter(i=>c.includes(i.cat)&&live(i)&&test(i)).length;p+=Math.floor(n/(d||1))}return p}
$('bells').innerHTML=GROUPS.map(([n,,g],i)=>`<button data-b="${i}">${chip(ICON_G[i],g,g=='crest')}<span>${n}</span><span class="pb"><i></i></span><small></small></button>`).join('');
function sync(){routeAt();const all=G0.flatMap(g=>g[1]);let any=0;
 const searching=$('q').value.trim(),narrowed=searching||['pct','reach','miss','sec','dlc','act'].some(k=>F[k]);
 if(view!='help')for(const [n,l] of G0){const s=$('sec-'+slug(n));if(!s)continue;let v=0,d=0,t=0;for(const i of l){const li=s.querySelector(`[data-id="${i.id}"]`),on=has(i.id),vis=show(i);li.hidden=!vis;li.querySelector('input').checked=on;for(const x of li.querySelectorAll('.need'))x.classList.toggle('no',x.dataset.n!='KEY'&&!has(slug(AB[x.dataset.n])));v+=vis;if(live(i)){t++;d+=on}}
  for(const h of s.querySelectorAll('.sub')){let n=h.nextElementSibling,y=0;while(n&&!n.classList.contains('sub')){if(n.dataset.id)y|=!n.hidden;else{const b=n.firstElementChild,f=following(VISITS[b.dataset.next]);n.hidden=!y||!f||narrowed;if(f)b.innerHTML=`<span><small>Next</small><b>${esc(f.name)}</b>${f.k>1&&!/^Act 3/.test(f.area)?` <i>${esc(f.note||'again')}</i>`:''}</span>${DIR}`}n=n.nextElementSibling}h.hidden=!y}
  s.hidden=!v;any+=v;s.classList.toggle('full',t&&t==d);s.querySelector('.n').textContent=d+' / '+t;s.querySelector('.sh .pb').style.setProperty('--p',(t?d/t*100:0)+'%');const open=searching||!shut[slug(n)];s.querySelector('ul').hidden=!open;s.querySelector('.sh').setAttribute('aria-expanded',open)}
 $('none').hidden=view=='help'||any>0;
 const p=points(i=>has(i.id)),max=points(()=>true);$('pc').textContent=p+'%';$('pcs').textContent='of '+max+'%';document.querySelector('#bar i').style.width=p/max*100+'%';$('bar').setAttribute('aria-valuenow',p);$('bar').setAttribute('aria-valuemax',max);
 document.querySelectorAll('#bells button').forEach((b,k)=>{const l=items.filter(i=>GROUPS[k][1].includes(i.cat)&&live(i)),d=l.filter(i=>has(i.id)).length;b.querySelector('.pb').style.setProperty('--p',d/l.length*100+'%');b.querySelector('small').textContent=d+' / '+l.length});
 document.querySelectorAll('#chips button').forEach(b=>b.setAttribute('aria-pressed',!!F[b.dataset.f]));$('act').value=F.act||'';$('slot').value=slot;$('dlcT').textContent=dlcOn?'Hide Sea of Sorrow (target 100%)':'Include Sea of Sorrow (target 107%)';document.querySelector('[data-f=dlc]').hidden=!dlcOn;for(const e of document.querySelectorAll('[data-ab]'))e.classList.toggle('ok',!!e.dataset.ab&&has(e.dataset.ab));mapSync();routeSync()}
$('sum').innerHTML=[['Tools',51],['Spools',9],['Kits and pouches',8],['Abilities',8],['Crests',6],['Silk Skills',6],['Masks',5],['Needle',4],['Silk Hearts',3],['Sea of Sorrow',7,1]].map(([n,v,d])=>`<span>${n}</span><i class="${d?'d':''}" style="width:${v/51*100}%"></i><b>${v}%</b>`).join('');

function go(){const h=location.hash.slice(1);view=['route','types','achievements','help'].includes(h)?h:'route';document.querySelectorAll('.tabs a').forEach(a=>a.hash=='#'+view?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));draw()}
addEventListener('hashchange',()=>{go();const top=$('prog').offsetTop+$('prog').offsetHeight;if(scrollY>top)scrollTo(0,top)});
$('list').addEventListener('change',e=>{const li=e.target.closest('li');if(li){const s=li.closest('section');mark(li.dataset.id,e.target.checked);sync()}});
$('list').addEventListener('click',e=>{const b=e.target.closest('.sh');if(!b)return;const k=b.dataset.k,sec=b.closest('section'),pinned=sec.getBoundingClientRect().top<b.getBoundingClientRect().top-1;shut[k]?delete shut[k]:shut[k]=1;store.set('shut',shut);sync();if(pinned)sec.scrollIntoView()});
// the region header pins right under the tab bar, whatever its height
const navH=()=>document.documentElement.style.setProperty('--nav',document.querySelector('nav').offsetHeight+'px');navH();new ResizeObserver(navH).observe(document.querySelector('nav'));
const prog=o=>{$('bells').hidden=!o;$('ptog').setAttribute('aria-expanded',o);store.set('prog',o)};prog(store.get('prog',false));$('ptog').onclick=()=>prog($('bells').hidden);
$('chips').addEventListener('click',e=>{const f=e.target.dataset.f;if(f){F[f]=!F[f];store.set('filters',F);sync()}});
$('act').addEventListener('change',e=>{F.act=e.target.value;store.set('filters',F);sync()});
$('q').addEventListener('input',sync);
$('list').addEventListener('click',e=>{const b=e.target.closest('[data-next]');if(b){const f=following(VISITS[b.dataset.next]);RT.go?.(f)||toVisit(f)}});
function toVisit(v){const k=slug(v.area);if(shut[k]){delete shut[k];store.set('shut',shut);sync()}const h=$('v-'+v.n);(h.hidden?$('sec-'+k):h).scrollIntoView({block:'start',behavior:'instant'})}
function jump(k){if(shut[k]){delete shut[k];store.set('shut',shut);sync()}const s=$('sec-'+k);if(s.hidden){F={};store.set('filters',F);$('q').value='';sync()}s.scrollIntoView()}
$('jump').addEventListener('change',e=>{if(e.target.value)jump(e.target.value);e.target.value=''});
$('bells').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const c=GROUPS[b.dataset.b][1][0],k=slug(TYPES.find(t=>t[1].includes(c))[0]);if(view!='types'){history.replaceState(null,'','#types');go()}jump(k)});
const dark=()=>getComputedStyle(document.documentElement).colorScheme=='dark'||getComputedStyle(document.documentElement).colorScheme!='light'&&matchMedia('(prefers-color-scheme:dark)').matches;
function face(){$('theme').innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="'+(dark()?'M12 8a4 4 0 1 0 .01 0M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1':'M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10')+'"/></svg>'}
const T=store.get('theme');if(T)document.documentElement.dataset.theme=T;face();
$('theme').onclick=()=>{const t=dark()?'light':'dark';document.documentElement.dataset.theme=t;store.set('theme',t);face()};
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',face);
new MutationObserver(face).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
const say=t=>$('msg').textContent=t;
$('slot').onchange=e=>{slot=+e.target.value;store.set('slot',slot);sync();say('Switched to slot '+(slot+1)+'.')};
$('dlcT').onclick=()=>{dlcOn=!dlcOn;if(!dlcOn)F.dlc=false;store.set('dlcOn',dlcOn);sync()};
$('exp').onclick=async()=>{const c='silk1:'+[...sets[slot]].join(',');$('io').hidden=false;$('ok').hidden=true;$('iot').textContent='Backup code for this slot:';$('code').value=c;try{await navigator.clipboard.writeText(c);say('Copied. Paste it under Restore on the other device.')}catch{$('code').select();say('Select and copy the code above.')}};
$('imp').onclick=()=>{$('io').hidden=false;$('ok').hidden=false;$('iot').textContent='Paste a backup code. It replaces this slot.';$('code').value='';$('code').focus();say('')};
$('ok').onclick=()=>{const c=$('code').value.trim();if(!c.startsWith('silk1:'))return say('That is not a backup code from this checklist.');replace(c.slice(6).split(','));$('io').hidden=true;say('Restored '+sets[slot].size+' ticks.')};
let arm=0;$('rst').onclick=e=>{if(!arm){arm=1;e.target.textContent='Tap again to erase this slot';setTimeout(()=>{arm=0;$('rst').textContent='Reset this slot'},4000);return}arm=0;$('rst').textContent='Reset this slot';store.set('rt'+slot,null);replace([]);say('Slot cleared.')};
// ---- details popup: screenshot (pan, pinch, wheel, double tap) plus notes. Opening adds a history entry so Back closes it
{const V=$('view'),S=$('stage'),im=$('vi');let x=0,y=0,z=1,fit=1,ok=false,pts=new Map(),last=null,tap=0,moved=0,from=null,cur=null;
const paint=()=>{const w=im.naturalWidth*z,h=im.naturalHeight*z,W=S.clientWidth,H=S.clientHeight,m=50;
 x=w<=W?(W-w)/2:Math.min(m,Math.max(W-w-m,x));y=h<=H?(H-h)/2:Math.min(m,Math.max(H-h-m,y));im.style.transform=`translate(${x}px,${y}px) scale(${z})`};
const zoom=(k,cx=S.clientWidth/2,cy=S.clientHeight/2)=>{if(!ok)return;const n=Math.min(fit*16,Math.max(fit,z*k));x=cx-(cx-x)*n/z;y=cy-(cy-y)*n/z;z=n;paint()};
const reset=()=>{if(!ok)return;fit=Math.min(S.clientWidth/im.naturalWidth,S.clientHeight/im.naturalHeight);z=fit;x=y=0;paint()};
const at=e=>{const b=S.getBoundingClientRect();return{x:e.clientX-b.left,y:e.clientY-b.top}};
im.onload=()=>{ok=true;$('vm').textContent='';im.style.visibility='';reset()};
// the wiki makes smaller copies on request; fall back to the full file if it won't
im.onerror=()=>{if(!im.getAttribute('src'))return;forget('silk-pics-v2',im.src);if(im.src.includes('/thumb/')){im.src=IMG_BASE+IMG[cur.id];return}ok=false;V.classList.add('noimg');$('vn').hidden=false;$('vn').textContent=navigator.onLine?'The picture could not load here. The wiki page has it.':'You are offline and have not opened this picture before.'};
const big=on=>{V.classList.toggle('big',on);$('ve').textContent=on?'Show notes':'Bigger';requestAnimationFrame(reset)};
const state=()=>{const on=has(cur.id);$('vd').textContent=on?'Mark as not done':'Mark as done';$('vd').classList.toggle('on',on);for(const t of $('vinfo').querySelectorAll('.need'))t.classList.toggle('no',t.dataset.n!='KEY'&&!has(slug(AB[t.dataset.n])))};
const show=(id,drop)=>{const i=cur=byId[id],[does,steps,rel,bring]=INFO[id],pic=IMG[id];ok=false;pts.clear();big(false);V.classList.toggle('noimg',!pic);$('vn').hidden=!CAP[id];$('vn').textContent=CAP[id]?CAP[id]+'. The map shows where this one is.':'';$('vg').hidden=i.cat=='ach';
 $('vt').textContent=i.name;$('vw').href=link(i);
 const L=steps.length>1&&i.cat!='boss'&&i.cat!='ach'?'ol':'ul',c=CAT[i.cat]||['','cup','y'],set={mask:4,spool:2}[i.cat];
 $('vinfo').innerHTML=`<div class="vh ${i.dlc?'s':c[2]}">${iconOf(i)}<div><b>${esc(i.cat=='ach'?i.how:does)}</b><p>${esc(i.v?i.v.why:i.area)}</p></div></div>
 ${i.cat=='ach'?'':`<h3>Where</h3><p>${esc(i.how)}${MAP.rough.includes(id)?' <span class="rough">The map pin is approximate.</span>':''}</p>${GO[id]||ARROW[id]?.[1]?`<h3>From the check before</h3><p>${esc(GO[id]||ARROW[id][1])}</p>`:i.v?.ids[0]==id&&i.v.way?`<h3>Getting there</h3><p>${esc(i.v.way)}</p>`:''}`}${bring?`<h3>Bring</h3><p>${esc(bring)}</p>`:''}<h3>${i.cat=='secret'?'How to open it':i.cat=='boss'?'Fight notes':i.cat=='ach'?'Notes':'How to get it'}</h3><${L}>${steps.map(t=>`<li>${esc(t)}</li>`).join('')}</${L}>
 ${i.miss?`<h3>Missable</h3><p class="m">${esc(i.miss)}</p>`:''}${rel?.length?`<h3>Related</h3><div class="rel">${rel.map(k=>`<button data-rel="${k}">${iconOf(byId[k])}${esc(byId[k].name)}</button>`).join('')}</div>`:''}
 <h3>Counts for</h3><p>${set?`1% for every ${set} collected`:PCT.has(i.cat)?'1% completion':i.cat=='ach'?'A trophy':'No % by itself'}</p><div>${tags(i)}</div>`;
 $('vinfo').scrollTop=0;state();V.classList.toggle('over',!!drop);if(!V.open)V.showModal();im.removeAttribute('src');im.style.visibility='hidden';$('vm').textContent=pic?'Loading picture':'';if(pic){im.alt=(CAP[id]?'Example for ':'Screenshot of the spot for ')+i.name;im.src=IMG_BASE+'thumb/'+pic+'/960px-'+pic.split('/').pop()}};
const hide=()=>{if(V.open)V.close();im.removeAttribute('src');from?.focus({preventScroll:true})};
const back=()=>history.state?.item?history.back():hide();
const enter=(id,how)=>{try{history[how]({item:id,map:history.state?.map},'')}catch{}show(id,history.state?.map)};
$('list').addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b&&!mapFirst(b.dataset.open,b)){from=b;enter(b.dataset.open,'pushState')}});
$('vinfo').addEventListener('click',e=>{const b=e.target.closest('[data-rel]');if(b)enter(b.dataset.rel,'replaceState')});
addEventListener('popstate',e=>{const id=e.state?.item;id&&byId[id]?show(id):V.open&&hide()});
if(history.state?.item||history.state?.map)history.replaceState(null,'');
openItem=(id,b)=>{from=b;enter(id,'pushState')};
$('vx').onclick=back;V.addEventListener('click',e=>{if(e.target===V){const b=V.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)back()}});V.addEventListener('cancel',e=>{e.preventDefault();back()});
V.addEventListener('close',()=>{if(history.state?.item)history.back()});
$('vg').onclick=()=>showOnMap(cur.id,hide);
// opened from the map: swiping the title bar up puts it back
{let y=null;const h=V.querySelector('.vb');h.addEventListener('touchstart',e=>{y=e.touches.length==1?e.touches[0].clientY:null},{passive:true});h.addEventListener('touchend',e=>{if(y!=null&&y-e.changedTouches[0].clientY>50&&V.classList.contains('over'))back();y=null})}
$('vd').onclick=()=>{mark(cur.id,!has(cur.id));sync();state()};
$('ve').onclick=()=>big(!V.classList.contains('big'));
$('vp').onclick=()=>zoom(1.6);$('vo').onclick=()=>zoom(1/1.6);$('vf').onclick=reset;addEventListener('resize',()=>V.open&&reset());
S.addEventListener('wheel',e=>{e.preventDefault();const p=at(e);zoom(Math.exp(-e.deltaY*.0018),p.x,p.y)},{passive:false});
const mid=()=>{const p=[...pts.values()];return p.length<2?{x:p[0].x,y:p[0].y,d:0}:{x:(p[0].x+p[1].x)/2,y:(p[0].y+p[1].y)/2,d:Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)}};
S.addEventListener('pointerdown',e=>{if(e.button)return;S.setPointerCapture(e.pointerId);pts.set(e.pointerId,at(e));last=mid();moved=pts.size==1?0:99;S.classList.add('drag')});
S.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId)||!ok)return;pts.set(e.pointerId,at(e));const m=mid();x+=m.x-last.x;y+=m.y-last.y;moved+=Math.abs(m.x-last.x)+Math.abs(m.y-last.y);if(m.d&&last.d)zoom(m.d/last.d,m.x,m.y);else paint();last=m});
const up=e=>{if(!pts.delete(e.pointerId))return;if(pts.size){last=mid();return}S.classList.remove('drag');if(e.type=='pointerup'&&moved<8){const n=Date.now(),p=at(e);if(n-tap<320){z>fit*1.2?reset():zoom(3,p.x,p.y);tap=0}else tap=n}};
S.addEventListener('pointerup',up);S.addEventListener('pointercancel',up);
S.addEventListener('keydown',e=>{const s={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,60],ArrowDown:[0,-60]}[e.key];if(s){x+=s[0];y+=s[1];paint()}else if(e.key=='+'||e.key=='=')zoom(1.4);else if(e.key=='-')zoom(1/1.4);else if(e.key=='0')reset();else return;e.preventDefault()});
}
// ---- full map: pan and zoom over the whole game, with a pin for every check whose spot is known.
// Positions are in pixels of the full size image. Pins close together merge into a count.
// Checks without a known spot sit behind a "?" in the black next to their region.
{const D=$('map'),S=$('mstage'),im=$('mi'),P=$('mpins'),L=$('mleg'),W=MAP.w,H=MAP.h,KIND=Object.fromEntries(TYPES.flatMap(([n,c])=>c.map(k=>[k,n]))),ASK='Spot not known';
const ROUGH=new Set(MAP.rough);let x=0,y=0,z=1,min=.05,reg='',extra='',off=new Set(store.get('mapOff',[])),hide=store.get('mapHide',false),grown='',asks=[],pts=new Map(),last,moved=0,ready=false,drawn=0,groups=[],open=[],fromB=null;const MAX=2;
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1;
const secOf=Object.fromEntries(items.map(i=>[i.id,slug(i.area)]));
const inSet=i=>i.id==extra||live(i)&&!off.has(KIND[i.cat])&&(!hide||!has(i.id));
const spots=()=>items.filter(i=>MAP.pin[i.id]&&inSet(i)).flatMap(i=>{const p=MAP.pin[i.id],o=[];for(let n=0;n<p.length;n+=2)o.push({i,x:p[n],y:p[n+1]});return o});
const paint=()=>{const w=W*z,h=H*z,cw=S.clientWidth,ch=S.clientHeight,m=Math.min(cw,ch)*.4;
 x=w<=cw?(cw-w)/2:Math.min(m,Math.max(cw-w-m,x));y=h<=ch?(ch-h)/2:Math.min(m,Math.max(ch-h-m,y));
 im.style.transform=`translate(${x}px,${y}px) scale(${z})`;P.style.transform=`translate(${x}px,${y}px)`;
 if(drawn!=z)pins()};
const unknown=k=>items.filter(i=>secOf[i.id]==k&&!MAP.pin[i.id]&&inSet(i));
// drawn once per frame, however many times it is asked for
let due=0;const pins=()=>{drawn=z;if(!due)due=requestAnimationFrame(()=>{due=0;if(D.open)drawPins()})};
function drawPins(){const tiny=z<.12,gap=tiny?17:20;P.classList.toggle('tiny',tiny);groups=[];asks=[];
 if(!off.has(ASK))for(const k in MAP.ask){const l=unknown(k);if(!l.length)continue;const[ax,ay]=MAP.ask[k],sx=ax*z,sy=ay*z,g=asks.find(g=>Math.hypot(g.sx-sx,g.sy-sy)<30);g?(g.k.push(k),g.n+=l.length):asks.push({sx,sy,x:ax,y:ay,k:[k],n:l.length})}
 // the check on the card keeps its own marker, on top of any count
 const solo=open.length==1?open[0]:null,front=[];
 for(const s of spots()){const sx=s.x*z,sy=s.y*z;if(s.i==solo){front.push({sx,sy,l:[s]});continue}const g=groups.find(g=>Math.abs(g.sx-sx)<gap&&Math.abs(g.sy-sy)<gap);g?g.l.push(s):groups.push({sx,sy,l:[s]})}
 groups.push(...front);
 const line=RT.ids.filter(id=>MAP.pin[id]&&live(byId[id])).map(id=>MAP.pin[id].slice(0,2).map(v=>Math.round(v*z)).join(' '));
 P.innerHTML=(line.length>1?`<svg class="trail" aria-hidden="true"><path d="M${line.join('L')}"/></svg>`:'')+asks.map((g,n)=>`<button class="ask ${g.k.some(k=>unknown(k).some(i=>open.includes(i)))?'sel':''}" data-a="${n}" style="left:${g.sx}px;top:${g.sy}px" aria-label="${g.n} checks without an exact spot${g.k.length>1?'':' in '+esc(areas.find(a=>slug(a)==g.k[0]))}">?<i>${g.n}</i></button>`).join('')+groups.map((g,n)=>{const l=[...new Set(g.l.map(s=>s.i))],d=l.filter(i=>has(i.id)).length,i=l[0],c=CAT[i.cat];
  return`<button class="pin ${d==l.length?'done':''} ${l.length>1?'many':i.dlc?'s':c[2]} ${l.some(i=>open.includes(i))?'sel':''} ${l.length==1&&ROUGH.has(i.id)?'rough':''} ${RT.on&&l.some(i=>i.id==RT.id)?'now':''}" data-g="${n}" style="left:${g.sx}px;top:${g.sy}px" aria-label="${esc(l.length>1?l.length+' checks here, '+d+' done':i.name+(d?', done':''))}">${l.length>1?`<b>${l.length}</b>`:iconOf(i)}</button>`}).join('')}
const zoom=(k,cx=S.clientWidth/2,cy=S.clientHeight/2)=>{const n=Math.min(MAX,Math.max(min,z*k));x=cx-(cx-x)*n/z;y=cy-(cy-y)*n/z;z=n;paint();sharp()};
// swap in the full size image once zoomed far enough, where the device can take it
let big=false;const sharp=()=>{if(big||!ready||z*devicePixelRatio<.8||ios||(navigator.deviceMemory||8)<4)return;big=true;const b=new Image();b.referrerPolicy='no-referrer';b.onload=()=>{im.src=b.src};b.src=IMG_BASE+MAP.big};
const fit=b=>{const cw=S.clientWidth,ch=S.clientHeight;min=Math.min(cw/W,ch/H);z=Math.min(1.1,Math.max(min,Math.min(cw/b[2],ch/b[3])*.94));x=cw/2-(b[0]+b[2]/2)*z;y=ch/2-(b[1]+b[3]/2)*z;drawn=0;paint();sharp()};
const ALL=[0,0,W,H],focus=()=>fit(MAP.box[reg]||ALL);
const legend=()=>{const keep=L.querySelector('.lb')?.scrollTop||0,row=([n,c])=>{const l=n==ASK?items.filter(i=>live(i)&&!MAP.pin[i.id]):items.filter(i=>c.includes(i.cat)&&live(i)),d=l.filter(i=>has(i.id)).length,f=l.find(i=>ICON[i.id]);if(!l.length)return'';
 const on=!off.has(n),up=grown==n;return`<li><div class="lr ${on?'':'off'}"><button class="lt ${n==ASK?'':CAT[c[0]][2]}" data-t="${n}" aria-pressed="${on}">${n==ASK?'<span class="ic q">?</span>':chip(f&&ICON[f.id],CAT[c[0]][1],c[0]=='crest')}<span>${n}</span><small>${d}/${l.length}</small></button><button class="lx" data-x="${n}" aria-expanded="${up}" aria-label="List of ${n}"><span class="chev"></span></button></div>${up?`<div class="ll">${n==ASK?'':`<button class="lo" data-o="${n}">Show only these</button>`}${l.map(i=>`<button data-go="${i.id}" class="${has(i.id)?'done':''}"><span>${esc(i.name)}</span><small>${esc(i.area.split(/ \(|: /)[0])}</small></button>`).join('')}</div>`:''}</li>`};
 L.innerHTML=`<div class="lh"><b>Legend</b><button id="mlx" aria-label="Close legend">Close</button></div><div class="lq"><button data-all="1">Show all</button><button data-all="0">Hide all</button><button data-hide aria-pressed="${hide}">Hide completed</button></div><div class="lb">${LEG.map(([h,k])=>`<h3>${h}</h3><ul>${k.map(n=>row(TYPES.find(t=>t[0]==n)||[n])).join('')}</ul>`).join('')}</div>`;L.querySelector('.lb').scrollTop=keep};
const LEG=[['Collectibles',['Red tools','Blue tools','Yellow tools','Mask Shards','Spool Fragments','Memory Lockets','Craftmetal','Kits and pouches','Lost fleas','Relics and pickups']],['Upgrades',['Crests','Silk Skills','Abilities','Needle upgrades','Silk Hearts']],['Progress',['Bosses','Wishes','To do','Keys and key items']],['Places',['Stations and bellshrines','Maps','Secret areas',ASK]]];
const count=()=>{const n=TYPES.filter(t=>off.has(t[0])).length;$('mlb').querySelector('span').textContent=n?`Legend (${n} hidden)`:'Legend';$('mlb').setAttribute('aria-expanded',!L.hidden)};
const redraw=()=>{store.set('mapOff',[...off]);store.set('mapHide',hide);extra='';legend();count();sheet([])};
const wide=()=>innerWidth>=900,legOpen=o=>{L.hidden=!o;D.classList.toggle('leg',o);if(o)legend();count()};
// one check: its directions, and the way down to its screenshot. Several checks in one spot: a plain list
const sheet=(l,title='')=>{open=l;const one=l.length==1&&!title?l[0]:null,q=$('msheet');q.hidden=!l.length;q.classList.toggle('one',!!one);q.style.transform='';
 $('msd').hidden=!one;if(one)$('msd').querySelector('span').textContent=(matchMedia('(hover:hover)').matches?'Show ':'Swipe down for ')+(IMG[one.id]?'the screenshot':'the notes');
 $('mlist').innerHTML=(title?`<p>${title}</p>`:'')+l.map(i=>`<div class="mrow ${i.dlc?'s':CAT[i.cat][2]}"><label><input type="checkbox" data-m="${i.id}" ${has(i.id)?'checked':''}>${iconOf(i)}<span class="t"><b>${esc(i.name)}</b><span>${esc(one&&RT.on&&RT.id==i.id?goText(i):i.how)}${ROUGH.has(i.id)?' <span class="rough">The pin is approximate.</span>':''}</span></span></label>${one?'':`<button data-info="${i.id}" aria-label="Details for ${esc(i.name)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M10.500 4a6.500 6.500 0 1 0 .01 0M15.500 15.500 20.500 20.500"/></svg></button>`}</div>`).join('');$('mlist').scrollTop=0;pins()};
const drop=()=>{const i=open[0];if(open.length==1&&$('msheet').classList.contains('one'))openItem(i.id,$('msd'));else if(open.length){extra='';sheet([])}};
$('msd').onclick=drop;
// swipe down on the title bar or the sheet. Dragging the map itself still moves the map
for(const el of [$('msheet'),D.querySelector('.vb')]){let t=null;const q=$('msheet');
 el.addEventListener('touchstart',e=>{t=e.touches.length==1&&!$('mlist').scrollTop?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null},{passive:true});
 el.addEventListener('touchmove',e=>{if(!t)return;const d=e.touches[0].clientY-t.y;if(el==q&&!q.hidden)q.style.transform=d>0?`translateY(${d*.6}px)`:''},{passive:true});
 el.addEventListener('touchend',e=>{if(!t)return;const c=e.changedTouches[0],d=c.clientY-t.y,h=Math.abs(c.clientX-t.x);t=null;q.style.transform='';if(d>60&&d>h*1.3)drop()});
 el.addEventListener('touchcancel',()=>{t=null;q.style.transform=''})}
mapSync=()=>{if(!D.open)return;if(!L.hidden)legend();for(const c of $('mlist').querySelectorAll('input'))c.checked=has(c.dataset.m);pins()};
const load=()=>{if(im.getAttribute('src'))return;$('mm').textContent='Loading map';im.src=IMG_BASE+MAP.img};
im.onload=()=>{ready=true;$('mm').textContent='';im.style.visibility='';sharp()};
im.onerror=()=>{im.removeAttribute('src');im.style.visibility='hidden';$('mm').textContent=navigator.onLine?'The map image could not load here.':'You are offline and have not opened the map before.'};
const show=k=>{reg=k||'';extra='';D.append($('rbar'));D.showModal();load();legOpen(wide()&&store.get('mapLeg',true));sheet([]);focus()};
// the region being read right now: the last one whose header is above the upper part of the screen
const here=()=>{if(view!='route')return'';let k='';for(const s of document.querySelectorAll('#list section')){if(s.hidden)continue;const t=s.getBoundingClientRect().top;if(!k||t<innerHeight*.45)k=s.id.slice(4);if(t>innerHeight*.45)break}return k};
const launch=(k,b)=>{fromB=b;try{history.pushState({map:1},'')}catch{}show(k)};
const shutMap=()=>{if(D.open)D.close();document.body.append($('rbar'));sheet([]);fromB?.focus({preventScroll:true});if(RT.walked){RT.walked=false;setTimeout(RT.home,80)}};
const back=()=>history.state?.map?history.back():shutMap();
$('fmap').onclick=e=>{const r=RT.on&&view=='route';launch(r?secOf[RT.id]:here(),e.currentTarget);if(r)locate(RT.id)};
$('list').addEventListener('click',e=>{const b=e.target.closest('[data-map]');if(b)launch(b.dataset.map,b)});
addEventListener('popstate',e=>{if(!e.state?.map)D.open&&shutMap()});
$('mx').onclick=back;D.addEventListener('cancel',e=>{e.preventDefault();if(open.length)sheet([]);else back()});D.addEventListener('close',()=>{document.body.append($('rbar'));if(history.state?.map&&!history.state.item)history.back()});
$('mlb').onclick=()=>{const o=L.hidden;if(wide())store.set('mapLeg',o);sheet([]);legOpen(o);if(wide())paint()};
L.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,all=[...TYPES.map(t=>t[0]),ASK];
 if(b.id=='mlx'){if(wide())store.set('mapLeg',false);legOpen(false);paint();$('mlb').focus()}
 else if(d.t){off.has(d.t)?off.delete(d.t):off.add(d.t);redraw()}
 else if(d.x){grown=grown==d.x?'':d.x;legend();L.querySelector(`[data-x="${d.x}"]`).focus()}
 else if(d.o){off=new Set(all.filter(n=>n!=d.o&&n!=ASK));redraw();if(!wide())legOpen(false)}
 else if(d.all){off=new Set(d.all=='1'?[]:all);redraw()}
 else if('hide'in d){hide=!hide;redraw()}
 else if(d.go)locate(d.go)});
// bring one check to the middle of the map, or the "?" of its region
let fly=0;const glide=(tx,ty)=>{cancelAnimationFrame(fly);if(matchMedia('(prefers-reduced-motion:reduce)').matches){x=tx;y=ty;return paint()}const x0=x,y0=y,t0=performance.now(),f=t=>{const k=Math.min(1,Math.max(0,(t-t0)/280)),e=1-(1-k)**3;x=x0+(tx-x0)*e;y=y0+(ty-y0)*e;paint();if(k<1)fly=requestAnimationFrame(f)};fly=requestAnimationFrame(f)};
const locate=(id,walk)=>{const i=byId[id],p=MAP.pin[id],k=secOf[id],q=p||MAP.ask[k];if(!wide())legOpen(false);extra=id;if(!p)off.delete(ASK);if(!q)return;
 const cw=S.clientWidth,ch=S.clientHeight,keep=walk&&z>=.25;if(!keep){z=Math.max(.42,min);x=cw/2-q[0]*z;y=ch/2-q[1]*z}
 sheet(p?[i]:unknown(k),p?'':askText([k]));const tx=cw/2-q[0]*z,ty=(ch-$('msheet').offsetHeight)/2-q[1]*z;drawn=0;if(keep)glide(tx,ty);else{cancelAnimationFrame(fly);x=tx;y=ty;paint()}sharp();if(!p)$('mlist').querySelector(`[data-m="${id}"]`)?.closest('.mrow').scrollIntoView({block:'nearest'})};
RT.show=id=>{if(D.open){RT.walked=true;locate(id,true)}};RT.fit=()=>{if(D.open){paint();pins()}};
mapFirst=(id,b)=>{if(!MAP.pin[id])return false;launch(secOf[id],b);locate(id);return true};
const askText=k=>`<b>${k.map(k=>esc(areas.find(a=>slug(a)==k))).join(', ')}</b>: no map marks the exact spot of these. Their text says where to look.`;
showOnMap=(id,close)=>{if(D.open){if(history.state?.item)addEventListener('popstate',()=>setTimeout(()=>locate(id)),{once:true}),history.back();else{close();locate(id)}return}
 close();try{history.replaceState({map:1},'')}catch{}fromB=null;show(secOf[id]);locate(id)};
$('msx').onclick=()=>{extra='';sheet([])};
$('mlist').addEventListener('change',e=>{const id=e.target.dataset.m;if(id){mark(id,e.target.checked);sync()}});
$('mlist').addEventListener('click',e=>{const b=e.target.closest('[data-info]');if(b)openItem(b.dataset.info,b)});
const tapPin=g=>{const l=[...new Set(g.l.map(s=>s.i))],xs=g.l.map(s=>s.x),ys=g.l.map(s=>s.y),w=Math.max(...xs)-Math.min(...xs),h=Math.max(...ys)-Math.min(...ys);
 if(l.length>1&&Math.max(w,h)*MAX>20&&z<MAX*.98){const cw=S.clientWidth,ch=S.clientHeight,n=Math.min(MAX,Math.max(z*1.8,Math.min(cw*.7/Math.max(w,1),ch*.6/Math.max(h,1),MAX)));z=n;x=cw/2-(Math.min(...xs)+w/2)*z;y=ch/2-(Math.min(...ys)+h/2)*z;sheet([]);paint();sharp()}
 else{sheet(l);const p=g.l[0],top=S.clientHeight-$('msheet').offsetHeight,py=y+p.y*z;if(py>top-40){y-=py-top*.6;paint()}}};
P.addEventListener('click',e=>{const a=e.target.closest('.ask');if(a&&(moved<8||!e.detail)){const g=asks[a.dataset.a];if(g.k.length>1&&z<.3){const cw=S.clientWidth,ch=S.clientHeight;z=.3;x=cw/2-g.x*z;y=ch/2-g.y*z;paint();sharp()}else{sheet(g.k.flatMap(unknown),askText(g.k));const top=S.clientHeight-$('msheet').offsetHeight,py=y+g.y*z;if(py>top-40){y-=py-top*.6;paint()}}return}
 const b=e.target.closest('.pin');if(b&&(moved<8||!e.detail))tapPin(groups[b.dataset.g])});
$('mp').onclick=()=>zoom(1.6);$('mz').onclick=()=>zoom(1/1.6);$('mf').onclick=()=>{sheet([]);fit(ALL)};addEventListener('resize',()=>{if(!D.open)return;open.length==1&&$('msheet').classList.contains('one')?locate(open[0].id):focus()});
const at=e=>{const b=S.getBoundingClientRect();return{x:e.clientX-b.left,y:e.clientY-b.top}};
S.addEventListener('wheel',e=>{e.preventDefault();const p=at(e);zoom(Math.exp(-e.deltaY*.0018),p.x,p.y)},{passive:false});
const mid=()=>{const p=[...pts.values()];return p.length<2?{x:p[0].x,y:p[0].y,d:0}:{x:(p[0].x+p[1].x)/2,y:(p[0].y+p[1].y)/2,d:Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)}};
S.addEventListener('pointerdown',e=>{if(e.button)return;cancelAnimationFrame(fly);pts.set(e.pointerId,at(e));last=mid();moved=pts.size==1?0:99});
S.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,at(e));const m=mid();x+=m.x-last.x;y+=m.y-last.y;moved+=Math.abs(m.x-last.x)+Math.abs(m.y-last.y);if(moved>=8&&!S.hasPointerCapture(e.pointerId))try{S.setPointerCapture(e.pointerId)}catch{}if(m.d&&last.d)zoom(m.d/last.d,m.x,m.y);else paint();last=m});
let tap=0;const up=e=>{if(!pts.delete(e.pointerId))return;if(pts.size){last=mid();return}if(e.type=='pointerup'&&moved<8&&!e.target.closest('.pin')){if(open.length)sheet([]);const n=Date.now(),p=at(e);if(n-tap<320){zoom(2.2,p.x,p.y);tap=0}else tap=n}};
S.addEventListener('pointerup',up);S.addEventListener('pointercancel',up);
S.addEventListener('keydown',e=>{if(e.target!=S)return;const s={ArrowLeft:[80,0],ArrowRight:[-80,0],ArrowUp:[0,80],ArrowDown:[0,-80]}[e.key];if(s){x+=s[0];y+=s[1];paint()}else if(e.key=='+'||e.key=='=')zoom(1.4);else if(e.key=='-')zoom(1/1.4);else if(e.key=='0')focus();else return;e.preventDefault()});
}
// ---- progression route: the same list, walked in the order the checks can be done. The place is saved per slot
{const STEPS=VISITS.flatMap(v=>v.ids.map(id=>({i:byId[id],v,why:v.why})));
let on=store.get('rtOn',false),routePlace;const A=$('rbar'),[why,name,pos]=$('rt').children;
const steps=()=>STEPS.filter(s=>live(s.i)),next=(l,n)=>{for(n++;n<l.length;n++)if(!has(l[n].i.id))return n;return-1};
// saved check, or the first one after it that still shows; a new route starts at the first unticked check
const at=l=>{const id=current(store.get('rt'+slot,'')||''),k=STEPS.findIndex(s=>s.i.id==id);if(k<0)return Math.max(0,next(l,-1));const n=l.findIndex(s=>STEPS.indexOf(s)>=k);return n<0?l.length-1:n};
const put=(l,n)=>{store.set('rt'+slot,l[n].i.id);sync();goTo()};
const goTo=()=>{if($('map').open)return RT.show(here);if(view!='route'){history.replaceState(history.state,'','#route');go()}const k=slug(byId[here].area);if(shut[k]){delete shut[k];store.set('shut',shut);sync()}const v=byId[here].v;if(v.ids.find(id=>live(byId[id]))==here&&!$('v-'+v.n).hidden)toVisit(v);else document.querySelector('#list li.here')?.scrollIntoView({block:'center',behavior:'instant'})};
// "Next" at the end of a visit also moves the route along
RT.home=()=>on&&goTo(); // the browser puts the old scroll position back when the map closes
RT.go=v=>{if(!on)return false;const l=steps(),a=l.findIndex(s=>s.v==v&&!has(s.i.id)),n=a<0?l.findIndex(s=>s.v==v):a;put(l,n);return true};
// the current check, worked out before the list is filtered so that it always shows
routePlace=null;routeAt=()=>{const l=on?steps():[],n=on?at(l):0;routePlace={l,n};here=on?l[n].i.id:'';RT.on=on;RT.id=here;RT.ids=on?l[n].v.ids:[]};
routeSync=()=>{document.body.classList.toggle('rt',on);$('mgo').setAttribute('aria-pressed',on);A.hidden=!on;const{l,n}=routePlace,id=here;
 for(const e of document.querySelectorAll('#list li[data-id]'))e.classList.toggle('here',view=='route'&&e.dataset.id==id);if(!on)return;
 why.textContent=l[n].why;name.textContent=l[n].i.name;pos.textContent=`${has(id)?'Done · ':''}${n+1} of ${l.length}`;A.style.setProperty('--p',n/(l.length-1)*100+'%');$('rp').disabled=n==0;$('rn').disabled=next(l,n)<0};
const set=o=>{on=o;if(o){const l=steps();store.set('rt'+slot,l[at(l)].i.id)}store.set('rtOn',o);sync();if(o)goTo();else RT.fit()};
const step=d=>{const l=steps(),n=at(l),m=d>0?next(l,n):n-1;if(m>=0)put(l,m)};
$('rgo').onclick=()=>{set(true);$('rn').focus({preventScroll:true})};$('rx').onclick=()=>{set(false);$($('map').open?'mgo':'rgo').focus({preventScroll:true})};$('mgo').onclick=()=>{set(true);$('rn').focus({preventScroll:true})};$('rp').onclick=()=>step(-1);$('rn').onclick=()=>step(1);$('rt').onclick=goTo;
addEventListener('keydown',e=>{if(!on||e.altKey||e.ctrlKey||e.metaKey||$('view').open||$('map').open&&e.target.id=='mstage'||e.target.matches?.('input:not([type=checkbox]),select,textarea'))return;const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();step(d)}});
if(on&&(!location.hash||location.hash=='#route'))addEventListener('load',()=>setTimeout(goTo,60))}
const top=$('top');addEventListener('scroll',()=>{top.hidden=scrollY<innerHeight*1.5},{passive:true});
top.onclick=()=>{scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});$('theme').focus({preventScroll:true})};
go();
}
// ---- install banner. Chrome hands us its prompt; iOS has no prompt, so show the steps instead
{const $=i=>document.getElementById(i),B=$('inst'),KEY='silk.instLater';let ask=null;
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1;
const later=()=>{try{return Date.now()-(+localStorage.getItem(KEY)||0)<14*864e5}catch{return false}};
const snooze=()=>{B.hidden=true;try{localStorage.setItem(KEY,Date.now())}catch{}};
const STEPS='Tap Share (on newer iOS it can be inside the ••• menu), then Add to Home Screen.';
const run=async()=>{if(!ask)return;const p=ask;ask=null;B.hidden=true;$('ihb').hidden=true;p.prompt();const c=await p.userChoice;if(c.outcome!='accepted')snooze()};
if(standalone||window.top!==window)$('ih').hidden=true;
else if(ios){$('ihs').textContent=$('it').textContent=STEPS;$('iy').hidden=true;$('in').textContent='Got it';if(!later())setTimeout(()=>B.hidden=false,1200)}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;$('it').textContent='Opens full screen and works offline.';$('ihs').textContent='Opens full screen and works offline.';$('ihb').hidden=false;if(!later())B.hidden=false});
addEventListener('appinstalled',()=>{B.hidden=true;$('ih').hidden=true});
$('iy').onclick=$('ihb').onclick=run;$('in').onclick=snooze}
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
navigator.storage?.persist?.();
