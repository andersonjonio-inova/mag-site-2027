document.documentElement.classList.add('js');

const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu-principal');
const mobileLayout = window.matchMedia('(max-width: 1000px)');

function setMenu(open, returnFocus = false) {
  menuButton?.setAttribute('aria-expanded', String(open));
  menu?.classList.toggle('is-open', open);
  const label = menuButton?.querySelector('.sr-only');
  if (label) label.textContent = open ? 'Fechar menu' : 'Abrir menu';
  if (returnFocus) menuButton?.focus();
}

menuButton?.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
});

menu?.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link) return;
  const isMobile = mobileLayout.matches;
  setMenu(false);
  if (!isMobile) return;
  if (link.hash && link.pathname === window.location.pathname) {
    const destination = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    if (destination) {
      destination.setAttribute('tabindex', '-1');
      destination.focus({ preventScroll: true });
      destination.addEventListener('blur', () => destination.removeAttribute('tabindex'), { once: true });
    }
  } else if (link.target === '_blank') {
    menuButton?.focus();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
    setMenu(false, true);
  }
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.site-header') && menuButton?.getAttribute('aria-expanded') === 'true') {
    setMenu(false, menu?.contains(document.activeElement));
  }
});

menu?.addEventListener('focusout', (event) => {
  if (event.relatedTarget && !menu.contains(event.relatedTarget) && event.relatedTarget !== menuButton) {
    setMenu(false);
  }
});

mobileLayout.addEventListener('change', () => {
  setMenu(false, mobileLayout.matches && menu?.contains(document.activeElement));
});

// Only official MAG publications listed in the source inventory are allowed.
const approvedVideos = new Set(['sP6pWYrF158', 'fpol1ZPYuuc', 'jh4sWT_-8NI']);
document.querySelectorAll('[data-youtube-id]').forEach((button) => {
  if (!approvedVideos.has(button.dataset.youtubeId)) return;
  button.hidden = false;
  button.addEventListener('click', () => {
    const slot = button.closest('[data-video-slot]');
    if (!slot) return;
    const iframe = document.createElement('iframe');
    iframe.title = button.dataset.videoTitle;
    iframe.src = `https://www.youtube-nocookie.com/embed/${button.dataset.youtubeId}?rel=0`;
    iframe.allow = 'encrypted-media; picture-in-picture; fullscreen';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allowFullscreen = true;
    // No autoplay, downloads or YouTube requests before the visitor's action.
    const story = button.closest('article');
    if (window.MAGVideo?.open({ iframe, title: button.dataset.videoTitle, sourceUrl: story.querySelector('.source-link').href, summary: story.querySelector('p')?.textContent }, button)) return;
    slot.replaceChildren(iframe);
    iframe.focus();
  });
});

// The hero rotates only while it is visible and the visitor has not paused it.
const championCarousel = document.querySelector('[data-champion-carousel]');
if (championCarousel) {
  const slides = [...championCarousel.querySelectorAll('[data-champion-slide]')];
  const rotation = championCarousel.querySelector('[data-slide-rotation]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let playing = !reducedMotion.matches;
  let inView = true;
  let timer;
  let pointerRotationIntent;

  function stopTimer() {
    window.clearTimeout(timer);
    timer = undefined;
  }

  function schedule() {
    stopTimer();
    if (playing && inView && !document.hidden) {
      timer = window.setTimeout(() => showSlide(current + 1), 7000);
    }
  }

  function updateRotation() {
    rotation.querySelector('[data-rotation-label]').textContent = playing ? 'Pausar apresentação' : 'Reproduzir apresentação';
    rotation.setAttribute('aria-label', playing ? 'Pausar passagem automática dos destaques' : 'Reproduzir passagem automática dos destaques');
  }

  function pause() {
    playing = false;
    stopTimer();
    updateRotation();
  }

  function showSlide(index) {
    const next = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      // Inactive frames share the grid for a steady height, but cannot receive focus.
      slide.inert = i !== next;
      slide.setAttribute('aria-hidden', String(i !== next));
      slide.classList.toggle('is-current', i === next);
    });
    current = next;
    schedule();
  }

  // Preserve the intended action when pointer focus pauses the rotating region.
  rotation.addEventListener('pointerdown', () => { pointerRotationIntent = !playing; });
  rotation.addEventListener('pointercancel', () => { pointerRotationIntent = undefined; });
  rotation.addEventListener('click', (event) => {
    playing = event.detail && pointerRotationIntent !== undefined ? pointerRotationIntent : !playing;
    pointerRotationIntent = undefined;
    updateRotation();
    schedule();
  });

  championCarousel.addEventListener('focusin', pause);
  document.addEventListener('visibilitychange', schedule);
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) pause();
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      schedule();
    }, { threshold: 0.15 }).observe(championCarousel);
  }
  // The visual control strip is removed; keyboard users can still pause the motion.
  rotation.hidden = false;
  updateRotation();
  showSlide(0);
}

