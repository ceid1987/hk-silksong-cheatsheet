// Guards saved progress: every id ever shipped must still exist or be listed in RENAMED.
// Usage: node check-ids.mjs          check
//        node check-ids.mjs --add    check, then record newly added ids
import fs from 'node:fs';
const window={};new Function('window',fs.readFileSync('data.js','utf8'))(window);
const now=[window.DATA,window.ACH].flatMap(t=>t.trim().split('\n')).filter(l=>l&&!'#@'.includes(l[0])).map(l=>l.split('|')[0]);
const shipped=JSON.parse(fs.readFileSync('ids.json','utf8')),set=new Set(now),R=window.RENAMED;
const end=id=>{for(let n=0;R[id]&&n<20;n++)id=R[id];return id};
const lost=shipped.filter(id=>!set.has(end(id))),dup=now.filter((x,i)=>now.indexOf(x)!==i),added=now.filter(x=>!shipped.includes(x));
if(dup.length)console.error('Duplicate ids:',dup.join(', '));
if(lost.length)console.error('These ids would lose saved ticks. Restore them or add them to RENAMED:',lost.join(', '));
if(dup.length||lost.length)process.exit(1);
if(process.argv.includes('--add')&&added.length)fs.writeFileSync('ids.json',JSON.stringify([...shipped,...added].sort(),null,0).replace(/,/g,',\n')+'\n');
console.log(`OK: ${now.length} ids, ${added.length} new${added.length&&!process.argv.includes('--add')?' (run with --add to record them)':''}`);
