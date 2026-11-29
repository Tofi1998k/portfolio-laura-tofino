/* Scroll-linked rotation of the original star; no change to the portrait pixels. */
(()=>{
  const section=document.querySelector('#sobre-mi');
  const art=section?.querySelector('.portrait-bg');
  if(!section||!art)return;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let pending=false;
  function update(){
    pending=false;
    if(reduce.matches){art.style.setProperty('--about-star-angle','-12deg');return;}
    const r=section.getBoundingClientRect(),h=innerHeight;
    if(r.bottom<0||r.top>h)return;
    const p=Math.max(0,Math.min(1,(h-r.top)/(h+r.height)));
    art.style.setProperty('--about-star-angle',(-12+360*p).toFixed(2)+'deg');
  }
  function schedule(){if(!pending){pending=true;requestAnimationFrame(update);}}
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule,{passive:true});
  reduce.addEventListener?.('change',schedule);
  schedule();
})();