// Native links keep the trail usable without JavaScript; focus follows a chosen stop.
document.querySelectorAll('.route-jumps a').forEach(link => {
  link.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(link.hash.slice(1));
    target?.focus({ preventScroll: true });
  });
});

// Instagram players connect only after an explicit request, with direct-link fallback.
const instagramHighlights = new Set(['DVyrhuGkR-u', 'DP8nMyWjXFR', 'DNvjtJ04i6r']);
document.querySelectorAll('[data-instagram-id]').forEach(button => {
  if (!instagramHighlights.has(button.dataset.instagramId)) return;
  button.hidden = false;
  button.addEventListener('click', () => {
    const slot = button.closest('[data-instagram-slot]');
    if (!slot) return;
    const iframe = document.createElement('iframe');
    iframe.src = 'https://www.instagram.com/p/' + button.dataset.instagramId + '/embed/';
    iframe.title = 'Publicação oficial do MAG: ' + button.dataset.instagramTitle;
    iframe.allow = 'encrypted-media; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    const story = button.closest('article');
    if (window.MAGVideo?.open({ iframe, title: button.dataset.instagramTitle, sourceUrl: story.querySelector('.instagram-feature-copy > a').href, summary: document.getElementById(button.getAttribute('aria-describedby'))?.textContent }, button)) return;
    slot.replaceChildren(iframe);
    slot.classList.add('is-loaded');
    iframe.focus();
  });
});

// A small library stays readable without JavaScript; platform filters are optional.
const library = document.querySelector('#historias');
const libraryToolbar = library?.querySelector('[data-library-toolbar]');
if (library && libraryToolbar) {
  const buttons = [...libraryToolbar.querySelectorAll('[data-library-filter]')];
  const instagram = library.querySelector('.instagram-features');
  const youtube = library.querySelector('.stories-grid');
  const youtubeTitle = library.querySelector('.more-stories-title');
  const status = libraryToolbar.querySelector('#library-status');
  function showPlatform(platform) {
    instagram.hidden = platform === 'youtube';
    youtube.hidden = platform === 'instagram';
    youtubeTitle.hidden = youtube.hidden;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.libraryFilter === platform)));
    const count = (instagram.hidden ? 0 : instagram.querySelectorAll('.instagram-feature').length) + (youtube.hidden ? 0 : youtube.querySelectorAll('.video-story').length);
    status.textContent = count + ' vídeos ' + (platform === 'all' ? 'na videoteca.' : 'do ' + (platform === 'instagram' ? 'Instagram.' : 'YouTube.'));
    document.dispatchEvent(new Event('mag:layoutchange'));
  }
  buttons.forEach(button => button.addEventListener('click', () => showPlatform(button.dataset.libraryFilter)));
  window.addEventListener('hashchange', () => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target && library.contains(target) && target.closest('[hidden]')) { showPlatform('all'); target.scrollIntoView({ block: 'start' }); }
  });
  libraryToolbar.hidden = false;
  showPlatform('all');
}
