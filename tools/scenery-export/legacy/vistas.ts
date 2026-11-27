import {atlas,isRareWorld,type Planet} from './destinations'
import {drawNewWorld,isNewWorld} from './newWorlds'
import {drawRareWorld} from './rareWorlds'
import {drawDreamWorld,isDreamWorld} from './dreamWorlds'
import {drawWonderWorld,isWonderWorld} from './wonderWorlds'

// A distinct landmark and an after-action illustration for each port.
export function vista(c:CanvasRenderingContext2D,id:Planet,awake:boolean,time=0){
 if(isNewWorld(id)){drawNewWorld(c,id,awake,time);return}
 if(isDreamWorld(id)){drawDreamWorld(c,id,awake,time);return}
 if(isWonderWorld(id)){drawWonderWorld(c,id,awake,time);return}
 if(isRareWorld(id)){drawRareWorld(c,id,awake,time);return}
 const wave=Math.sin(time),slow=Math.sin(time*.55)
 const w=atlas[id],ink=w.dusk,light=w.light
 const shape=(color:string,pts:number[][])=>{c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=color;c.fill()}
 const oval=(x:number,y:number,rx:number,ry:number,color:string,a=0)=>{c.beginPath();c.ellipse(x,y,rx,ry,a,0,Math.PI*2);c.fillStyle=color;c.fill()}
 const bar=(x:number,y:number,u:number,v:number,color:string)=>{c.fillStyle=color;c.fillRect(x,y,u,v)}
 const stroke=(pts:number[][],color:string,n=1)=>{c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=color;c.lineWidth=n;c.stroke()}
 const water=(y:number)=>{bar(0,y,600,370-y,'#638798');for(let i=0;i<33;i++)bar(i*73%600,y+5+i*13%108,8+i%29,1,light+'72')}
 const sky=c.createLinearGradient(0,0,0,340);sky.addColorStop(0,ink);sky.addColorStop(.75,w.horizon);sky.addColorStop(1,light);c.fillStyle=sky;c.fillRect(0,0,600,370)
 for(let i=0;i<74;i++)oval(i*113%599,(i*i*13)%191,.75+i%2*.4,.8,light)
 for(let i=0;i<2;i++){
 const pts=[[0,370]];for(let x=0;x<=625;x+=25)pts.push([x,207+28*i+20*Math.sin(x/80+id.length)+13*Math.cos(x/49+i)])
 pts.push([625,370]);shape(i?ink+'b0':ink+'65',pts)
 }
 switch(id){
 case 'mirror':
 water(202);oval(410,117,33,33,light);oval(410,250,31,11,light+'af')
 if(awake)for(let i=0;i<4;i++){c.beginPath();c.ellipse(410,249,34+((12*i+time*9)%48),6+((4*i+time*3)%16),0,0,Math.PI*2);c.strokeStyle=light;c.stroke()}break
 case 'windmill':
 {
 // Soft light, turning sails and the field all share the same breeze.
 const sun=c.createRadialGradient(422,166,5,422,166,130)
 sun.addColorStop(0,'#ffddaf72');sun.addColorStop(1,'#ffccaa00');c.fillStyle=sun;c.fillRect(285,25,275,275)
 shape('#a97463',[[397,252],[409,157],[434,157],[450,252]])
 shape('#865f62',[[433,158],[450,252],[434,249],[426,159]])
 shape(ink,[[399,159],[422,132],[446,159]])
 shape('#ecd0ae',[[416,202],[416,194],[422,190],[428,194],[428,202]])
 shape('#67596a',[[417,202],[417,195],[422,192],[427,195],[427,202]])
 shape('#6d5964',[[416,250],[416,224],[422,218],[428,224],[428,250]])
 c.save();c.translate(421,166)
 const gust=awake?Math.min(1,time/3):0
 c.rotate(.26+time*(.11+gust*.25))
 for(let i=0;i<4;i++){
   shape('#f9e3bd',[[0,0],[5,-56],[16,-63],[12,-20]])
   stroke([[3,-11],[14,-57]],'#c69580',1.2)
   stroke([[4,-25],[13,-27]],'#c69580',.8);stroke([[5,-39],[15,-42]],'#c69580',.8)
   c.rotate(Math.PI/2)
 }
 oval(0,0,4,4,'#88695f');c.restore()
 for(let i=0;i<64;i++){
   const x=320+i*5,y=242+i%5*3,h=14+i%4*3
   const bend=Math.sin(time*.8+x*.028)*(3+i%3)+(awake?Math.sin(time*1.2+x*.02)*3:0)
   stroke([[x,y+12],[x+bend*.45,y-h*.35],[x+bend,y-h]],i%3?'#ddbd82':'#f3d5a0',1.1)
   oval(x+bend,y-h,1.7,4.5,i%2?'#f0c88d':'#f9dfaa',bend*.035)
 }
 if(awake){
   for(let i=0;i<9;i++){
     const phase=(time*.09+i/9)%1,x=335+phase*255,y=195+i%3*15-Math.sin(phase*Math.PI)*18
     oval(x,y,2.2,1,'#ffe4adbb',-.5)
   }
 }
 break
 }
 case 'jelly':
 water(173);for(let i=0;i<(awake?10:4);i++){let x=28+i*97%558,y=185+i*31%86+Math.sin(time*.7+i)*7;oval(x,y,18,9,awake?'#b9fbea':'#80c2c4');for(let j=-1;j<=1;j++)stroke([[x+8*j,y],[x+6*j+2,y+11],[x+8*j-4+4*Math.sin(time+i),y+22]],light+'ba',1.5)}break
 case 'library':
 for(let row=0;row<3;row++){const y=163+row*29;bar(340,y+1,187,5,'#664f56');for(let i=0;i<18;i++)bar(343+i*10,y-11-i%5,6,11+i%5,[ink,'#aa7881','#ab9b89','#758995'][i%4])}
 if(awake){shape(light,[[384,226],[414,219],[435,225],[460,217],[476,228],[435,239]]);oval(439+slow*12,220+wave*7,3,8,'#a89058',.72)}break
 case 'rain':
 for(let i=0;i<15;i++){let x=32+i*43,y=193+i*13%67;stroke([[x,y+44],[x+5,y]],'#597e72',2);oval(x-3,y,15,4,'#81a79a',-.35);oval(x+9,y-6,2.8,4,light)}
 for(let i=0;i<40;i++)stroke([[i*53%600,(i*67+time*75)%195],[i*53%600-2,(i*67+time*75)%195+9]],'#d9f2ee77')
 if(awake){shape('#f4d2ae',[[405,225],[435,225],[431,243],[411,243]]);oval(420,225,15,4,'#92c8c3');oval(420,164+(time*45)%60,2,3,light)}break
 case 'crystal':
 for(let i=0;i<14;i++){let x=18+i*45,y=226+i%4*6,h=30+i*29%100;shape(i%2?'#a29dc9':'#7b9cb6',[[x-10,y],[x-7,y-h+12],[x+1,y-h],[x+12,y-h+14],[x+17,y]]);shape(light+'98',[[x+1,y-h],[x+7,y],[x+17,y],[x+12,y-h+14]])}
 if(awake)for(let i=0;i<7;i++)stroke([[419,180],[578,102+i*9+wave*(i+1)]],['#f7c3bc','#f7d1aa','#eee5ac','#c6e6bb','#acf1dc','#c0d5f3','#e3c9f3'][i],3);break
 case 'lantern':
 {
 const river=c.createLinearGradient(0,207,0,370)
 river.addColorStop(0,'#697d8e');river.addColorStop(.45,'#566d80');river.addColorStop(1,'#344a65');c.fillStyle=river;c.fillRect(0,207,600,163)
 // Broken reflections glide across the current.
 for(let i=0;i<45;i++){
   const x=(i*97+time*(2+i%3))%630-15,y=213+i*19%91
   bar(x,y,8+i%5*4,1,i%3?'#d4b9ad55':'#ffe0ae70')
 }
 const lantern=(x:number,y:number,scale:number,brightness:number)=>{
   c.save();c.translate(x,y);c.scale(scale,scale)
   const glow=c.createRadialGradient(0,-10,1,0,-10,30)
   glow.addColorStop(0,`rgba(255,218,151,${.45*brightness})`);glow.addColorStop(1,'#ffd8a000')
   c.fillStyle=glow;c.fillRect(-30,-40,60,60)
   shape('#705565',[[-15,0],[15,0],[9,6],[-9,6]])
   shape('#fae0b0',[[-10,-3],[-7,-17],[7,-17],[10,-3]])
   shape('#f6bb83',[[-7,-17],[0,-21],[7,-17],[0,-14]])
   stroke([[-7,-17],[0,-14],[7,-17]],'#b98776',.8)
   stroke([[0,-14],[0,-3]],'#d49c7f',.8)
   oval(0,-10,2.3,4,'#fff0bd')
   for(let j=0;j<4;j++)bar(-5-j*1.5+Math.sin(time*1.6+j)*2,10+j*4,10+j*3,1,'#ffdda28c')
   c.restore()
 }
 for(let i=0;i<5;i++){
   const x=315+((i*64+time*(2.1+i%2*.5))%310),y=216+i%3*9+Math.sin(time*.6+i)*1.5
   lantern(x,y,.62+i%3*.1,.65)
 }
 if(awake){
   // The released lantern leaves the landing and joins the lights already on the river.
   const drift=Math.min(1,time/24),x=365+drift*200,y=228-Math.sin(drift*Math.PI)*7+Math.sin(time*.9)*1.4
   for(let i=0;i<3;i++){
     c.beginPath();c.ellipse(x,y+8,12+((time*4+i*8)%24),2+((time*4+i*8)%24)*.17,0,0,Math.PI*2)
     c.strokeStyle='#ffe0ad55';c.lineWidth=.8;c.stroke()
   }
   lantern(x,y,1.1,.95)
 }
 break
 }
 case 'snow':
 for(let i=0;i<110;i++)oval((i*37+slow*5+600)%600,(i*67+time*(8+i%8))%267,1.2+i%3,1.4+i%3,'#fff9ebcc')
 shape('#e8edf1',[[0,222],[145,204],[298,233],[497,202],[600,211],[600,370],[0,370]])
 bar(426,191,7,40,'#896e63');bar(406,166,47,30,'#aa5b60');oval(429,167,24,6,'#e7e9e5');bar(413,176,31,3,ink)
 if(awake){const points=[[450,242],[459,226],[467,243],[447,233],[470,231],[450,242]],count=Math.min(points.length,1+Math.floor(time*1.5));if(count>1)stroke(points.slice(0,count),'#9aa8b4',2);for(let i=0;i<3;i++)oval(476+i*7,245-i*2,2,2,ink)}break
 case 'whale':
 for(let i=0;i<7;i++)oval(i*100,213+i%3*8,70,13,'#f2dbe4bb')
 c.save();c.translate(slow*9,wave*5);oval(420,137,56,23,'#c3cedf',-.12);shape('#cad5e3',[[461,139],[485,awake?104+wave*13:125],[486,122],[508,awake?103+wave*13:120],[493,142],[461,150]])
 oval(389,135,2,2,ink);if(awake)for(let i=0;i<5;i++)oval(462+i*10,163+i%3*10,5,3,light);c.restore();break
 case 'tea':
 for(let i=0;i<4;i++){c.beginPath();c.moveTo(0,222+i*19);c.bezierCurveTo(170,149+i*20,330,288+i*9,600,169+i*20);c.strokeStyle=i%2?'#88a28c':'#728f77';c.lineWidth=12;c.stroke()}
 oval(440,228,24,6,light);shape('#d6bc9d',[[420,219],[457,219],[450,231],[427,231]]);oval(438,219,18,4,'#8f795e');if(awake)for(let j=0;j<3;j++)stroke([[431+j*6,214],[428+j*6+wave*5,201],[435+j*6,190],[432+j*6+slow*8,180]],'#fff2dbaf',2);break
 case 'shells':
 water(185);shape('#e3bb9e',[[0,246],[210,221],[431,233],[600,212],[600,370],[0,370]])
 for(let i=0;i<9;i++){let x=36+i*63,y=240+i%3*8;oval(x,y,11,6,'#e5ad9e');for(let j=-2;j<3;j++)stroke([[x,y+4],[x+j*4,y-4]],light)}
 if(awake)for(let i=0;i<3;i++){c.beginPath();c.arc(414,224,13+(i*8+time*7)%24,-1.6,.1);c.strokeStyle=light;c.lineWidth=2;c.stroke()}break
 case 'bridge':
 water(202);for(let i=0;i<10;i++)oval(120+i*43,252-i*5,17-i*.6,5,'#a7ada3')
 for(let i=0;i<(awake?2:7);i++)oval(40+i*88+slow*(awake?38:16),195+i%3*11,90,12,'#e4ece1a8');break
 case 'bloom':
 shape('#c1dfd257',[[344,237],[344,169],[421,124],[492,169],[492,237]])
 stroke([[344,237],[344,169],[421,124],[492,169],[492,237],[344,237]],light,2)
 for(let i=0;i<5;i++){let x=357+i*29;stroke([[x,235],[x,170]],light+'8a');stroke([[x,233],[x,209]],'#769578',2);oval(x,205,awake?4+6*Math.min(1,time/2)+slow:3.5,6,awake?'#ffd2cc':'#aba6a2')}
 break
 case 'dunes':
 oval(367,83,24,24,light);oval(468,117,13,13,'#f3c5be')
 for(let i=0;i<4;i++){const pts=[[0,370]];for(let x=0;x<=620;x+=20)pts.push([x,190+i*25+20*Math.sin(x/80+i)]);pts.push([620,370]);shape(['#cfaa99','#c29486','#b58880','#a37a75'][i],pts)}
 if(awake)for(let i=0;i<Math.min(7,1+Math.floor(time*2));i++){const x=321+i*24,y=263-i*4;oval(x,y,4,2.7,ink+'9a');oval(x+3,y-3,1,1,ink)}break
 case 'music':
 stroke([[302,112],[376,125],[459,105],[543,113]],'#6e746f',6)
 for(let i=0;i<7;i++){const x=325+i*32,y=116,h=25+i*13%47,dx=awake?Math.sin(time*2-i*.6)*10:slow*1.7;stroke([[x,y],[x+dx,y+h]],light);shape('#b4dbd6',[[x+dx-4,y+h],[x+dx+4,y+h],[x+dx+7,y+h+21],[x+dx-7,y+h+21]])}
 break
 }
}
