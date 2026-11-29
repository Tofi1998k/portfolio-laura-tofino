/* V19 — preserve the OS accessibility preference, with explicit opt-in for this tab. */
(()=>{
const root=document.documentElement, native=matchMedia('(prefers-reduced-motion: reduce)');
let forced=false;try{forced=sessionStorage.getItem('lt-motion-choice')==='full'}catch(_){}
function sync(){root.dataset.ltMotionOs=native.matches?'reduce':'full';root.dataset.ltMotion=native.matches&&!forced?'reduced':'full';}
sync();
const listen=(fn)=>{if(native.addEventListener)native.addEventListener('change',fn);else native.addListener(fn)};
const unlisten=(fn)=>{if(native.removeEventListener)native.removeEventListener('change',fn);else native.removeListener(fn)};
window.ltMotion={get matches(){return native.matches&&!forced},addEventListener(type,fn){if(type==='change')listen(fn)},removeEventListener(type,fn){if(type==='change')unlisten(fn)}};
listen(sync);
document.addEventListener('DOMContentLoaded',()=>{
 const btn=document.createElement('button');btn.id='lt-motion-choice';btn.type='button';btn.textContent=forced?'Reducir animaciones':'Activar animaciones';
 btn.addEventListener('click',()=>{try{if(forced)sessionStorage.removeItem('lt-motion-choice');else sessionStorage.setItem('lt-motion-choice','full');location.reload()}catch(_){forced=!forced;sync();btn.textContent=forced?'Reducir animaciones':'Activar animaciones';window.dispatchEvent(new Event('resize'));}});
 document.body.append(btn);
},{once:true});
})();
