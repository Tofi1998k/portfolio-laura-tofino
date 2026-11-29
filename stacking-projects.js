/* V06 stack behavior; vanilla JS, no new dependency. */
(()=>{
const list=document.querySelector('#creaciones .project-list');if(!list)return;
const cards=[...list.querySelectorAll(':scope > .project')],motion=matchMedia('(prefers-reduced-motion: reduce)');
const NS='http://www.w3.org/2000/svg';
const svg=document.createElementNS(NS,'svg');svg.setAttribute('aria-hidden','true');svg.style.cssText='position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
const defs=document.createElementNS(NS,'defs');
function mask(id,polys){const cp=document.createElementNS(NS,'clipPath');cp.id=id;cp.setAttribute('clipPathUnits','objectBoundingBox');for(const points of polys){const p=document.createElementNS(NS,'polygon');p.setAttribute('points',points.map(([x,y])=>(x/900).toFixed(5)+','+(y/600).toFixed(5)).join(' '));cp.append(p);}defs.append(cp);}
mask('lt-mask-drgo',[[[62,369],[346,264],[329,215],[325,196],[329,185],[343,174],[449,134],[463,133],[476,141],[485,155],[502,205],[780,108],[839,243],[557,347],[582,408],[589,428],[584,444],[572,454],[459,489],[446,491],[435,484],[427,470],[398,395],[112,513]]]);
mask('lt-mask-alma',[[[226,217],[379,51],[500,144],[472,183],[521,225],[521,231],[340,322]],[[260,394],[621,200],[626,204],[625,214],[753,304],[760,301],[759,312],[385,533]]]);
svg.append(defs);document.body.append(svg);
const anchors=cards.map((card,i)=>{const a=document.createElement('div');a.className='stack-anchor';a.setAttribute('aria-hidden','true');card.before(a);const shade=document.createElement('div');shade.className='stack-shade';shade.setAttribute('aria-hidden','true');card.append(shade);card.style.setProperty('--card-z',i+1);return a;});
let frame=0,needsMeasure=true,visible=[];
const clamp=(x)=>Math.max(0,Math.min(1,x));
function measure(){
 needsMeasure=false;visible=[];
 const vh=innerHeight,base=parseFloat(getComputedStyle(document.querySelector('#creaciones')).getPropertyValue('--stack-top'))||76;
 cards.forEach((card,i)=>{if(anchors[i].hidden!==card.hidden)anchors[i].hidden=card.hidden;if(card.hidden)return;const n=visible.length,step=Math.min(n*7,49),height=card.offsetHeight;
 // A tall card scrolls normally until its bottom reaches the viewport; then it stacks.
 const top=Math.min(base+step,vh-height-24);card.style.setProperty('--card-top',top+'px');card.style.setProperty('--card-z',n+1);visible.push({card,anchor:anchors[i],top});});
}
function draw(){frame=0;if(needsMeasure)measure();visible.forEach(({card,top},i)=>{const next=visible[i+1];let p=0;if(next&&!motion.matches){const y=next.anchor.getBoundingClientRect().top;p=clamp((innerHeight-y)/Math.max(1,innerHeight-next.top));}card.style.setProperty('--stack-scale',String(1-.065*p));card.style.setProperty('--stack-angle',String((i%2?1:-1)*1.15*p)+'deg');card.style.setProperty('--stack-shade',String(.23*p));});}
function schedule(measureToo=false){if(measureToo)needsMeasure=true;if(!frame)frame=requestAnimationFrame(draw);}
addEventListener('scroll',()=>schedule(),{passive:true});addEventListener('resize',()=>schedule(true));motion.addEventListener?.('change',()=>schedule(true));
const ro=typeof ResizeObserver==='function'?new ResizeObserver(()=>schedule(true)):null;cards.forEach(c=>ro?.observe(c));
new MutationObserver(()=>schedule(true)).observe(list,{subtree:true,attributes:true,attributeFilter:['hidden']});
document.fonts?.ready.then(()=>schedule(true));schedule(true);
document.documentElement.dataset.projectStack='v06';
})();
