import React from 'react';
import {registerRoot,AbsoluteFill,Composition,Audio,staticFile,Sequence,useCurrentFrame,interpolate,spring} from 'remotion';
import data from '../episode.json';
const fps=30, frames=s=>Math.round(s.seconds*fps);
const ink='#211e30', cream='#fff2d4', yellow='#ffce56', skin='#ffc59d';
function Cafe({f}){
 return <>
 <rect width="540" height="960" fill="#c77654"/>
 <rect x="30" y="62" width="480" height="510" rx="38" fill="#44728a"/>
 <g clipPath="url(#window)">
 {Array.from({length:9},(_,i)=><g key={i} transform={'translate('+i*66+' '+(210+i*67%136)+')'} stroke="none">
 <rect width="68" height="340" fill={i%2?'#34516a':'#293d58'}/>
 {Array.from({length:18},(_,j)=><rect key={j} x={9+j%3*18} y={14+Math.floor(j/3)*27} width="9" height="15" fill={(i+j)%4?'#51768a':'#f9c975'}/>)}</g>)}
 {Array.from({length:70},(_,i)=>{let x=(i*103-f*2%500+500)%500+20,y=(i*73+f*8)%550;return <path key={i} d={'M'+x+' '+y+'l-6 19'} stroke="#bde9ed" opacity=".45" strokeWidth="2"/>})}
 </g>
 <path d="M115 62V570M440 62V570M32 341H508" strokeWidth="10"/>
 <rect x="7" y="548" width="526" height="24" rx="6" fill="#f3b57b"/>
 {[76,464].map(x=><g key={x} transform={'translate('+x+' 0)'}>
 <path d="M0 0V115"/><circle cy="148" r="20" fill={yellow}/>
 <path d="M-44 148Q-33 94 0 108Q33 94 44 148Z" fill="#e88349"/>
 <path d="M-34 154L-105 530H105L34 154Z" fill="#ffdb8a" opacity=".14" stroke="none"/></g>)}
 <path d="M0 650H540V960H0" fill="#754336"/>
 <rect y="638" width="540" height="50" fill="#de9361"/>
 <defs><clipPath id="window"><rect x="32" y="64" width="476" height="505" rx="36"/></clipPath></defs>
 </>
}
function Minh({f,mood,action}){
 const shock=mood==='shock',joy=mood==='joy',blink=f%71>=67;
 const bob=2*Math.sin(f/8), hand=action==='wave'?-128+10*Math.sin(f/4):action==='type'?-73+6*Math.sin(f/2):0;
 return <g transform={'translate(248 '+(485+bob)+')'} fill={skin} strokeWidth="6">
 <rect x="-90" y="39" width="180" height="154" rx="50" fill="#228780"/>
 <path d="M-38 55L0 90L38 55M-25 81V120M25 81V120" fill="none"/>
 {[-1,1].map(d=><g key={d} transform={'scale('+d+' 1) translate(72 91) rotate('+(d===1?hand:-54)+')'}>
 <rect x="-19" y="-18" width="40" height="84" rx="19" fill="#29988b"/>
 <g transform={'translate(0 48) rotate('+(action==='wave'&&d===1?22:-55)+')'}>
 <rect x="-17" y="-8" width="34" height="60" rx="16" fill="#29988b"/><circle cy="52" r="18"/></g></g>)}
 <g transform={'rotate('+(shock?-7:3*Math.sin(f/12))+')'}>
 <circle cx="-105" r="18"/><circle cx="105" r="18"/>
 <rect x="-103" y="-110" width="206" height="185" rx="79"/>
 <path d="M-102 -14Q-146 -89 -83 -113L-94 -137L-41 -129Q-13 -158 33 -125Q126 -121 104 -15L70 -68Q20 -42 -30 -61L-15 -81Q-84 -69 -102 -14" fill="#312835"/>
 <path d="M-74 -100Q-47 -118 -28 -111" stroke="#645061"/>
 {[-1,1].map(d=><g key={d} transform={'translate('+d*45+' 0)'}>
 <ellipse cy="25" rx="17" ry="7" fill="#ef8d78" stroke="none"/>
 <rect x="-39" y="-33" width="78" height="54" rx="19" fill="#fff9e8"/>
 {blink||joy?<path d="M-13 0Q0 -16 13 0" fill="none"/>:<ellipse cy="-5" rx={shock?5:8} ry={shock?6:12} fill={ink}/>}
 </g>)}
 <path d="M-6 -10H6"/>
 {shock?<ellipse cy="39" rx="13" ry="17" fill={ink}/>:<path d={joy?'M-23 32H23Q0 74 -23 32Z':'M-13 36Q0 46 13 36'} fill={joy?'#e46866':'none'}/>}
 </g></g>
}
function Scene({s}){
 const f=useCurrentFrame(),n=frames(s),z=interpolate(f,[0,n],[1,s.zoom]),p=spring({frame:f,fps,config:{damping:14}});
 const words=s.text.split(/\s+/), idx=s.starts?s.starts.filter(t=>t<=f/fps).length-1:Math.floor(f*words.length/n);
 return <AbsoluteFill style={{fontFamily:'Arial,sans-serif',background:ink}}>
 <svg viewBox="0 0 540 960" width="100%" height="100%" stroke={ink} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
 <g transform={'translate(260 490) scale('+z+') translate(-260 -490)'}>
 <Cafe f={f}/><Minh f={f} {...s}/>
 <path d="M164 551H397L376 661H182Z" fill="#9fa9be"/><path d="M161 661H399" strokeWidth="12"/>
 <text x="280" y="619" fontSize="32" textAnchor="middle" stroke="none" fill={ink} fontWeight="bold">&lt;/&gt;</text>
 <path d="M106 602q44 -5 20 29h-20" fill="none"/><rect x="55" y="590" width="58" height="66" rx="13" fill={yellow}/>
 {[0,1,2].map(i=><path key={i} d={'M'+(65+i*15)+' '+(579-(f+i*12)%36)+'q12 -9 0 -20t0 -20'} opacity={1-(f+i*12)%36/36} stroke={cream} fill="none" strokeWidth="3"/>)}
 </g>
 <g transform={'translate(260 229) scale('+p+')'} stroke="none" textAnchor="middle" fontWeight="900">
 <rect x="-210" y="-74" width="420" height="125" rx="24" fill={ink}/>
 <text y="-33" fontSize="18" fill={cream} letterSpacing="2">{s.label}</text>
 <text y="19" fontSize="34" fill={yellow}>{s.title}</text></g>
 <rect y="698" width="540" height="262" fill={ink}/>
 </svg>
 <div style={{position:'absolute',top:1430,left:66,width:860,textAlign:'center',fontWeight:900,fontSize:62,textWrap:'balance',lineHeight:1.32,color:'white'}}>
 {words.map((w,i)=><span key={i} style={{color:i===idx?yellow:'white'}}>{w} </span>)}</div>
 {s.audio&&<Audio src={staticFile(s.audio)}/>}
 {s.sfx&&<Audio src={staticFile(s.sfx)} volume={0.5}/>}
 </AbsoluteFill>
}
const duration=data.scenes.reduce((a,s)=>a+frames(s),0);
function Film(){let start=0;return <AbsoluteFill>
 {data.scenes.map(s=>{const from=start;start+=frames(s);return <Sequence key={s.id} from={from} durationInFrames={frames(s)}><Scene s={s}/></Sequence>})}
 {data.music&&<Audio src={staticFile(data.music)} loop volume={f=>((data.voice||data.scenes.some(s=>s.audio)) ? .09 : .25)*Math.min(1,(duration-f)/12)}/>}
 {data.voice&&<Audio src={staticFile(data.voice)}/>}</AbsoluteFill>}
registerRoot(()=> <Composition id="Episode" component={Film} width={1080} height={1920} fps={fps} durationInFrames={duration}/>);
