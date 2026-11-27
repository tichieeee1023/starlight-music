export const styles=['A+ · 달빛의 성소','B+ · 별자리 지도','AB · 천체 금세공'] as const;
export const moods=[['새벽 전의 밤','#292c50','#c8b6ee'],['깊은 밤','#162947','#e8d3a6'],['청록빛 밤','#123c40','#c8e6cc'],['오로라 밤','#37305a','#b8eadc'],['달빛 호수','#344858','#d3e6ee'],['장밋빛 노을','#513446','#f0bda9'],['수정 동굴','#22365c','#afd8ff'],['눈 내리는 밤','#344052','#e3e7ff'],['소원등 나루','#48342c','#ffce8b'],['별비의 밤','#25264a','#e0c5f7']] as const;
export let styleIndex=2, moodIndex=0;
export function setDesign(style:number,mood:number){styleIndex=Math.min(2,Math.max(0,style|0));moodIndex=Math.min(9,Math.max(0,mood|0));const root=document.documentElement;root.dataset.design=String(styleIndex);root.style.setProperty('--chapter-tint',moods[moodIndex][1]);root.style.setProperty('--chapter-light',moods[moodIndex][2]);}
export const digitFonts = [
 {name:'Outfit', family:'"Outfit", "Lato", sans-serif'},
 {name:'Jost', family:'"Jost", "Century Gothic", "DejaVu Sans", sans-serif'},
 {name:'Marcellus', family:'"Marcellus", "Noto Serif", Georgia, serif'},
] as const;
export let digitFontIndex=2;
export function setDigitFont(index:number){digitFontIndex=Math.max(0,Math.min(digitFonts.length-1,index|0));const f=digitFonts[digitFontIndex];if(document.fonts)void document.fonts.load(`400 24px "${f.name}"`,'0123456789').catch(()=>{});}
const TAU=Math.PI*2;
function star(c:CanvasRenderingContext2D,x:number,y:number,r:number,points=4,inner=.22){c.beginPath();for(let k=0;k<points*2;k++){const a=-Math.PI/2+k*Math.PI/points,rr=k%2?r*inner:r;const xx=x+Math.cos(a)*rr,yy=y+Math.sin(a)*rr;k?c.lineTo(xx,yy):c.moveTo(xx,yy)}c.closePath()}
function diamond(c:CanvasRenderingContext2D,x:number,y:number,r:number){c.beginPath();c.moveTo(x,y-r);c.lineTo(x+r*.72,y);c.lineTo(x,y+r);c.lineTo(x-r*.72,y);c.closePath()}
export function backdrop(c:CanvasRenderingContext2D,w:number,s:number,n:number,pad:number,done:boolean){
 const tint=moods[moodIndex][1],light=moods[moodIndex][2],m=styleIndex;
 c.save();const g=c.createLinearGradient(0,0,0,w);g.addColorStop(0,tint+(done?'36':'7d'));g.addColorStop(1,'#07131f'+(done?'35':'96'));c.fillStyle=g;c.beginPath();c.roundRect(5,5,w-10,w-10,17);c.fill();
 c.strokeStyle=m===2?'#ead8b466':'#e0e7f128';c.lineWidth=.8;c.stroke();
 for(let i=0;i<n*n;i++){const x=pad+(i%n+.5)*s,y=pad+(Math.floor(i/n)+.5)*s;if(m===0){c.fillStyle='#e8f2ff09';c.beginPath();c.roundRect(x-s*.455,y-s*.455,s*.91,s*.91,Math.min(6,s*.11));c.fill()}else{c.fillStyle=light+'67';c.beginPath();c.arc(x,y,Math.max(1,s*.019),0,TAU);c.fill()}}
 if(m!==0){c.strokeStyle=light+'19';c.lineWidth=.65;c.beginPath();for(let i=0;i<n;i++){const p=pad+(i+.5)*s;c.moveTo(p,pad+s*.5);c.lineTo(p,w-pad-s*.5);c.moveTo(pad+s*.5,p);c.lineTo(w-pad-s*.5,p)}c.stroke()}
 if(m===2){for(const [x,y,sx,sy] of [[10,10,1,1],[w-10,10,-1,1],[10,w-10,1,-1],[w-10,w-10,-1,-1]]){c.save();c.translate(x,y);c.scale(sx,sy);c.strokeStyle='#e9d3a798';c.lineWidth=.75;const r=Math.min(18,s*.30);c.beginPath();c.moveTo(0,r);c.quadraticCurveTo(0,0,r,0);c.moveTo(3,r*.70);c.quadraticCurveTo(r*.24,r*.24,r*.70,3);c.stroke();c.restore()}}
 c.restore();
}
function softStar(c:CanvasRenderingContext2D,x:number,y:number,r:number){c.beginPath();c.moveTo(x,y-r);c.quadraticCurveTo(x+r*.19,y-r*.19,x+r,y);c.quadraticCurveTo(x+r*.19,y+r*.19,x,y+r);c.quadraticCurveTo(x-r*.19,y+r*.19,x-r,y);c.quadraticCurveTo(x-r*.19,y-r*.19,x,y-r);c.closePath()}
export function endpoint(c:CanvasRenderingContext2D,x:number,y:number,s:number,col:string,i:number,label:string,melody:boolean,on:boolean,selected:boolean,effects:boolean,time:number){
 const r=s*.17*1.03; c.save();const light=melody?'#f5e5bc':col;
 if(effects){const g=c.createRadialGradient(x,y,0,x,y,s*.30);g.addColorStop(0,light+(on?'50':'2a'));g.addColorStop(1,light+'00');c.fillStyle=g;c.fillRect(x-s*.30,y-s*.30,s*.60,s*.60)}
 if(selected){c.strokeStyle=light+'b0';c.lineWidth=1;c.beginPath();c.arc(x,y,s*.26,0,TAU);c.stroke()}
 c.fillStyle=light;c.strokeStyle=light;c.lineWidth=Math.max(.85,s*.017);c.shadowColor=light;c.shadowBlur=effects?(on?6:3):0;
 if(melody){
   if(on){c.fillStyle='#f4e3b916';c.beginPath();c.arc(x,y,s*.22,0,TAU);c.fill();c.fillStyle=light}
   const px=Math.max(10,Math.min(24,s*(label.length>1?.25:.29)));
   c.font=`400 ${px}px ${digitFonts[2].family}`;
   c.textAlign='center';c.textBaseline='alphabetic';c.shadowBlur=0;
   const m=c.measureText(label), offset=(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2;
   c.fillText(label,x,y+(Number.isFinite(offset)?offset:px*.32));
   if(selected){softStar(c,x,y-s*.225,s*.027);c.fill()}
 }
 else switch(i%7){
 case 0:softStar(c,x,y,r*1.16);c.fill();break;
 case 1:diamond(c,x,y,r*1.06);c.stroke();c.beginPath();c.moveTo(x,y-r*1.06);c.lineTo(x+r*.22,y);c.lineTo(x,y+r*1.06);c.lineTo(x-r*.22,y);c.closePath();c.fillStyle=light+'72';c.fill();break;
 case 2:c.beginPath();c.moveTo(x+r*.25,y-r*.9);c.bezierCurveTo(x-r*1.02,y-r*.94,x-r*1.1,y+r*.77,x+r*.15,y+r*.9);c.quadraticCurveTo(x+r*.65,y+r*.84,x+r*.87,y+r*.30);c.bezierCurveTo(x-r*.12,y+r*.62,x-r*.34,y-r*.35,x+r*.25,y-r*.9);c.closePath();c.fill();break;
 case 3:for(let j=0;j<5;j++){c.save();c.translate(x,y);c.rotate(j*TAU/5);c.beginPath();c.ellipse(0,-r*.45,r*.21,r*.48,0,0,TAU);c.stroke();c.restore()}c.beginPath();c.arc(x,y,r*.16,0,TAU);c.fill();break;
 case 4:c.beginPath();c.arc(x,y,r*.46,0,TAU);c.stroke();for(let j=0;j<8;j++){const a=j*TAU/8;c.beginPath();c.moveTo(x+Math.cos(a)*r*.63,y+Math.sin(a)*r*.63);c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);c.stroke()}break;
 case 5:c.beginPath();c.arc(x,y,r*.44,0,TAU);c.fill();c.beginPath();c.ellipse(x,y,r*1.1,r*.32,-.6,0,TAU);c.stroke();break;
 default:star(c,x,y,r*.95,6,.53);c.stroke();break;
 }c.restore();
}
