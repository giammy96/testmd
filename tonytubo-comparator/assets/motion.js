/* TonyTubo motion system — progressive enhancement, GSAP optional */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gsap = window.gsap;
  if (!gsap || reduce) {
    window.TTMotion = { reveal(nodes) { nodes.forEach(node => node.classList.add('visible')); } };
    return;
  }
  if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  const q = (selector) => document.querySelector(selector);
  const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
  intro.from('.header', { y: -24, opacity: 0, duration: .75 })
    .from('.hero-copy .eyebrow', { y: 18, opacity: 0, duration: .55 }, '-=.35')
    .from('.hero h1', { y: 48, opacity: 0, rotateX: -12, transformOrigin: '50% 100%', duration: 1.05 }, '-=.2')
    .from('.hero-copy > p, .hero-actions > *', { y: 22, opacity: 0, stagger: .12, duration: .65 }, '-=.55')
    .from('.hero-foot', { opacity: 0, y: 12, duration: .5 }, '-=.3')
    .from('.radar-core', { scale: .55, opacity: 0, rotate: -18, duration: 1.15, ease: 'elastic.out(1,.7)' }, '-=1.1')
    .from('.orbit', { scale: .65, opacity: 0, stagger: .15, duration: 1 }, '-=1')
    .from('.float-chip, .orbit-label, .radar-spark', { scale: .5, opacity: 0, stagger: .07, duration: .6, ease: 'back.out(1.8)' }, '-=.75');

  gsap.to('.orbit-a', { rotate: 335, duration: 28, repeat: -1, ease: 'none' });
  gsap.to('.orbit-b', { rotate: -325, duration: 36, repeat: -1, ease: 'none' });
  gsap.to('.radar-core', { y: -9, duration: 2.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to('.chip-a', { y: -10, duration: 2.1, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to('.chip-b', { y: 9, duration: 2.6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to('.hero-glow', { scale: 1.18, opacity: .8, duration: 4.5, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to('.ticker-track', { xPercent: -18, ease: 'none', scrollTrigger: { trigger: '.ticker', start: 'top bottom', end: 'bottom top', scrub: 1 } });

  if (window.ScrollTrigger) {
    gsap.from('.section-top > *', { y: 45, opacity: 0, stagger: .18, duration: .9, ease: 'power3.out',
      scrollTrigger: { trigger: '.section-top', start: 'top 82%', once: true } });
    gsap.from('.filter-panel', { y: 24, opacity: 0, duration: .7, ease: 'power3.out',
      scrollTrigger: { trigger: '.filter-panel', start: 'top 88%', once: true } });
    gsap.from('.responsible', { y: 55, opacity: 0, scale: .98, duration: .9, ease: 'power3.out',
      scrollTrigger: { trigger: '.responsible', start: 'top 85%', once: true } });
    gsap.from('footer > *', { y: 18, opacity: 0, stagger: .1, duration: .6,
      scrollTrigger: { trigger: 'footer', start: 'top 95%', once: true } });
  }

  window.TTMotion = {
    reveal(nodes) {
      nodes.forEach((node, index) => {
        if (node.dataset.motionReady) return;
        node.dataset.motionReady = '1';
        gsap.fromTo(node,
          { autoAlpha: 0, y: 54, scale: .94, rotateX: 5, transformPerspective: 900 },
          { autoAlpha: 1, y: 0, scale: 1, rotateX: 0, duration: .85,
            delay: Math.min(index % 4, 3) * .075, ease: 'power3.out',
            onStart: () => node.classList.add('visible'),
            clearProps: 'transform,opacity,visibility' }
        );
      });
    }
  };

  // Tiny pointer parallax on desktop only; no custom cursor or touch interference.
  if (window.matchMedia('(pointer:fine)').matches) {
    const hero = q('.original-hero');
    const visual = q('.hero-visual');
    if (hero && visual) {
      hero.addEventListener('pointermove', (event) => {
        const rect = hero.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        gsap.to(visual, { x: x * 13, y: y * 10, duration: .7, ease: 'power2.out', overwrite: true });
      }, { passive: true });
      hero.addEventListener('pointerleave', () => gsap.to(visual, { x: 0, y: 0, duration: 1, ease: 'power3.out' }));
    }
  }
})();
