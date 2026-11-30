/* V25 — accessible mobile navigation with a staggered three-link reveal. */
(()=>{
  const header=document.getElementById('site-nav');
  if(!header)return;
  const toggle=header.querySelector('.nav-toggle');
  const nav=header.querySelector('#primary-navigation');
  if(!toggle||!nav)return;
  const setOpen=(open)=>{
    header.classList.toggle('is-open',open);
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');
  };
  toggle.addEventListener('click',()=>{
    setOpen(toggle.getAttribute('aria-expanded')!=='true');
  });
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>setOpen(false)));
  document.addEventListener('pointerdown',event=>{
    if(!header.contains(event.target))setOpen(false);
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&header.classList.contains('is-open')){
      setOpen(false);
      toggle.focus();
    }
  });
  const desktop=window.matchMedia('(min-width: 801px)');
  const closeOnDesktop=event=>{if(event.matches)setOpen(false)};
  if(desktop.addEventListener)desktop.addEventListener('change',closeOnDesktop);
  else desktop.addListener(closeOnDesktop);
})();
