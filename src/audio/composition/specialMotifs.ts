import {Rule} from '../../puzzles/common/types.js';
import {Instrument,Score} from '../types.js';
// Each entrance uses a consonant fifth/octave or major pentatonic contour.
export const motifs:Record<Rule,{instrument:Instrument;steps:number[];times:number[]}>= {
 silence:{instrument:'glass',steps:[12,7,0],times:[0,.30,.70]},
 resonance:{instrument:'celesta',steps:[0,7,12,19],times:[0,.18,.36,.60]},
 bridge:{instrument:'vibraphone',steps:[0,7,12,7],times:[0,0,.34,.34]},
 wormhole:{instrument:'harp',steps:[0,2,7,9,12,19],times:[0,.09,.18,.27,.36,.50]},
 echo:{instrument:'musicBox',steps:[0,7,12,0,7,12],times:[0,.14,.28,.48,.62,.76]}
};
export function specialPrelude(rule:Rule,key:number){const m=motifs[rule];const base=Math.max(48,Math.min(72,key+12));return m.steps.map((d,i)=>({midi:base+d,instrument:m.instrument,time:m.times[i],duration:rule==='silence'?.24:.42}))}
// Add a subtle identifying gesture to the final phrase without lengthening it.
export function markSpecialFinale(score:Score,rule:Rule){const t=score.tracks[0],n=t?.notes.at(-1);if(n&&rule!=='silence'&&rule!=='echo'&&!n.accent)n.accent=rule;return score}
