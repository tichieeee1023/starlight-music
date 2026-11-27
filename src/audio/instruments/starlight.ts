// Sound design transcribed from both original HTML prototypes, not a sampled instrument.
export const classicPartials: ReadonlyArray<readonly [OscillatorType,number,number]> = [
 ['sine',1,1],['sine',2,.22],['triangle',1.004,.30],['sine',3.01,.07]
];
export function classicBus(a:AudioContext,master:AudioNode){
 const bus=a.createGain(),wet=a.createGain(),cv=a.createConvolver();
 const len=Math.floor(a.sampleRate*3.2),buf=a.createBuffer(2,len,a.sampleRate);
 for(let ch=0;ch<2;ch++){const d=buf.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len)**2.8;}
 cv.buffer=buf;wet.gain.value=.6;bus.connect(master);bus.connect(cv);cv.connect(wet);wet.connect(master);
 const bed=a.createGain();bed.gain.value=0;bed.connect(bus);
 [130.81,196,329.63].forEach((f,i)=>{const o=a.createOscillator(),g=a.createGain(),l=a.createOscillator(),lg=a.createGain();o.type='sine';o.frequency.value=f;g.gain.value=.012;l.frequency.value=.06+i*.03;lg.gain.value=.008;l.connect(lg);lg.connect(g.gain);o.connect(g);g.connect(bed);o.start();l.start()});
 return {bus,bed,impulse:buf};
}
