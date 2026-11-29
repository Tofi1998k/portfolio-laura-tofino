/* Adaptation of the supplied Step Curtain Preloader by Made for Award (MIT).
   https://www.madeforaward.com/ui/interactions/step-curtain-preloader
   Vanilla JS/CSS implementation for the static portfolio; no React or GSAP dependency. */
(()=>{
'use strict';
const root=document.documentElement,overlay=document.getElementById('lt-step-loader');
if(!overlay)return;
const bars=[...overlay.querySelectorAll('.lt-step-bar')],wheels=[...overlay.querySelectorAll('.lt-step-wheel')];
if(bars.length!==7||wheels.length!==3)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let done=false,leaving=false,raf=0,guard=0,domReady=document.readyState!=='loading';
const timers=[];
const later=(fn,ms)=>{const id=setTimeout(fn,ms);timers.push(id);return id;};
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
const loadSteps=[[.26,34],[.14,41],[.30,76],[.10,82],[.20,100]];
const blockKeys=e=>{if(['Tab',' ','PageUp','PageDown','Home','End','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))e.preventDefault();};
function finish(){
 if(done)return;done=true;cancelAnimationFrame(raf);clearTimeout(guard);timers.forEach(clearTimeout);
 root.classList.remove('lt-preloading');document.removeEventListener('keydown',blockKeys,true);
 overlay.remove();root.dataset.stepCurtain='complete';
}
function paint(value){
 const p=value/100;
 bars.forEach((bar,i)=>{const share=clamp(p*1.5-.5*i/(bars.length-1));bar.style.transform='scaleY('+(Math.round(share*9)/9)+')';});
 [100,10,1].forEach((place,i)=>{const carry=place===1?0:clamp(value%place-(place-1));const turn=place===1?value:Math.floor(value/place)+carry;wheels[i].style.transform='translate3d(0,'+(-(turn%10))+'em,0)';});
 overlay.setAttribute('aria-valuenow',String(Math.round(value)));
}
function leave(){
 if(done||leaving)return;leaving=true;paint(100);
 overlay.classList.add('lt-step-leaving');
 if(reduced){later(finish,240);return;}
 later(()=>{
  if(done)return;
  bars.forEach((bar,i)=>[...bar.children].forEach((band,layer)=>band.style.setProperty('--lt-step-delay',(i*.055+(2-layer)*.11)+'s')));
  overlay.classList.add('lt-step-sweep');
  later(finish,1450);
 },450);
}
function loadedValue(t){
 let from=0,elapsed=0;
 for(const [share,to] of loadSteps){if(t<=elapsed+share)return from+(to-from)*ease(clamp((t-elapsed)/share));elapsed+=share;from=to;}
 return 100;
}
document.addEventListener('DOMContentLoaded',()=>{domReady=true;if(reduced)leave();},{once:true});
window.addEventListener('pageshow',e=>{if(e.persisted)finish();},{once:true});
root.classList.add('lt-preloading');root.dataset.stepCurtain='active';
document.addEventListener('keydown',blockKeys,true);
guard=setTimeout(finish,8500);
try{
 if(reduced){paint(100);if(domReady)leave();else later(leave,2500);return;}
 const start=performance.now();
 function tick(now){
  if(done||leaving)return;
  const elapsed=now-start,t=clamp(elapsed/2600);
  const value=loadedValue(t);
  paint(domReady||elapsed>=5000?value:Math.min(98,value));
  if(t===1&&(domReady||elapsed>=5000)){paint(100);later(leave,400);return;}
  raf=requestAnimationFrame(tick);
 }
 paint(0);raf=requestAnimationFrame(tick);
}catch(e){finish();}
})();
