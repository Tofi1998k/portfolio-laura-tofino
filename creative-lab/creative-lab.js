const manifesto = document.querySelector('.lab-manifesto');
const steps = document.querySelector('.lab-steps');
const rails = [...document.querySelectorAll('[data-lab-progress]')];
const visible = new Set();
const nav = document.getElementById('site-nav');
const darkSections = new Set();
const reduced = () => window.ltMotion.matches;
let frame = 0;

function renderProgress() {
  frame = 0;
  if (document.hidden) return;
  const navBottom = nav.getBoundingClientRect().bottom;
  const onDark = [...darkSections].some((section) => {
    const bounds = section.getBoundingClientRect();
    return bounds.top < navBottom && bounds.bottom > navBottom;
  });
  nav.classList.toggle('lab-nav-on-dark', onDark);
  if (reduced()) return;
  const viewport = window.innerHeight;
  const measures = [...visible].map((rail) => [rail, rail.getBoundingClientRect()]);
  for (const [rail, bounds] of measures) {
    const progress = (viewport * .83 - bounds.top) / (bounds.height + viewport * .12);
    rail.style.setProperty('--lab-progress', Math.max(0, Math.min(1, progress)).toFixed(3));
  }
}
function schedule() {
  if (!frame && (darkSections.size || (!reduced() && visible.size))) frame = requestAnimationFrame(renderProgress);
}
if ('IntersectionObserver' in window) {
  const once = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      if (target === manifesto) target.classList.add('lab-in-view');
      else if (target === steps) target.classList.add('lab-steps-in-view');
      else target.classList.add('lab-arrived');
      once.unobserve(target);
    }
  }, { threshold: .08 });
  if (!reduced()) {
    manifesto.classList.add('lab-motion-armed');
    once.observe(manifesto);
    if (steps) {
      steps.classList.add('lab-steps-motion-armed');
      once.observe(steps);
    }
    document.querySelectorAll('.lab-timeline li').forEach((item) => {
      item.classList.add('lab-waypoint');
      once.observe(item);
    });
  }
  const railObserver = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) visible.add(target);
      else visible.delete(target);
    }
    schedule();
  });
  rails.forEach((rail) => railObserver.observe(rail));
  const navObserver = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) darkSections.add(target);
      else darkSections.delete(target);
    }
    if (darkSections.size) schedule();
    else nav.classList.remove('lab-nav-on-dark');
  }, { rootMargin: '100px 0px' });
  document.querySelectorAll('.lab-manifesto, .lab-career').forEach((section) => navObserver.observe(section));
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule, { passive: true });
  document.addEventListener('visibilitychange', schedule);
  window.ltMotion.addEventListener('change', schedule);
}

document.querySelectorAll('[data-lab-project]').forEach((link) => {
  link.addEventListener('click', () => {
    const all = document.querySelector('#creaciones [data-filter="all"]');
    if (all?.getAttribute('aria-pressed') === 'false') all.click();
  });
});
