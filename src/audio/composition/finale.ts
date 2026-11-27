import {Score} from '../types.js';

// Keep the final phrase in its original harmony, but fit its note onsets
// inside 2.55 seconds. Leave the remaining time for the bell's decay.
export const FINALE_SECONDS=5;
export function completionScore(score:Score):Score{
 const last=Math.max(0,...score.tracks.flatMap(t=>t.notes.map(n=>n.beat)));
 const from=Math.max(0,last-4);
 const selected=score.tracks.map(t=>({...t,notes:t.notes.filter(n=>n.beat>=from)}));
 const first=Math.min(last,...selected.flatMap(t=>t.notes.map(n=>n.beat)));
 const tempo=Math.max(score.tempo,(last-first)*60/2.55);
 return {...score,tempo,tracks:selected.map(t=>({...t,notes:t.notes.map(n=>({...n,beat:n.beat-first,duration:Math.min(n.duration,tempo/60*.8)}))}))};
}
