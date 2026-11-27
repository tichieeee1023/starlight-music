import {Board,neighbors} from './types.js';
export type Uniqueness='unique'|'multiple'|'unknown';
export function turns(path:number[],n:number){let t=0;for(let i=2;i<path.length;i++)if(path[i]-path[i-1]!==path[i-1]-path[i-2])t++;return t}
const distance=(a:number,b:number,n:number)=>Math.abs(a%n-b%n)+Math.abs(Math.floor(a/n)-Math.floor(b/n));
// A deterministic structural proxy, not a claim about human solving time.
export function complexity(b:Board){const n=b.size;if(b.mode==='melody'){const p=b.solutions[0],g=b.waypoints.slice(1).map((c,i)=>p.indexOf(c)-p.indexOf(b.waypoints[i]));return Math.max(...g)*.5+g.reduce((sum,x)=>sum+x*x,0)/p.length+turns(p,n)/p.length*3}
return b.solutions.reduce((sum,p)=>sum+(p.length-1-distance(p[0],p.at(-1)!,n))*.8+turns(p,n)*.6,0)/b.solutions.length}
export function countMelody(b:Board,limit=2400):{status:Uniqueness,nodes:number}{const n=b.size,T=n*n,way=new Int16Array(T).fill(-1),used=new Uint8Array(T),adj=Array.from({length:T},(_,i)=>neighbors(i,n));b.waypoints.forEach((c,i)=>way[c]=i);const route=b.solutions[0],end=b.waypoints.at(-1)!;let count=0,nodes=0,cut=false;used[route[0]]=1;
 function go(c:number,len:number,w:number){if(count>=2||cut)return;if(++nodes>limit){cut=true;return}if(len===T){if(c===end&&w===b.waypoints.length)count++;return}const target=route[route.indexOf(c)+1];const opts=adj[c].filter(x=>!used[x]&&(way[x]<0||way[x]===w)&&(x!==end||len===T-1)).sort((a,z)=>Number(z===target)-Number(a===target));for(const x of opts){used[x]=1;let ok=true; // every unused cell must retain a possible neighbor; only final endpoint can be a dead end.
 if(len<T-1){for(let y=0;y<T;y++){if(used[y])continue;const degree=adj[y].filter(z=>!used[z]||z===x).length;if(degree<(y===end?1:2)){ok=false;break}}}
 if(ok)go(x,len+1,w+Number(way[x]>=0));used[x]=0;if(cut||count>=2)break}}
 go(route[0],1,1);return {status:count>=2?'multiple':!cut&&count===1?'unique':'unknown',nodes}}
