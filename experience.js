/* MAG: progressive enhancement with locally pinned GSAP + ScrollTrigger. */
(() => {
  'use strict';
  const { gsap, ScrollTrigger } = window;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const dialog = document.querySelector('[data-video-dialog]');
  const panel = dialog?.querySelector('.video-dialog-panel');
  const slot = dialog?.querySelector('[data-dialog-player]');
  const closeButton = dialog?.querySelector('[data-dialog-close]');
  let returnFocus;
  let closing = false;

  function finishClose() {
    if (dialog?.open) dialog.close();
  }

  function closeVideo() {
    if (!dialog?.open || closing) return;
    closing = true;
    if (gsap && !reducedMotion.matches) {
      gsap.killTweensOf(panel);
      gsap.to(panel, { opacity: 0, y: 8, duration: 0.16, ease: 'power1.in', onComplete: finishClose });
    } else finishClose();
  }

  if (dialog && typeof dialog.showModal === 'function') {
    window.MAGVideo = {
      open({ iframe, title, sourceUrl, summary }, trigger) {
        if (dialog.open) return false;
        returnFocus = trigger;
        closing = false;
        dialog.querySelector('#video-dialog-title').textContent = title;
        dialog.querySelector('[data-dialog-summary]').textContent = summary || '';
        dialog.querySelector('[data-dialog-source]').href = sourceUrl;
        dialog.dataset.platform = iframe.src.includes('instagram.com') ? 'instagram' : 'youtube';
        slot.replaceChildren(iframe);
        document.documentElement.classList.add('mag-video-open');
        dialog.showModal();
        closeButton.focus({ preventScroll: true });
        if (gsap && !reducedMotion.matches) {
          gsap.fromTo(panel, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out', clearProps: 'transform,opacity' });
        }
        return true;
      }
    };
    closeButton.addEventListener('click', closeVideo);
    dialog.addEventListener('cancel', event => { event.preventDefault(); closeVideo(); });
    dialog.addEventListener('click', event => { if (event.target === dialog) closeVideo(); });
    dialog.addEventListener('close', () => {
      slot.replaceChildren(); // Remove the player, stopping playback and its connections.
      document.documentElement.classList.remove('mag-video-open');
      if (gsap) { gsap.killTweensOf(panel); gsap.set(panel, { clearProps: 'transform,opacity' }); }
      closing = false;
      if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
      returnFocus = undefined;
    });
    reducedMotion.addEventListener('change', () => {
      if (!reducedMotion.matches || !gsap) return;
      gsap.killTweensOf(panel);
      gsap.set(panel, { clearProps: 'transform,opacity' });
      if (closing) finishClose();
    });
  }

  // Library failure never hides text, disables links or prevents the native dialog.
  if (!gsap || !ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  const navLinks = [...document.querySelectorAll('.nav-links > a[href^="#"]')];
  function markSection(id) {
    navLinks.forEach(link => {
      if (link.hash === '#' + id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  document.querySelectorAll('main > section[id], #historias').forEach(section => {
    ScrollTrigger.create({
      trigger: section,
      start: 'top 30%',
      end: 'bottom 30%',
      onToggle: self => { if (self.isActive) markSection(section.id); }
    });
  });

  const media = gsap.matchMedia();
  media.add({ motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 761px)', finePointer: '(hover: hover) and (pointer: fine)' }, context => {
    if (!context.conditions.motion) return;
    const route = document.querySelector('.route-main');
    if (!route) return;
    if (context.conditions.desktop) {
      const sequence = gsap.timeline({
        scrollTrigger: { trigger: route, start: 'top 82%', once: true },
        defaults: { duration: 0.38, ease: 'power2.out' }
      });
      sequence.fromTo('[data-route-reveal]', { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: 0.8, ease: 'power1.inOut' }, 0);
      sequence.fromTo('.trail-badge', { y: 14, opacity: 0.65 }, { y: 0, opacity: 1, stagger: 0.09, clearProps: 'transform,opacity' }, 0.08);
    } else {
      route.querySelectorAll('.trail-badge').forEach(badge => {
        gsap.fromTo(badge, { y: 10, opacity: 0.65 }, {
          y: 0, opacity: 1, duration: 0.32, ease: 'power2.out', clearProps: 'transform,opacity',
          scrollTrigger: { trigger: badge, start: 'top 88%', once: true }
        });
      });
    }
    // The same GSAP/ScrollTrigger capabilities observed on Inova, scoped to MAG's PAS.
    const pas = document.querySelector('.pas-layout');
    if (pas) {
      gsap.fromTo(pas.querySelectorAll('.pas-option'), { y: 16 }, {
        y: 0, duration: 0.42, stagger: 0.07, ease: 'power3.out', clearProps: 'transform',
        scrollTrigger: { trigger: pas, start: 'top 86%', once: true }
      });
    }

    const disposeInteractions = [];
    function bindFeedback(host, target) {
      if (!target) return;
      let pointerInside = false;
      let focused = false;
      let tween;
      function update() {
        const active = pointerInside || focused;
        tween?.kill();
        tween = gsap.to(target, { x: active ? 3 : 0, scale: active ? 1.02 : 1, duration: 0.18, ease: 'power2.out', overwrite: 'auto' });
      }
      function enter(event) { if (context.conditions.finePointer && event.pointerType !== 'touch') { pointerInside = true; update(); } }
      function leave() { pointerInside = false; update(); }
      function focus() { focused = true; update(); }
      function blur(event) { if (!host.contains(event.relatedTarget)) { focused = false; update(); } }
      host.addEventListener('pointerenter', enter);
      host.addEventListener('pointerleave', leave);
      host.addEventListener('focusin', focus);
      host.addEventListener('focusout', blur);
      disposeInteractions.push(() => {
        host.removeEventListener('pointerenter', enter);
        host.removeEventListener('pointerleave', leave);
        host.removeEventListener('focusin', focus);
        host.removeEventListener('focusout', blur);
        tween?.kill();
        gsap.set(target, { clearProps: 'transform' });
      });
    }
    document.querySelectorAll('.pas-option').forEach(row => bindFeedback(row, row.querySelector('.pas-number')));
    document.querySelectorAll('.route-branch').forEach(branch => bindFeedback(branch, branch.querySelector('.branch-badge')));
    // matchMedia reverts its animations/ScrollTriggers on motion or width changes.
    return () => disposeInteractions.forEach(dispose => dispose());
  });
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  document.addEventListener('mag:layoutchange', () => ScrollTrigger.refresh());
  document.addEventListener('toggle', event => {
    if (event.target.matches?.('.mag-method-details details, .faq-list details, .mag-more-reviews')) ScrollTrigger.refresh();
  }, true);
})();
