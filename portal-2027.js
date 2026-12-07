/* Portal MAG 2027. O conteúdo é HTML completo; este script só acrescenta
   o seletor de turma, o tooltip do placar, a Rota Turbo em curva, a barra
   de chamada do celular e o movimento com papel narrativo.
   Motor: GSAP + ScrollTrigger 3.15.1 locais, com SplitText e Flip da mesma
   versão quando a página os carrega. Só transform e opacity. */
(() => {
  'use strict';
  const root = document.documentElement;
  const base = document.body.dataset.ptBase || '';
  // Raiz do site a partir do próprio script: serve também às páginas de curso.
  const SITE = document.currentScript ? new URL('.', document.currentScript.src) : new URL(base || './', location.href);
  root.classList.add('pt-js');

  // Rotas do portal. Centralizadas para que o seletor acompanhe as páginas novas.
  const ROUTES = {
    colegio: base + 'colegio/index.html',
    turbos: base + 'cursos/turbos/index.html',
    t3: base + 'cursos/3-turbo/index.html',
    t4: base + 'cursos/4-turbo/index.html',
    t5: base + 'cursos/5-turbo/index.html',
    t9: base + 'cursos/9-turbo/index.html',
    fenix: base + 'cursos/turma-fenix/index.html',
    aceleracao: base + 'cursos/aceleracao/index.html',
    pas: base + 'aulas-e-pas/index.html#pas',
    apoio: base + 'cursos/apoio-escolar/index.html',
    prova: base + 'prova-de-bolsas/index.html',
    // "Faça o seu agendamento!" leva direto ao calendário do site de agendamento (pedido de 06/12/2026).
    agendamento: 'https://prova-agendada.mageducacional.com.br/#agendamento',
    selecao: base + 'curso-selecao/index.html'
  };
  const WHATSAPP = { an: '556133261922', ac: '556133833093' };
  const UNIT_NAME = { an: 'Asa Norte', ac: 'Águas Claras' };

  function whatsapp(unit, program) {
    const text = `Olá! Quero conhecer ${program} no MAG ${UNIT_NAME[unit]} para 2027.`;
    return `https://wa.me/${WHATSAPP[unit]}?text=${encodeURIComponent(text)}`;
  }

  // Cada resposta usa apenas textos publicados pelo MAG (ver docs/NARRATIVA.md).
  function recommend(grade, goal) {
    const turbo = (n, route, text) => ({ title: `${n}º Turbo`, program: `o ${n}º Turbo`, text, route, routeLabel: `Conhecer o ${n}º Turbo`, units: ['an', 'ac'], bolsa: true, badge: `turbo-${n}` });
    switch (grade) {
      case 'infantil':
        return { title: 'Colégio MAG', program: 'a Educação Infantil do Colégio MAG', text: 'A base começa cedo, com Educação Infantil em período integral, das 7h às 19h, no Colégio MAG em Águas Claras.', route: ROUTES.colegio, routeLabel: 'Conhecer o Colégio', units: ['ac'], bolsa: false, note: 'Os Turbos começam no 3º ano.' };
      case '1-2':
        return { title: 'Colégio MAG', program: 'o Ensino Fundamental do Colégio MAG', text: 'No 1º e 2º ano, professores específicos de inglês, socioemocional, educação física, raciocínio lógico, educação financeira e eletivas. Período integral, das 7h às 19h.', route: ROUTES.colegio, routeLabel: 'Conhecer o Colégio', units: ['ac'], bolsa: false, note: goal === 'militar' ? 'A próxima etapa é o 3º Turbo, que começa a base para o 6º ano do colégio militar.' : '' };
      case '3':
        return Object.assign(turbo(3, ROUTES.t3, 'Hora de turbinar a base em Matemática, Língua Portuguesa e Produção Textual. É a primeira etapa da preparação para o 6º ano do colégio militar.'), { note: 'Na Prova de Bolsas, a 1ª parcela do 3º Turbo é integral e o desconto começa na 2ª.' });
      case '4':
        return Object.assign(turbo(4, ROUTES.t4, 'Uma acelerada em Matemática e Português para chegar forte ao 5º Turbo.'), { note: 'Na Prova de Bolsas, a 1ª parcela do 4º Turbo é integral e o desconto começa na 2ª.' });
      case '5':
        return Object.assign(turbo(5, ROUTES.t5, 'O ano de intensificar: preparação para o ingresso no 6º ano do Colégio Militar de Brasília, do Colégio Militar Tiradentes e do Colégio Militar Dom Pedro II.'), {
          note: 'A Prova de Bolsas vale para o 5º Turbo.',
          // Outra opção para o 5º ano, com o texto do cartão da Turma Fênix na Home (#fenix).
          alt: { stage: 'Outra opção para o 5º ano', title: 'Turma Fênix', badge: 'fenix', text: 'Preparação que intensifica Matemática, Língua Portuguesa e Produção Textual para o ingresso no 6º ano dos colégios militares e bolsas em colégios particulares.', route: ROUTES.fenix, routeLabel: 'Conhecer a Turma Fênix' }
        });
      case '6-8':
        return { title: 'Turmas de Aceleração', program: 'as Turmas de Aceleração', badge: 'aceleracao', text: 'Uma turbinada em Português e Matemática, com acompanhamento individualizado.', route: ROUTES.aceleracao, routeLabel: 'Conhecer a Aceleração', units: ['an', 'ac'], bolsa: false, note: goal === 'militar' ? 'Para o colégio militar, o próximo ingresso é na 1ª série do Ensino Médio, com o 9º Turbo.' : 'A Prova de Bolsas 2027 vale para 3º, 4º, 5º e 9º Turbo.' };
      case '9':
        if (goal === 'militar') return turbo(9, ROUTES.t9, 'Preparação para quem considera concorrer a vagas na 1ª série do Ensino Médio de colégios militares.');
        return { title: 'Acompanhamento escolar', program: 'o acompanhamento escolar', text: goal === 'pas' ? 'Fortalecer as disciplinas no 9º ano. O MAG PAS começa na 1ª série do Ensino Médio.' : 'Aulas particulares e acompanhamento em Português, Matemática, Inglês, Biologia, Química e Física.', route: ROUTES.apoio, routeLabel: 'Conhecer o acompanhamento', units: ['an', 'ac'], bolsa: false, note: 'Para o colégio militar, o caminho é o 9º Turbo.' };
      case 'medio':
        if (goal === 'militar') return { title: 'Curso Seleção', program: 'o Curso Seleção', text: 'Para escolas e academias militares, como a Escola Preparatória de Cadetes do Ar, o Colégio Naval, a Escola Preparatória de Cadetes do Exército, a Academia da Força Aérea, a Escola Naval e a Escola de Formação de Oficiais da Marinha Mercante, o Curso Seleção tem programas próprios, em outra marca e outro site.', route: ROUTES.selecao, routeLabel: 'Conhecer o Curso Seleção', otherBrand: true, units: [], bolsa: false };
        if (goal === 'pas') return { title: 'MAG PAS 1, 2 e 3', program: 'o MAG PAS', text: 'Aprofundamento dos conteúdos de cada série para as etapas do PAS/UnB.', route: ROUTES.pas, routeLabel: 'Conhecer o MAG PAS', units: ['an', 'ac'], bolsa: false };
        return { title: 'Acompanhamento escolar', program: 'o acompanhamento escolar', text: 'Aulas particulares e acompanhamento em Português, Matemática, Inglês, Biologia, Química e Física.', route: ROUTES.apoio, routeLabel: 'Conhecer o acompanhamento', units: ['an', 'ac'], bolsa: false };
      default:
        return null;
    }
  }

  // Parada correspondente na Rota Turbo da Home (o selo da turma vem de cada recomendação).
  const ROUTE_STOP = { infantil: 0, '1-2': 0, '3': 1, '4': 1, '5': 2, '6-8': 4, '9': 4 };
  function markRoute(gradeValue) {
    const stair = document.querySelector('#trilha [data-pt-stair]');
    if (!stair) return;
    const steps = stair.querySelectorAll('.pt-step');
    steps.forEach(step => step.classList.remove('is-match'));
    const index = ROUTE_STOP[gradeValue];
    if (index !== undefined && steps[index]) steps[index].classList.add('is-match');
  }

  const GRADE_LABEL = { infantil: 'Educação Infantil', '1-2': '1º ou 2º ano', '3': '3º ano', '4': '4º ano', '5': '5º ano', '6-8': '6º ao 8º ano', '9': '9º ano', medio: 'Ensino Médio' };
  const GOAL_LABEL = { militar: 'Colégio militar', base: 'Base e reforço', pas: 'PAS/UnB' };

  function el(tag, attrs = {}, text) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    if (text) node.textContent = text;
    return node;
  }

  // Botão "Faça o seu agendamento!": abre o calendário do site de agendamento em nova aba.
  function agendaLink() {
    const link = el('a', { class: 'button button-primary', href: ROUTES.agendamento, target: '_blank', rel: 'noopener noreferrer' }, 'Faça o seu agendamento! ');
    link.append(el('span', { class: 'sr-only' }, '(site de agendamento da Prova de Bolsas, nova aba)'), el('span', { 'aria-hidden': 'true' }, '↗'));
    return link;
  }

  const finder = document.querySelector('[data-pt-finder]');
  if (finder) {
    const grade = finder.querySelector('select');
    const result = finder.querySelector('[data-pt-result]');
    // Com Flip, o fundo do cartão (uma camada própria, só transform) acompanha a nova
    // altura, o selo desliza para o lugar e o texto novo entra por baixo.
    const canFlip = () => window.gsap && window.Flip && !reduced();
    let card = null;
    if (canFlip()) {
      window.gsap.registerPlugin(window.Flip);
      card = el('span', { class: 'pt-finder-card', 'aria-hidden': 'true' });
      finder.prepend(card);
      finder.classList.add('has-card');
    }
    function render(animate) {
      const goal = finder.querySelector('input[name="objetivo"]:checked')?.value || 'militar';
      const rec = recommend(grade.value, goal);
      const flip = animate && card && canFlip() && result.children.length > 0;
      const state = flip ? window.Flip.getState([card, ...result.querySelectorAll('[data-flip-id]')]) : null;
      result.replaceChildren();
      if (!rec) return;
      result.append(el('p', { class: 'pt-result-stage', 'data-flip-id': 'stage' }, `Em 2027: ${GRADE_LABEL[grade.value]} · ${GOAL_LABEL[goal]}`));
      if (rec.badge) {
        const img = el('img', { class: 'pt-result-badge', 'data-flip-id': 'badge', src: base + 'assets/trilha/' + rec.badge + '.svg', alt: '', width: '420', height: '170', decoding: 'async' });
        result.append(img);
      }
      result.append(el('h4', {}, rec.title));
      result.append(el('p', {}, rec.text));
      const tags = el('ul', { class: 'pt-result-tags', 'aria-label': 'Onde e como' });
      if (rec.units.length === 2) tags.append(el('li', {}, 'Asa Norte e Águas Claras'));
      if (rec.units.length === 1) tags.append(el('li', {}, UNIT_NAME[rec.units[0]]));
      if (rec.external || rec.otherBrand) tags.append(el('li', {}, 'Outra marca, outro site'));
      if (rec.bolsa) tags.append(el('li', { class: 'is-bolsa' }, 'Prova de Bolsas: até 50%'));
      result.append(tags);
      if (rec.note) result.append(el('p', {}, rec.note));
      const actions = el('div', { class: 'pt-result-actions' });
      if (rec.bolsa) {
        actions.append(agendaLink());
        actions.append(el('a', { class: 'pt-quiet', href: rec.route }, rec.routeLabel));
      } else if (rec.external) {
        const link = el('a', { class: 'button button-primary', href: rec.route, target: '_blank', rel: 'noopener noreferrer' }, rec.routeLabel);
        link.append(el('span', { class: 'sr-only' }, ' (abre cursoselecao.com.br em nova aba)'));
        actions.append(link);
      } else {
        actions.append(el('a', { class: 'button button-primary', href: rec.route }, rec.routeLabel));
      }
      for (const unit of rec.units) {
        const link = el('a', { class: 'pt-quiet', href: whatsapp(unit, rec.program), target: '_blank', rel: 'noopener noreferrer' }, `WhatsApp ${UNIT_NAME[unit]}`);
        link.append(el('span', { class: 'sr-only' }, ' (nova aba)'));
        actions.append(link);
      }
      result.append(actions);
      // Outra turma para a mesma série (5º ano: Turma Fênix), com selo, texto e link próprios.
      if (rec.alt) {
        const alt = el('div', { class: 'pt-result-alt' });
        alt.append(el('p', { class: 'pt-result-stage' }, rec.alt.stage));
        alt.append(el('img', { class: 'pt-result-badge', src: base + 'assets/trilha/' + rec.alt.badge + '.svg', alt: '', width: '420', height: '170', decoding: 'async' }));
        alt.append(el('h4', {}, rec.alt.title));
        alt.append(el('p', {}, rec.alt.text));
        alt.append(el('a', { class: 'pt-quiet', href: rec.alt.route }, rec.alt.routeLabel));
        result.append(alt);
      }
      markRoute(grade.value);
      if (state) {
        const small = window.matchMedia('(max-width: 767px)').matches;
        const duration = small ? .32 : .45;
        const entering = [...result.children].filter(child => !child.hasAttribute('data-flip-id'));
        // O texto novo só aparece quando o fundo já cresceu boa parte: nada surge fora do cartão.
        window.Flip.from(state, {
          targets: [card, ...result.querySelectorAll('[data-flip-id]'), ...entering],
          duration, ease: 'power3.inOut', scale: true,
          onEnter: items => window.gsap.fromTo(items, { opacity: 0, y: 12 }, { opacity: 1, y: 0, delay: duration * .5, duration: small ? .26 : .34, stagger: .04, ease: 'power2.out', clearProps: 'transform,opacity' })
        });
      } else if (animate && window.gsap && !reduced()) {
        window.gsap.fromTo(result, { y: 8, opacity: .35 }, { y: 0, opacity: 1, duration: .26, ease: 'power3.out', clearProps: 'transform,opacity' });
      }
    }
    grade.addEventListener('change', () => render(true));
    // Com Flip, um destaque amarelo desliza de uma opção para a outra.
    const chips = finder.querySelector('.pt-chips');
    let glow = null;
    if (chips && canFlip()) {
      glow = el('span', { class: 'pt-chip-glow', 'aria-hidden': 'true' });
      finder.querySelector('input[name="objetivo"]:checked')?.parentElement.prepend(glow);
      chips.classList.add('has-glow');
    }
    finder.querySelectorAll('input[name="objetivo"]').forEach(input => input.addEventListener('change', () => {
      render(true);
      if (glow && !reduced()) {
        const state = window.Flip.getState(glow);
        input.parentElement.prepend(glow);
        window.Flip.from(state, { duration: .38, ease: 'power3.inOut', scale: true });
      } else if (glow) {
        input.parentElement.prepend(glow);
      } else if (window.gsap && !reduced()) {
        window.gsap.fromTo(input.nextElementSibling, { scale: .94 }, { scale: 1, duration: .22, ease: 'power3.out', clearProps: 'transform' });
      }
    }));
    finder.addEventListener('submit', event => event.preventDefault());
    finder.hidden = false;
    render(false);
  }

  function reduced() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

  // Tooltip do placar: o mesmo valor que a tabela traz, no ponto apontado.
  document.querySelectorAll('[data-pt-chart]').forEach(chart => {
    const tip = el('div', { class: 'pt-tooltip', role: 'presentation' });
    tip.hidden = true;
    chart.append(tip);
    chart.querySelectorAll('.pt-seg').forEach(seg => {
      seg.addEventListener('pointerenter', () => {
        const box = seg.getBoundingClientRect();
        const host = chart.getBoundingClientRect();
        tip.textContent = `${seg.dataset.year} · ${seg.dataset.schoolName || seg.dataset.school}: ${seg.dataset.value} aprovações`;
        tip.style.left = `${box.left - host.left + box.width / 2}px`;
        tip.style.top = `${box.top - host.top}px`;
        tip.hidden = false;
      });
      seg.addEventListener('pointerleave', () => { tip.hidden = true; });
    });
  });

  // Rota Turbo: o traçado em degraus do HTML vira uma curva que sobe, como as
  // linhas dos impressos. Cada parada continua no mesmo ponto. Sem JS, fica o traçado reto.
  function curvePath(d) {
    const tokens = [...d.matchAll(/([MHV])\s*(-?[\d.]+)(?:[\s,]+(-?[\d.]+))?/g)];
    if (!tokens.length || tokens[0][1] !== 'M') return null;
    let x = Number(tokens[0][2]); let y = Number(tokens[0][3]);
    let out = `M${x} ${y}`;
    for (let i = 1; i < tokens.length; i++) {
      const [, cmd, value] = tokens[i];
      if (cmd === 'H') {
        const next = tokens[i + 1];
        if (next && next[1] === 'V') {
          const nx = Number(value); const ny = Number(next[2]);
          const r = Math.min(56, (nx - x) / 3);
          out += ` L${nx - 2 * r} ${y} C${nx - r} ${y} ${nx - r} ${ny} ${nx} ${ny}`;
          x = nx; y = ny; i++;
        } else { x = Number(value); out += ` L${x} ${y}`; }
      } else if (cmd === 'V') { y = Number(value); out += ` L${x} ${y}`; }
    }
    return out;
  }
  document.querySelectorAll('.pt-stair-line').forEach(svg => {
    svg.querySelectorAll('path').forEach(path => {
      const curved = curvePath(path.getAttribute('d') || '');
      if (curved) path.setAttribute('d', curved);
    });
  });

  // Sublinhado curvo: desenha-se quando a palavra aparece. Sem suporte, já vem pronto.
  const swooshes = document.querySelectorAll('.pt-swoosh');
  if (swooshes.length) {
    if (!('IntersectionObserver' in window) || reduced()) swooshes.forEach(item => item.classList.add('is-drawn'));
    else {
      const seen = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-drawn'); seen.unobserve(entry.target); }
      }), { threshold: .8 });
      swooshes.forEach(item => seen.observe(item));
    }
  }

  // Barra fixa do celular: as duas ações principais, depois da abertura e
  // fora da chamada final. Some do teclado e do leitor de tela quando escondida.
  (function dock() {
    if (document.querySelector('.pt-dock')) return;
    const here = location.pathname;
    const onColegio = /\/colegio\//.test(here);
    const vaga = onColegio ? '#contato' : new URL('index.html#unidades', SITE).href;
    const bar = el('nav', { class: 'pt-dock', 'aria-label': 'Ações rápidas' });
    bar.append(el('a', { class: 'button button-outline', href: vaga }, 'Quero a minha vaga!'));
    bar.append(agendaLink());
    bar.inert = true;
    bar.setAttribute('aria-hidden', 'true');
    document.body.append(bar);
    if (!('IntersectionObserver' in window)) return;
    const opening = document.querySelector('#topo, .pt-hero, .program-hero, main > section');
    const closing = [...document.querySelectorAll('.mag-final, .final-cta, footer')];
    let pastOpening = false; const visibleEnd = new Set();
    function update() {
      const on = pastOpening && visibleEnd.size === 0;
      bar.classList.toggle('is-on', on);
      bar.inert = !on;
      if (on) bar.removeAttribute('aria-hidden'); else bar.setAttribute('aria-hidden', 'true');
    }
    if (opening) new IntersectionObserver(([entry]) => { pastOpening = !entry.isIntersecting && entry.boundingClientRect.top < 0; update(); }).observe(opening);
    else pastOpening = true;
    const endWatch = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) visibleEnd.add(entry.target); else visibleEnd.delete(entry.target);
      update();
    }));
    closing.forEach(item => endWatch.observe(item));
  })();

  // Um som de cada vez na Home: o vídeo do hero e a videoteca (#historias) não tocam juntos.
  // 'play' não borbulha, por isso a escuta fica na captura. O YouTube da videoteca não avisa
  // quando toca, então o clique na videoteca pausa o vídeo do hero.
  document.addEventListener('play', event => {
    if (!(event.target instanceof HTMLMediaElement)) return;
    document.querySelectorAll('video, audio').forEach(other => { if (other !== event.target && !other.paused) other.pause(); });
  }, true);
  const heroVideo = document.querySelector('.pt-hh-video video');
  if (heroVideo) {
    document.querySelectorAll('[data-mag-play], [data-mag-video]').forEach(button => button.addEventListener('click', () => heroVideo.pause()));
    document.addEventListener('visibilitychange', () => { if (document.hidden) heroVideo.pause(); });
  }

  // Faixa da Prova de Bolsas no celular (até 860 px): uma frase por vez, trocando a cada 3,2 s enquanto
  // a faixa está na tela e a aba está aberta. O botão pausa e retoma (critério 2.2.2 do WCAG); desde 07/12/2026
  // ele fica fora da tela (portal-v2.css, seção 31) e aparece só com o foco do teclado. O foco num link
  // mostra a frase dele e segura a troca. Com "reduzir movimento", as frases ficam empilhadas.
  document.querySelectorAll('.pt-band [data-pt-band]').forEach(list => {
    const band = list.parentElement;
    const items = [...list.children];
    if (items.length < 2) return;
    const query = window.matchMedia('(max-width: 860px) and (prefers-reduced-motion: no-preference)');
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'pt-band-toggle';
    let index = 0, timer = 0, paused = false, visible = false, focused = false;
    const show = next => {
      index = (next + items.length) % items.length;
      items.forEach((item, i) => item.classList.toggle('is-active', i === index));
    };
    const label = () => {
      toggle.setAttribute('aria-pressed', String(paused));
      toggle.setAttribute('aria-label', paused ? 'Retomar as frases da faixa' : 'Pausar as frases da faixa');
    };
    const stop = () => { clearInterval(timer); timer = 0; };
    const start = () => {
      stop();
      if (band.classList.contains('is-carousel') && !paused && !focused && visible && !document.hidden) timer = setInterval(() => show(index + 1), 3200);
    };
    const setup = () => {
      const on = query.matches;
      band.classList.toggle('is-carousel', on);
      if (on) { if (!toggle.isConnected) band.append(toggle); show(index); label(); start(); }
      else { stop(); toggle.remove(); items.forEach(item => item.classList.remove('is-active')); }
    };
    toggle.addEventListener('click', () => { paused = !paused; label(); start(); });
    list.addEventListener('focusin', event => {
      const item = event.target.closest('li');
      if (!item || !band.classList.contains('is-carousel')) return;
      focused = true; show(items.indexOf(item)); stop();
    });
    list.addEventListener('focusout', () => { focused = false; start(); });
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start(); }).observe(band);
    document.addEventListener('visibilitychange', start);
    query.addEventListener('change', setup);
    setup();
  });

  const { gsap, ScrollTrigger } = window;
  if (!gsap || !ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  const SplitText = window.SplitText;
  if (SplitText) gsap.registerPlugin(SplitText);
  // Um sanfonado aberto muda a altura da página: as posições da rolagem são recalculadas.
  document.addEventListener('toggle', event => { if (event.target.matches && event.target.matches('details')) ScrollTrigger.refresh(); }, true);
  const media = gsap.matchMedia();

  media.add({ motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 861px)' }, context => {
    if (!context.conditions.motion) return;
    const cleanups = [];

    // Páginas internas: a mesma entrada curta no topo, uma vez.
    const enter = document.querySelector('[data-pt-enter]');
    if (enter && window.scrollY < 40) {
      const parts = [...enter.children].filter(child => !(SplitText && child.tagName === 'H1'));
      gsap.from(parts, { y: 16, opacity: 0, duration: .5, stagger: .08, ease: 'power3.out', clearProps: 'transform,opacity' });
    }

    // Títulos entram palavra por palavra, uma vez. O texto volta ao HTML original
    // ao terminar (revert), e o SplitText cuida do aria-label durante a animação.
    if (SplitText) {
      const heads = document.querySelectorAll('.pt-hero h1, .pt-section-head h2, .pt-trilha-head h2, .mag-final h2');
      heads.forEach(head => {
        const inView = head.getBoundingClientRect().top < window.innerHeight;
        if (inView && !head.closest('.pt-hero')) return;
        const split = SplitText.create(head, { type: 'words', mask: 'words' });
        gsap.from(split.words, {
          yPercent: 110, duration: .7, stagger: .045, ease: 'power3.out', delay: inView ? .1 : 0,
          scrollTrigger: inView ? undefined : { trigger: head, start: 'top 86%', once: true },
          onComplete: () => {
            split.revert();
            // O revert devolve o HTML original: o sublinhado volta sem a classe e é desenhado de novo.
            requestAnimationFrame(() => head.querySelectorAll('.pt-swoosh').forEach(item => item.classList.add('is-drawn')));
          }
        });
      });
    }

    // Faixa da Prova de Bolsas: anda para o lado com a rolagem, nunca sozinha. Com poucas
    // frases, as cópias se repetem até a faixa cobrir a tela inteira no fim do deslocamento
    // (30% da largura). Os links das cópias saem da ordem do Tab.
    document.querySelectorAll('[data-pt-band]').forEach(list => {
      if (!context.conditions.desktop) return;
      const originals = [...list.children];
      const clones = [];
      for (let round = 0; round < 4 && (round === 0 || list.scrollWidth * 0.7 < list.parentElement.clientWidth + 40); round++) {
        const copies = originals.map(item => {
          const copy = item.cloneNode(true);
          copy.setAttribute('aria-hidden', 'true');
          copy.querySelectorAll('a').forEach(link => { link.tabIndex = -1; });
          return copy;
        });
        list.append(...copies);
        clones.push(...copies);
      }
      gsap.fromTo(list, { xPercent: 0 }, { xPercent: -30, ease: 'none', scrollTrigger: { trigger: list.parentElement, start: 'top bottom', end: 'bottom top', scrub: .6 } });
      cleanups.push(() => clones.forEach(copy => copy.remove()));
    });
    // Faixas da bolsa: as barras crescem na proporção 50 para 40.
    const bars = document.querySelectorAll('.pt-tier-bar');
    if (bars.length) gsap.from(bars, { scaleX: 0, duration: .8, stagger: .15, delay: .35, ease: 'power3.out', clearProps: 'transform' });

    // Grupos que sobem em sequência ao entrar na tela (cartões, condições).
    document.querySelectorAll('[data-pt-rise]').forEach(group => {
      if (group.getBoundingClientRect().top < window.innerHeight) return;
      gsap.from(group.children, { y: 18, opacity: 0, duration: .45, stagger: .1, ease: 'power2.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: group, start: 'top 84%', once: true } });
    });

    // A escada se desenha com a rolagem e acende cada degrau ao passar por ele.
    document.querySelectorAll('[data-pt-stair]').forEach(stair => {
      const nodes = [...stair.querySelectorAll('.pt-node')];
      const lit = new Set();
      function light(progress) {
        nodes.forEach((node, index) => {
          const reached = progress >= index / Math.max(nodes.length - 1, 1) - .02;
          if (reached && !lit.has(index)) {
            lit.add(index);
            gsap.fromTo(node, { scale: .55 }, { scale: 1, duration: .38, ease: 'power3.out' });
          }
        });
      }
      const target = context.conditions.desktop ? stair.querySelector('[data-pt-stair-reveal]') : stair.querySelector('.pt-stair-rail');
      if (!target) return;
      // No computador, um marcador amarelo segue a ponta da linha acesa.
      const line = stair.querySelector('.pt-line-live');
      const svg = stair.querySelector('.pt-stair-line');
      let marker = null; let samples = [];
      if (context.conditions.desktop && line && svg) {
        const length = line.getTotalLength();
        for (let i = 0; i <= 240; i++) { const p = line.getPointAtLength(length * i / 240); samples.push([p.x, p.y]); }
        marker = el('span', { class: 'pt-marker', 'aria-hidden': 'true' });
        stair.append(marker);
        cleanups.push(() => marker.remove());
      }
      const view = svg ? svg.viewBox.baseVal : null;
      function moveMarker(progress) {
        if (!marker || !view) return;
        const x = view.width * progress;
        let y = samples[0][1];
        for (let i = 1; i < samples.length; i++) {
          if (samples[i][0] >= x) {
            const [x0, y0] = samples[i - 1]; const [x1, y1] = samples[i];
            y = x1 === x0 ? y1 : y0 + (y1 - y0) * (x - x0) / (x1 - x0);
            break;
          }
          y = samples[i][1];
        }
        const box = svg.getBoundingClientRect(); const host = stair.getBoundingClientRect();
        gsap.set(marker, { x: box.left - host.left + x * box.width / view.width, y: box.top - host.top + y * box.height / view.height });
      }
      const from = context.conditions.desktop ? { scaleX: 0, transformOrigin: '0% 50%' } : { scaleY: 0, transformOrigin: '50% 0%' };
      const to = context.conditions.desktop ? { scaleX: 1 } : { scaleY: 1 };
      gsap.fromTo(target, from, Object.assign(to, { ease: 'none', scrollTrigger: { trigger: stair, start: 'top 78%', end: context.conditions.desktop ? 'bottom 62%' : 'bottom 70%', scrub: .5, onUpdate: self => { light(self.progress); moveMarker(self.progress); } } }));
    });

    // Contadores: disparam uma vez, partindo de zero só se ainda estão fora da tela.
    document.querySelectorAll('[data-pt-count]').forEach(number => {
      const final = Number(number.dataset.ptCount);
      if (number.getBoundingClientRect().top < window.innerHeight) return;
      const counter = { value: 0 };
      number.textContent = '0';
      gsap.to(counter, { value: final, duration: 1.1, ease: 'power2.out', onUpdate: () => { number.textContent = Math.round(counter.value).toLocaleString('pt-BR'); }, scrollTrigger: { trigger: number, start: 'top 88%', once: true } });
    });

    // Colunas do placar crescem do eixo, ano a ano (49, 58, 121, 136), uma vez,
    // e cada total conta junto com a sua barra. O gráfico é aria-hidden: a tabela
    // ao lado guarda os números para leitores de tela.
    document.querySelectorAll('[data-pt-chart]').forEach(chart => {
      if (chart.getBoundingClientRect().top < window.innerHeight) return;
      const bars = [...chart.querySelectorAll('.pt-bar')];
      const totals = [...chart.querySelectorAll('.pt-col-total')];
      const finals = totals.map(total => total.textContent);
      const grow = gsap.timeline({ scrollTrigger: { trigger: chart, start: 'top 82%', once: true } });
      grow.from(bars, { scaleY: 0, duration: .8, stagger: .14, ease: 'power3.out', clearProps: 'transform' }, 0);
      totals.forEach((total, index) => {
        const end = Number(finals[index].replace(/\D/g, '')) || 0;
        const counter = { value: 0 };
        total.textContent = '0';
        grow.to(counter, { value: end, duration: .8, ease: 'power3.out', onUpdate: () => { total.textContent = String(Math.round(counter.value)); } }, index * .14);
      });
      cleanups.push(() => totals.forEach((total, index) => { total.textContent = finals[index]; }));
    });

    // Divisão das 136: a barra se compõe colégio a colégio.
    document.querySelectorAll('.pt-split').forEach(split => {
      if (split.getBoundingClientRect().top < window.innerHeight) return;
      gsap.from(split.children, { scaleX: 0, duration: .6, stagger: .2, ease: 'power2.out', clearProps: 'transform', scrollTrigger: { trigger: split, start: 'top 82%', once: true } });
    });

    // Linha do tempo: 1986 até hoje, como uma sequência só.
    document.querySelectorAll('[data-pt-timeline]').forEach(list => {
      const fill = list.querySelector('.pt-timeline-fill');
      const items = list.querySelectorAll('li');
      if (list.getBoundingClientRect().top < window.innerHeight) return;
      const sequence = gsap.timeline({ scrollTrigger: { trigger: list, start: 'top 80%', once: true } });
      // Na Home a linha do tempo é vertical (ao lado de Missão, Visão e Valores): o preenchimento desce.
      const vertical = list.classList.contains('pt-timeline-wrap--vertical');
      if (fill && (vertical || context.conditions.desktop)) sequence.from(fill, { [vertical ? 'scaleY' : 'scaleX']: 0, duration: 1.1, ease: 'power1.inOut' }, 0);
      sequence.from(items, { y: 12, opacity: 0, duration: .4, stagger: .18, ease: 'power2.out', clearProps: 'transform,opacity' }, .05);
    });

    return () => cleanups.forEach(fn => fn());
  });

  // Hero da Home. Estático (HTML e CSS) é a versão completa: slogan, linha da média,
  // 136 e o vídeo do MAG. Com movimento: entrada em menos de 1,5 s. Abaixo de 768 px,
  // versão leve, sem os riscos.
  const homeHero = document.querySelector('[data-pt-home-hero]');
  if (homeHero) {
    // A entrada toca uma vez por visita: girar o celular ou mudar a janela não a repete.
    let introPlayed = false;
    media.add({ motion: '(prefers-reduced-motion: no-preference)', small: '(max-width: 767px)' }, context => {
      if (!context.conditions.motion) return;
      const { small } = context.conditions;
      const undo = [];
      const atTop = window.scrollY < 40 && !introPlayed;
      introPlayed = true;
      const title = homeHero.querySelector('[data-pt-hh-title]');
      const rule = homeHero.querySelector('.pt-hh-rule');
      const ruleLabel = homeHero.querySelector('.pt-hh-rule-label');
      const count = homeHero.querySelector('[data-pt-hh-count]');
      const copyParts = homeHero.querySelectorAll('.pt-hh-eyebrow, .pt-hh-lead, .pt-hh-count, .pt-hh-tagline, .pt-hh-actions, .pt-hh-video');

      if (atTop) {
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
        intro.from(rule, { scaleX: 0, transformOrigin: '0% 50%', duration: .45, ease: 'power2.out' }, 0)
          .from(ruleLabel, { opacity: 0, duration: .3 }, .3)
          .from(copyParts, { y: 14, opacity: 0, duration: .5, stagger: .06, clearProps: 'transform,opacity' }, .2);
        if (SplitText && title) {
          // As palavras sobem de baixo da linha; "acima" sobe um pouco mais, com back.out.
          const split = SplitText.create(title, { type: 'words', mask: 'words', ignore: '.sr-only' });
          const acima = title.querySelector('.pt-hh-acima');
          const acimaWords = acima ? split.words.filter(word => acima.contains(word) || word.contains(acima)) : [];
          const others = split.words.filter(word => !acimaWords.includes(word));
          // As máscaras cortam só embaixo (a linha de onde as palavras saem): acentos e o
          // salto de "acima" ficam visíveis em cima.
          split.words.forEach(word => {
            const mask = word.parentElement;
            if (mask && mask !== title && mask !== acima) gsap.set(mask, { overflow: 'visible', clipPath: 'inset(-60% -12% 0 -12%)' });
          });
          if (acima) gsap.set(acima, { y: 0 });
          intro.from(others, { yPercent: 115, duration: .6, stagger: .07 }, .12);
          if (acimaWords.length) intro.fromTo(acimaWords, { yPercent: 115 }, { yPercent: -12, duration: .7, ease: 'back.out(2.4)' }, .3);
          // No fim, o HTML volta ao original (o CSS já deixa "acima" elevado).
          const restore = () => {
            split.revert();
            const raised = title.querySelector('.pt-hh-acima');
            if (raised) gsap.set(raised, { clearProps: 'transform' });
          };
          intro.eventCallback('onComplete', restore);
          undo.push(restore);
        }
        if (count) {
          const end = Number(count.dataset.ptHhCount) || 0;
          const counter = { value: 0 };
          count.textContent = '0';
          intro.to(counter, { value: end, duration: 1.1, ease: 'power2.out', onUpdate: () => { count.textContent = String(Math.round(counter.value)); } }, .25);
          undo.push(() => { count.textContent = String(end); });
        }
        // Riscos de velocidade: cruzam o fundo uma única vez (só no computador).
        if (!small) {
          homeHero.querySelectorAll('.pt-hh-streak').forEach((streak, index) => {
            const pass = gsap.timeline();
            pass.fromTo(streak, { scaleX: 0, opacity: 0, transformOrigin: '0% 50%' }, { scaleX: 1, opacity: .9, duration: .42, ease: 'power2.in' })
              .set(streak, { transformOrigin: '100% 50%' })
              .to(streak, { scaleX: 0, opacity: 0, duration: .42, ease: 'power2.out' });
            intro.add(pass, .05 + index * .12);
          });
        }
        undo.push(() => intro.progress(1).kill());
      }
      return () => undo.forEach(fn => fn());
    });
  }

  // Muro de conquistas (Home, #trilha). Estático é a versão completa: as seis artes paradas.
  // Com movimento, as colunas sobem em loop contínuo, cada uma numa velocidade, com botão
  // para pausar; abaixo de 768 px o muro anda mais devagar.
  const wall = document.querySelector('[data-pt-wall]');
  if (wall) {
    const wallChoice = { paused: false };
    media.add({ motion: '(prefers-reduced-motion: no-preference)', small: '(max-width: 767px)' }, context => {
      if (!context.conditions.motion) return;
      return runWall(wall, context.conditions.small, wallChoice);
    });
  }

  // choice guarda a pausa pedida pela pessoa fora do contexto do matchMedia: girar o
  // celular refaz o muro, mas não o põe para andar de novo (WCAG 2.2.2).
  function runWall(wall, small, choice) {
    const box = wall.querySelector('.pt-wall-cols');
    const cols = [...wall.querySelectorAll('[data-pt-wall-col]')];
    const toggle = wall.querySelector('[data-pt-wall-toggle]');
    if (!box || !cols.length) return () => {};
    let loop = null; let clones = []; let userPaused = choice.paused; let inView = true; let hovering = false;
    const speeds = small ? [11, 15, 13] : [20, 28, 24]; // px por segundo
    function sync() {
      if (!loop) return;
      if (userPaused || !inView || hovering || document.hidden) loop.pause(); else loop.resume();
    }
    function build() {
      // Leituras primeiro, depois escritas.
      const height = box.offsetHeight;
      const gap = parseFloat(getComputedStyle(cols[0]).rowGap) || 0;
      const periods = cols.map(col => col.scrollHeight + gap);
      box.style.height = height + 'px';
      wall.classList.add('is-moving');
      cols.forEach(col => {
        const originals = [...col.children];
        for (let copy = 0; copy < 2; copy++) {
          originals.forEach(item => {
            const clone = item.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            clone.querySelectorAll('img').forEach(img => { img.alt = ''; img.loading = 'lazy'; });
            col.append(clone);
            clones.push(clone);
          });
        }
      });
      loop = gsap.timeline();
      cols.forEach((col, index) => {
        const period = periods[index];
        const wrapY = gsap.utils.wrap(-period, 0);
        loop.to(col, { y: '-=' + period, duration: period / speeds[index % speeds.length], ease: 'none', repeat: -1, modifiers: { y: gsap.utils.unitize(wrapY) } }, 0);
      });
      sync();
    }
    function teardown() {
      if (loop) loop.kill();
      loop = null;
      clones.forEach(clone => clone.remove());
      clones = [];
      gsap.set(cols, { clearProps: 'transform' });
      box.style.height = '';
      wall.classList.remove('is-moving');
    }
    build();
    const label = () => (userPaused ? 'Retomar o muro' : 'Pausar o muro');
    if (toggle) {
      toggle.hidden = false;
      toggle.textContent = label();
    }
    function onToggle() {
      userPaused = !userPaused;
      choice.paused = userPaused;
      toggle.textContent = label();
      sync();
    }
    function onEnter() { hovering = true; sync(); }
    function onLeave() { hovering = false; sync(); }
    toggle?.addEventListener('click', onToggle);
    box.addEventListener('pointerenter', onEnter);
    box.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', sync);
    const watch = ScrollTrigger.create({ trigger: wall, start: 'top bottom', end: 'bottom top', onToggle: self => { inView = self.isActive; sync(); } });
    // onToggle só dispara quando o estado muda: se o muro nasce fora da tela (página aberta
    // mais abaixo, celular girado no meio da página), começa parado.
    inView = ScrollTrigger.isInViewport(wall);
    sync();
    // Largura mudou (giro do celular, janela): mede de novo e recomeça.
    let lastWidth = box.offsetWidth; let timer = 0;
    const resize = new ResizeObserver(() => {
      if (Math.abs(box.offsetWidth - lastWidth) < 2) return;
      clearTimeout(timer);
      timer = setTimeout(() => { lastWidth = box.offsetWidth; teardown(); lastWidth = box.offsetWidth; build(); }, 200);
    });
    resize.observe(wall);
    return () => {
      clearTimeout(timer);
      resize.disconnect();
      watch.kill();
      toggle?.removeEventListener('click', onToggle);
      box.removeEventListener('pointerenter', onEnter);
      box.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', sync);
      teardown();
      if (toggle) toggle.hidden = true;
    };
  }

  document.fonts?.ready.then(() => ScrollTrigger.refresh());
})();
