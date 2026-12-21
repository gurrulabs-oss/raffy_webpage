// Bottom Play dock for the sleep pages: slides up once the hero is gone, hides while a closing Play band is on screen,
// the x closes it for the visit (sessionStorage). Without IntersectionObserver or on error it simply stays hidden.
(() => {
  const d = document.querySelector('[data-dock]'), hero = document.querySelector('.s-hero, .article-hero'), x = d && d.querySelector('.x');
  if (!d || !x) return;
  try { if (sessionStorage.getItem('sDockOff') === '1') return; } catch (e) { /* storage blocked */ }
  if (!hero || !('IntersectionObserver' in window)) return;
  d.hidden = false;
  let past = false; const over = new Set();
  const show = () => d.classList.toggle('on', past && !over.size);
  new IntersectionObserver(([e]) => { past = !e.isIntersecting && e.boundingClientRect.top < 0; show(); }).observe(hero);
  const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? over.add(e.target) : over.delete(e.target)); show(); });
  document.querySelectorAll('.sleep-cta').forEach(el => io.observe(el));
  x.addEventListener('click', () => { d.hidden = true; d.classList.remove('on'); try { sessionStorage.setItem('sDockOff', '1'); } catch (e) { /* ignore */ } });
  d.addEventListener('keydown', e => { if (e.key === 'Escape') x.click(); });
})();
