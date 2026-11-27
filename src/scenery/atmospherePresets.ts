import {scenery} from './catalog.js';
export type Weather = 'stars'|'meteor'|'snow'|'rain'|'fireflies'|'petals'|'bubbles'|'mist'|'aurora'|'glimmer';
export type AtmosphereLevel = 'off'|'soft'|'rich';
type Planet = typeof scenery[number]['id'];
const profiles:Record<Planet,readonly Weather[]>={
 sunset:['stars','petals'],ring:['stars','meteor'],mirror:['mist','glimmer'],windmill:['petals','fireflies'],jelly:['bubbles','glimmer'],library:['glimmer','stars'],rain:['rain','mist'],crystal:['glimmer','stars'],lantern:['fireflies','glimmer'],snow:['snow'],whale:['stars','mist'],tea:['petals'],shells:['bubbles','glimmer'],bridge:['mist','fireflies'],bloom:['petals','fireflies'],dunes:['stars','meteor'],music:['fireflies','petals'],meadow:['petals','fireflies'],glassjelly:['bubbles','stars'],paperboat:['mist','glimmer'],firefly:['fireflies','stars'],cheese:['stars'],lollipop:['glimmer'],wondertea:['petals','glimmer'],chocolate:['glimmer'],glasssea:['bubbles','glimmer'],starrain:['stars','meteor'],auroralake:['aurora','stars','meteor'],moongarden:['fireflies','petals'],dreamcoral:['bubbles','glimmer'],glassdesert:['glimmer','meteor'],pearlwave:['bubbles','glimmer'],inverseforest:['fireflies','mist'],singinglake:['glimmer','mist'],papermoon:['stars','meteor']
};
export function atmosphereFor(scene:string):readonly Weather[]{const i=scene.lastIndexOf('-'),planet=scene.slice(0,i) as Planet,mood=scene.slice(i+1);const p=Object.hasOwn(profiles,planet)?profiles[planet]:['stars'] as const;const visible=mood==='night'?p:p.filter(x=>x!=='meteor'&&x!=='stars');return visible.length?visible:['glimmer'];}
export const density:Record<AtmosphereLevel,number>={off:0,soft:0.65,rich:1};
