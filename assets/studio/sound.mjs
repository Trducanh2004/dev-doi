import fs from 'node:fs';
const R=24000, tone=(t,h)=>Math.sin(2*Math.PI*h*t);
function wave(name,len,fn){
 const n=R*len,b=Buffer.alloc(44+2*n);
 b.write('RIFF');b.writeUInt32LE(b.length-8,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);
 [1,1].forEach((x,i)=>b.writeUInt16LE(x,20+i*2));b.writeUInt32LE(R,24);b.writeUInt32LE(R*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*2,40);
 for(let i=0;i<n;i++)b.writeInt16LE(Math.round(22000*fn(i/R)*Math.min(1,(n-i)/480)),44+i*2);
 fs.writeFileSync('public/'+name+'.wav',b)
}
wave('theme',9,t=>{let q=t%0.375,k=Math.floor(t/.375);return (.7*tone(q,[330,392,494,587,440,330,294,392,262,330,392,523,494,392,330,0,220,0,294,0,247,0,165,0][k])+.3*tone(q,[110,98,131,98,110,82][Math.floor(k/4)]))*Math.exp(-8*q)*Math.min(1,q*130)})
wave('ping',1,t=>t<.12?tone(t,750)*Math.exp(-15*t):tone(t-.12,1125)*Math.exp(-6*(t-.12)))
wave('keys',1,t=>.55*tone(t,900+30*t)*tone(t,173)*Math.exp(-80*(t%.14)))
wave('drop',1,t=>tone(t,340-165*t)*Math.exp(-3*t))
