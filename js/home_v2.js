// Home: the surname changes alphabet; the reel follows it; each project panel shows its idea.
const flip = document.querySelector('.flip');
const reel = [...document.querySelectorAll('.hero-reel figure')];
let lat = false, ri = 0;

function nextReel() {
  if (reel.length < 2) return;
  const a = reel[ri], b = reel[(ri = (ri + 1) % reel.length)];
  gsap.set(reel, { zIndex: 0 }); gsap.set(a, { zIndex: 1 }); gsap.set(b, { zIndex: 2 });
  gsap.fromTo(b, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'expo.inOut' });
  gsap.fromTo(b.querySelector('img'), { scale: 1.15 }, { scale: 1, duration: 1.6, ease: 'expo.out' });
}

if (flip) {
  const diff = [...flip.querySelectorAll('.c:not(.same)')];
  const fit = (c, i) => (c.style.width = c.children[i].getBoundingClientRect().width + 'px');
  const swap = () => {
    lat = !lat; document.body.classList.toggle('lat', lat);
    gsap.utils.shuffle(diff.slice()).forEach((c, i) => {
      const [g, l] = c.children, to = lat ? l : g, from = lat ? g : l;
      gsap.timeline({ delay: i * 0.12, defaults: { duration: 0.85, ease: 'expo.inOut' } })
        .to(from, { yPercent: -110 }).fromTo(to, { yPercent: 110 }, { yPercent: 0 }, '<')
        .to(c, { width: to.getBoundingClientRect().width }, '<');
    });
    nextReel();
  };
  document.fonts.ready.then(() => {
    diff.forEach((c) => { fit(c, 0); gsap.set(c.children[1], { yPercent: 110, visibility: 'visible' }); });
    if (!RM) {
      gsap.timeline({ defaults: { ease: 'expo.out' } })
        .from(flip.querySelectorAll('.c > span:first-child'), { yPercent: 110, duration: 1.4, stagger: 0.06 }, 0.1)
        .from('.first', { yPercent: 60, autoAlpha: 0, duration: 1.2 }, 0.3)
        .from('.hero-reel', { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.4, ease: 'expo.inOut' }, 0.2)
        .from('.hero-top, .hero-note', { autoAlpha: 0, y: 16, duration: 1, stagger: 0.1 }, 0.6);
      setInterval(swap, 3600);
    }
  });
  addEventListener('resize', () => diff.forEach((c) => fit(c, lat ? 1 : 0)));
}

