import {Entry} from '../storage/store.js';import {Mode} from '../puzzles/common/types.js';import {instrumentNames} from '../audio/types.js';
export function browse(entries:Entry[],mode:Mode,favorites:boolean,query:string){const q=query.trim().toLocaleLowerCase();return entries.filter(e=>e.board.mode===mode&&(!favorites||e.favorite)&&(!q||[e.title,e.sceneName,...e.score.tracks.map(t=>instrumentNames[t.instrument])].join(' ').toLocaleLowerCase().includes(q)))}
export function adjacent(ids:string[],id:string,delta:number){const index=ids.indexOf(id);return index<0?undefined:ids[index+delta]}
