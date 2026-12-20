// Case pages: the hero settles, images open as you reach them, drawings explain themselves.
if (!RM) {
  const ch = document.querySelector('.ch');
  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .from('.ch-img img', { scale: 1.12, duration: 2.2 }, 0)
    .from('.ch-t span', { yPercent: 100, duration: 1.4 }, 0.25)
    .from('.ch-top', { autoAlpha: 0, y: 12, duration: 1 }, 0.5);
  gsap.to('.ch-img', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: ch, start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.ch-t', { yPercent: 30, ease: 'none', scrollTrigger: { trigger: ch, start: 'top top', end: 'bottom top', scrub: true } });

  gsap.from('.ci-b > *', { y: 50, autoAlpha: 0, duration: 1.2, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: '.ci', start: 'top 75%' } });

  // images open from a slit, and settle
  document.querySelectorAll('.f .m').forEach((m) => {
    const im = m.querySelector('img');
    gsap.timeline({ scrollTrigger: { trigger: m, start: 'top 88%' } })
      .fromTo(m, { clipPath: 'inset(14% 8% 14% 8%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.out' })
      .fromTo(im, { scale: 1.18 }, { scale: 1, duration: 1.8, ease: 'expo.out' }, 0);
  });

  // anatomy: dots appear, lines draw, words follow
  document.querySelectorAll('.anat').forEach((a) => {
    const an = a.querySelectorAll('.an');
    gsap.timeline({ scrollTrigger: { trigger: a, start: 'top 65%' } })
      .from(a.querySelector('svg'), { autoAlpha: 0, scale: 0.96, duration: 1.2, ease: 'expo.out' })
      .from([...an].map((x) => x.querySelector('i')), { scale: 0, duration: 0.6, ease: 'back.out(3)', stagger: 0.18 }, 0.4)
      .fromTo(an, { '--d': 0 }, { '--d': 1, duration: 0.8, ease: 'expo.out', stagger: 0.18 }, 0.6)
      .from([...an].map((x) => x.querySelector('.bi, span')), { autoAlpha: 0, y: 10, duration: 0.8, ease: 'expo.out', stagger: 0.18 }, 0.9);
  });

  // Με το μάτι: each word grows to its dose
  document.querySelectorAll('.mati-names .w svg').forEach((s, i) => gsap.from(s, { scale: 0, duration: 1.2, ease: 'back.out(1.6)', delay: i * 0.1, scrollTrigger: { trigger: s, start: 'top 90%' } }));
  // Magic Icon: the O fills with wine
  document.querySelectorAll('.mi-o img').forEach((w) => gsap.fromTo(w, { scale: 1 }, { scale: 1.7, ease: 'none', scrollTrigger: { trigger: w, start: 'top 80%', end: 'bottom 20%', scrub: true } }));
  // ΚΟΙΝΟ: the capitals arrive
  if (document.querySelector('.ko-caps')) gsap.from('.ko-caps b', { yPercent: 70, autoAlpha: 0, stagger: 0.04, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: '.ko-caps', start: 'top 75%' } });
  // Assist4You: icons fall onto the grid
  if (document.querySelector('.a4y-icons')) gsap.from('.a4y-icons img', { x: () => gsap.utils.random(-160, 160), y: () => gsap.utils.random(-90, 90), rotation: () => gsap.utils.random(-40, 40), autoAlpha: 0, duration: 1.3, ease: 'expo.out', stagger: 0.05, scrollTrigger: { trigger: '.a4y-icons', start: 'top 75%' } });
  // websites scroll themselves inside their frames as you pass them
  document.querySelectorAll('.scr').forEach((s) => {
    const im = s.querySelector('img');
    if (!im.complete) im.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
    gsap.to(im, { y: () => Math.min(0, -(im.offsetHeight - s.offsetHeight)), ease: 'none', scrollTrigger: { trigger: s, start: 'top 75%', end: 'bottom 10%', scrub: 0.6, invalidateOnRefresh: true } });
  });
  // next project: its title slides in
  if (document.querySelector('.mk')) gsap.from('.mk-a', { scale: 0.9, autoAlpha: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.mk', start: 'top 70%' } });
  gsap.from('.nx-t', { xPercent: 12, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.nx', start: 'top 70%' } });
}
