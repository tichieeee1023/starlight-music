import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {generate} from '../dist/puzzles/registry.js';
import {compose} from '../dist/audio/composition/composer.js';
import {validEntry,validSession} from '../dist/storage/validation.js';
import {recoverProgress,sessionStage,finishStage} from '../dist/storage/stages.js';
test('imported progress rebases the active puzzle without double-counting',()=>{
 const completed=recoverProgress(24,[{stage:29}]);assert.equal(sessionStage(completed),30);assert.equal(finishStage(completed,sessionStage(completed),false),30);assert.equal(finishStage(completed,sessionStage(completed),true),29);
});
test('backup rejects disordered notes and mismatched completed path',()=>{
 const board=generate('harmony','normal',2),e={board,paths:board.solutions,score:compose(board,board.solutions),scene:'sunset-night',sceneName:'노을',id:'a',title:'a',completedAt:'2026-11-28T00:00:00Z',favorite:false};
 assert.ok(validEntry(e));const a=structuredClone(e);a.score.tracks[0].notes.reverse();assert.ok(!validSession(a));const b=structuredClone(e);b.score.tracks[0].notes[0].cell=(b.score.tracks[0].notes[0].cell+1)%(board.size**2);assert.ok(!validEntry(b));
});
test('PWA has raster icons and versioned offline assets',()=>{
 const m=JSON.parse(fs.readFileSync('dist/manifest.webmanifest','utf8'));for(const n of [192,512]){const icon=m.icons.find(i=>i.sizes===`${n}x${n}`);assert.ok(icon);const b=fs.readFileSync('dist/'+icon.src);assert.equal(b.readUInt32BE(16),n);assert.equal(b.readUInt32BE(20),n)}
 const sw=fs.readFileSync('dist/sw.js','utf8');assert.match(sw,/v012-[a-f0-9]{16}/);for(const f of ['./index.html','./main.js','./style.css','./icon-512.png','./backgrounds/auroralake-night.webp'])assert.ok(sw.includes(JSON.stringify(f)));assert.ok(sw.includes('self.registration.scope'));
});
