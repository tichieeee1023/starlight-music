import {test} from 'node:test';
import assert from 'node:assert/strict';
import {generate} from '../dist/puzzles/registry.js';
import {begin,step,isComplete} from '../dist/puzzles/session.js';
import {validBoard} from '../dist/storage/validation.js';
test('standard melody boards retain modest waypoint counts and lower clue density at higher difficulties',()=>{
 const ranges=[['easy',5,11,13],['normal',6,9,11],['hard',7,10,12],['expert',8,11,13]];
 for(const [difficulty,size,min,max] of ranges){
  for(let seed=1000;seed<1200;seed++){
   const b=generate('melody',difficulty,seed),p=b.solutions[0];
   assert.equal(b.size,size);assert.ok(b.waypoints.length>=min&&b.waypoints.length<=max);
   assert.equal(new Set(b.waypoints).size,b.waypoints.length);
   assert.equal(b.waypoints[0],p[0]);assert.equal(b.waypoints.at(-1),p.at(-1));
   assert.ok(b.waypoints.every((c,i)=>i===0||p.indexOf(c)>p.indexOf(b.waypoints[i-1])));
   assert.ok(validBoard(b));const paths=[[]];assert.equal(begin(b,paths,p[0]),0);for(const c of p.slice(1))assert.ok(step(b,paths,0,c));assert.ok(isComplete(b,paths));
  }
 }
 for(let i=1;i<ranges.length;i++){const [,n,,max]=ranges[i], [,previousN,previousMin]=ranges[i-1];assert.ok(max/n**2<previousMin/previousN**2)}
});
