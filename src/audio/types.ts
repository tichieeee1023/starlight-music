export type Instrument='starlight'|'piano'|'musicBox'|'harp'|'kalimba'|'celesta'|'glockenspiel'|'vibraphone'|'handpan'|'glass'|'flute';
export type Note={midi:number;beat:number;duration:number;cell:number};export type Track={instrument:Instrument;notes:Note[]};export type Score={tempo:number;key:number;tracks:Track[]};
export const instrumentNames:Record<Instrument,string>={starlight:'별빛 종소리 (원본)',piano:'피아노',musicBox:'오르골',harp:'하프',kalimba:'칼림바',celesta:'첼레스타',glockenspiel:'글로켄슈필',vibraphone:'비브라폰',handpan:'핸드팬',glass:'유리 하모니카',flute:'플루트'};
