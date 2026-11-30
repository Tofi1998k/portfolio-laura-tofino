/* V23 — same approved infinite, draggable 3D carousel used for Dr. GO V15. */
/* Original implementation inspired by the supplied Animorio Travel carousel. */
(()=>{
 document.querySelectorAll('#obra-08 .drgo-carousel, #obra-09 .drgo-carousel').forEach(root=>{
 const deck=root.querySelector('.drgo-deck'),cards=[...root.querySelectorAll('.drgo-card')],imgs=cards.map(c=>c.querySelector('img')),N=cards.length;
 const count=root.querySelector('.drgo-count'),progress=root.querySelector('.drgo-progress'),pause=root.querySelector('.drgo-pause'),zoom=root.querySelector('.drgo-expand');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let pos=0,active=-1,raf=0,drag=null,auto=null,enabled=!reduced.matches,visible=false;
 const mod=(x,n)=>((x%n)+n)%n;
 const wrap=x=>mod(x+N/2,N)-N/2;
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const cardWidth=()=>cards[0].offsetWidth||160;
 function render(){
  const w=cardWidth(),idx=mod(Math.round(pos),N),narrow=deck.clientWidth<=420,limit=1;
  cards.forEach((card,i)=>{
   const d=wrap(i-pos),a=Math.abs(d),q=Math.min(a,limit),dir=Math.sign(d),motion=reduced.matches?0:1;
   const spacing=narrow?.49*q:(q<=1?.60*q:.60+.46*(q-1));
   const x=dir*w*spacing,z=-q*32*motion,rot=-dir*q*12*motion,scale=1-q*(narrow?.18:.10);
   const opacity=1-clamp((a-limit)/.50,0,1);
   card.style.transform='translate3d(calc(-50% + '+x+'px),0,'+z+'px) rotateY('+rot+'deg) scale('+scale+')';
   card.style.zIndex=String(100-Math.round(a*20));
   card.style.opacity=String(opacity);
   card.style.visibility=opacity<=0?'hidden':'visible';
   card.style.pointerEvents=opacity<=.01?'none':'auto';
   card.style.filter='brightness('+(1-.13*q)+')';
   const shift=dir*q*.65*motion;
   imgs[i].style.transform='translateX('+shift+'%) scale('+(1-2*Math.abs(shift)/100)+')';
   card.tabIndex=i===idx?0:-1;
   card.setAttribute('aria-current',i===idx?'true':'false');
  });
  if(idx!==active){active=idx;count.textContent=String(idx+1).padStart(2,'0')+' / '+String(N).padStart(2,'0');progress.style.setProperty('--drgo-index',idx);progress.style.setProperty('--drgo-step',(100/N)+'%');}
 }
 function settle(target){
  cancelAnimationFrame(raf);const from=pos,delta=target-from,start=performance.now();
  if(reduced.matches){pos=mod(target,N);raf=0;render();return;}
  function tick(t){const p=clamp((t-start)/680,0,1),e=1-Math.pow(1-p,3);pos=from+delta*e;render();if(p<1)raf=requestAnimationFrame(tick);else {pos=mod(target,N);render();raf=0;}}
  raf=requestAnimationFrame(tick);
 }
 function stop(){clearInterval(auto);auto=null;}
 function syncAuto(){stop();if(enabled&&visible&&!reduced.matches&&!document.hidden)auto=setInterval(()=>{if(!drag&&!raf)settle(Math.round(pos)+1);},4200);pause.innerHTML=(enabled?"<svg class=\"lt-icon lucide lucide-pause\" aria-hidden=\"true\" focusable=\"false\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><rect x=\"14\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\" /><rect x=\"6\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\" /></svg>":"<svg class=\"lt-icon lucide lucide-play\" aria-hidden=\"true\" focusable=\"false\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><polygon points=\"6 3 20 12 6 21 6 3\" /></svg>")+' '+(enabled?'Pausar':'Reproducir');pause.setAttribute('aria-pressed',String(!enabled));}
 function interact(){enabled=false;syncAuto();}
 function advance(delta){interact();settle(Math.round(pos)+delta);}
 root.querySelector('.drgo-prev').addEventListener('click',()=>advance(-1));root.querySelector('.drgo-next').addEventListener('click',()=>advance(1));
 pause.addEventListener('click',()=>{enabled=!enabled;syncAuto();});
 deck.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();advance(e.key==='ArrowLeft'?-1:1);}});
 cards.forEach((card,i)=>card.addEventListener('click',e=>{if(e.detail===0){interact();settle(Math.round(pos)+wrap(i-Math.round(pos)));}}));
 deck.addEventListener('pointerdown',e=>{if(e.button!==0||drag)return;cancelAnimationFrame(raf);raf=0;interact();drag={id:e.pointerId,x:e.clientX,y:e.clientY,pos,card:e.target.closest('.drgo-card'),horizontal:false,vertical:false};deck.setPointerCapture(e.pointerId);});
 deck.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.horizontal&&!drag.vertical&&Math.max(Math.abs(dx),Math.abs(dy))>6){drag.horizontal=Math.abs(dx)>Math.abs(dy);drag.vertical=!drag.horizontal;}if(!drag.horizontal)return;deck.classList.add('is-dragging');pos=drag.pos-dx/(cardWidth()*(deck.clientWidth<=420?.49:.60));render();});
 function finish(e,cancel=false){if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;deck.classList.remove('is-dragging');if(deck.hasPointerCapture(e.pointerId))deck.releasePointerCapture(e.pointerId);if(!cancel&&!d.horizontal&&!d.vertical&&d.card){const i=cards.indexOf(d.card);settle(Math.round(pos)+wrap(i-Math.round(pos)));}else settle(Math.round(pos));}
 deck.addEventListener('pointerup',e=>finish(e));deck.addEventListener('pointercancel',e=>finish(e,true));
 zoom.addEventListener('click',()=>{interact();const dialog=document.querySelector('#lightbox'),large=document.querySelector('#lightbox-image'),caption=document.querySelector('#lightbox-caption'),im=imgs[active<0?0:active];if(!dialog||!large||!caption)return;large.src=im.src;large.alt=im.alt;caption.textContent=im.alt;dialog.addEventListener('close',()=>zoom.focus(),{once:true});dialog.showModal();});
 if('IntersectionObserver'in window){new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;syncAuto();},{threshold:.4}).observe(deck);}
 document.addEventListener('visibilitychange',syncAuto);reduced.addEventListener?.('change',()=>{enabled=!reduced.matches;render();syncAuto();});
 if('ResizeObserver'in window)new ResizeObserver(render).observe(deck);else addEventListener('resize',render);
 root.classList.add('drgo-ready');render();syncAuto();
});
})();