// panels: each idea plays while its panel is on screen; the panel underneath sinks back
const ideas = {
  voltaro(el) {
    // the real logo builds itself: capitals drop in, the bolt cuts the o, the Greek is written
    const svg = el.querySelector('svg'), caps = svg.querySelectorAll(':scope > path:not(:last-child), :scope > circle');
    const bolt = svg.querySelector('mask polygon'), script = svg.querySelector(':scope > path:last-child');
    return gsap.timeline({ repeat: -1, repeatDelay: 0.6 })
      .set(script, { clipPath: 'inset(0% 100% 0% 0%)' })
      .from(caps, { y: -60, autoAlpha: 0, duration: 0.9, ease: 'expo.out', stagger: 0.1 }, 0.2)
      .from(bolt, { scale: 0, svgOrigin: '249 153', duration: 0.7, ease: 'back.out(2.2)' }, 0.8)
      .to(script, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'power2.inOut' }, 1.1)
      .to(svg, { autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, '+=2.6')
      .set(svg, { autoAlpha: 1 });
  },
  vlasti(el) {
    const d = el.querySelector('.drop'), m = el.querySelector('.mark');
    return gsap.timeline({ repeat: -1, repeatDelay: 1.2 })
      .set(m, { clipPath: 'circle(0% at 50% 66%)' })
      .fromTo(d, { top: '-20%', autoAlpha: 1, scale: 1 }, { top: '58%', duration: 0.9, ease: 'power2.in' })
      .to(d, { scale: 0, autoAlpha: 0, duration: 0.2 })
      .to(m, { clipPath: 'circle(75% at 50% 66%)', duration: 1.4, ease: 'expo.out' }, '<')
      .to(m, { clipPath: 'circle(0% at 50% 66%)', duration: 0.8, ease: 'expo.in' }, '+=2.2');
  },
  mati(el) {
    return gsap.timeline({ repeat: -1, repeatDelay: 1.5 })
      .fromTo(el.querySelectorAll('svg'), { scale: 0 }, { scale: 1, duration: 1, ease: 'back.out(1.8)', stagger: 0.18 })
      .to(el.querySelectorAll('svg'), { scale: 0, duration: 0.5, ease: 'power3.in', stagger: { each: 0.08, from: 'end' } }, '+=2.4');
  },
  koino(el) {
    const b = el.querySelector('.b'), p = el.querySelector('.p');
    return gsap.timeline({ repeat: -1, yoyo: true, repeatDelay: 1.6 })
      .fromTo(b, { xPercent: -14, yPercent: -12 }, { xPercent: -1.4, yPercent: -1.1, duration: 1.6, ease: 'expo.inOut' })
      .fromTo(p, { xPercent: 14, yPercent: 12 }, { xPercent: 1.4, yPercent: 1.1, duration: 1.6, ease: 'expo.inOut' }, '<');
  },
  magic(el) {
    // the real cover: the camera moves in on the glass that is the O
    return gsap.timeline({ repeat: -1, yoyo: true, repeatDelay: 1.6 })
      .fromTo(el.querySelector('img'), { scale: 1 }, { scale: 2.1, duration: 3, ease: 'power2.inOut' }, 0.4);
  },
  assist4you(el) {
    const ic = el.querySelectorAll('img');
    return gsap.timeline({ repeat: -1, repeatDelay: 1.4 })
      .from(ic, { x: () => gsap.utils.random(-200, 200), y: () => gsap.utils.random(-140, 140), rotation: () => gsap.utils.random(-50, 50), scale: 0.6, autoAlpha: 0, duration: 1.3, ease: 'expo.out', stagger: 0.05 })
      .to(ic, { autoAlpha: 0, y: 20, duration: 0.5, stagger: 0.03 }, '+=2');
  },
  training(el) {
    const [c1, c2, c3] = el.querySelectorAll('.card');
    const bar = el.querySelector('.bar i');
    return gsap.timeline({ repeat: -1, repeatDelay: 1.2, defaults: { duration: 1, ease: 'expo.inOut' } })
      .to(c3, { top: '0%' }, 0.6).to(c1, { top: '36%' }, '<').to(c2, { top: '72%' }, '<')
      .to(bar, { width: '86%', duration: 1.2 }, '+=0.2')
      .to(c3, { top: '72%' }, '+=1.6').to(c1, { top: '0%' }, '<').to(c2, { top: '36%' }, '<').set(bar, { width: '62%' });
  },
};
document.querySelectorAll('.pn').forEach((pn, i, all) => {
  const make = ideas[pn.dataset.k];
  const tl = make ? make(pn.querySelector('.st')) : null;
  if (!tl) return;
  if (RM) { tl.progress(0.45).pause(); return; }
  tl.pause();
  ScrollTrigger.create({ trigger: pn, start: 'top 60%', end: 'bottom 20%', onToggle: (s) => (s.isActive ? tl.play() : tl.pause()) });
  if (i < all.length - 1 && innerWidth > 900) {
    gsap.to(pn.querySelector('.pn-in'), { scale: 0.92, yPercent: -4, opacity: 0.35, ease: 'none', scrollTrigger: { trigger: all[i + 1], start: 'top bottom', end: 'top top', scrub: true } });
  }
});

if (!RM) gsap.from('.about h2 > span, .ab-g > *', { y: 60, autoAlpha: 0, duration: 1.2, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: '.about', start: 'top 70%' } });
