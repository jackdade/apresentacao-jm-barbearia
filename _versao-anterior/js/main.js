/* ArquiDecor · conceito "Prancha de marcenaria" (vanilla, sem dependências) */
(() => {
  // PROTÓTIPO: número fictício. Com DEMO = true o formulário não abre o WhatsApp.
  const WHATSAPP = '5549900000000';
  const DEMO = true;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* ---------- Hero: 4 projetos, cada um desenho -> real, em ciclo ---------- */
  const hero = $('[data-hero]');
  const board = $('[data-board]');
  const projects = $$('[data-project]');
  const navBtns = $$('[data-goto]');
  const T_DRAW = 250, T_REAL = 2600, T_HOLD = 5200; // ms
  const CYCLE = T_REAL + T_HOLD;
  board.style.setProperty('--cycle', `${CYCLE}ms`);
  projects.forEach((pr) => $$('.dw path', pr).forEach((p, i) => { p.setAttribute('pathLength', '1'); p.style.setProperty('--i', i); }));

  let cur = 0, timers = [], paused = false, visible = true;
  const clear = () => { timers.forEach(clearTimeout); timers = []; };
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const setReal = (on) => {
    projects[cur].classList.toggle('is-real', on);
    board.classList.toggle('is-real-now', on);
    hero.classList.toggle('is-real-now', on);
  };
  const markNav = () => navBtns.forEach((b, i) => {
    b.classList.remove('is-active');
    b.classList.toggle('is-done', i < cur);
    b.setAttribute('aria-current', i === cur ? 'true' : 'false');
    if (i === cur) { void b.offsetWidth; b.classList.add('is-active'); }
  });
  const schedule = () => {
    clear();
    if (paused || !visible || reduce) return;
    later(() => show(cur + 1), CYCLE);
  };
  const show = (n, instant = false) => {
    const prev = projects[cur];
    const next = (n + projects.length) % projects.length;
    if (next !== cur) {
      prev.classList.remove('is-current');
      prev.classList.add('is-leaving');
      setTimeout(() => { if (!prev.classList.contains('is-current')) prev.classList.remove('is-leaving', 'is-drawn', 'is-real'); }, 1150);
    }
    cur = next;
    const p = projects[cur];
    p.classList.remove('is-leaving', 'is-drawn', 'is-real');
    p.classList.add('is-current');
    setReal(false);
    markNav();
    if (instant) { p.classList.add('is-drawn'); setReal(true); return; }
    later(() => p.classList.add('is-drawn'), T_DRAW);
    later(() => setReal(true), T_REAL);
    if (!paused && visible) later(() => show(cur + 1), CYCLE);
  };

  navBtns.forEach((b) => b.addEventListener('click', () => {
    paused = false; board.classList.remove('is-paused');
    clear(); show(+b.dataset.goto);
  }));
  // Pausa quando o hero sai da tela ou a aba fica oculta
  new IntersectionObserver(([en]) => {
    const was = visible; visible = en.isIntersecting;
    board.classList.toggle('is-paused', paused || !visible);
    if (!visible) { clear(); return; }
    if (!was && !paused && !reduce) { if (projects[cur].classList.contains('is-real')) schedule(); else show(cur); }
  }, { threshold: 0.2 }).observe(board);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { clear(); board.classList.add('is-paused'); }
    else if (!paused) { board.classList.remove('is-paused'); if (projects[cur].classList.contains('is-real')) schedule(); else show(cur); }
  });

  if (reduce) {
    hero.classList.add('is-in');
    show(0, true);
  } else {
    requestAnimationFrame(() => { hero.classList.add('is-in'); show(0); });
  }

  /* ---------- Header some ao descer ---------- */
  const header = $('[data-header]');
  let lastY = window.scrollY;
  const onHeader = (y) => {
    const menuOpen = document.body.classList.contains('menu-open');
    header.classList.toggle('is-hidden', !menuOpen && y > lastY && y > 400);
    lastY = y;
  };

  /* ---------- Menu ---------- */
  const menuBtn = $('[data-menu-btn]');
  const menu = $('[data-menu]');
  const setMenu = (open) => {
    menuBtn.setAttribute('aria-expanded', String(open));
    $('.sr', menuBtn).textContent = open ? 'Fechar menu' : 'Abrir menu';
    menu.hidden = !open;
    document.body.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); } });

  /* ---------- Revelações ---------- */
  $$('.head, .fact, .care__item, .voice, .faq details, .plan__total, .contact__intro, .form, .chips, .piece figcaption').forEach((el) => el.classList.add('rv'));
  $$('.piece__img').forEach((el) => el.classList.add('rv-clip'));
  const io = new IntersectionObserver((ens) => ens.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add('in');
    io.unobserve(en.target);
  }), { threshold: 0.15, rootMargin: '0px 0px -5% 0px' });
  $$('.rv, .rv-clip, [data-gantt]').forEach((el, i) => {
    if (el.classList.contains('rv')) el.style.transitionDelay = `${(i % 4) * 60}ms`;
    io.observe(el);
  });

  /* ---------- Contadores ---------- */
  const fmt = new Intl.NumberFormat('pt-BR');
  const cio = new IntersectionObserver((ens) => ens.forEach((en) => {
    if (!en.isIntersecting) return;
    cio.unobserve(en.target);
    const el = en.target;
    const end = +el.dataset.count;
    const startV = end > 1900 && end < 2100 ? end - 25 : 0; // ano conta a partir de perto
    const t0 = performance.now(), dur = 1600;
    const step = (t) => {
      const p = clamp((t - t0) / dur);
      const v = Math.round(startV + (end - startV) * (1 - Math.pow(1 - p, 3)));
      el.textContent = end > 1900 && end < 2100 ? String(v) : fmt.format(v);
      if (p < 1) requestAnimationFrame(step);
    };
    if (!reduce) requestAnimationFrame(step);
  }), { threshold: 0.6 });
  $$('[data-count]').forEach((el) => cio.observe(el));

  /* ---------- Índice: imagem segue o cursor (desktop) ---------- */
  const fl = $('[data-float]');
  const flImg = $('[data-float-img]');
  const canHover = window.matchMedia('(hover: hover) and (min-width: 641px)').matches;
  if (canHover && !reduce) {
    let mx = 0, my = 0, x = 0, y = 0, raf = null;
    const tick = () => {
      x += (mx - x) * 0.16; y += (my - y) * 0.16;
      fl.style.transform = `translate3d(${x - 150}px, ${y - 190}px, 0) rotate(${clamp((mx - x) * 0.05, -6, 6)}deg)`;
      raf = Math.abs(mx - x) + Math.abs(my - y) > 0.5 ? requestAnimationFrame(tick) : null;
    };
    $$('.index__row').forEach((row) => {
      row.addEventListener('mouseenter', (e) => {
        flImg.src = row.dataset.img;
        if (!fl.classList.contains('is-on')) { x = mx = e.clientX; y = my = e.clientY; }
        fl.classList.add('is-on');
      });
      row.addEventListener('mouseleave', () => fl.classList.remove('is-on'));
      row.addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; if (!raf) raf = requestAnimationFrame(tick); });
    });
  }

  /* ---------- CTA fixo no celular ---------- */
  const mCta = $('[data-mobile-cta]');
  const contact = $('#contato');
  const onCta = (y) => {
    const r = contact.getBoundingClientRect();
    mCta.classList.toggle('is-hidden', y < window.innerHeight * 0.8 || r.top < window.innerHeight);
  };

  /* ---------- WhatsApp (todos os botões data-wa) ---------- */
  const toast = $('[data-toast]');
  let toastT;
  const openWA = (text) => {
    if (DEMO) {
      toast.textContent = `Protótipo: abriria o WhatsApp da loja com a mensagem: “${text}”`;
      toast.classList.add('is-on');
      clearTimeout(toastT);
      toastT = setTimeout(() => toast.classList.remove('is-on'), 5200);
      return;
    }
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };
  $$('[data-wa]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); openWA(a.dataset.wa); }));

  /* ---------- Orçamento: sem valores no site, vira mensagem pronta no WhatsApp ---------- */
  const form = $('[data-form]');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = form.nome.value.trim();
    const cidade = form.cidade.value.trim();
    const amb = form.ambiente.value.toLowerCase();
    const quem = nome ? `Olá! Sou ${nome}${cidade ? `, de ${cidade}` : ''}.` : `Olá!${cidade ? ` Sou de ${cidade}.` : ''}`;
    openWA(`${quem} Quero um orçamento para ${amb === 'casa inteira' ? 'a casa inteira' : amb}.`);
  });

  /* ---------- Mira da prancheta (desktop) ---------- */
  const xh = $('[data-xhair]');
  if (xh && board && matchMedia('(hover: hover)').matches) {
    const out = $('[data-xhair-out]');
    const mm = new Intl.NumberFormat('pt-BR');
    board.addEventListener('pointermove', (e) => {
      const r = board.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      xh.style.setProperty('--x', x + 'px');
      xh.style.setProperty('--y', y + 'px');
      // escala fictícia da prancha: largura do quadro = 3.600 mm, altura = 2.700 mm
      out.textContent = `X ${mm.format(Math.round(x / r.width * 360) * 10)} · Y ${mm.format(Math.round((1 - y / r.height) * 270) * 10)} mm`;
    });
  }

  /* ---------- Status de atendimento (horário de Brasília) ----------
     Seg–sex 8h–18h, sáb 8h–12h (horários fictícios, ver DADOS-FICTICIOS.md) */
  const statusEl = $('[data-status]');
  const statusShort = $('[data-status-short]');
  const setStatus = () => {
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', hour12: false }).formatToParts(new Date());
    const wd = parts.find((x) => x.type === 'weekday').value;
    const h = +parts.find((x) => x.type === 'hour').value % 24;
    const open = (['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(wd) && h >= 8 && h < 18) || (wd === 'Sat' && h >= 8 && h < 12);
    const next = (wd === 'Sat' && h >= 12) || wd === 'Sun' ? 'segunda, 8h' : (h >= 18 ? 'amanhã, 8h' : 'hoje, 8h');
    if (statusEl) {
      statusEl.classList.toggle('is-live', open);
      statusEl.innerHTML = open ? '<b>Atendendo agora</b> · resposta em até 1 h' : `<b>Fora do horário</b> · respondemos ${next}`;
    }
    if (statusShort) statusShort.textContent = open ? 'Designer · atendendo agora' : `Designer · responde ${next}`;
  };
  setStatus();
  setInterval(setStatus, 60000);

  /* ---------- Concierge (desktop): aparece depois do hero, some no formulário ---------- */
  const conc = $('[data-concierge]');
  const onConc = (y) => {
    if (!conc) return;
    const r = contact.getBoundingClientRect();
    conc.classList.toggle('is-hidden', y < window.innerHeight * 0.9 || r.top < window.innerHeight * 0.6);
  };

  /* ---------- Rolagem ---------- */
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { const y = window.scrollY; onHeader(y); onCta(y); onConc(y); ticking = false; });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  $('[data-year]').textContent = new Date().getFullYear();
})();
