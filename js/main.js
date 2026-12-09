/* ArquiDecor · direção editorial (vanilla, sem dependências) */
(() => {
  // PROTÓTIPO: número fictício. Com DEMO = true os botões não abrem o WhatsApp.
  const WHATSAPP = '5549900000000';
  const DEMO = true;

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =========================================================
     Hero: projeto → real
     O desenho é calculado a partir da própria foto, então as linhas
     batem exatamente com o ambiente. Se a foto não permitir leitura
     (CORS), o slide mostra só a foto real.
     ========================================================= */
  const hero = $('[data-hero]');
  const slides = $$('[data-slide]');
  const navBtns = $$('[data-goto]');
  const stageEl = $('.hero__stage');
  const stageLbl = $$('[data-stage]');
  const T_LINE = 150, T_REAL = 3400, CYCLE = 10000; // ms
  hero.style.setProperty('--cycle', `${CYCLE}ms`);

  /* ---------- Cotas e notas de cada foto ----------
     Posições em % da foto inteira (medidas sobre cada imagem).
     h: [x inicial, x final, y]   v: [x, y inicial, y final]
     Medidas e materiais são FICTÍCIOS (ver DADOS-FICTICIOS.md). Ao trocar uma foto, refaça estas posições. */
  const FIGS = [
    { // Cozinha
      size: [1800, 1200],
      dims: [{ h: [28, 79.5, 23.5], t: '2.900' }, { v: [97, 3, 60], t: '2.400' }],
      notes: [
        { x: 52, y: 9, a: 'Nicho aberto', b: 'Freijó · LED embutido' },
        { x: 44, y: 33, a: 'Painel do fundo', b: 'Vidro preto fosco' },
        { x: 64, y: 50, a: 'Ilha de 3,20 m', b: 'Tampo em pedra 12 mm' },
        { x: 90, y: 36, a: 'Torre de armários', b: 'Puxador cava', r: 1 },
      ],
    },
    { // Sala
      size: [1800, 1200],
      dims: [{ h: [28, 72, 24], t: '3.600' }, { v: [74.5, 27.5, 64], t: '2.800' }],
      notes: [
        { x: 34, y: 36, a: 'Estantes até o teto', b: 'Laca grafite · LED' },
        { x: 52, y: 42, a: 'Painel da TV', b: 'Mármore polido' },
        { x: 54, y: 58.5, a: 'Lareira', b: 'Revestida em pedra' },
      ],
    },
    { // Closet
      size: [1800, 1350],
      dims: [{ h: [35.5, 67, 28], t: '1.800' }, { v: [98.5, 9.5, 89], t: '2.700' }],
      notes: [
        { x: 24, y: 44, a: 'Espelho com LED', b: 'Ø 900 mm' },
        { x: 51, y: 38, a: 'Portas de correr', b: 'Laca fendi · trilho silencioso' },
        { x: 83, y: 22, a: 'Cabideiro', b: 'Perfil com LED', r: 1 },
      ],
    },
    { // Home office
      size: [1800, 2700],
      dims: [{ h: [52, 77, 46], t: '900' }, { v: [46, 37.5, 50], t: '420' }],
      notes: [
        { x: 40, y: 31, a: 'Nichos em freijó', b: 'LED 3000K embutido' },
        { x: 66, y: 49.5, a: 'Prateleiras', b: 'Laca off-white fosca', r: 1 },
        { x: 6, y: 45, a: 'Montantes', b: 'Laca off-white · 25 mm' },
      ],
    },
  ];

  // Monta o SVG de cotas e as notas de cada slide
  const SVGNS = 'http://www.w3.org/2000/svg';
  slides.forEach((slide, si) => {
    const f = FIGS[si], box = $('[data-fig]', slide);
    if (!f || !box) return;
    const [W, H] = f.size, X = (p) => p / 100 * W, Y = (p) => p / 100 * H, tick = 16;
    let svg = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">`;
    f.dims.forEach((d) => {
      if (d.h) {
        const [x1, x2, y] = [X(d.h[0]), X(d.h[1]), Y(d.h[2])];
        svg += `<g class="dim"><path pathLength="1" d="M${x1} ${y}H${x2}"/><path pathLength="1" d="M${x1} ${y - tick}V${y + tick}"/><path pathLength="1" d="M${x2} ${y - tick}V${y + tick}"/>`
          + `<text x="${(x1 + x2) / 2}" y="${y - 10}" text-anchor="middle">${d.t}</text></g>`;
      } else {
        const [x, y1, y2] = [X(d.v[0]), Y(d.v[1]), Y(d.v[2])], my = (y1 + y2) / 2;
        svg += `<g class="dim"><path pathLength="1" d="M${x} ${y1}V${y2}"/><path pathLength="1" d="M${x - tick} ${y1}H${x + tick}"/><path pathLength="1" d="M${x - tick} ${y2}H${x + tick}"/>`
          + `<text x="${x - 10}" y="${my}" text-anchor="middle" transform="rotate(-90 ${x - 10} ${my})">${d.t}</text></g>`;
      }
    });
    box.innerHTML = svg + '</svg>' + f.notes.map((n, i) =>
      `<span class="note${n.r ? ' note--r' : ''}" style="left:${n.x}%;top:${n.y}%;--n:${i}" data-x="${n.x}" data-y="${n.y}" data-r="${n.r ? 1 : 0}"><i></i><span>${n.a}<b>${n.b}</b></span></span>`).join('');
  });

  // Encaixa cada .fig exatamente sobre a área visível da foto (mesmo cálculo do object-fit: cover)
  const layoutFigs = () => {
    const cw = hero.offsetWidth, ch = hero.offsetHeight;
    const bar = $('.hero__bar').getBoundingClientRect().bottom - hero.getBoundingClientRect().top + 16;
    const text = $('[data-hero-inner] .hero__title').getBoundingClientRect().top - hero.getBoundingClientRect().top - 24;
    slides.forEach((slide, si) => {
      const f = FIGS[si], box = $('[data-fig]', slide), img = $('.stage--real', slide);
      if (!f || !box) return;
      const [iw, ih] = f.size, s = Math.max(cw / iw, ch / ih), w = iw * s, h = ih * s;
      const [px, py] = getComputedStyle(img).objectPosition.split(' ').map((v) => parseFloat(v) / 100);
      const left = (cw - w) * px, top = (ch - h) * py;
      Object.assign(box.style, { left: `${left}px`, top: `${top}px`, width: `${w}px`, height: `${h}px` });
      // números das cotas no mesmo tamanho do "± 1 mm" (clamp(11px, .9vw, 14px)), convertido para a escala da foto
      const fs = clamp(cw * 0.009, 11, 14);
      box.style.setProperty('--fs', `${fs / s}px`);
      box.style.setProperty('--halo', `${3 / s}px`);
      // nota que cairia fora da tela, sob a barra do topo ou sobre o título fica escondida
      $$('.note', box).forEach((n) => {
        const ax = left + +n.dataset.x / 100 * w, ay = top + +n.dataset.y / 100 * h;
        n.classList.remove('is-off');
        const nw = n.offsetWidth;
        // lado preferido; se a etiqueta não couber, vira para o outro lado
        const fitsR = ax + nw <= cw - 8, fitsL = ax - nw >= 8;
        const wantL = n.dataset.r === '1';
        const goL = wantL ? (fitsL || !fitsR) : (!fitsR && fitsL);
        n.classList.toggle('note--r', goL);
        n.classList.toggle('is-off', ax < 16 || ax > cw - 16 || !(fitsR || fitsL) || ay < bar || ay > text);
      });
    });
  };
  layoutFigs();
  addEventListener('resize', layoutFigs);
  document.fonts?.ready.then(layoutFigs);

  // Mira de prancheta: coordenadas em mm (escala fictícia: largura do hero = 3.600 mm)
  const xh = $('[data-xhair]');
  if (xh && matchMedia('(hover: hover) and (min-width: 901px)').matches) {
    const out = $('[data-xhair-out]'), mm = new Intl.NumberFormat('pt-BR');
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      xh.style.setProperty('--x', `${x}px`);
      xh.style.setProperty('--y', `${y}px`);
      out.textContent = `X ${mm.format(Math.round(x / r.width * 360) * 10)} · Y ${mm.format(Math.round((1 - y / r.height) * 270) * 10)} mm`;
    });
  }

  // Desfoque de caixa separável (rápido) sobre um canal em Float32Array
  const boxBlur = (src, W, H, r) => {
    const tmp = new Float32Array(src.length), out = new Float32Array(src.length), k = 2 * r + 1;
    for (let y = 0; y < H; y++) {
      let acc = 0; const row = y * W;
      for (let x = -r; x <= r; x++) acc += src[row + clamp(x, 0, W - 1)];
      for (let x = 0; x < W; x++) {
        tmp[row + x] = acc / k;
        acc += src[row + Math.min(x + r + 1, W - 1)] - src[row + Math.max(x - r, 0)];
      }
    }
    for (let x = 0; x < W; x++) {
      let acc = 0;
      for (let y = -r; y <= r; y++) acc += tmp[clamp(y, 0, H - 1) * W + x];
      for (let y = 0; y < H; y++) {
        out[y * W + x] = acc / k;
        acc += tmp[Math.min(y + r + 1, H - 1) * W + x] - tmp[Math.max(y - r, 0) * W + x];
      }
    }
    return out;
  };

  const buildStages = (slide) => {
    const img = $('.stage--real', slide);
    // resolução de trabalho: nítida sem travar a página
    const W = Math.min(img.naturalWidth, innerWidth < 700 ? 760 : 1400);
    const H = Math.round(img.naturalHeight * W / img.naturalWidth);
    if (!W || !H) return false;
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, W, H);
    let px;
    try { px = ctx.getImageData(0, 0, W, H).data; } catch (e) { return false; }

    const n = W * H, lum = new Float32Array(n);
    for (let i = 0; i < n; i++) lum[i] = (px[i * 4] * 0.299 + px[i * 4 + 1] * 0.587 + px[i * 4 + 2] * 0.114) / 255;

    // Bordas (Sobel) sobre a luminância levemente desfocada
    const b = boxBlur(lum, W, H, 1);
    const mag = new Float32Array(n);
    let max = 0;
    for (let y = 1; y < H - 1; y++) {
      for (let x = 1; x < W - 1; x++) {
        const i = y * W + x;
        const gx = -b[i - W - 1] - 2 * b[i - 1] - b[i + W - 1] + b[i - W + 1] + 2 * b[i + 1] + b[i + W + 1];
        const gy = -b[i - W - 1] - 2 * b[i - W] - b[i - W + 1] + b[i + W - 1] + 2 * b[i + W] + b[i + W + 1];
        const m = Math.sqrt(gx * gx + gy * gy);
        mag[i] = m; if (m > max) max = m;
      }
    }
    // Limiares por percentil: só as linhas mais fortes viram traço
    const hist = new Uint32Array(512);
    for (let i = 0; i < n; i++) hist[Math.min(511, (mag[i] / max * 511) | 0)]++;
    const pct = (p) => { let acc = 0; const t = n * p; for (let k = 0; k < 512; k++) { acc += hist[k]; if (acc >= t) return k / 511 * max; } return max; };
    const lo = pct(0.84), hi = pct(0.975);
    const edge = new Float32Array(n);
    for (let i = 0; i < n; i++) edge[i] = clamp((mag[i] - lo) / (hi - lo || 1));

    // 1. Traço: linhas claras sobre prancheta escura com grade discreta
    const line = new ImageData(W, H), L = line.data;
    const grid = Math.round(W / 36);
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const i = y * W + x, o = i * 4;
        const g = (x % grid === 0 || y % grid === 0) ? 0.05 : 0;
        const a = Math.max(edge[i] * 0.92, g);
        L[o] = 30 + (236 - 30) * a; L[o + 1] = 26 + (229 - 26) * a; L[o + 2] = 23 + (219 - 23) * a; L[o + 3] = 255;
      }
    }
    const put = (cv, data) => { cv.width = W; cv.height = H; cv.getContext('2d').putImageData(data, 0, 0); };
    put($('.stage--line', slide), line);
    return true;
  };

  const prepare = (slide) => new Promise((done) => {
    const img = $('.stage--real', slide);
    const go = () => {
      if (slide.dataset.ready) return done();
      slide.dataset.ready = '1';
      const ok = !reduce && buildStages(slide);
      slide.classList.toggle('no-fx', !ok);
      slide.fx = ok;
      done();
    };
    if (img.complete && img.naturalWidth) go();
    else { img.addEventListener('load', go, { once: true }); img.addEventListener('error', () => { slide.dataset.ready = '1'; slide.classList.add('no-fx'); done(); }, { once: true }); }
  });

  let cur = 0, timers = [], visible = true, started = false;
  const clear = () => { timers.forEach(clearTimeout); timers = []; };
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const setStage = (s, name) => {
    s.classList.remove('s-line', 's-real');
    if (name) s.classList.add(`s-${name}`);
    stageEl.classList.toggle('no-fx', !s.fx);
    stageLbl.forEach((l) => l.classList.toggle('is-on', l.dataset.stage === name));
  };
  const markNav = () => navBtns.forEach((b, i) => {
    b.classList.remove('is-active');
    b.classList.toggle('is-done', i < cur);
    b.setAttribute('aria-current', i === cur ? 'true' : 'false');
    if (i === cur) { void b.offsetWidth; b.classList.add('is-active'); }
  });

  const show = async (n) => {
    clear();
    const next = (n + slides.length) % slides.length;
    const prev = slides[cur];
    if (next !== cur) {
      slides.forEach((s) => s.classList.remove('is-prev'));
      prev.classList.remove('is-active');
      prev.classList.add('is-prev');
      setTimeout(() => { if (!prev.classList.contains('is-active')) { prev.classList.remove('is-prev'); setStage(prev, null); } }, 1500);
    }
    cur = next;
    const s = slides[cur];
    await prepare(s);
    if (slides[cur] !== s) return;
    setStage(s, null);
    s.classList.add('is-active');
    markNav();
    $('[data-fignum]').textContent = `Fig. 0${cur + 1}`;
    if (!s.fx) { setStage(s, 'real'); }
    else {
      void s.offsetWidth;
      later(() => setStage(s, 'line'), T_LINE);
      later(() => setStage(s, 'real'), T_REAL);
    }
    if (!reduce && visible) later(() => show(cur + 1), CYCLE);
    // prepara o próximo enquanto este está na tela
    later(() => prepare(slides[(cur + 1) % slides.length]), T_REAL + 1700);
  };

  navBtns.forEach((b) => b.addEventListener('click', () => show(+b.dataset.goto)));

  // Pausa quando o hero sai da tela ou a aba fica oculta
  const pause = (on) => {
    hero.classList.toggle('is-paused', on);
    if (on) clear();
    else if (started) show(cur);
  };
  new IntersectionObserver(([en]) => {
    const was = visible; visible = en.isIntersecting;
    if (was !== visible) pause(!visible);
  }, { threshold: 0.15 }).observe(hero);
  document.addEventListener('visibilitychange', () => pause(document.hidden || !visible));

  // Entrada: texto sobe enquanto o primeiro traço é preparado
  requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add('is-in')));
  Promise.race([prepare(slides[0]), new Promise((r) => setTimeout(r, 2500))]).then(() => { started = true; show(0); });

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

  /* ---------- Revelação ao rolar, nos dois sentidos ----------
     Descendo, o conteúdo sobe ao entrar; subindo, ele entra de cima.
     Quando o elemento sai da tela, volta ao estado inicial para animar de novo. */
  const mark = (sel, cls) => $$(sel).forEach((el) => {
    el.classList.add(cls);
    const sib = [...el.parentElement.children].filter((x) => x.classList.contains(cls));
    el.style.setProperty('--d', `${Math.min(sib.indexOf(el) * 0.08, 0.4)}s`);
  });
  mark('.section-head > *, .intro .eyebrow, .facts > div, .process__aside > h2, .process__total, .steps > li, .faq__grid > h2, .faq details, .contact__intro, .form, .contact__info, .footer__brand', 'rv');
  mark('.room, .process__img', 'rv-img');
  const io = new IntersectionObserver((ens) => ens.forEach((en) => {
    const el = en.target;
    if (en.isIntersecting) { el.classList.add('in'); return; }
    // saiu da tela: guarda de que lado saiu, para entrar por esse lado na volta
    el.dataset.from = en.boundingClientRect.top < 0 ? 'top' : 'bottom';
    el.classList.remove('in');
  }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('.rv, .rv-img').forEach((el) => io.observe(el));

  /* ---------- Manifesto: cada palavra acende conforme a rolagem ---------- */
  const intro = $('.intro__text');
  const splitWords = (el, extra = '') => [...el.childNodes].forEach((node) => {
    if (node.nodeType === 3) {
      const frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach((t) => {
        if (!t) return;
        if (/^\s+$/.test(t)) { frag.append(t); return; }
        const w = document.createElement('span'); w.className = 'w' + extra; w.textContent = t; frag.append(w);
      });
      node.replaceWith(frag);
    } else if (node.nodeType === 1) splitWords(node, ' it');
  });
  splitWords(intro);
  const introWords = $$('.w', intro);

  /* ---------- Parallax: as fotos andam um pouco dentro da moldura ---------- */
  const parEls = $$('.room a, .process__img');
  parEls.forEach((el) => el.setAttribute('data-par', ''));

  /* ---------- Decoração: a faixa de peças anda para o lado conforme a rolagem (desktop) ---------- */
  const decor = $('[data-decor]'), track = $('[data-decor-track]');

  // Tudo que depende da posição da rolagem, num só quadro
  const scrollFx = (y) => {
    if (reduce) return;
    const vh = innerHeight;
    // palavras do manifesto
    const ir = intro.getBoundingClientRect();
    if (ir.top < vh && ir.bottom > 0) {
      const p = clamp((vh * 0.85 - ir.top) / (ir.height + vh * 0.35));
      const on = Math.round(p * introWords.length);
      introWords.forEach((w, i) => w.classList.toggle('on', i < on));
    }
    // parallax das fotos
    const moves = [];
    parEls.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const k = clamp((r.top + r.height / 2) / (vh + r.height), -0.5, 1.5) - 0.5;
      moves.push([el, '0 ' + (-k * r.height * 0.12).toFixed(1) + 'px']);
    });
    const dr = innerWidth > 640 ? decor.getBoundingClientRect() : null;
    const tw = dr ? track.scrollWidth : 0;
    moves.forEach(([el, t]) => $$('img', el).forEach((img) => { img.style.translate = t; }));
    // faixa de decoração
    if (dr) {
      const r = dr;
      if (r.bottom > 0 && r.top < vh) {
        const p = clamp((vh - r.top) / (vh + r.height));
        const max = Math.max(0, tw - innerWidth);
        track.style.transform = 'translate3d(' + (-p * max).toFixed(1) + 'px, 0, 0)';
      }
    }
  };

  /* ---------- Contadores ---------- */
  const fmt = new Intl.NumberFormat('pt-BR');
  const cio = new IntersectionObserver((ens) => ens.forEach((en) => {
    if (!en.isIntersecting) return;
    cio.unobserve(en.target);
    const el = en.target, end = +el.dataset.count, t0 = performance.now(), dur = 1800;
    const step = (t) => {
      const p = clamp((t - t0) / dur);
      el.textContent = fmt.format(Math.round(end * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step);
    };
    if (!reduce) requestAnimationFrame(step);
  }), { threshold: 0.6 });
  $$('[data-count]').forEach((el) => cio.observe(el));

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

  /* ---------- Orçamento: vira mensagem pronta no WhatsApp ---------- */
  const form = $('[data-form]');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = form.nome.value.trim();
    const cidade = form.cidade.value.trim();
    const amb = form.ambiente.value.toLowerCase();
    const quem = nome ? `Olá! Sou ${nome}${cidade ? `, de ${cidade}` : ''}.` : `Olá!${cidade ? ` Sou de ${cidade}.` : ''}`;
    openWA(`${quem} Quero um orçamento para ${amb === 'casa inteira' ? 'a casa inteira' : amb}.`);
  });

  /* ---------- Status de atendimento (horário de Brasília) ----------
     Seg–sex 8h–18h, sáb 8h–12h (horários fictícios, ver DADOS-FICTICIOS.md) */
  const statusEl = $('[data-status]');
  const setStatus = () => {
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', hour12: false }).formatToParts(new Date());
    const wd = parts.find((x) => x.type === 'weekday').value;
    const h = +parts.find((x) => x.type === 'hour').value % 24;
    const open = (['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(wd) && h >= 8 && h < 18) || (wd === 'Sat' && h >= 8 && h < 12);
    const next = (wd === 'Sat' && h >= 12) || wd === 'Sun' ? 'segunda, 8h' : (h >= 18 ? 'amanhã, 8h' : 'hoje, 8h');
    statusEl.classList.toggle('is-live', open);
    statusEl.innerHTML = open ? '<b>Atendendo agora</b> · resposta em até 1 h' : `<b>Fora do horário</b> · respondemos ${next}`;
  };
  setStatus();
  setInterval(setStatus, 60000);

  /* ---------- Rolagem: parallax do hero, header sólido, barra do celular ---------- */
  const header = $('[data-header]');
  const media = $('[data-hero-media]');
  const inner = $('[data-hero-inner]');
  const mCta = $('[data-mobile-cta]');
  const contact = $('#contato');
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const hh = hero.offsetHeight;
      // Parallax: a foto desce mais devagar e o texto sobe e some
      if (!reduce && y < hh) {
        media.style.transform = `translate3d(0, ${y * 0.38}px, 0)`;
        inner.style.transform = `translate3d(0, ${y * -0.14}px, 0)`;
        inner.style.opacity = String(clamp(1 - y / (hh * 0.75)));
      }
      header.classList.toggle('is-solid', y > hh - 80);
      const r = contact.getBoundingClientRect();
      mCta.classList.toggle('is-hidden', y < hh - 80 || r.top < window.innerHeight);
      scrollFx(y);
      ticking = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  $('[data-year]').textContent = new Date().getFullYear();
  window.__arqReady = true;
})();
