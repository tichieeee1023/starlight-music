// A stage advances only after a regular puzzle is completed, not on a skip or practice.
export const MAX_STAGE=1_000_000_000;
export function validStage(n:unknown):n is number{return typeof n==='number'&&Number.isSafeInteger(n)&&n>=1&&n<=MAX_STAGE}
export function completedCount(n:unknown):number{return typeof n==='number'&&Number.isSafeInteger(n)&&n>=0&&n<MAX_STAGE?n:0}
export function recoverProgress(saved:unknown,entries:readonly {stage?:number;practice?:boolean}[]):number{
 const legacy=entries.filter(e=>e.stage===undefined&&!e.practice).length;
 return entries.reduce((max,e)=>!e.practice&&validStage(e.stage)?Math.max(max,Math.min(e.stage,MAX_STAGE-1)):max,Math.max(completedCount(saved),Math.min(legacy,MAX_STAGE-1))); 
}
export function nextStage(completed:number):number{return Math.min(MAX_STAGE,completedCount(completed)+1)}
export function chapterIndex(stage:number):number{return Math.floor((validStage(stage)?stage-1:0)/10)%10}
export function finishStage(completed:number,stage:number,practice:boolean):number{return practice?completedCount(completed):Math.min(MAX_STAGE-1,Math.max(completedCount(completed),validStage(stage)?stage:0))}

// A resumed or imported puzzle belongs to the current stage, not its obsolete source stage.
export function sessionStage(completed:number):number{return nextStage(completed)}

// Challenge progression is independent of free play and survives deletion of collection entries.
export function recoverChallenge(saved:unknown,entries:readonly {challengeRound?:number;practice?:boolean}[]):number{return entries.reduce((max,e)=>!e.practice&&validStage(e.challengeRound)?Math.max(max,Math.min(e.challengeRound,MAX_STAGE-1)):max,completedCount(saved))}
export function challengeDifficulty(round:number):'easy'|'normal'|'hard'|'expert'{return round<=2?'easy':round<=4?'normal':round<=6?'hard':'expert'}
