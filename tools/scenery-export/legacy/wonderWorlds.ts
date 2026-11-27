import type {Planet} from './destinations'

/** Five original 600×370 animated paper-cut landscapes. No downloaded assets. */
export const wonderWorldIds=['glassdesert','pearlwave','inverseforest','singinglake','papermoon'] as const
export type WonderWorld=(typeof wonderWorldIds)[number]
export const isWonderWorld=(id:Planet):id is WonderWorld=>(wonderWorldIds as readonly string[]).includes(id)

export function drawWonderWorld(c:CanvasRenderingContext2D,id:WonderWorld,awake:boolean,t:number){
 const TAU=Math.PI*2
 const ellipse=(x:number,y:number,rx:number,ry:number,color:string,angle=0)=>{
  c.beginPath();c.ellipse(x,y,Math.max(.05,rx),Math.max(.05,ry),angle,0,TAU);c.fillStyle=color;c.fill()
 }
 const shape=(pts:number[][],color:string)=>{
  c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=color;c.fill()
 }
 const line=(pts:number[][],color:string,width=1)=>{
  c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=color;c.lineWidth=width;c.lineJoin='round';c.lineCap='round';c.stroke()
 }
 const sky=(...colors:string[])=>{
  const g=c.createLinearGradient(0,0,0,370);colors.forEach((k,i)=>g.addColorStop(i/(colors.length-1),k));c.fillStyle=g;c.fillRect(0,0,600,370)
 }
 const glow=(x:number,y:number,r:number,rgb:string,opacity:number)=>{
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,`rgba(${rgb},${opacity})`);g.addColorStop(1,`rgba(${rgb},0)`)
  c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
 }
 const star=(x:number,y:number,r:number,color:string)=>shape([[x,y-r],[x+r*.24,y-r*.2],[x+r,y],[x+r*.24,y+r*.2],[x,y+r],[x-r*.24,y+r*.2],[x-r,y],[x-r*.24,y-r*.2]],color)
 const stars=(count:number)=>{for(let i=0;i<count;i++){
  const x=(i*137+27)%600,y=(i*47+i*i*19+13)%169,r=.55+i%3*.26
  ellipse(x,y,r,r,i%4?'#fff0d7a4':'#f3f9ffd6')
 }}
 const moon=(x:number,y:number,r:number,color:string)=>{glow(x,y,r*3,'242,225,230',.28);ellipse(x,y,r,r,color)}
 c.save()
 switch(id){
 case 'glassdesert':{
  sky('#3c4c79','#9b94b5','#e1bdba','#e4cba6');stars(43);moon(507,83,23,'#f9ece5')
  glow(410,177,190,'250,224,209',.17)
  // Translucent dune layers have crisp cut-glass facets instead of sand grains.
  shape([[0,254],[85,234],[172,249],[260,221],[347,244],[448,209],[536,232],[600,214],[600,370],[0,370]],'#b7a8ba')
  shape([[0,290],[116,261],[220,274],[342,246],[442,259],[540,232],[600,241],[600,370],[0,370]],'#c5b3af')
  shape([[0,324],[150,287],[280,293],[405,269],[525,283],[600,255],[600,370],[0,370]],'#e0c3b0')
  for(let i=0;i<16;i++){
   const x=300+i*21,y=267+Math.sin(i*1.8)*11
   shape([[x-24,y+9],[x+4,y-9],[x+26,y+10]],i%2?'#eee1d399':'#d5d9e2a8')
   line([[x-24,y+9],[x+4,y-9],[x+26,y+10]],'#fff7e88d',.7)
  }
  // Tall coloured glass spires catch a moving rainbow on their polished edges.
  for(let i=0;i<6;i++){
   const x=335+i*45,y=241+i%2*12,h=51+i%3*23
   shape([[x-11,y+6],[x-7,y-h+11],[x+3,y-h],[x+16,y-h+18],[x+18,y+6]],i%2?'#afd8d8aa':'#d4c5e1ab')
   shape([[x+3,y-h],[x+16,y-h+18],[x+18,y+6],[x+4,y+5]],'#f5eeff69')
   line([[x-11,y+6],[x-7,y-h+11],[x+3,y-h],[x+16,y-h+18]],'#f9fff0c9',1.1)
   line([[x+3,y-h],[x+4,y+5]],'#fff9d5a6',.8)
   glow(x+7,y-h+13,11,'232,254,244',.18)
  }
  for(let i=0;i<26;i++){
   const phase=(t*.036+i/26)%1,x=300+phase*300,y=209+(i*31)%132+Math.sin(t*.4+i)*3
   const op=.24+.55*Math.sin(phase*Math.PI)**2
   if(i%4===0)star(x,y,2.3+i%3,`rgba(255,252,232,${op})`)
   else line([[x-6,y+2],[x+7,y-1]],`rgba(248,244,231,${op})`,.8)
  }
  if(awake){for(let i=0;i<3;i++){
   const q=(t*.075+i/3)%1,x=328+q*250
   glow(x,180+Math.sin(q*TAU)*14,35,'237,247,250',.22*Math.sin(q*Math.PI))
  }}
  break
 }
 case 'pearlwave':{
  sky('#6c819f','#d4b4c3','#f2d4cb','#fae7d6');stars(28);moon(485,80,18,'#fff9ee')
  glow(420,129,187,'251,236,230',.29)
  shape([[0,220],[89,203],[191,222],[292,197],[398,223],[489,201],[600,214],[600,370],[0,370]],'#c8b8cb')
  const sea=c.createLinearGradient(0,215,0,370)
  sea.addColorStop(0,'#ffefe4');sea.addColorStop(.48,'#dccbce');sea.addColorStop(1,'#a7bed1')
  c.fillStyle=sea;c.fillRect(0,224,600,146)
  // Opalescent waves curl softly toward the shore.
  for(let j=0;j<5;j++){
   const y=238+j*29,shift=Math.sin(t*.32+j)*7
   c.beginPath();c.moveTo(250,y)
   for(let x=250;x<=635;x+=6)c.lineTo(x,y+Math.sin(x*.032+j*.8+t*.45)*(4+j%2*2))
   c.strokeStyle=['#fffaf3d9','#edc8ddaa','#c1dfe2a8','#fff9e5bf','#d3bbdc9c'][j];c.lineWidth=4-j*.28;c.stroke()
   line([[306+shift,y+4],[368+shift,y+3],[427+shift,y+7]],'#fffefd96',1)
  }
  // Pearl islets float like little sugar-shells, with glinting rim arcs.
  for(let i=0;i<7;i++){
   const x=300+i*43,y=251+i%3*24+Math.sin(t*.45+i)*2.2,r=11+i%3*4
   glow(x,y-8,r*2.4,'255,246,245',.15)
   ellipse(x,y,r*1.7,r*.45,'#9faec17d')
   ellipse(x,y-5,r,r*.73,i%2?'#f6e2e5':'#fff1de')
   ellipse(x-3,y-9,r*.36,r*.2,'#ffffffb8',-.35)
   c.beginPath();c.arc(x,y-5,r,-2.9,-.35);c.strokeStyle='#fffdf2';c.lineWidth=1;c.stroke()
  }
  for(let i=0;i<21;i++){
   const q=(i/21+t*.021)%1,x=300+(i*49)%291+Math.sin(t*.31+i)*5,y=310-q*150
   c.save();c.globalAlpha=.32+.55*Math.sin(q*Math.PI)
   ellipse(x,y,2+i%4*.6,2+i%3*.6,'#fffdf4')
   ellipse(x-1,y-1,.8,.8,'#ffffff')
   c.restore()
  }
  if(awake){for(let i=0;i<4;i++){const x=330+i*65,phase=(t*.3+i*.7)%TAU
    glow(x,251+i%2*30,11+Math.sin(phase)*2,'255,255,255',.24)
  }}
  break
 }
 case 'inverseforest':{
  sky('#203e55','#628f9b','#c1b3b7','#d6c7b3');stars(37)
  glow(489,94,121,'196,246,222',.22)
  // The empty ground is below: the entire forest hangs from gravityless islands.
  const islands=[[320,72,100],[470,37,115],[590,104,88]] as const
  for(const [cx,cy,width] of islands){
   const bob=Math.sin(t*.35+cx*.03)*3
   shape([[cx-width*.6,cy+bob],[cx-width*.36,cy-14+bob],[cx+width*.3,cy-14+bob],[cx+width*.55,cy+bob],[cx+width*.28,cy+19+bob],[cx-width*.38,cy+14+bob]],'#7f9898')
   ellipse(cx,cy-13+bob,width*.47,10,'#9db6a9')
   // Trunks and tapering fronds grow down, each at a different length.
   for(let i=0;i<5;i++){
    const bx=cx-width*.39+i*width*.19,by=cy+12+bob,L=58+(i*23+cx)%59
    line([[bx,by],[bx+Math.sin(t*.45+i)*3,by+L]],'#567a78',2.8+i%2)
    for(let j=0;j<5;j++){
     const y=by+16+j*(L-12)/5,sway=Math.sin(t*.65+i*1.2+j)*3
     line([[bx,y],[bx-11+sway,y+11]],'#729d8f',1.6)
     line([[bx,y+3],[bx+10+sway,y+15]],'#87b7a3',1.4)
     ellipse(bx-9+sway,y+12,4.8,2.9,j%2?'#a6cbb9':'#76a99a',-.6)
     ellipse(bx+9+sway,y+14,4.8,2.8,'#acc5bf',.5)
    }
   }
   for(let k=0;k<7;k++)ellipse(cx-38+k*13,cy-14+bob,7,5,k%2?'#c9c8bd':'#b7d8b5')
  }
  // Gravity lifts droplets up through the trees; light changes depth behind them.
  for(let i=0;i<33;i++){
   const q=(i/33+t*.025)%1,x=294+(i*43)%311+Math.sin(t*.4+i)*8,y=348-q*269
   const alpha=Math.sin(q*Math.PI)*.8
   glow(x,y,7,'214,255,237',alpha*.22)
   ellipse(x,y,1.1+i%3*.46,1.5+i%2*.6,`rgba(228,255,235,${alpha})`)
  }
  shape([[0,335],[110,316],[212,330],[294,316],[367,327],[480,320],[600,342],[600,370],[0,370]],'#6c8b94')
  if(awake)for(let i=0;i<8;i++)star(360+i*29,126+(i*43)%91,1.8,'#e9ffefb5')
  break
 }
 case 'singinglake':{
  sky('#1b3154','#3b5b85','#798ba9','#b0b4c3');stars(60);moon(486,78,23,'#f5eef1')
  glow(455,94,145,'181,224,251',.20)
  shape([[0,224],[103,199],[213,221],[298,194],[384,212],[479,188],[600,210],[600,370],[0,370]],'#516c8d')
  const water=c.createLinearGradient(0,218,0,370)
  water.addColorStop(0,'#738fb3');water.addColorStop(.44,'#416c8a');water.addColorStop(1,'#243f69')
  c.fillStyle=water;c.fillRect(0,237,600,133)
  // Five soft ring instruments. Radiating notes are visible, not flashing.
  const sources=[[334,285],[393,267],[451,310],[514,272],[557,331]] as const
  for(let j=0;j<sources.length;j++){
   const [x,y]=sources[j]
   glow(x,y,32,'182,224,249',.12)
   for(let i=0;i<3;i++){
    const progress=(t*(awake?.12:.085)+i/3+j*.18)%1
    c.beginPath();c.ellipse(x,y,4+progress*35,1.5+progress*12,0,0,TAU)
    c.strokeStyle=`rgba(${j%2?'218,199,255':'176,234,242'},${.62*(1-progress)})`
    c.lineWidth=1.4-i*.15;c.stroke()
   }
   ellipse(x,y,2,1.1,'#ffe8d1')
  }
  // A tiny silver set of wind chimes marks a world that sings.
  line([[462,172],[552,172]],'#d9d3e4',2)
  for(let i=0;i<6;i++){
   const x=470+i*15,len=17+i%3*9,tilt=Math.sin(t*.42+i)*2
   line([[x,172],[x+tilt,185+len]],'#d0ddf1',1)
   ellipse(x+tilt,187+len,3.1,7,'#d9bce0')
   ellipse(x+tilt-1,183+len,1.3,3,'#f7e9f2')
  }
  // Tiny musical notes float out of the water as light points.
  for(let i=0;i<13;i++){
   const q=(i/13+t*.024)%1,x=325+i*20+Math.sin(t*.45+i)*6,y=254-q*115
   const a=.56*Math.sin(q*Math.PI)
   ellipse(x,y,1.1+i%3*.3,1.1,`rgba(234,236,255,${a})`)
  }
  break
 }
 case 'papermoon':{
  sky('#364666','#9ca4b7','#dfc7bf','#ecdecb');stars(37)
  glow(474,110,150,'255,239,213',.23)
  // Layered folded mountains have seams, not ordinary rounded hills.
  shape([[0,249],[93,218],[181,249],[266,205],[362,239],[448,190],[537,231],[600,207],[600,370],[0,370]],'#b4adbe')
  shape([[0,280],[112,246],[214,267],[303,222],[401,259],[509,226],[600,252],[600,370],[0,370]],'#dad0c8')
  shape([[0,311],[114,270],[229,302],[320,256],[430,297],[536,261],[600,274],[600,370],[0,370]],'#b0b3bd')
  line([[266,205],[303,222],[320,256]],'#fff5e6b3',1.4)
  line([[448,190],[509,226],[536,261]],'#f0e6dfb5',1.2)
  // Origami crescent moons tilt and bob like folded paper boats.
  const crescents=[[362,100,29],[476,66,42],[567,123,20]] as const
  for(let i=0;i<crescents.length;i++){
   const [x,y,r]=crescents[i],bob=Math.sin(t*.32+i*1.7)*2.5
   c.save();c.translate(x,y+bob);c.rotate(Math.sin(t*.12+i)*.07)
   ellipse(0,0,r,r,'#fff0d5')
   ellipse(r*.46,-r*.2,r*.81,r*.85,'#9199b1')
   shape([[-r*.78,-r*.5],[-r*.48,-r*.3],[r*.08,-r*.6],[-r*.23,-r*.14]],'#fffaf0b7')
   line([[-r*.78,-r*.5],[-r*.48,-r*.3],[r*.08,-r*.6]],'#dbc9c9',.8)
   line([[-r*.48,-r*.3],[-r*.32,r*.62]],'#f9ffffac',.8)
   c.restore()
  }
  // Folded paper flowers open and close very slowly across the foreground.
  for(let i=0;i<17;i++){
   const x=300+(i*43)%302,y=278+(i*19)%54,bend=Math.sin(t*.35+i*.9)*2
   line([[x,y+13],[x+bend,y-6]],'#78999b',1.4)
   c.save();c.translate(x+bend,y-7);c.rotate(Math.sin(t*.29+i)*.12)
   shape([[-6,1],[0,-15],[0,1]],i%2?'#f9e6d7':'#e1e1ee')
   shape([[0,1],[0,-15],[6,1]],i%2?'#e7d0dc':'#f0dedb')
   line([[0,-15],[0,1]],'#d9bccb',.6)
   ellipse(0,1,1.3,1.3,'#f9e9b4');c.restore()
  }
  for(let i=0;i<14;i++){
   const q=(i/14+t*.018)%1,x=328+(i*31)%267,y=208-q*133
   star(x,y,1.8,`rgba(255,246,231,${.25+.5*Math.sin(q*Math.PI)})`)
  }
  if(awake)glow(469,130,95,'255,249,235',.12)
  break
 }
 }
 c.restore()
}
