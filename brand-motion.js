/* One local animation engine, with static HTML as the complete fallback. */
(() => {
  'use strict';
  // The large composition expands only when the actual condensed font is ready.
  document.fonts?.ready.then(() => {
    const loaded = [...document.fonts].some(face => face.family.replaceAll('"', '') === 'Barlow Condensed' && face.status === 'loaded');
    if (loaded) document.documentElement.classList.add('mag-display-ready');
  });
  const { gsap, ScrollTrigger } = window;
  if (!gsap || !ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  let introShown = false;
  let purposeShown = false;
  const media = gsap.matchMedia();

  media.add({ motion: '(prefers-reduced-motion: no-preference)', fine: '(hover: hover) and (pointer: fine)', desktop: '(min-width: 761px)' }, context => {
    if (!context.conditions.motion) return;
    const dispose = [];
    const readingLine = document.querySelector('.mag-reading-line');
    if (readingLine) {
      gsap.to(readingLine, { scaleX: 1, ease: 'none', scrollTrigger: { id: 'mag-reading', start: 0, end: 'max', scrub: true, invalidateOnRefresh: true } });
    }

    const hero = document.querySelector('[data-champion-carousel]');
    const introArt = document.querySelector('.mag-first-art');
    if (hero && introArt && !introShown) {
      const lift = context.conditions.desktop ? 8 : 4;
      const intro = gsap.timeline({ paused: true, onComplete: () => gsap.set(introArt, { clearProps: 'transform' }) });
      intro.to(introArt, { y: -lift, duration: 1.2, ease: 'sine.inOut' })
        .to(introArt, { y: 0, duration: 1.2, ease: 'sine.inOut' })
        .to(introArt, { y: -lift / 3, duration: .7, ease: 'sine.inOut' })
        .to(introArt, { y: 0, duration: .7, ease: 'sine.inOut' });
      function showIntro() {
        if (introShown || document.hidden || !introArt.closest('.is-current')) return;
        introShown = true;
        intro.play();
      }
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) showIntro();
        else if (introShown) intro.progress(1).pause();
      }, { threshold: .3 });
      observer.observe(hero);
      function settle() { introShown = true; intro.progress(1).pause(); }
      function hide() { if (document.hidden && introShown) intro.progress(1).pause(); }
      hero.addEventListener('focusin', settle);
      document.addEventListener('visibilitychange', hide);
      dispose.push(() => { observer.disconnect(); hero.removeEventListener('focusin', settle); document.removeEventListener('visibilitychange', hide); });
    }

    const purpose = document.querySelector('.mag-purpose');
    const word = purpose?.querySelector('[data-brand-rise]');
    const track = purpose?.querySelector('.mag-growth-track');
    if (purpose && word && !purposeShown) {
      gsap.fromTo(word, { y: 22 }, {
        y: 0, duration: .72, ease: 'power3.out', clearProps: 'transform',
        scrollTrigger: { id: 'mag-purpose-rise', trigger: purpose, start: 'top 72%', once: true, onEnter: () => { purposeShown = true; } }
      });
    }
    if (purpose && track) {
      gsap.fromTo(track, { x: -16, opacity: .55 }, { x: 0, opacity: 1, ease: 'none', scrollTrigger: { id: 'mag-purpose-track', trigger: purpose, start: 'top 85%', end: 'center 40%', scrub: .4 } });
    }

    // A small response to the pointer makes the artwork feel physical, never distorted.
    if (context.conditions.fine) {
      const surfaces = [
        [document.querySelector('.mag-first-art'), document.querySelector('.mag-first-art img')],
        [document.querySelector('.mag-growth-board'), document.querySelector('.mag-growth-statement')],
        [document.querySelector('.program-hero-aside'), document.querySelector('.program-hero-aside > strong')]
      ];
      for (const [surface, target] of surfaces) {
        if (!surface || !target) continue;
        const xTo = gsap.quickTo(target, 'x', { duration: .35, ease: 'power3.out' });
        const yTo = gsap.quickTo(target, 'y', { duration: .35, ease: 'power3.out' });
        function move(event) {
          if (event.pointerType === 'touch' || document.hidden) return;
          const rect = surface.getBoundingClientRect();
          xTo(gsap.utils.clamp(-5, 5, (event.clientX - rect.left - rect.width / 2) / rect.width * 10));
          yTo(gsap.utils.clamp(-5, 5, (event.clientY - rect.top - rect.height / 2) / rect.height * 10));
        }
        function reset() { xTo(0); yTo(0); }
        surface.addEventListener('pointermove', move);
        surface.addEventListener('pointerleave', reset);
        surface.addEventListener('focusin', reset);
        dispose.push(() => { surface.removeEventListener('pointermove', move); surface.removeEventListener('pointerleave', reset); surface.removeEventListener('focusin', reset); xTo.tween.kill(); yTo.tween.kill(); });
      }
    }
    return () => dispose.forEach(cleanup => cleanup());
  });
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  if (!document.querySelector('.mag-2027')) {
    document.addEventListener('toggle', event => {
      if (event.target.matches?.('details')) ScrollTrigger.refresh();
    }, true);
  }
})();
