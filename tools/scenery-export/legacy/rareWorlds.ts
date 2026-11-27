import type {RarePlanet} from './destinations'

// Whimsical scenery uses the same 600 × 370 artboard as the other stars.
export function drawRareWorld(c:CanvasRenderingContext2D,id:RarePlanet,awake:boolean,time:number){
 const tau=Math.PI*2
 function sky(top:string,bottom:string){const g=c.createLinearGradient(0,0,0,320);g.addColorStop(0,top);g.addColorStop(1,bottom);c.fillStyle=g;c.fillRect(0,0,600,370)}
 function oval(x:number,y:number,rx:number,ry:number,color:string,angle=0){c.beginPath();c.ellipse(x,y,rx,ry,angle,0,tau);c.fillStyle=color;c.fill()}
 function shape(color:string,points:number[][]){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=color;c.fill()}
 function line(points:number[][],color:string,width=1){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.stroke()}
 function glow(x:number,y:number,r:number,color:string){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'#fff4d000');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
 function hill(y:number,color:string,offset:number){c.beginPath();c.moveTo(0,370);c.lineTo(0,y);c.bezierCurveTo(120,y-32-offset,225,y+24,340,y-7);c.bezierCurveTo(450,y-40,515,y+offset,600,y-16);c.lineTo(600,370);c.closePath();c.fillStyle=color;c.fill()}
 function stars(){for(let i=0;i<44;i++)oval((i*137)%600,(i*79)%176,1+i%3*.25,1,'#fff1c5a0')}
 function sparkle(x:number,y:number,r:number,color:string){shape(color,[[x,y-r],[x+r*.18,y-r*.18],[x+r,y],[x+r*.18,y+r*.18],[x,y+r],[x-r*.18,y+r*.18],[x-r,y],[x-r*.18,y-r*.18]])}
 c.save()
 switch(id){
 case 'cheese': {
  sky('#51476f','#e7b68b');stars();glow(320,83,170,'#cbb6ec2b')
  const x=457,y=100+Math.sin(time*.45)*3
  glow(x,y,125,'#ffe2a184')
  c.save();c.translate(x,y);c.rotate(-.23);c.beginPath();c.ellipse(0,0,100,34,0,0,tau);c.strokeStyle='#fff0c077';c.lineWidth=2;c.stroke();c.restore()
  oval(x+5,y+5,60,60,'#cba173');oval(x,y,60,60,'#f5d68f')
  const moon=c.createRadialGradient(x-22,y-30,3,x,y,75);moon.addColorStop(0,'#fff6ccaa');moon.addColorStop(.7,'#ffda8c12');moon.addColorStop(1,'#ae7f5b44');c.fillStyle=moon;c.beginPath();c.arc(x,y,60,0,tau);c.fill()
  oval(x-17,y-22,11,8,'#d4aa70',-.25);oval(x+23,y-3,8,11,'#dbb578',.4);oval(x-13,y+24,9,6,'#dcb67b',.2);oval(x+17,y-34,4,5,'#dfbb7f')
  oval(x-20,y-25,7,4,'#fbe6ac80',-.25);oval(x+20,y-6,4,7,'#fbe6ac80',.4)
  hill(222,'#c7a383',6);hill(247,'#e4bf82',-5);hill(278,'#dcb078',8)
  for(let i=0;i<13;i++){const hx=322+i*24,hy=226+i%4*8;oval(hx,hy,3+i%3*2,1.5+i%2,'#b58f7170')}
  // Small crumbs circle the moon like a tiny edible ring.
  for(let i=0;i<12;i++){const a=time*.12+i*tau/12,px=x+Math.cos(a)*98,py=y+Math.sin(a)*28-Math.cos(a)*22;oval(px,py,2+i%2,1.5,'#fff0bbd9',a);if(i%4===0){c.save();c.translate(px,py);c.rotate(a);shape('#f7d892',[[-7,3],[1,-6],[8,3]]);oval(1,0,1.4,1.2,'#d2a26b');c.restore()}}
  for(let i=0;i<7;i++){const px=320+i*43,py=151+i%3*13;const a=.25+.55*Math.sin(time*.8+i)**2;sparkle(px,py,3+i%2,`rgba(255,244,202,${a})`)}
  if(awake){
   oval(448,229,44,8,'#f2dfc0');oval(448,227,38,5,'#fff0d5')
   for(let i=0;i<3;i++){
    const rise=Math.min(1,Math.max(0,(time-i*.45)/1.6)),bx=423+i*23,by=225-(1-rise)*17
    c.save();c.globalAlpha=rise;shape('#f7d78d',[[bx-9,by],[bx+5,by-11],[bx+11,by],[bx+7,by+4],[bx-8,by+4]])
    oval(bx+2,by-3,2,1.5,'#ce9f64');oval(bx-3,by+1,1.3,1,'#ce9f64');c.restore()
   }
  }
  break
 }
 case 'lollipop': {
  sky('#76527f','#f3b2b5');stars();glow(465,102,145,'#ffe3c254');glow(330,110,120,'#e4b9f43d')
  for(let i=0;i<5;i++){const x=335+i*58,y=88+i%3*13;oval(x,y,42,12,i%2?'#f8d2e333':'#ffe4d532',-.1)}
  hill(222,'#df9caf',8);hill(251,'#be82a2',-6);hill(279,'#a97498',5)
  c.beginPath();c.moveTo(300,245);c.bezierCurveTo(385,218,460,265,600,229);c.strokeStyle='#f7c3bd80';c.lineWidth=8;c.stroke()
  const colors=[['#f8b1b6','#fff0d6'],['#d0b4e0','#fff1d7'],['#f5cb94','#fff5d8'],['#a9d3c3','#fff2d8']]
  for(let i=0;i<6;i++){
   const x=325+i*55,y=158+(i%3)*15,r=20+i%3*4,tilt=Math.sin(time*.6+i)*.06
   c.save();c.translate(x,y);c.rotate(tilt);line([[0,r-3],[0,91]],'#f8e4ce',4)
   glow(0,0,r*1.65,'#fff0c930');oval(0,0,r,r,colors[i%4][0]);c.strokeStyle='#fff2d1bf';c.lineWidth=2;c.beginPath();c.arc(0,0,r-1,0,tau);c.stroke()
   c.save();c.rotate(time*(awake?.5:.12)+i);c.beginPath();for(let k=0;k<=55;k++){const a=k*.28,rad=k/55*(r-4);if(k===0)c.moveTo(0,0);else c.lineTo(Math.cos(a)*rad,Math.sin(a)*rad)}c.strokeStyle=colors[i%4][1];c.lineWidth=3;c.stroke();c.restore();oval(-r*.3,-r*.35,4,2,'#fff9e5a0',-.4);c.restore()
  }
  for(let i=0;i<(awake?26:10);i++){
   const p=(time*(awake?.11:.04)+i/(awake?26:10))%1,x=310+p*310,y=125+(i*29)%105+Math.sin(p*8+i)*12
   c.save();c.globalAlpha=Math.sin(p*Math.PI)*.85;oval(x,y,3,1.4,['#fff0cb','#fbb8c4','#c8e6d4','#e8c7ef'][i%4],time+i);c.restore()
  }
  for(let i=0;i<6;i++){
   const p=(time*.035+i/6)%1,px=310+p*310,py=99+i%3*19+Math.sin(time*.6+i)*7
   c.save();c.translate(px,py);c.rotate(time*.3+i);shape(['#f8c7d2','#fce2aa','#c7e8df'][i%3],[[-4,-3],[4,-3],[4,3],[-4,3]]);shape('#fff1daaa',[[-4,-2],[-8,-5],[-8,5],[-4,2]]);shape('#fff1daaa',[[4,-2],[8,-5],[8,5],[4,2]]);c.restore()
  }
  break
 }
 case 'wondertea': {
  sky('#424969','#d6b3bc');stars();glow(450,135,150,'#ffe5bf42');glow(330,76,100,'#c9c5f02e')
  hill(218,'#918c9d',6);hill(252,'#788d88',-4)
  // A perspective chequered clearing and an oversized, gently ticking clock.
  for(let row=0;row<7;row++)for(let col=0;col<10;col++){
   const x=285+col*36-row*4,y=214+row*17
   shape((row+col)%2?'#c0b0aa':'#e0cabc',[[x,y],[x+36,y],[x+40,y+17],[x+4,y+17]])
  }
  c.save();c.translate(540,91);c.rotate(.18+Math.sin(time*.3)*.04)
  oval(0,0,38,38,'#a7867d');oval(0,0,33,33,'#fff0cd');oval(0,-43,6,6,'#d5b08b')
  for(let i=0;i<12;i++){const a=i*tau/12;oval(Math.sin(a)*26,-Math.cos(a)*26,1.2,1.2,'#917978')}
  line([[0,0],[Math.sin(time*.1)*16,-Math.cos(time*.1)*16]],'#87716f',2);line([[0,0],[8,12]],'#87716f',2);oval(0,0,2,2,'#87716f');c.restore()
  c.beginPath();c.moveTo(306,95);c.quadraticCurveTo(427,137,570,106);c.strokeStyle='#f7dfb788';c.lineWidth=1;c.stroke()
  for(let i=0;i<7;i++){const px=319+i*38,py=100+Math.sin(i/6*Math.PI)*15;shape(['#e8acb1','#f5d8a5','#a9c9ba','#d2b8cf'][i%4],[[px-6,py],[px+6,py],[px,py+13]])}
  for(let i=0;i<4;i++){
   const p=(time*.045+i/4)%1,px=330+p*270,py=131+i%2*30+Math.sin(time*.7+i)*11
   c.save();c.translate(px,py);c.rotate(Math.sin(time*.5+i)*.35);c.globalAlpha=.78
   c.fillStyle='#fff4df';c.fillRect(-6,-9,12,18);c.strokeStyle='#c9a698';c.lineWidth=.7;c.strokeRect(-6,-9,12,18)
   shape(i%2?'#b97580':'#718f87',[[0,-4],[3,0],[0,4],[-3,0]]);c.restore()
  }
  // An unmistakable little guest waits at the table.
  c.save();c.translate(536,209+Math.sin(time*.65)*1.5);oval(0,0,11,15,'#f0e3d5');oval(0,-17,9,9,'#f0e3d5');oval(-5,-30,3.5,11,'#f0e3d5',-.12);oval(5,-30,3.5,11,'#f0e3d5',.12);oval(-3,-18,1,1,'#635762');shape('#b46f7c',[[-6,-8],[0,-5],[6,-8],[2,-2],[0,-4],[-2,-2]]);c.restore()
  oval(447,233,78,12,'#735d6a');oval(447,229,78,11,'#efd3ba');line([[392,231],[389,253]],'#795e67',3);line([[501,231],[504,253]],'#795e67',3)
  // Teapot, spout, handle and three cups are already set for the friends.
  oval(450,211,25,19,'#e3d7cf');oval(450,193,19,4,'#f9e7d2');oval(450,188,4,4,'#d6b3a5')
  c.beginPath();c.arc(472,207,11,-1.2,1.3);c.strokeStyle='#e3d7cf';c.lineWidth=4;c.stroke()
  shape('#e3d7cf',[[428,205],[411,196],[415,211],[430,215]])
  for(let i=0;i<3;i++){const x=397+i*38;oval(x,227,11,3,'#faf0dc');shape('#fbefdb',[[x-7,216],[x+7,216],[x+5,225],[x-5,225]]);oval(x,216,7,2,'#bd8e76')}
  oval(484,224,10,3,'#fff1df');shape('#e6aaa8',[[477,223],[479,215],[489,215],[491,223]]);oval(484,215,5,2,'#fff1dc');oval(484,212,2,2,'#be6c79')
  if(awake){
   const p=Math.min(1,time/3),sway=Math.sin(time*1.5)*1.5
   line([[415,210],[410+sway,216],[400,219]],`rgba(215,151,91,${.35+.5*p})`,2.5)
   for(let i=0;i<3;i++){const rise=(time*.15+i/3)%1;oval(397+i*38+Math.sin(time+i)*2,212-rise*15,1.5+rise*2,1+rise,`rgba(255,247,221,${Math.sin(rise*Math.PI)*.5})`)}
  }
  break
 }
 case 'chocolate': {
  sky('#503948','#d3987d');stars();glow(510,88,105,'#ffca9660');oval(510,88,25,25,'#ffd6a8')
  hill(215,'#ae7973',4);hill(242,'#80545b',-6)
  // A chocolate cliff pours into a glossy river.
  shape('#78505a',[[385,207],[415,133],[565,133],[600,210],[600,260],[385,260]])
  shape('#e5ba9b',[[406,152],[420,127],[564,127],[578,152]])
  for(let i=0;i<7;i++){const px=422+i*23;oval(px,151,12,7,'#f7d8b5');oval(px+4,156+i%2*4,4,8,'#f7d8b5')}
  shape('#583a42',[[465,151],[525,151],[536,244],[455,244]])
  for(let i=0;i<7;i++){
   const x=467+i*9;c.beginPath();c.moveTo(x,152);c.bezierCurveTo(x-4+Math.sin(time*.8+i)*3,179,x+5,207,x-3,238);c.strokeStyle=i%2?'#bc7c63':'#d29472';c.lineWidth=5;c.stroke()
  }
  const river=c.createLinearGradient(0,225,0,370);river.addColorStop(0,'#86535a');river.addColorStop(1,'#553b4a');c.fillStyle=river;c.fillRect(0,238,600,132)
  for(let i=0;i<28;i++){const x=(i*89+time*(2+i%3))%630-15,y=246+i*11%80;line([[x,y],[x+12+i%4*5,y]],'#e6b49a77',1.2)}
  for(let i=0;i<14;i++){
   const p=(time*.055+i/14)%1,px=320+p*285,py=179+i%5*12+Math.sin(time*.5+i)*6
   c.save();c.globalAlpha=Math.sin(p*Math.PI)*.75;sparkle(px,py,2+i%2*2,i%2?'#ffe6c3':'#f8c997');c.restore()
  }
  if(awake){
   oval(422,237,35,7,'#e0a78588')
   for(let i=0;i<5;i++){
    const p=(time*.4+i/5)%1,spread=22+i%3*5,x=422+(i%2?1:-1)*p*spread,y=233-Math.sin(p*Math.PI)*(35+i%2*12)
    oval(x,y,3.5,4.5,'#daa182');glow(x,y,9,'#f3bf9933')
   }
   c.beginPath();c.moveTo(422,237);c.bezierCurveTo(400,199,387,207,386,224);c.moveTo(422,237);c.bezierCurveTo(444,199,457,207,458,224);c.strokeStyle='#d99c7c';c.lineWidth=3;c.stroke()
  }
  break
 }
 }
 c.restore()
}
