import {Score} from '../types.js';
export type Playback = {score:Score;start:number;duration:number;track?:number;short:boolean};
export type Playhead={cell:number;next:number;fraction:number;intensity:number};
/** Positions follow the actual scheduled notes, not a separate animation clock. */
export function playheads(p:Playback,now:number): (Playhead|null)[]{
 const beat=(now-p.start)*p.score.tempo/60;
 return p.score.tracks.map((t,i)=>{
  if((p.track!==undefined&&p.track!==i)||beat<0||!t.notes.length)return null;
  let j=-1;for(let k=0;k<t.notes.length;k++){if(t.notes[k].beat<=beat)j=k;else break}if(j<0)return null;
  const note=t.notes[j],next=t.notes[j+1],elapsed=beat-note.beat;
  if(!next&&elapsed>note.duration+1.5)return null;
  return {cell:note.cell,next:next?.cell??note.cell,fraction:next?Math.max(0,Math.min(1,elapsed/Math.max(.001,next.beat-note.beat))):0,intensity:Math.max(.15,Math.exp(-elapsed*1.4))};
 });
}
