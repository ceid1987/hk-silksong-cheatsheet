{
const {DATA,ACH,IMG,IMG_BASE}=window;
const $=i=>document.getElementById(i), esc=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');
const slug=s=>s.toLowerCase().replace(/'/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
// category: label, glyph, colour class
const CAT={'tool-r':['Red tool','pin','r'],'tool-b':['Blue tool','ring','b'],'tool-y':['Yellow tool','gem','y'],mask:['Mask shard','mask',''],spool:['Spool fragment','spool',''],crest:['Crest','crest','r'],skill:['Silk Skill','skill','b'],abil:['Ability','wing','r'],move:['Movement, 0%','wing',''],needle:['Needle upgrade','needle',''],kit:['Kit or pouch','pouch','y'],heart:['Silk Heart','heart','r'],flea:['Flea','flea','y'],locket:['Memory Locket','locket','b'],metal:['Craftmetal','metal',''],key:['Key item','key','y'],boss:['Boss','boss','r'],wish:['Wish','scroll',''],gate:['Point of no return','gate','r']};
const G={pin:'M4 20 17 7M14 4l6 6M12 12l3 3',ring:'M12 5a7 7 0 1 0 .01 0M12 9v6M9 12h6',gem:'M12 3l7 7-7 11L5 10zM5 10h14',mask:'M5 4c3 2 11 2 14 0 1 8-2 14-7 17C7 18 4 12 5 4M9 10v3M15 10v3',spool:'M6 4h12M6 20h12M8 4v16M16 4v16M8 9l8-2M8 13l8-2M8 17l8-2',crest:'M12 21V9M12 9C9 9 5 7 5 3M12 9c3 0 7-2 7-6M7 14c2 2 8 2 10 0',skill:'M3 12c5-7 13 7 18 0M3 17c5-7 13 7 18 0M3 7c5-7 13 7 18 0',wing:'M4 19C4 9 10 5 20 4c0 6-4 8-8 9 3 0 5 0 6 0-3 5-9 6-14 6',needle:'M3 21 21 3M14 6l4 4M6 21c-2-1-3-2-3-3',pouch:'M8 4h8l-2 4c5 3 6 13-2 13S5 11 10 8zM9 8h6',heart:'M12 20C2 13 4 5 9 5c2 0 3 2 3 3 0-1 1-3 3-3 5 0 7 8-3 15',flea:'M6 14a6 5 0 1 1 12 0 6 5 0 1 1-12 0M8 19l-2 2M16 19l2 2M10 9 8 4M14 9l2-5M10 13v1M14 13v1',locket:'M8 8a4 4 0 0 1 8 0M12 9c5 0 6 4 6 6a6 6 0 0 1-12 0c0-2 1-6 6-6M12 12v6',metal:'M4 16l3-8h10l3 8zM7 8l3 8M14 8v8',key:'M8 4a4 4 0 1 0 .01 0M8 12v9M8 17h4M8 20h3',boss:'M4 4c1 5 3 6 5 7M20 4c-1 5-3 6-5 7M7 13c0-6 10-6 10 0 0 4-2 7-5 7s-5-3-5-7M10 14l1 1M14 14l-1 1',scroll:'M6 4h12v16H6zM9 8h6M9 12h6M9 16h3',gate:'M5 21V10a7 7 0 0 1 14 0v11M12 3v18',cup:'M7 4h10v6a5 5 0 0 1-10 0zM12 15v5M8 20h8M7 6H4c0 4 2 5 3 5M17 6h3c0 4-2 5-3 5'};
const icon=k=>`<svg class="g" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${G[k]}"/></svg>`;
const AB={SS:'Swift Step',DC:"Drifter's Cloak",CG:'Cling Grip',ND:'Needolin',CL:'Clawline',FC:'Faydown Cloak',SO:'Silk Soar',KEY:'Simple Key'};
const PCT=new Set('tool-r tool-b tool-y crest skill abil needle kit heart mask spool'.split(' '));
const areas=[],items=[];let cur;
for(const l of DATA.trim().split('\n')){if(l[0]=='#'){cur=l.slice(2);areas.push(cur);continue}
 let [act,cat,name,how,needs,miss]=l.split('|');const dlc=cat[0]=='d';if(dlc)cat=cat.slice(1);
 items.push({id:slug(name),act,cat,name,how,area:cur,dlc,needs:needs?needs.split(','):[],miss:miss?miss.replace(/^m:/,''):''})}
const ach=[];for(const l of ACH.trim().split('\n')){if(l[0]=='#'){cur=l.slice(2);continue}const [name,how]=l.split('|');ach.push({id:'ach-'+slug(name),name,how,area:cur,dlc:cur=='Sea of Sorrow',cat:'ach',needs:[],miss:'',act:''})}
const byId=Object.fromEntries([...items,...ach].map(i=>[i.id,i]));
const GROUPS=[['Tools',['tool-r','tool-b','tool-y'],'pin'],['Masks',['mask'],'mask',4],['Spools',['spool'],'spool',2],['Crests',['crest'],'crest'],['Skills',['skill'],'skill'],['Abilities',['abil'],'wing'],['Needle',['needle'],'needle'],['Kits',['kit'],'pouch'],['Hearts',['heart'],'heart'],['Fleas',['flea'],'flea',0]];
const TYPES=[['Red tools',['tool-r']],['Blue tools',['tool-b']],['Yellow tools',['tool-y']],['Mask Shards',['mask']],['Spool Fragments',['spool']],['Crests',['crest']],['Silk Skills',['skill']],['Abilities',['abil','move']],['Needle upgrades',['needle']],['Kits and pouches',['kit']],['Silk Hearts',['heart']],['Lost fleas',['flea']],['Memory Lockets',['locket']],['Craftmetal',['metal']],['Keys and key items',['key','gate']],['Bosses',['boss']],['Wishes',['wish']]];

const store={get(k,d){try{return JSON.parse(localStorage.getItem('silk.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('silk.'+k,JSON.stringify(v))}catch{}}};
let slot=store.get('slot',0),dlcOn=store.get('dlcOn',true),F=store.get('filters',{}),shut=store.get('shut',{}),view='route';
let sets=[0,1,2].map(i=>new Set(store.get('s'+i,[])));
const has=id=>sets[slot].has(id), live=i=>dlcOn||!i.dlc;

function mark(id,on){on?sets[slot].add(id):sets[slot].delete(id);store.set('s'+slot,[...sets[slot]])}
function replace(ids){const n=new Set(ids.filter(x=>byId[x]));sets[slot]=n;store.set('s'+slot,[...n]);sync()}

const enc=encodeURIComponent;
const WIKI='https://hollowknight.wiki/w/',PAGE={mask:'Mask_Shard_(Silksong)',spool:'Spool_Fragment',locket:'Memory_Locket',metal:'Craftmetal',flea:'Flea#Locations'};
const TITLE={'twin-isles-binoculars':'Twin Isles','clambite-cove-binoculars':'Clambite Cove','sharpshoal-chime-puzzle':'Sharpshoal Reef','fort-binoculars':"Scourer's Fort",'the-threefold-song':'Threefold Melody','ensnare-grand-mother-silk':'Grand Mother Silk','flea-30-vog':'Vog','simple-key-squill':'Simple Key (Silksong)'};
function link(i){if(i.cat=='ach')return WIKI+'Achievements_(Silksong)';if(PAGE[i.cat])return WIKI+PAGE[i.cat];
 // "Go" search opens the page with this exact title, or lists matches if there is none
 const n=TITLE[i.id]||(i.name.startsWith('Simple Key')?'Simple Key (Silksong)':i.cat=='needle'?'Needle (Silksong)':i.cat=='heart'?'Silk Heart':i.cat=='kit'?i.name.replace(/ \d$/,''):i.name.replace(/ \(.*|, evolved/g,'').replace(/^(Squib Jig) \d$/,'$1'));
 return WIKI+'Special:Search?go=Go&search='+enc(n)}
function row(i){const c=CAT[i.cat]||['','cup','y'],u=link(i);
 const w=!PCT.has(i.cat)||i.cat=='mask'||i.cat=='spool'?'':'<span class="tag p">1%</span>';
 return `<li data-id="${i.id}" class="${i.dlc?'s':c[2]}"><label><input type="checkbox" id="c-${i.id}">${icon(c[1])}<span class="t"><b>${esc(i.name)}</b><p>${esc(i.how)}</p>${i.miss?`<p class="m">${esc(i.miss)}</p>`:''}${w}${c[0]?`<span class="tag">${c[0]}</span>`:''}${i.act?`<span class="tag">Act ${i.act}</span>`:''}${i.needs.map(n=>`<span class="tag need" data-n="${n}">Needs ${AB[n]}</span>`).join('')}</span></label><div class="act">${IMG[i.id]?`<button class="pic" data-img="${i.id}" aria-label="Show location of ${esc(i.name)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M9 4 3 6.500v13.500l6-2.500 6 2.500 6-2.500V4l-6 2.500zM9 4v13.500M15 6.500V20"/></svg></button>`:''}<a href="${u}" target="_blank" rel="noopener" aria-label="Wiki page: ${esc(i.name)}">Wiki</a></div></li>`}
function groups(){if(view=='route')return areas.map(a=>[a,items.filter(i=>i.area==a)]);if(view=='types')return TYPES.map(([n,c])=>[n,items.filter(i=>c.includes(i.cat))]);return[...new Set(ach.map(i=>i.area))].map(a=>[a,ach.filter(i=>i.area==a)])}
let G0=[];
function draw(){const help=view=='help';$('help').hidden=!help;$('tools').hidden=$('list').hidden=help;if(help){$('none').hidden=true;return sync()}
 G0=groups();$('act').hidden=$('chips').hidden=view=='achievements';
 $('list').innerHTML=G0.map(([n,l])=>{const k=slug(n);return`<section id="sec-${k}" class="${/Sea of Sorrow/.test(n)?'sea':''}"><button class="sh" aria-expanded="${!shut[k]}" data-k="${k}"><h2>${esc(n)}</h2><span></span></button><ul ${shut[k]?'hidden':''}>${l.map(row).join('')}</ul></section>`}).join('');
 $('jump').innerHTML='<option value="">Jump to section</option>'+G0.map(([n])=>`<option value="${slug(n)}">${esc(n)}</option>`).join('');sync()}
const reach=i=>(i.act!='3'||i.id=='silk-soar'||has('silk-soar'))&&i.needs.every(n=>n=='KEY'||has(slug(AB[n])));
function show(i){if(!live(i))return false;const q=$('q').value.trim().toLowerCase();
 if(q&&!(i.name+' '+i.how+' '+i.area+' '+(CAT[i.cat]?.[0]||'')).toLowerCase().includes(q))return false;
 if(view=='achievements')return true;
 return!(F.done&&has(i.id)||F.pct&&!PCT.has(i.cat)||F.reach&&!reach(i)||F.miss&&!i.miss||F.dlc&&!i.dlc||F.act&&i.act!=F.act)}
function points(test){let p=0;for(const [,c,,d] of GROUPS){if(d===0)continue;const n=items.filter(i=>c.includes(i.cat)&&live(i)&&test(i)).length;p+=Math.floor(n/(d||1))}return p}
const BELL='M22 4c-3 0-4 2-4 4C8 11 8 24 7 34l-4 6h38l-4-6c-1-10-1-23-11-26 0-2-1-4-4-4M17 41a5 5 0 0 0 10 0';
$('bells').innerHTML=GROUPS.map(([n,,g],i)=>`<button data-b="${i}"><svg viewBox="0 0 44 48"><defs><clipPath id="k${i}"><path d="${BELL}"/></clipPath></defs><path d="${BELL}" fill="#0004"/><rect clip-path="url(#k${i})" width="44" height="48" y="48" fill="#ffd27a"/><path d="${BELL}" fill="none" stroke="#fff" stroke-width="1.6"/></svg>${n}<small></small></button>`).join('');
function sync(){const all=G0.flatMap(g=>g[1]);let any=0;
 const searching=$('q').value.trim();
 if(view!='help')for(const [n,l] of G0){const s=$('sec-'+slug(n));if(!s)continue;let v=0,d=0,t=0;for(const i of l){const li=s.querySelector(`[data-id="${i.id}"]`),on=has(i.id),vis=show(i);li.hidden=!vis;li.querySelector('input').checked=on;for(const x of li.querySelectorAll('.need'))x.classList.toggle('no',x.dataset.n!='KEY'&&!has(slug(AB[x.dataset.n])));v+=vis;if(live(i)){t++;d+=on}}
  s.hidden=!v;any+=v;s.classList.toggle('full',t&&t==d);s.querySelector('.sh span').textContent=d+' / '+t;const open=searching?true:!shut[slug(n)];s.querySelector('ul').hidden=!open;s.querySelector('.sh').setAttribute('aria-expanded',open)}
 $('none').hidden=view=='help'||any>0;
 const p=points(i=>has(i.id)),max=points(()=>true);$('pc').textContent=p+'%';$('pcs').textContent='of '+max+'% in-game completion';document.querySelector('#bar i').style.width=p/max*100+'%';
 document.querySelectorAll('#bells button').forEach((b,k)=>{const l=items.filter(i=>GROUPS[k][1].includes(i.cat)&&live(i)),d=l.filter(i=>has(i.id)).length;b.querySelector('rect').setAttribute('y',46-42*d/l.length);b.querySelector('rect').style.y=(d?46-42*d/l.length:48)+'px';b.querySelector('small').textContent=d+' / '+l.length});
 document.querySelectorAll('#chips button').forEach(b=>b.setAttribute('aria-pressed',!!F[b.dataset.f]));$('act').value=F.act||'';$('slot').value=slot;$('dlcT').textContent=dlcOn?'Hide Sea of Sorrow (target 100%)':'Include Sea of Sorrow (target 107%)';document.querySelector('[data-f=dlc]').hidden=!dlcOn}
$('sum').innerHTML=[['Tools',51],['Spools',9],['Kits and pouches',8],['Abilities',8],['Crests',6],['Silk Skills',6],['Masks',5],['Needle',4],['Silk Hearts',3],['Sea of Sorrow',7,1]].map(([n,v,d])=>`<span>${n}</span><i class="${d?'d':''}" style="width:${v/51*100}%"></i><b>${v}%</b>`).join('');

function go(){const h=location.hash.slice(1);view=['route','types','achievements','help'].includes(h)?h:'route';document.querySelectorAll('.tabs a').forEach(a=>a.hash=='#'+view?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));draw()}
addEventListener('hashchange',()=>{go();const y=document.querySelector('nav').offsetTop;const top=document.querySelector('header').offsetHeight;if(scrollY>top)scrollTo(0,top)});
$('list').addEventListener('change',e=>{const li=e.target.closest('li');if(li){const s=li.closest('section');mark(li.dataset.id,e.target.checked);sync()}});
$('list').addEventListener('click',e=>{const b=e.target.closest('.sh');if(!b)return;const k=b.dataset.k;shut[k]?delete shut[k]:shut[k]=1;store.set('shut',shut);sync()});
$('chips').addEventListener('click',e=>{const f=e.target.dataset.f;if(f){F[f]=!F[f];store.set('filters',F);sync()}});
$('act').addEventListener('change',e=>{F.act=e.target.value;store.set('filters',F);sync()});
$('q').addEventListener('input',sync);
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
let arm=0;$('rst').onclick=e=>{if(!arm){arm=1;e.target.textContent='Tap again to erase this slot';setTimeout(()=>{arm=0;$('rst').textContent='Reset this slot'},4000);return}arm=0;$('rst').textContent='Reset this slot';replace([]);say('Slot cleared.')};
// ---- image viewer: pan, pinch, wheel, double tap; opening adds a history entry so Back closes it
{const V=$('view'),S=$('stage'),im=$('vi');let x=0,y=0,z=1,fit=1,ok=false,pts=new Map(),last=null,tap=0,moved=0,from=null;
const paint=()=>{const w=im.naturalWidth*z,h=im.naturalHeight*z,W=S.clientWidth,H=S.clientHeight,m=60;
 x=w<=W?(W-w)/2:Math.min(m,Math.max(W-w-m,x));y=h<=H?(H-h)/2:Math.min(m+20,Math.max(H-h-m-20,y));im.style.transform=`translate(${x}px,${y}px) scale(${z})`};
const zoom=(k,cx=S.clientWidth/2,cy=S.clientHeight/2)=>{if(!ok)return;const n=Math.min(fit*16,Math.max(fit,z*k));x=cx-(cx-x)*n/z;y=cy-(cy-y)*n/z;z=n;paint()};
const reset=()=>{if(!ok)return;fit=Math.min(S.clientWidth/im.naturalWidth,(S.clientHeight-140)/im.naturalHeight);z=fit;x=y=0;paint()};
im.onload=()=>{ok=true;$('vm').textContent='';im.style.visibility='';reset()};
im.onerror=()=>{ok=false;$('vm').textContent=navigator.onLine?'The wiki did not send this image. Try the wiki page below.':'You are offline and have not opened this image before.'};
const show=id=>{const i=byId[id];ok=false;pts.clear();im.style.visibility='hidden';$('vm').textContent='Loading image';$('vt').textContent=i.name;im.alt='Map showing where to find '+i.name;$('vw').href=link(i);if(!V.open)V.showModal();im.removeAttribute('src');im.src=IMG_BASE+IMG[id]};
const hide=()=>{if(V.open)V.close();im.removeAttribute('src');from?.focus({preventScroll:true})};
const back=()=>history.state?.img?history.back():hide();
$('list').addEventListener('click',e=>{const b=e.target.closest('[data-img]');if(!b)return;from=b;history.pushState({img:b.dataset.img},'');show(b.dataset.img)});
addEventListener('popstate',e=>{const id=e.state?.img;id&&IMG[id]?show(id):hide()});
if(history.state?.img)history.replaceState(null,'');
$('vx').onclick=back;V.addEventListener('cancel',e=>{e.preventDefault();back()});
V.addEventListener('close',()=>{if(history.state?.img)history.back()});
$('vp').onclick=()=>zoom(1.6);$('vo').onclick=()=>zoom(1/1.6);$('vf').onclick=reset;addEventListener('resize',()=>V.open&&reset());
S.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0018),e.clientX,e.clientY)},{passive:false});
const mid=()=>{const p=[...pts.values()];return p.length<2?{x:p[0].x,y:p[0].y,d:0}:{x:(p[0].x+p[1].x)/2,y:(p[0].y+p[1].y)/2,d:Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)}};
S.addEventListener('pointerdown',e=>{if(e.button)return;S.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});last=mid();if(pts.size==1)moved=0;else moved=99;S.classList.add('drag')});
S.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId)||!ok)return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});const m=mid();x+=m.x-last.x;y+=m.y-last.y;moved+=Math.abs(m.x-last.x)+Math.abs(m.y-last.y);if(m.d&&last.d)zoom(m.d/last.d,m.x,m.y);else paint();last=m});
const up=e=>{if(!pts.delete(e.pointerId))return;if(pts.size){last=mid();return}S.classList.remove('drag');if(e.type=='pointerup'&&moved<8){const n=Date.now();if(n-tap<320){z>fit*1.2?reset():zoom(3,e.clientX,e.clientY);tap=0}else tap=n}};
S.addEventListener('pointerup',up);S.addEventListener('pointercancel',up);
S.addEventListener('keydown',e=>{const s={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,60],ArrowDown:[0,-60]}[e.key];if(s){x+=s[0];y+=s[1];paint()}else if(e.key=='+'||e.key=='=')zoom(1.4);else if(e.key=='-')zoom(1/1.4);else if(e.key=='0')reset();else return;e.preventDefault()});
}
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
if(standalone)$('ih').hidden=true;
else if(ios){$('ihs').textContent=$('it').textContent=STEPS;$('iy').hidden=true;$('in').textContent='Got it';if(!later())setTimeout(()=>B.hidden=false,1200)}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;$('it').textContent='Opens full screen and works offline.';$('ihs').textContent='Opens full screen and works offline.';$('ihb').hidden=false;if(!later())B.hidden=false});
addEventListener('appinstalled',()=>{B.hidden=true;$('ih').hidden=true});
$('iy').onclick=$('ihb').onclick=run;$('in').onclick=snooze}
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
navigator.storage?.persist?.();
