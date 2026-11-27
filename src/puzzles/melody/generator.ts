import {Board,Difficulty,hamilton,rng,shuffle,difficulties} from '../common/types.js';
import {complexity,countMelody} from '../common/quality.js';
export function melody(seed:number,difficulty:Difficulty):Board{
 const r=rng(seed),d=difficulties.indexOf(difficulty),size=[5,6,7,8][d],T=size*size;const candidates:Board[]=[];
 for(let a=0;a<5;a++){const p=hamilton(size,r),count=[12,10,11,12][d]+Math.floor(r()*3)-1;const idx:number[]=[];
 // Keep Easy accessible; modestly increase clue counts from Normal to Expert without revealing long stretches.
 if(d<=1){for(let j=1;j<count-1;j++){const lo=Math.max(1,(idx.at(-1)??0)+1,Math.floor((j-.45)*(T-1)/(count-1))),hi=Math.max(lo,Math.min(T-2,Math.floor((j+.45)*(T-1)/(count-1))));idx.push(lo+Math.floor(r()*(hi-lo+1)));}}else idx.push(...shuffle(Array.from({length:T-2},(_,i)=>i+1),r).slice(0,count-2));
 const w=[0,...new Set(idx),T-1].sort((a,b)=>a-b);candidates.push({mode:'melody',size,seed,difficulty,solutions:[p],waypoints:w.map(i=>p[i]),pairs:[]});}
 candidates.sort((a,b)=>(d===0?-1:1)*(complexity(b)-complexity(a)));let best=candidates[0],bestRank=-1;
 for(const b of candidates.slice(0,3)){const status=countMelody(b,d<2?1800:850).status,rank=status==='unique'?2:status==='unknown'?1:0;if(rank>bestRank){best=b;bestRank=rank}if(rank===2)break}return best;
}
