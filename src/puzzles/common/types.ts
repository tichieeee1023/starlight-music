export type Mode='melody'|'harmony'; export type Difficulty='easy'|'normal'|'hard'|'expert';
export type Rule='silence'|'resonance'|'bridge'|'wormhole'|'echo';
export type Board={rule?:Rule;id?:string;blocked?:number[];resonance?:number[][];bridges?:number[];portals?:number[][];echo?:{axis:'vertical'|'horizontal';tracks:number[]};verificationNodes?:number;mode:Mode;size:number;seed:number;difficulty:Difficulty;solutions:number[][];waypoints:number[];pairs:number[][]};
export type Paths=number[][];
export const difficulties:Difficulty[]=['easy','normal','hard','expert'];
export const difficultyLabels={easy:'Easy',normal:'Normal',hard:'Hard',expert:'Expert'};
export const neighbors=(c:number,n:number)=>[...(c>=n?[c-n]:[]),...(c%n<n-1?[c+1]:[]),...(c<n*(n-1)?[c+n]:[]),...(c%n?[c-1]:[])];
export function rng(seed:number){return ()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export function shuffle<T>(a:T[],r:()=>number){for(let i=a.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
export function hamilton(n:number,r:()=>number){let p=Array.from({length:n*n},(_,i)=>Math.floor(i/n)*n+(Math.floor(i/n)%2?n-1-i%n:i%n));for(let i=0;i<n*n*22;i++){if(r()<.5)p.reverse();const options=neighbors(p[0],n).filter(x=>x!==p[1]);if(!options.length)continue;const j=p.indexOf(options[Math.floor(r()*options.length)]);if(j>1)p=[...p.slice(0,j).reverse(),...p.slice(j)]}return p}
