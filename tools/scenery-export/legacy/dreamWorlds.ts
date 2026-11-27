import type {Planet} from './destinations'

export const dreamWorldIds=['glasssea','starrain','auroralake','moongarden','dreamcoral'] as const
export type DreamWorld=(typeof dreamWorldIds)[number]
export function isDreamWorld(p:Planet):p is DreamWorld{
 return (dreamWorldIds as readonly string[]).includes(p)
}

// Five illustrated, animated worlds, painted in the same 600x370 paper-cut scene
// as the original voyage. All detail is generated locally: no image downloads.
export function drawDreamWorld(c:CanvasRenderingContext2D,id:DreamWorld,awake:boolean,t:number){
 const tau=Math.PI*2
 const oval=(x:number,y:number,rx:number,ry:number,fill:string,rotate=0)=>{
  c.beginPath();c.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),rotate,0,tau);c.fillStyle=fill;c.fill()
 }
 const path=(points:number[][],fill:string)=>{
  c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill()
 }
 const stroke=(points:number[][],color:string,width=1)=>{
  c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke()
 }
 const sky=(colors:string[])=>{
  const g=c.createLinearGradient(0,0,0,370);colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));c.fillStyle=g;c.fillRect(0,0,600,370)
 }
 const glow=(x:number,y:number,r:number,rgb:string,alpha:number)=>{
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,`rgba(${rgb},${alpha})`);g.addColorStop(1,`rgba(${rgb},0)`)
  c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
 }
 const spark=(x:number,y:number,r:number,color:string)=>path([[x,y-r],[x+r*.22,y-r*.2],[x+r,y],[x+r*.2,y+r*.2],[x,y+r],[x-r*.2,y+r*.2],[x-r,y],[x-r*.2,y-r*.2]],color)
 const stars=(n:number)=>{for(let i=0;i<n;i++){const x=(i*127+23)%598,y=(i*i*31+17)%175;oval(x,y,.65+i%3*.34,.7+i%2*.3,i%4?'#f9ebd7a0':'#e2faffba')}}
 const moon=(x:number,y:number,r:number,fill:string)=>{glow(x,y,r*3,'249,227,218',.26);oval(x,y,r,r,fill)}
 c.save()
 switch(id){
 case 'glasssea':{
  sky(['#30496f','#92b0bc','#ffdabb','#91bdbc'])
  stars(45);moon(476,91,28,'#fff2d9')
  // The skyline is a staggered series of glass panes, not ordinary hills.
  path([[0,233],[91,207],[163,220],[232,197],[312,214],[382,187],[452,209],[513,183],[600,203],[600,370],[0,370]],'#7eabb1')
  const sea=c.createLinearGradient(0,192,0,370);sea.addColorStop(0,'#c1e5dc');sea.addColorStop(.46,'#83bdc5');sea.addColorStop(1,'#466e91');c.fillStyle=sea;c.fillRect(0,222,600,148)
  for(let j=0;j<3;j++){
   const y=236+j*44
   const colors=[['#e2f6e5a8','#82c9dc8c'],['#b9e4d5bb','#91aecbb4'],['#8fc6d5a0','#e1d2e6a8']][j]
   for(let i=0;i<10;i++){
    const x=285+i*39+(j%2)*23
    const sway=Math.sin(t*.35+i+j)*2
    path([[x-33,y+10+sway],[x+10,y-11+sway],[x+46,y+6+sway],[x+8,y+27+sway]],colors[i%2])
    stroke([[x-33,y+10+sway],[x+10,y-11+sway],[x+46,y+6+sway]],'#f6ffff76',.9)
   }
  }
  // The rising glass arches refract moving bands of pearlescent light.
  for(let i=0;i<5;i++){
   const x=337+i*56,y=211-i%2*13,h=30+i%3*19
   path([[x-9,y+11],[x-4,y-h],[x+11,y-h-13],[x+21,y+5]],i%2?'#d8d1ee9e':'#dafff1b6')
   path([[x-4,y-h],[x+11,y-h-13],[x+6,y+1]],'#ffffff4c')
   stroke([[x-9,y+11],[x-4,y-h],[x+11,y-h-13],[x+21,y+5]],'#eeffffa8',1.25)
  }
  for(let i=0;i<20;i++){
   const x=304+(i*47)%294,y=199+(i*29)%145,twinkle=.25+.68*Math.sin(t*.8+i*2.4)**2
   if(i%4===0)spark(x+Math.sin(t*.2+i)*5,y,2.2+i%3,`rgba(255,255,240,${twinkle})`)
   else oval(x,y,.8+(i%3)*.4,.8,'#f8ffffb0')
  }
  // Slow breathing reflections of the moon.
  for(let i=0;i<9;i++){
   const y=234+i*10,dx=Math.sin(t*.48+i*.7)*7,w=13+i%4*7
   stroke([[476-w+dx,y],[476+w+dx,y]],`rgba(255,244,225,${.39-i*.025})`,1.1)
  }
  break
 }
 case 'starrain':{
  sky(['#373b68','#817ea6','#f4b7a8','#f3d5b3']);stars(60)
  moon(466,83,24,'#fff1d2')
  path([[0,224],[90,202],[176,218],[275,190],[355,205],[430,181],[520,203],[600,176],[600,370],[0,370]],'#736f99')
  path([[0,252],[81,234],[180,240],[290,221],[367,250],[446,231],[520,246],[600,222],[600,370],[0,370]],'#66698d')
  // A stream of shining raindrops crosses a quiet planet rather than heavy weather.
  for(let i=0;i<54;i++){
   const x=285+(i*37)%308
   const y=37+(i*79+t*(awake?39:29+i%4*7))%275
   const a=.28+.5*Math.sin(i*2.1+t*.4)**2
   if(i%4===0){spark(x,y,2.2+i%3,`rgba(255,243,193,${a})`);glow(x,y,10,'255,221,176',a*.3)}
   else stroke([[x,y-10],[x-3,y]],`rgba(255,235,206,${a})`,1.15)
  }
  // The stardrops land on a cluster of translucent bell-shaped ponds.
  for(let i=0;i<5;i++){
   const x=316+i*66,y=268+i%2*15
   oval(x,y,39,10,i%2?'#e4b5bbaa':'#d0b5d9aa')
   oval(x,y-3,32,6,'#ffebd78c')
   const p=(t*.24+i/5)%1
   c.beginPath();c.ellipse(x,y,5+p*30,1+p*9,0,0,tau);c.strokeStyle=`rgba(255,244,218,${.65*(1-p)})`;c.lineWidth=.95;c.stroke()
  }
  // A little telescope makes this star shower distinct from the rain weather overlay.
  stroke([[519,229],[546,186]],'#e7ccbc',5)
  path([[520,190],[540,166],[565,178],[545,203]],'#d9c6ce')
  path([[516,190],[540,166],[546,170],[525,195]],'#fff2de')
  stroke([[526,228],[511,249]],'#e0c2b7',3);stroke([[526,228],[540,248]],'#e0c2b7',3)
  for(let i=0;i<12;i++){const x=329+i*23,y=212+i%4*8;spark(x,y,1.8+i%3,'#fff2c7ab')}
  break
 }
 case 'auroralake':{
  sky(['#182e53','#556f8a','#a5a0ad','#d5c4bb']);stars(53)
  moon(494,78,18,'#eaf7e6')
  const ribbons=[['#8de6c35c',.1],['#b9a9eb59',.6],['#9bdfde52',1.4],['#e0bbef37',2.1]] as const
  for(let j=0;j<ribbons.length;j++){
   const [color,offset]=ribbons[j]
   c.beginPath()
   for(let x=0;x<=600;x+=12){const y=29+j*18+Math.sin(x*.016+t*.34+offset)*19+Math.sin(x*.039-t*.2)*7;if(x===0)c.moveTo(x,y);else c.lineTo(x,y)}
   for(let x=600;x>=0;x-=12){const y=84+j*18+Math.sin(x*.016+t*.34+offset)*19+Math.sin(x*.039-t*.2)*7;c.lineTo(x,y)}
   c.closePath();c.fillStyle=color;c.fill()
  }
  path([[0,234],[65,215],[138,227],[216,205],[295,224],[380,190],[480,214],[560,182],[600,193],[600,370],[0,370]],'#456c7c')
  const lake=c.createLinearGradient(0,220,0,370);lake.addColorStop(0,'#80b6ae');lake.addColorStop(.4,'#4f9195');lake.addColorStop(1,'#2e5a78');c.fillStyle=lake;c.fillRect(0,239,600,131)
  // Reflections dance in the lake, mirroring the ribbons overhead.
  for(let i=0;i<32;i++){
   const x=300+(i*71)%298,y=248+(i*41)%116
   const width=6+i%5*3,shift=Math.sin(t*.52+i)*4
   stroke([[x-width+shift,y],[x+width+shift,y]],i%3?'#a6ddd68c':'#d5c1e59c',.8+i%2*.6)
  }
  // Birch trees frame a quiet pool without blocking the horizon.
  for(let i=0;i<6;i++){
   const x=304+i*57,y=229+i%3*7,h=30+i%3*14
   stroke([[x,y+8],[x-3,y-h]],'#8e9992',2.8)
   for(let j=0;j<3;j++){
    const branchY=y-h+j*8
    stroke([[x-3,branchY+7],[x-(j%2?15:-10),branchY-3]],'#869a93',1.2)
   }
   for(let j=0;j<4;j++)oval(x-13+j*6,y-h-1+j%2*6,7,10,i%2?'#9bc0ab8c':'#a0b6c78c',j*.2)
  }
  for(let i=0;i<10;i++){const x=340+i*25,y=259+i%4*13;glow(x,y,6,'227,255,229',.25+.16*Math.sin(t+i)**2)}
  break
 }
 case 'moongarden':{
  sky(['#3d3f70','#9084ad','#e1bec5','#ebd5c3']);stars(40)
  // The floating moon fragments create a distinct terraced observatory.
  glow(475,107,145,'246,225,211',.31)
  const shards=[[402,83,24],[498,62,36],[566,111,19]] as const
  for(const [x,y,r] of shards){
   c.save();c.translate(x,y+Math.sin(t*.4+x)*2)
   oval(0,0,r,r,'#e8d8e4')
   oval(r*.45,-r*.25,r*.82,r*.86,'#686388')
   stroke([[-r*.65,-r*.62],[-r*.95,-r*.22],[-r*.82,r*.33]],'#fff7e3',1.5)
   c.restore()
  }
  path([[0,249],[103,227],[210,248],[310,221],[394,227],[481,203],[600,219],[600,370],[0,370]],'#988bac')
  path([[0,281],[180,245],[312,257],[400,236],[512,241],[600,222],[600,370],[0,370]],'#747997')
  // Crescent stones planted in a ring; each one catches moonlight on its edge.
  for(let i=0;i<7;i++){
   const x=322+i*41,y=247+i%2*13,h=19+i%3*8
   path([[x-12,y+5],[x-7,y-h],[x+3,y-h-8],[x+14,y+4]],i%2?'#c1abc8':'#dfc5cb')
   stroke([[x-12,y+5],[x-7,y-h],[x+3,y-h-8]],'#f8e9e0',1.1)
   oval(x+4,y-h+5,4,8,'#988ab9')
  }
  // Moon lilies unfold only when the three friends approach.
  for(let i=0;i<22;i++){
   const x=306+(i*47)%291,y=270+(i*19)%58
   const sway=Math.sin(t*.9+i*.5)*2
   stroke([[x,y+5],[x+sway,y-9]],'#8ba9a2',1.3)
   const bloom=awake?1:.85
   for(let k=0;k<5;k++){
    const a=k*tau/5+t*.08
    oval(x+sway+Math.cos(a)*3,y-11+Math.sin(a)*3,3.5*bloom,2.5*bloom,i%3?'#f1deefb9':'#fce7c9d9',a)
   }
   oval(x+sway,y-11,1.4,1.4,'#ffeec2')
  }
  for(let i=0;i<11;i++){
   const p=(t*.04+i/11)%1,x=303+p*305,y=194+(i*37)%75+Math.sin(t*.6+i)*7
   spark(x,y,2.4,`rgba(255,236,232,${Math.sin(p*Math.PI)*.8})`)
  }
  break
 }
 case 'dreamcoral':{
  sky(['#25385e','#687b9f','#b99eae','#ead1c5']);stars(48)
  glow(458,103,146,'235,183,214',.3);moon(517,89,17,'#f7e0d9')
  // Floating coral reefs, held in an ocean of open sky.
  for(let j=0;j<4;j++){
   const x=322+j*78,y=250-(j%2)*44+Math.sin(t*.34+j)*6
   oval(x,y,61-j%2*8,14,'#b7b7c9')
   path([[x-49,y-2],[x-35,y+17],[x-3,y+25],[x+29,y+15],[x+52,y]],'#7c869f')
   oval(x,y-5,50,12,'#dfbec9')
   // Branching coral is different from ordinary flowers or trees.
   for(let i=0;i<4;i++){
    const bx=x-34+i*21,by=y-9,h=23+(i%3)*8
    const color=['#f4b3b8','#a8d9ce','#e7c5e8','#f4d3a8'][i]
    stroke([[bx,by],[bx-3,by-h]],color,4+i%2)
    stroke([[bx-3,by-h*.4],[bx-15,by-h*.72]],color,2.4)
    stroke([[bx-3,by-h*.6],[bx+9,by-h*.85]],color,2.6)
    for(const [dx,dy] of [[-3,-h],[-15,-h*.72],[9,-h*.85]]){
     oval(bx+dx,by+dy,3.4,4.5,'#ffe3d7')
     glow(bx+dx,by+dy,9,'255,229,217',.14)
    }
   }
  }
  for(let i=0;i<22;i++){
   const progress=(i/22+t*.03)%1
   const x=305+(i*51)%290+Math.sin(t*.32+i)*12
   const y=305-progress*225
   c.save();c.globalAlpha=.25+.65*Math.sin(progress*Math.PI);oval(x,y,2.2+i%4,3.3+i%3,i%2?'#c5ffe4':'#fce5fa');c.strokeStyle='#fff7f0aa';c.lineWidth=.65;c.stroke();c.restore()
  }
  // Far-off floating pearls mark the depth of the aerial reef.
  for(let i=0;i<10;i++){
   const x=329+(i*43)%264,y=45+(i*59)%130
   glow(x,y,8,'211,240,241',.18);oval(x,y,1.6+i%2*.5,1.6,'#effffc9c')
  }
  break
 }
 }
 c.restore()
}
