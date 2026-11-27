import {Board,Paths,neighbors} from '../common/types.js';
import {Uniqueness} from '../common/quality.js';
function search(b:Board,input:Paths,limit:number,maxSolutions:number){const n=b.size,T=n*n,k=b.pairs.length,adj=Array.from({length:T},(_,i)=>neighbors(i,n)),occ=new Int16Array(T).fill(-1),p=input.map((v,i)=>v.length?[...v]:[b.pairs[i][0]]),end=p.map((v,i)=>b.pairs[i].find(c=>c!==v[0])!);let nodes=0,timeout=false,count=0,first:Paths|undefined;
 for(let i=0;i<k;i++){for(const c of [...p[i],end[i]]){if(occ[c]>=0&&occ[c]!==i)return {count:0,timeout:false,nodes,first};occ[c]=i}}
 const seen=new Uint8Array(T);function reachable(i:number){const a=p[i].at(-1)!;if(a===end[i])return true;seen.fill(0);seen[a]=1;const queue=[a];for(let j=0;j<queue.length;j++){for(const c of adj[queue[j]]){if(c===end[i])return true;if(occ[c]<0&&!seen[c]){seen[c]=1;queue.push(c)}}}return false}
 function go(){if(count>=maxSolutions||timeout)return;if(++nodes>limit){timeout=true;return}let i=-1,opts:number[]=[];const tips=new Set<number>();for(let j=0;j<k;j++){if(p[j].at(-1)===end[j])continue;tips.add(p[j].at(-1)!);tips.add(end[j]);const a=adj[p[j].at(-1)!].filter(c=>occ[c]<0||c===end[j]);if(!a.length||!reachable(j))return;if(i<0||a.length<opts.length){i=j;opts=a}}
 if(i<0){if(p.flat().length===T){count++;if(!first)first=p.map(v=>[...v])}return}
 // Unfilled interior cells require two neighbors still available to a future path.
 for(let c=0;c<T;c++)if(occ[c]<0&&adj[c].filter(x=>occ[x]<0||tips.has(x)).length<2)return;
 const canonical=b.solutions[i],cur=p[i].at(-1)!,ix=canonical.indexOf(cur),target=p[i][0]===canonical[0]?canonical[ix+1]:canonical[ix-1];opts.sort((a,b)=>Number(b===target)-Number(a===target));for(const c of opts){const old=occ[c];occ[c]=i;p[i].push(c);go();p[i].pop();occ[c]=old;if(timeout||count>=maxSolutions)break}}
 go();return {count,timeout,nodes,first};}
// A bounded search returns unknown, not impossible.
export function solveHarmony(b:Board,input:Paths,limit=45000):{status:'solved'|'impossible'|'unknown';paths?:Paths}{const r=search(b,input,limit,1);return r.first?{status:'solved',paths:r.first}:{status:r.timeout?'unknown':'impossible'}}
export function countHarmony(b:Board,limit=2000):{status:Uniqueness,nodes:number}{const r=search(b,b.pairs.map(()=>[]),limit,2);return {status:r.count>=2?'multiple':!r.timeout&&r.count===1?'unique':'unknown',nodes:r.nodes}}
