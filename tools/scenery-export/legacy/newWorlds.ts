import type {Planet} from './destinations'

type NewWorld='meadow'|'glassjelly'|'paperboat'|'firefly'
export function isNewWorld(id:Planet):id is NewWorld{return id==='meadow'||id==='glassjelly'||id==='paperboat'||id==='firefly'}

// The same 600 × 370 paper-cut stage used by the other destinations.
export function drawNewWorld(c:CanvasRenderingContext2D,id:NewWorld,awake:boolean,time:number){
 const tau=Math.PI*2
 function sky(top:string,bottom:string){const g=c.createLinearGradient(0,0,0,300);g.addColorStop(0,top);g.addColorStop(1,bottom);c.fillStyle=g;c.fillRect(0,0,600,370)}
 function oval(x:number,y:number,rx:number,ry:number,color:string,angle=0){c.beginPath();c.ellipse(x,y,rx,ry,angle,0,tau);c.fillStyle=color;c.fill()}
 function shape(color:string,points:number[][]){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=color;c.fill()}
 function line(points:number[][],color:string,width=1){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.stroke()}
 function glow(x:number,y:number,r:number,color:string){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'#fff7dc00');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
 function hill(y:number,color:string,offset:number){c.beginPath();c.moveTo(0,370);c.lineTo(0,y);c.bezierCurveTo(120,y-40-offset,215,y+28,330,y-8);c.bezierCurveTo(440,y-43,515,y+offset,600,y-16);c.lineTo(600,370);c.closePath();c.fillStyle=color;c.fill()}
 c.save()
 switch(id){
 case 'meadow': {
  sky('#596986','#f0c2ad')
  glow(487,92,94,'#ffe2bb68');oval(487,92,30,30,'#ffe4c1')
  hill(207,'#9d9e9c',4);hill(228,'#7e9b8a',10);hill(255,'#6c927e',-3)
  // A wave of flowers bends as the breeze travels through the meadow.
  for(let i=0;i<64;i++){
   const x=300+i*5,y=238+i%5*4,h=14+i%4*3
   const gust=awake?Math.exp(-Math.pow((x-(285+time*50))/65,2))*13:0
   const bend=Math.sin(time*.8-x*.025)*(3+i%3)+gust
   line([[x,y+12],[x+bend*.5,y-h*.35],[x+bend,y-h]],'#c0d5a4',1)
   const color=['#ffe0c3','#f7aeb0','#ffe7a9','#f6d6da'][i%4],fx=x+bend,fy=y-h
   oval(fx-2,fy,2.7,2.4,color);oval(fx+2,fy,2.7,2.4,color);oval(fx,fy-2,2.5,2.7,color);oval(fx,fy,1,1,'#fff0b8')
  }
  for(let i=0;i<(awake?25:12);i++){
   const p=(time*(awake?.085:.035)+i/(awake?25:12))%1,x=310+p*310,y=145+(i*23)%95+Math.sin(time*.6+i)*9-p*10
   c.save();c.globalAlpha=Math.sin(p*Math.PI)*.8;oval(x,y,3,1.4,i%2?'#ffe2cc':'#f7b9be',time*.5+i);c.restore()
  }
  break
 }
 case 'glassjelly': {
  sky('#223454','#a89cbf')
  glow(435,115,145,'#93d7d833')
  for(let i=0;i<40;i++)oval((i*137)%600,(i*79)%170,1+i%2*.5,1,'#e1f8e8b0')
  for(let i=0;i<7;i++)oval(i*100,221+i%3*8,74,13,i%2?'#d6c9e1a0':'#bdd6dca0')
  const jelly=(x:number,y:number,r:number,index:number)=>{
   c.save();c.translate(x,y);c.rotate(Math.sin(time*.4+index)*.045)
   const pulse=.5+.5*Math.sin(time*.85-index*.8),signal=awake?Math.max(0,1-Math.abs(time-1.2-index*.55)/1.5):0
   glow(0,-r*.35,r*1.8,`rgba(178,255,242,${.12+pulse*.1+signal*.25})`)
   const g=c.createLinearGradient(0,-r,0,r*.2);g.addColorStop(0,'#e4fff4ba');g.addColorStop(.7,'#a6e9df94');g.addColorStop(1,'#dfd9f181')
   c.beginPath();c.moveTo(-r,0);c.bezierCurveTo(-r,-r*1.1,r,-r*1.1,r,0);c.quadraticCurveTo(r*.55,r*.2,0,r*.08);c.quadraticCurveTo(-r*.55,r*.2,-r,0);c.closePath();c.fillStyle=g;c.fill()
   c.strokeStyle='#e7fff1c9';c.lineWidth=1.1;c.stroke()
   for(let j=-2;j<=2;j++){
    c.beginPath();c.moveTo(j*r*.28,r*.08);c.bezierCurveTo(j*r*.3+Math.sin(time+index+j)*5,r*.4,j*r*.25-4,r*.65,j*r*.32+Math.sin(time*.7+j)*6,r*(.9+j%2*.12));c.strokeStyle='#d3f7e1b0';c.lineWidth=1;c.stroke()
   }
   oval(-r*.34,-r*.38,r*.28,r*.08,'#ffffff75',-.3)
   if(signal>0)oval(0,-r*.24,r*.18,r*.1,`rgba(255,255,224,${signal})`)
   c.restore()
  }
  const bodies=[[409,125,43],[520,95,29],[580,156,23],[330,91,22],[480,180,19]] as const
  bodies.forEach(([x,y,r],i)=>jelly(x+Math.sin(time*.28+i)*8,y+Math.sin(time*.65+i)*7,r,i))
  break
 }
 case 'paperboat': {
  sky('#3c5168','#d9b9a5')
  glow(499,88,80,'#ffddb848');oval(499,88,25,25,'#ffe7c8')
  hill(201,'#a29b9e',4)
  const river=c.createLinearGradient(0,192,0,370);river.addColorStop(0,'#7c9ba4');river.addColorStop(1,'#3f6172');c.fillStyle=river;c.fillRect(0,192,600,178)
  // The stone bridge belongs to the canal; boats can sail below its arch.
  c.beginPath();c.moveTo(390,210);c.lineTo(390,192);c.quadraticCurveTo(450,142,520,192);c.lineTo(520,210);c.strokeStyle='#bd9c93';c.lineWidth=9;c.stroke()
  line([[390,190],[520,190]],'#e4c4aa',2)
  for(let i=0;i<32;i++){const x=(i*83+time*(2+i%3))%630-15,y=205+(i*17)%88;line([[x,y],[x+9+i%4*4,y]],'#efdfc77a')}
  const boat=(x:number,y:number,s:number,featured:boolean)=>{
   c.save();c.translate(x,y);c.scale(s,s)
   shape('#f7e3ca',[[-18,-1],[18,-1],[11,8],[-11,8]])
   shape('#dcb9a9',[[-18,-1],[0,4],[18,-1],[11,8],[-11,8]])
   shape('#fff3d8',[[-11,-1],[0,-16],[12,-1]])
   line([[0,-16],[0,3],[12,-1]],'#c69e91',.9);line([[-18,-1],[0,4],[18,-1]],'#ae8987',.9)
   if(featured){oval(0,-5,1.5,1.5,'#c18379');for(let j=0;j<3;j++)line([[-12-j*4,11+j*3],[12+j*4,11+j*3]],'#fbe6c180',1)}
   c.restore()
  }
  for(let i=0;i<4;i++)boat(320+((i*78+time*(2+i%2*.6))%320),214+i%3*10+Math.sin(time*.7+i)*1.8,.55+i%2*.13,false)
  if(awake){const p=Math.min(1,time/24);boat(350+p*205,231-Math.sin(p*Math.PI)*10+Math.sin(time*.8)*1.5,1.05,true)}
  break
 }
 case 'firefly': {
  sky('#142a38','#608a7b')
  glow(456,151,135,'#b4dfa42b')
  hill(222,'#355d59',6);hill(253,'#234b49',-5)
  // Layers of trunks make a quiet opening through the trees.
  for(let i=0;i<7;i++){
   const x=314+i*52,h=72+i%3*27
   shape(i%2?'#284b49':'#305451',[[x-5,244],[x-3,244-h],[x+4,244-h],[x+7,244]])
   oval(x,244-h,24,20,i%2?'#345d55':'#40665b');oval(x+17,249-h,18,13,'#3a6257');oval(x-15,250-h,18,14,'#3f685a')
  }
  const firefly=(x:number,y:number,r:number,a:number)=>{glow(x,y,r*5,`rgba(229,255,164,${a*.35})`);oval(x,y,r,r,`rgba(248,255,199,${a})`)}
  for(let i=0;i<20;i++){
   const x=316+(i*47)%285+Math.sin(time*.45+i)*11,y=112+(i*37)%123+Math.cos(time*.55+i)*8
   const a=.28+.65*Math.sin(time*.8+i*1.7)**2;firefly(x,y,1.6+i%3*.35,a)
  }
  if(awake)for(let i=0;i<13;i++){
   // Gather slowly, then drift back out through the trees.
   const gather=Math.min(1,time/5),release=Math.min(1,Math.max(0,(time-11)/7)),blend=gather*(1-release)
   const ax=315+(i*53)%285+Math.sin(time*.5+i)*10,ay=108+(i*41)%130+Math.cos(time*.6+i)*8
   const bx=442+Math.cos(i*tau/13+time*.35)*(24+i%3*7),by=156+Math.sin(i*tau/13+time*.35)*(14+i%3*4)
   firefly(ax+(bx-ax)*blend,ay+(by-ay)*blend,2.4,.75+.25*Math.sin(time+i)**2)
  }
  break
 }
 }
 c.restore()
}
