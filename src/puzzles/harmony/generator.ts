import {Board,Difficulty,hamilton,rng,difficulties,shuffle} from '../common/types.js';
import {complexity} from '../common/quality.js';import {countHarmony} from './solver.js';
export function harmony(seed:number,difficulty:Difficulty):Board{const r=rng(seed),d=difficulties.indexOf(difficulty),size=[5,6,7,8][d],k=d===0?3+Math.floor(r()*2):4,candidates:Board[]=[];
 for(let a=0;a<6;a++){const p=hamilton(size,r),lens=Array(k).fill(3) as number[];for(let i=k*3;i<p.length;i++){const j=d===0&&r()<.7?lens.indexOf(Math.min(...lens)):Math.floor(r()*k);lens[j]++}let off=0;const solutions=shuffle(lens.map(l=>{const path=p.slice(off,off+l);off+=l;return r()<.5?path.reverse():path}),r);candidates.push({mode:'harmony',size,seed,difficulty,solutions,waypoints:[],pairs:solutions.map(p=>[p[0],p.at(-1)!])})}
 candidates.sort((a,b)=>(d===0?-1:1)*(complexity(b)-complexity(a)));let best=candidates[0],bestRank=-1;for(const b of candidates.slice(0,3)){const status=countHarmony(b,d<2?1400:700).status,rank=status==='unique'?2:status==='unknown'?1:0;if(rank>bestRank){best=b;bestRank=rank}if(rank===2)break}return best;
}
