import {Instrument} from '../types.js';
import {patches} from './registry.js';
export type Voice = {sources:AudioScheduledSourceNode[];end:number;dispose:()=>void};
// Modal synthesis: independent partial decay, transient noise, and expressive modulation.
// Starlight is intentionally excluded; its original signal chain is retained in Engine.
const character:Record<Exclude<Instrument,'starlight'>,{brightness:number;noise:number;noiseTime:number;vibrato:number;tremolo:number;release:number}>={
 piano:{brightness:3500,noise:.10,noiseTime:.035,vibrato:0,tremolo:0,release:1.55},
 musicBox:{brightness:6800,noise:.028,noiseTime:.018,vibrato:0,tremolo:0,release:2.1},
 harp:{brightness:3000,noise:.07,noiseTime:.045,vibrato:0,tremolo:0,release:1.6},
 kalimba:{brightness:2400,noise:.045,noiseTime:.025,vibrato:0,tremolo:0,release:1.3},
 celesta:{brightness:4900,noise:.035,noiseTime:.023,vibrato:0,tremolo:0,release:2.2},
 glockenspiel:{brightness:7500,noise:.022,noiseTime:.012,vibrato:0,tremolo:0,release:2.3},
 vibraphone:{brightness:3000,noise:.03,noiseTime:.03,vibrato:0,tremolo:.16,release:2.5},
 handpan:{brightness:2900,noise:.08,noiseTime:.048,vibrato:0,tremolo:.035,release:1.85},
 glass:{brightness:3600,noise:.008,noiseTime:.16,vibrato:2,tremolo:.06,release:.55},
 flute:{brightness:3200,noise:.10,noiseTime:.16,vibrato:5,tremolo:.035,release:.32}
};
export function synthVoice(a:BaseAudioContext,output:AudioNode,inst:Exclude<Instrument,'starlight'>,midi:number,t:number,length:number,vel:number):Voice{
 const p=patches[inst],c=character[inst],f=440*2**((midi-69)/12),held=inst==='flute'||inst==='glass',amp=Math.max(.0002,vel),sources:AudioScheduledSourceNode[]=[],nodes:AudioNode[]=[];let end=t;
 const master=a.createGain(),filter=a.createBiquadFilter();nodes.push(master,filter);filter.type='lowpass';filter.Q.value=.45;filter.frequency.setValueAtTime(Math.min(a.sampleRate*.44,Math.max(f*2,c.brightness*(.75+amp))),t);filter.frequency.exponentialRampToValueAtTime(Math.min(a.sampleRate*.44,Math.max(f*1.5,c.brightness*.57)),t+.25);master.gain.value=1;filter.connect(master);master.connect(output);
 const partials=inst==='piano'?[...p.partials,[.997,.22,.9],[1.003,.24,.85]]:p.partials;const norm=Math.sqrt(partials.reduce((sum,q)=>sum+q[1]**2,0));
 let lfo:OscillatorNode|undefined,mod:GainNode|undefined;
 if(c.vibrato||c.tremolo){lfo=a.createOscillator();mod=a.createGain();nodes.push(lfo,mod);lfo.frequency.value=inst==='vibraphone'?4.1:5.1;mod.gain.value=c.vibrato||c.tremolo;lfo.connect(mod);if(c.tremolo&&!c.vibrato){master.gain.value=1-c.tremolo;mod.connect(master.gain)}}
 for(const [ratio,rel,dec] of partials){if(f*ratio>a.sampleRate*.45)continue;const o=a.createOscillator(),g=a.createGain();nodes.push(o,g);sources.push(o);o.frequency.value=f*ratio;if(lfo&&mod&&c.vibrato)mod.connect(o.detune);const attack=p.attack,peak=Math.max(.00012,amp*rel/norm),tail=Math.min(c.release*dec,Math.max(.26,length+.9)),e=t+attack+(held?Math.max(.12,length)+c.release:tail);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+attack);if(held){g.gain.exponentialRampToValueAtTime(Math.max(.00011,peak*.74),t+attack+Math.min(.1,length*.4));g.gain.setValueAtTime(Math.max(.00011,peak*.74),t+attack+Math.max(.12,length))}else{g.gain.exponentialRampToValueAtTime(Math.max(.00011,peak*.42),t+attack+tail*.18)}g.gain.exponentialRampToValueAtTime(.0001,e);o.connect(g);g.connect(filter);o.start(t);o.stop(e+.025);end=Math.max(end,e+.025)}
 if(c.noise){const duration=held?Math.max(.16,length)+c.release:c.noiseTime,buf=a.createBuffer(1,Math.ceil(a.sampleRate*duration),a.sampleRate),d=buf.getChannelData(0);let prev=0;for(let i=0;i<d.length;i++){prev=.55*prev+.45*(Math.random()*2-1);d[i]=prev}const noise=a.createBufferSource(),band=a.createBiquadFilter(),g=a.createGain();nodes.push(noise,band,g);sources.push(noise);noise.buffer=buf;band.type='bandpass';band.frequency.value=Math.min(a.sampleRate*.4,inst==='flute'?1600:Math.max(900,f*3));band.Q.value=.65;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(amp*c.noise,t+Math.min(.012,duration*.22));g.gain.exponentialRampToValueAtTime(.0001,t+duration);noise.connect(band);band.connect(g);g.connect(filter);noise.start(t);noise.stop(t+duration);end=Math.max(end,t+duration)}
 if(lfo){sources.push(lfo);lfo.start(t);lfo.stop(end+.01)}
 return {sources,end,dispose:()=>{for(const n of nodes)n.disconnect()}};
}
