// Home: the name settles, the reel plays the work, the grid filters, the index previews.
gsap.registerPlugin(Flip);

// name: always one line edge to edge, in either alphabet
const hx = document.querySelector('.hx-t');
const fitName = () => {
  if (!hx || innerWidth <= 900) { if (hx) hx.style.fontSize = ''; return; }
  const line = [...hx.children].find((c) => c.offsetParent !== null) || hx;
  hx.style.fontSize = '100px';
  const w = line.getBoundingClientRect().width, avail = hx.parentElement.clientWidth - 2;
  hx.style.fontSize = (100 * avail / w * 0.965) + 'px';
};
document.fonts.ready.then(fitName); addEventListener('resize', fitName); document.addEventListener('lang', fitName);

// name: each word rises out of its line
document.querySelectorAll('.hx-l').forEach((l) => (l.innerHTML = `<span>${l.textContent}</span>`));
if (!RM) {
  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .from('.hx-l > span', { yPercent: 105, duration: 1.4, stagger: 0.09 }, 0.1)
    .from('.hx-row p', { autoAlpha: 0, y: 14, duration: 1, stagger: 0.08 }, 0.5)
    .from('.reel', { clipPath: 'inset(12% 0% 0% 0%)', autoAlpha: 0, duration: 1.6 }, 0.45);
}

// reel: one project at a time, with a progress bar per project
const slides = [...document.querySelectorAll('.rl')], bars = [...document.querySelectorAll('.bars > i > i')];
let at = -1, timer = null;
const DUR = 4.2;
function show(n) {
  const prev = slides[at]; at = (n + slides.length) % slides.length; const s = slides[at];
  slides.forEach((x) => x.classList.remove('on'));
  if (prev && !RM) { gsap.set(prev, { zIndex: 1, clipPath: 'inset(0% 0% 0% 0%)' }); }
  gsap.set(s, { zIndex: 2 }); s.classList.add('on');
  if (!RM) {
    gsap.fromTo(s, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'expo.inOut', onComplete: () => prev && gsap.set(prev, { clipPath: 'inset(100% 0% 0% 0%)', zIndex: 0 }) });
    gsap.fromTo(s.querySelector('img'), { scale: 1.12 }, { scale: 1, duration: 1.8, ease: 'expo.out' });
    gsap.fromTo(s.querySelector('.rl-c'), { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, delay: 0.45, ease: 'expo.out' });
  }
  bars.forEach((b, i) => gsap.set(b, { scaleX: i < at ? 1 : 0 }));
  gsap.killTweensOf(bars[at]);
  if (!RM) gsap.fromTo(bars[at], { scaleX: 0 }, { scaleX: 1, duration: DUR, ease: 'none', onComplete: () => show(at + 1) });
}
if (slides.length) {
  show(0);
  if (RM) gsap.set(bars, { scaleX: 0 });
  document.querySelector('.bars').addEventListener('click', (e) => { const i = [...e.currentTarget.children].indexOf(e.target.closest('.bars > i')); if (i >= 0) show(i); });
}

// grid: filter by discipline, tiles move to their new places
const grid = document.querySelector('.grid'), tiles = [...document.querySelectorAll('.tile')];
document.querySelectorAll('.flt button').forEach((b) => b.addEventListener('click', () => {
  document.querySelectorAll('.flt button').forEach((x) => x.classList.toggle('on', x === b));
  const f = b.dataset.f, state = Flip.getState(tiles);
  tiles.forEach((t) => t.classList.toggle('hide', f !== 'all' && !t.dataset.tags.split(' ').includes(f)));
  grid.classList.toggle('fl', f !== 'all');
  Flip.from(state, { duration: RM ? 0 : 0.9, ease: 'expo.inOut', absolute: true, scale: true, onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.7 }), onLeave: (els) => gsap.to(els, { autoAlpha: 0, duration: 0.3 }), onComplete: () => ScrollTrigger.refresh() });
}));

// tiles open as they arrive
if (!RM) tiles.forEach((t) => {
  gsap.timeline({ scrollTrigger: { trigger: t, start: 'top 90%' } })
    .fromTo(t.querySelector('.tm'), { clipPath: 'inset(10% 6% 10% 6%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.out' })
    .fromTo(t.querySelector('.tm img'), { scale: 1.16 }, { scale: 1, duration: 1.8, ease: 'expo.out' }, 0)
    .from(t.querySelector('.tc'), { y: 20, autoAlpha: 0, duration: 1, ease: 'expo.out' }, 0.25);
});

// index: an image follows the pointer over each row
const ixp = document.querySelector('.ixp');
if (ixp && matchMedia('(hover: hover)').matches) {
  const pi = ixp.querySelector('img');
  const xTo = gsap.quickTo(ixp, 'x', { duration: 0.5, ease: 'power3' }), yTo = gsap.quickTo(ixp, 'y', { duration: 0.5, ease: 'power3' });
  document.querySelectorAll('.ixr').forEach((r) => {
    r.addEventListener('pointerenter', () => { pi.src = r.dataset.img; gsap.to(ixp, { autoAlpha: 1, scale: 1, duration: 0.4 }); });
    r.addEventListener('pointerleave', () => gsap.to(ixp, { autoAlpha: 0, scale: 0.92, duration: 0.3 }));
    r.addEventListener('pointermove', (e) => { xTo(e.clientX + 24); yTo(e.clientY - ixp.offsetHeight / 2); });
  });
}

if (!RM) {
  gsap.from('.ixr', { y: 30, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.06, scrollTrigger: { trigger: '.ix', start: 'top 70%' } });
  gsap.from('.about h2 > span, .ab-g > *', { y: 60, autoAlpha: 0, duration: 1.2, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: '.about', start: 'top 70%' } });
}
