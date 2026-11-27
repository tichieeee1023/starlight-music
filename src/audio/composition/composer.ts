import {Board,Paths,rng} from '../../puzzles/common/types.js';import {Instrument,Score,Track,instrumentNames} from '../types.js';
const instruments=Object.keys(instrumentNames) as Instrument[];
const combos:Instrument[][]=[['starlight','harp','celesta','starlight'],['piano','harp','celesta','vibraphone'],['musicBox','kalimba','harp','glass'],['handpan','flute','kalimba','vibraphone'],['piano','piano','piano','piano'],['celesta','musicBox','harp','glass'],['glockenspiel','harp','vibraphone','glass'],['flute','piano','musicBox','kalimba'],['starlight','starlight','starlight','starlight']];
const progressions=[[0,4,5,3,0,3,4,0],[0,2,3,4,5,3,4,0],[0,5,3,4,0,2,4,0],[0,3,0,4,5,3,4,0]];
export function compose(b:Board,paths:Paths,preferred:Instrument|'random'='random'):Score{
 const r=rng(b.seed^0x6ea7),minor=r()<.3,key=[48,50,53,55,57][Math.floor(r()*5)],scale=minor?[0,2,3,5,7,8,10]:[0,2,4,5,7,9,11],prog=progressions[Math.floor(r()*progressions.length)],tempo=72+Math.floor(r()*23),len=Math.max(...paths.map(p=>p.length)),bars=Math.max(2,Math.ceil(len/5)),total=bars*4,combo=combos[Math.floor(r()*combos.length)];
 const pitch=(d:number)=>key+scale[((d%7)+7)%7]+12*Math.floor(d/7);
 const rootAt=(beat:number)=>beat>=total-2?0:prog[Math.min(6,Math.floor(beat/Math.max(1,total-2)*7))];
 // Original prototype contour: C major pentatonic, rising and falling every 18 steps.
 const classicPitch=(j:number)=>{const k=j%18,d=k>9?18-k:k;return 60+[0,2,4,7,9][d%5]+12*Math.floor(d/5)};
 const tracks:Track[]=paths.map((path,i)=>{const inst=preferred!=='random'?preferred:b.mode==='melody'?instruments[Math.floor(r()*instruments.length)]:combo[i%combo.length];const base=i===0?10:i===1?7:i===2?3:0;let last=base;const notes=path.map((cell,j)=>{
 const raw=path.length<=1?0:j*(total-1)/(path.length-1),beat=Math.round(raw*4)/4,root=rootAt(beat),ch=[root,root+2,root+4].map(d=>d%7);const end=j===path.length-1;
 // Chord tones on the beat; passing tones in the melody only on offbeats.
 const passing=i===0&&!end&&j%4===1&&beat%1!==0;const target=i===0?base+Math.round(2.6*Math.sin(j*.64)+1.6*Math.sin(j*.19)):base+(j%4===2?2:0);let choices=Array.from({length:15},(_,k)=>base-6+k).filter(d=>d>=-4&&(passing||ch.includes((d+70)%7))&&(!end||((d+70)%7===[0,4,2,0][i%4])));if(!choices.length)choices=[base];choices.sort((a,z)=>(Math.abs(a-target)*.75+Math.abs(a-last)*1.15)-(Math.abs(z-target)*.75+Math.abs(z-last)*1.15));let degree=choices[r()<.78?0:Math.min(1,choices.length-1)];if(i===3&&j%2===0&&!end){degree=root;if(degree>4)degree-=7;}last=degree;
 const next=j+1<path.length?Math.round((j+1)*(total-1)/(path.length-1)*4)/4:total+.5;return {midi:b.mode==='melody'&&inst==='starlight'?classicPitch(j):pitch(degree),beat,duration:end?1.65:Math.max(.18,Math.min(1.45,(next-beat)*.91)),cell}});return {instrument:inst,notes}});return {tempo,key:b.mode==='melody'&&tracks[0]?.instrument==='starlight'?60:key,tracks}}
