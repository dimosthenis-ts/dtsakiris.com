// Shared: smooth scroll, language switch, cursor, page transitions.
gsap.registerPlugin(ScrollTrigger);
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;

// smooth scroll (Lenis) wired to ScrollTrigger
let lenis = null;
if (!RM && window.Lenis) {
  lenis = new Lenis({ lerp: 0.11 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll('a[href*="#"]').forEach((a) => {
    const u = new URL(a.href, location.href);
    if (u.pathname === location.pathname && u.hash) a.addEventListener('click', (e) => { const t = document.querySelector(u.hash); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: 0, duration: 1.4 }); } });
  });
}

// language: each language has its own URL (/ and /el/); the switch is a plain link

// cursor: a disc that says "View" over work
const cur = document.querySelector('.cur');
if (cur && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const xTo = gsap.quickTo(cur, 'x', { duration: 0.4, ease: 'power3' }), yTo = gsap.quickTo(cur, 'y', { duration: 0.4, ease: 'power3' });
  addEventListener('pointermove', (e) => { xTo(e.clientX); yTo(e.clientY); });
  document.querySelectorAll('.tile, .rl, .nx').forEach((a) => {
    a.addEventListener('pointerenter', () => { cur.classList.add('on'); gsap.to(cur, { scale: 1, duration: 0.5, ease: 'expo.out' }); });
    a.addEventListener('pointerleave', () => gsap.to(cur, { scale: 0, duration: 0.35, ease: 'power3.in' }));
  });
}

// page transitions: a curtain in the colour of where you are going
const curtain = document.querySelector('.curtain');
gsap.set(curtain, { y: 0, yPercent: 100 }); // GSAP reads the CSS translateY(100%) as px; reset so yPercent alone drives it
const isLocal = (a) => a.host === location.host && !a.hash && !a.target && !a.href.startsWith('mailto');
document.querySelectorAll('a[href]').forEach((a) => {
  if (!isLocal(a) || RM) return;
  a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    curtain.style.background = a.dataset.color || '#fff';
    try { sessionStorage.setItem('cc', a.dataset.color || '#fff'); } catch (err) {}
    gsap.fromTo(curtain, { yPercent: 100 }, { yPercent: 0, duration: 0.7, ease: 'expo.inOut', onComplete: () => { location.href = a.href; setTimeout(() => gsap.set(curtain, { yPercent: 100 }), 4000); } });
  });
});
let cc = null; try { cc = sessionStorage.getItem('cc'); sessionStorage.removeItem('cc'); } catch (e) {}
if (cc && !RM) { curtain.style.background = cc; gsap.set(curtain, { yPercent: 0 }); gsap.to(curtain, { yPercent: -100, duration: 0.9, ease: 'expo.inOut', delay: 0.05 }); }
addEventListener('pageshow', (e) => { if (e.persisted) gsap.set(curtain, { yPercent: 100 }); });



// header: takes the text colour of whatever is under it, steps away while reading down
const hd = document.querySelector('.hd');
if (hd) {
  const zones = [...document.querySelectorAll('[data-hd]')];
  let lastY = scrollY;
  const paint = () => {
    const y = hd.offsetHeight / 2;
    let c = '#f2f0ec';
    for (const z of zones) { const r = z.getBoundingClientRect(); if (r.top <= y && r.bottom > y) c = z.dataset.hd; }
    hd.style.setProperty('--hc', c);
    const sy = scrollY;
    if (Math.abs(sy - lastY) > 6) { hd.classList.toggle('up', sy > lastY && sy > innerHeight * 0.6); lastY = sy; }
  };
  addEventListener('scroll', paint, { passive: true }); addEventListener('resize', paint); paint();
  hd.addEventListener('focusin', () => hd.classList.remove('up'));
}

// loops: the identities themselves, moving (Voltάρω assembles, the Βλάστη drop becomes the mark, the four doses)
const LOOPS = {
  voltaro(el) {
    const svg = el.querySelector('svg'), caps = svg.querySelectorAll(':scope > path:not(:last-child), :scope > circle');
    const bolt = svg.querySelector('mask polygon'), script = svg.querySelector(':scope > path:last-child');
    return gsap.timeline({ repeat: -1, repeatDelay: 0.6 })
      .set(svg, { autoAlpha: 1 }).set(script, { clipPath: 'inset(0% 100% 0% 0%)' })
      .from(caps, { y: -60, autoAlpha: 0, duration: 0.9, ease: 'expo.out', stagger: 0.1 }, 0.2)
      .from(bolt, { scale: 0, svgOrigin: '249 153', duration: 0.7, ease: 'back.out(2.2)' }, 0.8)
      .to(script, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'power2.inOut' }, 1.1)
      .to(svg, { autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, '+=2.4');
  },
  vlasti(el) {
    const d = el.querySelector('.drop'), m = el.querySelector('.mark');
    return gsap.timeline({ repeat: -1, repeatDelay: 1 })
      .set(m, { clipPath: 'circle(0% at 50% 66%)' })
      .fromTo(d, { top: '-20%', autoAlpha: 1, scale: 1 }, { top: '58%', duration: 0.9, ease: 'power2.in' })
      .to(d, { scale: 0, autoAlpha: 0, duration: 0.2 })
      .to(m, { clipPath: 'circle(75% at 50% 66%)', duration: 1.4, ease: 'expo.out' }, '<')
      .to(m, { clipPath: 'circle(0% at 50% 66%)', duration: 0.8, ease: 'expo.in' }, '+=2.2');
  },
  mati(el) {
    const s = el.querySelectorAll('svg');
    return gsap.timeline({ repeat: -1, repeatDelay: 1.2 })
      .fromTo(s, { scale: 0 }, { scale: 1, duration: 1, ease: 'back.out(1.8)', stagger: 0.18 })
      .to(s, { scale: 0, duration: 0.5, ease: 'power3.in', stagger: { each: 0.08, from: 'end' } }, '+=2.2');
  },
};
document.querySelectorAll('[data-loop]').forEach((el) => {
  const tl = LOOPS[el.dataset.loop]?.(el);
  if (!tl) return;
  if (RM) { tl.progress(0.5).pause(); return; }
  tl.pause();
  ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (st) => (st.isActive ? tl.play() : tl.pause()) });
});

// v4: loops play only while on screen (saves battery, keeps the page light)
(() => {
  const vs = [...document.querySelectorAll('video.mv')];
  if (!vs.length) return;
  const RMv = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target;
    if (e.isIntersecting && !RMv) { if (v.preload === 'none') v.preload = 'auto'; v.play().catch(() => {}); }
    else v.pause();
  }), { threshold: 0.15 });
  vs.forEach((v) => io.observe(v));
})();

// Phones only: start downloading a video a little before it is reached. Desktop keeps the behaviour above.
(() => {
  if (RM || !matchMedia('(max-width:760px)').matches || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.preload = 'auto'; io.unobserve(e.target); }
  }), { rootMargin: '75% 0px' });
  document.querySelectorAll('video.mv[preload="none"]').forEach((v) => io.observe(v));
})();

// Posters of videos further down load only when they come near the screen (hidden mobile/desktop twins never load).
(() => {
  const vs = [...document.querySelectorAll('video[data-poster]')];
  if (!vs.length) return;
  const set = (v) => { v.poster = v.dataset.poster; v.removeAttribute('data-poster'); };
  if (!('IntersectionObserver' in window)) { vs.forEach(set); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { set(e.target); io.unobserve(e.target); }
  }), { rootMargin: '1200px 0px' });
  vs.forEach((v) => io.observe(v));
})();
