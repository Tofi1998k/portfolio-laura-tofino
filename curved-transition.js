/* Curved-edge navigation: original implementation inspired by Animorio's supplied demo.
   Palette: Laura Tofiño. No third-party animation runtime required. */
(() => {
  'use strict';
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const labels = {'top':'Inicio','presentacion':'Laura Tofiño','sobre-mi':'Sobre mí','creaciones':'Proyectos','contacto':'Contacto'};
  const css = document.createElement('style');
  css.textContent = '.lt-curtain{position:fixed;inset:0;z-index:2147483000;pointer-events:none;visibility:hidden;overflow:hidden;isolation:isolate}.lt-curtain.active{visibility:visible;pointer-events:auto;touch-action:none}.lt-curtain svg{position:absolute;width:100%;height:100%;inset:0;display:block}.lt-curtain .lt-sheet{fill:var(--ink,#A23128)}.lt-curtain .lt-edge{fill:none;stroke:var(--paper,#F7F5EF);stroke-width:1.4;vector-effect:non-scaling-stroke;opacity:.68}.lt-curtain-label{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;color:var(--paper,#F7F5EF);font-family:Poppins,Arial,sans-serif;font-size:clamp(30px,7vw,100px);font-weight:500;letter-spacing:-.065em;line-height:1.12;text-align:center;padding:24px;opacity:0;transform:translateY(14px)}@media(prefers-reduced-motion:reduce){.lt-curtain{display:none!important}}';
  document.head.append(css);
  const overlay = document.createElement('div');
  overlay.className='lt-curtain';
  overlay.setAttribute('aria-hidden','true');
  overlay.innerHTML='<svg preserveAspectRatio="none" viewBox="0 0 1000 1000" aria-hidden="true"><path class="lt-sheet"></path><path class="lt-edge"></path></svg><div class="lt-curtain-label"></div>';
  document.body.append(overlay);
  const svg=overlay.querySelector('svg'), sheet=overlay.querySelector('.lt-sheet'), edge=overlay.querySelector('.lt-edge'), label=overlay.querySelector('.lt-curtain-label');
  const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  const clamp=x=>Math.max(0,Math.min(1,x));
  let busy=false;
  function render(top,bottom,topBulge,bottomBulge,leading) {
    const w=Math.max(1,window.innerWidth), h=Math.max(1,window.innerHeight);
    svg.setAttribute('viewBox','0 0 '+w+' '+h);
    const span=Math.min(h,w*.9);
    const ty=top*h, by=bottom*h;
    const tcurve='M0 '+ty+' Q'+w/2+' '+(ty-2*topBulge*span)+' '+w+' '+ty;
    const bcurve='M0 '+by+' Q'+w/2+' '+(by+2*bottomBulge*span)+' '+w+' '+by;
    sheet.setAttribute('d',tcurve+' L'+w+' '+by+' Q'+w/2+' '+(by+2*bottomBulge*span)+' 0 '+by+' Z');
    edge.setAttribute('d',leading==='top'?tcurve:bcurve);
  }
  function animate(ms,fn) { return new Promise(resolve=>{let start; const tick=now=>{if(start===undefined)start=now;const t=clamp((now-start)/ms);fn(t);if(t<1)requestAnimationFrame(tick);else resolve();};requestAnimationFrame(tick);}); }
  function wait(ms){return new Promise(resolve=>setTimeout(resolve,ms));}
  function jump(id,target){
    const html=document.documentElement, old=html.style.scrollBehavior;
    html.style.scrollBehavior='auto';
    try{if(id==='top')window.scrollTo(0,0);else target.scrollIntoView({behavior:'instant',block:'start'});if(location.hash!=='#'+id)history.pushState(null,'','#'+id);}
    finally{html.style.scrollBehavior=old;}
  }
  async function navigate(id,target) {
    if(busy)return;
    if(motion.matches){jump(id,target);return;}
    busy=true;
    const oldOverflow=document.body.style.overflowY;
    try {
      label.textContent=labels[id]; label.style.opacity='0';label.style.transform='translateY(14px)';
      render(1,1.08,0,0,'top');overlay.classList.add('active');
      await animate(720,t=>{
        render(1-1.02*ease(t),1.08,.16*Math.sin(Math.PI*t),0,'top');
        const a=clamp((t-.55)/.4);label.style.opacity=String(a);label.style.transform='translateY('+14*(1-a)+'px)';
      });
      jump(id,target);
      await wait(240);
      await animate(760,t=>{
        const a=1-clamp(t/.38);label.style.opacity=String(a);label.style.transform='translateY('+(-16*(1-a))+'px)';
        render(-.08,1.08-1.2*ease(t),0,.16*Math.sin(Math.PI*t),'bottom');
      });
    } finally {
      overlay.classList.remove('active');label.style.opacity='0';document.body.style.overflowY=oldOverflow;busy=false;
      if(id!=='top'){const heading=target.querySelector('h1,h2')||target;if(!heading.hasAttribute('tabindex'))heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});}
    }
  }
  document.addEventListener('click',event=>{
    if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    const anchor=event.target instanceof Element?event.target.closest('a[href^="#"]'):null;
    if(!anchor||anchor.hasAttribute('download')||anchor.target==='_blank')return;
    const id=anchor.getAttribute('href').slice(1);
    if(!Object.prototype.hasOwnProperty.call(labels,id))return;
    const target=document.getElementById(id);if(!target)return;
    if(motion.matches)return;
    event.preventDefault();
    if(!busy)navigate(id,target);
  },true);
  overlay.addEventListener('wheel',e=>{if(busy)e.preventDefault();},{passive:false});
  overlay.addEventListener('touchmove',e=>{if(busy)e.preventDefault();},{passive:false});
})();
