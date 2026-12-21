import fs from 'node:fs';
import assert from 'node:assert/strict';
const d=JSON.parse(fs.readFileSync('episode.json','utf8')),ids=new Set();
function file(f){if(f!=null)assert(typeof f==='string'&&/^[\w.-]+\.(mp3|wav|m4a)$/i.test(f)&&fs.statSync('public/'+f).size>44,'Missing or invalid audio '+f)}
file(d.voice);file(d.music);
assert(d.scenes?.length>0);
let frames=0;
for(const s of d.scenes){
 assert(/^[a-zA-Z0-9_-]+$/.test(s.id)&&typeof s.id==='string'&&!ids.has(s.id),'id');ids.add(s.id);
 assert(Number.isFinite(s.seconds)&&s.seconds>=.5&&s.seconds<=60,s.id+' seconds');
 frames+=Math.round(s.seconds*30);
 for(const [k,n] of Object.entries({title:21,label:24,text:42}))assert(typeof s[k]==='string'&&s[k].trim()&&s[k]===s[k].trim()&&s[k].length<=n,s.id+' '+k);
 assert(['hope','shock','joy'].includes(s.mood)&&['type','wave','freeze'].includes(s.action),s.id+' pose');
 assert(Number.isFinite(s.zoom)&&s.zoom>=1&&s.zoom<=1.35,s.id+' zoom');
 file(s.sfx);file(s.audio);assert(!(s.audio&&d.voice),'Choose one narration source');
 if(s.starts!=null)assert(Array.isArray(s.starts)&&s.starts.length===s.text.split(/\s+/).length&&s.starts.every((t,i)=>Number.isFinite(t)&&t>=0&&t<s.seconds&&(!i||t>s.starts[i-1])),s.id+' starts');
 if(!s.starts)console.warn(s.id+' • estimated subtitles');
 if(!(s.audio||d.voice))console.warn(s.id+' • no voice');
}
console.log('OK',frames,'frames',frames/30,'s');
