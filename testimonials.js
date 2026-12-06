/* One inline player; no third-party player or MP4 request before a click. */
(() => {
  'use strict';
  const library = document.querySelector('[data-mag-library]');
  if (!library) return;
  const screen = library.querySelector('[data-mag-screen]');
  const play = library.querySelector('[data-mag-play]');
  const items = [...library.querySelectorAll('[data-mag-video]')];
  const status = library.querySelector('[data-mag-playback-status]');
  const filters = [...library.querySelectorAll('[data-mag-filter]')];
  const allowed = new Set(['sP6pWYrF158','jh4sWT_-8NI','fpol1ZPYuuc','DVyrhuGkR-u','DNvjtJ04i6r','DP8nMyWjXFR']);
  const localFiles = new Set(['assets/videos/italo-boina-cmt.mp4','assets/videos/tres-aprovacoes.mp4','assets/videos/alem-do-ensino.mp4']);
  let current = items[0];

  function stopPlayer() {
    const video = screen.querySelector('video');
    if (video) { video.pause(); video.removeAttribute('src'); video.load(); }
    screen.replaceChildren();
  }

  function selectVideo(button, moveFocus = false) {
    if (!allowed.has(button.dataset.magId)) return;
    current = button;
    const card = button.closest('.mag-film');
    const source = card.querySelector('a').href;
    items.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    library.querySelector('[data-mag-active-title]').textContent = button.dataset.magTitle;
    library.querySelector('[data-mag-active-context]').textContent = button.dataset.magContext;
    library.querySelector('[data-mag-active-summary]').textContent = card.querySelector('[data-mag-summary]').textContent;
    library.querySelector('[data-mag-active-source]').href = source;
    status.textContent = '';
    stopPlayer();
    screen.dataset.platform = card.dataset.magPlatform;
    if (card.dataset.magPlatform === 'instagram' && localFiles.has(button.dataset.magSrc)) {
      const video = document.createElement('video');
      video.controls = true;
      video.playsInline = true;
      video.preload = 'none';
      video.poster = button.dataset.magPoster;
      video.src = button.dataset.magSrc;
      video.setAttribute('aria-label', button.dataset.magTitle);
      video.setAttribute('aria-describedby', 'active-video-summary');
      video.append('Seu navegador não reproduz este vídeo. Use o link para a publicação original abaixo.');
      video.addEventListener('error', () => { status.textContent = 'Não foi possível carregar o vídeo. Você pode assistir pela publicação original abaixo.'; }, { once: true });
      screen.append(video);
      video.play().catch(() => { if (video.isConnected && !video.error) status.textContent = 'Use o botão de reprodução do vídeo para começar.'; });
      if (moveFocus) video.focus({ preventScroll: true });
    } else {
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${button.dataset.magId}?rel=0&autoplay=1`;
      iframe.title = 'Vídeo do MAG: ' + button.dataset.magTitle;
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      screen.append(iframe);
      if (moveFocus) screen.focus({ preventScroll: true });
    }
    if (moveFocus) {
      const bounds = screen.getBoundingClientRect();
      if (bounds.top < 110 || bounds.bottom > window.innerHeight - 24) {
        screen.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      }
    }
    document.dispatchEvent(new Event('mag:layoutchange'));
  }

  play.hidden = false;
  play.addEventListener('click', () => selectVideo(current, true));
  items.forEach(button => {
    button.hidden = false;
    button.addEventListener('click', () => selectVideo(button, true));
  });
  library.querySelector('[data-mag-film-toolbar]').hidden = false;
  function filter(platform) {
    library.querySelectorAll('.mag-film').forEach(card => { card.hidden = platform !== 'all' && card.dataset.magPlatform !== platform; });
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.magFilter === platform)));
    const count = library.querySelectorAll('.mag-film:not([hidden])').length;
    library.querySelector('[data-mag-filter-status]').textContent = count + ' vídeos';
    document.dispatchEvent(new Event('mag:layoutchange'));
  }
  filters.forEach(button => button.addEventListener('click', () => filter(button.dataset.magFilter)));
  library.classList.add('is-ready');
  window.addEventListener('hashchange', () => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target?.matches('.mag-film[hidden]')) { filter('all'); target.scrollIntoView({ block: 'start' }); }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) screen.querySelector('video')?.pause();
  });
})();
