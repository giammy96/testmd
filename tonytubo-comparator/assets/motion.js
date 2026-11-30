/* TonyTubo premium motion system — GSAP progressive enhancement */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gsap = window.gsap;
  if (!gsap || reduce) {
    window.TTMotion = { reveal(nodes) { nodes.forEach(node => node.classList.add('visible')); } };
    return;
  }
  if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
  const q = selector => document.querySelector(selector);
  const progress = q('.scroll-progress span');
  if (progress && window.ScrollTrigger) {
    gsap.to(progress, { scaleX: 1, ease: 'none', transformOrigin: 'left center',
      scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: .25 } });
  }
  const header = q('.header');
  if (header && window.ScrollTrigger) {
    window.ScrollTrigger.create({ start: 40, end: 99999,
      onUpdate: self => header.classList.toggle('is-scrolled', self.scroll() > 40) });
  }
  const aura = q('.pointer-aura');
  if (aura && window.matchMedia('(pointer:fine)').matches) {
    window.addEventListener('pointermove', event => {
      gsap.to(aura, { x: event.clientX, y: event.clientY, duration: .42, ease: 'power2.out' });
      aura.classList.add('is-visible');
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => aura.classList.remove('is-visible'));
  }
  const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
  intro.from('.header', { y: -24, opacity: 0, duration: .7 })
    .from('.hero-copy .eyebrow', { y: 18, opacity: 0, duration: .5 }, '-=.3')
    .from('.hero h1', { y: 52, opacity: 0, rotateX: -12, transformOrigin: '50% 100%', duration: 1.05 }, '-=.15')
    .from('.hero-copy > p, .hero-actions > *', { y: 22, opacity: 0, stagger: .12, duration: .65 }, '-=.5')
    .from('.hero-foot', { opacity: 0, y: 12, duration: .45 }, '-=.25')
    .from('.radar-core', { scale: .5, opacity: 0, rotate: -22, duration: 1.2, ease: 'elastic.out(1,.7)' }, '-=1')
    .from('.orbit', { scale: .6, opacity: 0, stagger: .14, duration: 1 }, '-=.95')
    .from('.float-chip, .orbit-label, .radar-spark', { scale: .4, opacity: 0, stagger: .065, duration: .55, ease: 'back.out(1.8)' }, '-=.7');
  gsap.to('.orbit-a', { rotate: 335, duration: 28, repeat: -1, ease: 'none' });
  gsap.to('.orbit-b', { rotate: -325, duration: 36, repeat: -1, ease: 'none' });
  gsap.to('.radar-core', { y: -9, duration: 2.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to('.chip-a', { y: -10, duration: 2.1, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to('.chip-b', { y: 9, duration: 2.6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to('.hero-glow', { scale: 1.18, opacity: .8, duration: 4.5, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to('.hero-grid', { y: 65, duration: 18, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to('.radar-cross', { rotate: 90, duration: 8, repeat: -1, ease: 'none' });
  if (window.ScrollTrigger) {
    gsap.from('.ticker', { clipPath: 'inset(0 50% 0 50%)', duration: 1.1, ease: 'power4.out',
      scrollTrigger: { trigger: '.ticker', start: 'top 90%', once: true } });
    gsap.from('.section-top > *', { y: 45, opacity: 0, stagger: .18, duration: .9, ease: 'power3.out',
      scrollTrigger: { trigger: '.section-top', start: 'top 82%', once: true } });
    gsap.from('.filter-panel', { y: 24, opacity: 0, duration: .7, ease: 'power3.out',
      scrollTrigger: { trigger: '.filter-panel', start: 'top 88%', once: true } });
    gsap.from('.responsible', { y: 55, opacity: 0, scale: .98, duration: .9,
      scrollTrigger: { trigger: '.responsible', start: 'top 85%', once: true } });
    gsap.from('footer > *', { y: 18, opacity: 0, stagger: .1, duration: .6,
      scrollTrigger: { trigger: 'footer', start: 'top 95%', once: true } });
  }
  const bindCard = node => {
    if (!window.matchMedia('(pointer:fine)').matches || node.dataset.tiltReady) return;
    node.dataset.tiltReady = '1';
    node.addEventListener('pointermove', event => {
      const rect = node.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      gsap.to(node, { rotateY: (px - .5) * 7, rotateX: (.5 - py) * 7,
        transformPerspective: 1000, duration: .35, ease: 'power2.out', overwrite: true });
      node.style.setProperty('--spot-x', (px * 100) + '%');
      node.style.setProperty('--spot-y', (py * 100) + '%');
    }, { passive: true });
    node.addEventListener('pointerleave', () => gsap.to(node, {
      rotateX: 0, rotateY: 0, duration: .7, ease: 'elastic.out(1,.55)' }));
  };
  window.TTMotion = {
    reveal(nodes) {
      nodes.forEach((node, index) => {
        if (node.dataset.motionReady) return;
        node.dataset.motionReady = '1';
        gsap.fromTo(node,
          { autoAlpha: 0, y: 64, scale: .91, rotateX: 8, transformPerspective: 1100, filter: 'blur(7px)' },
          { autoAlpha: 1, y: 0, scale: 1, rotateX: 0, filter: 'blur(0px)', duration: .95,
            delay: Math.min(index % 4, 3) * .085, ease: 'power3.out',
            onStart: () => node.classList.add('visible'),
            clearProps: 'transform,opacity,visibility,filter',
            onComplete: () => bindCard(node) }
        );
      });
    }
  };
  if (window.matchMedia('(pointer:fine)').matches) {
    const hero = q('.original-hero'), visual = q('.hero-visual');
    if (hero && visual) {
      hero.addEventListener('pointermove', event => {
        const rect = hero.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        gsap.to(visual, { x: x * 13, y: y * 10, duration: .7, ease: 'power2.out', overwrite: true });
      }, { passive: true });
      hero.addEventListener('pointerleave', () => gsap.to(visual, { x: 0, y: 0, duration: 1, ease: 'power3.out' }));
    }
  }
})();
