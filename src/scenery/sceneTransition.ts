import {sceneURL} from './background.js';
/** Two fixed layers; decode before swapping. A stale load cannot replace a newer scene. */
export class SceneTransition {
 private active=0;private request=0;private wanted='';private shown='';private layers:HTMLElement[];
 constructor(root:HTMLElement){this.layers=Array.from(root.querySelectorAll<HTMLElement>('.scene-layer'));}
 set(id:string){if(id===this.wanted)return;this.wanted=id;const token=++this.request,url=sceneURL(id);if(!url)return;const next=new Image();const apply=()=>{if(token!==this.request)return;const i=this.shown?1-this.active:this.active;this.layers[i].style.backgroundImage=`url("${url}")`;this.layers[i].classList.add('visible');this.layers[1-i].classList.remove('visible');this.active=i;this.shown=id;};next.onload=apply;next.onerror=()=>{if(token===this.request)this.wanted='';};next.src=url;}
}
