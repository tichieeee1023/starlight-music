import type {Mode} from '../puzzles/common/types.js';
const LIMIT=3;
export type GuideProgress=Record<Mode,number>;
type PuzzleRecord={board:{mode:Mode;size?:number};practice?:boolean};
const safe=(v:unknown)=>typeof v==='number'&&Number.isInteger(v)&&v>=0?Math.min(LIMIT,v):0;
export function recoverGuideProgress(saved:unknown,entries:readonly PuzzleRecord[]):GuideProgress{
 const source=(saved&&typeof saved==='object'?saved:{}) as Partial<GuideProgress>;
 const result:GuideProgress={melody:safe(source.melody),harmony:safe(source.harmony)};
 for(const mode of ['melody','harmony'] as const)result[mode]=Math.max(result[mode],Math.min(LIMIT,entries.filter(e=>!e.practice&&e.board.mode===mode).length));
 return result;
}
export function advanceGuide(progress:GuideProgress,puzzle:PuzzleRecord):GuideProgress{
 return puzzle.practice?progress:{...progress,[puzzle.board.mode]:Math.min(LIMIT,progress[puzzle.board.mode]+1)};
}
export function showPuzzleGuide(progress:GuideProgress,puzzle:PuzzleRecord):boolean{
 return !!puzzle.practice||puzzle.board.size===4||progress[puzzle.board.mode]<LIMIT;
}
