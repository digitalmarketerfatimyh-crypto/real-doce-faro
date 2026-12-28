(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const WA = 'https://wa.me/351910884276?text=';
  let lang = localStorage.getItem('rd-lang') || 'pt';
  const t = (pt, en) => (lang === 'en' ? en : pt);

  /* flavours from realdoce.com: [pt, en, lightness, chroma, hue] */
  const MASSAS = [['Chocolate', 'Chocolate', 38, .07, 45], ['Brigadeiro', 'Brigadeiro', 34, .06, 40], ['Café', 'Coffee', 46, .07, 60], ['Alfarroba', 'Carob', 40, .08, 50], ['Cacau', 'Cocoa', 36, .06, 35], ['Iogurte', 'Yogurt', 88, .07, 90], ['Baunilha', 'Vanilla', 85, .1, 85], ['Red Velvet', 'Red velvet', 48, .17, 22], ['Bolo de mel', 'Honey cake', 58, .11, 60], ['Coco', 'Coconut', 90, .04, 90], ['Laranja e limão', 'Orange and lemon', 82, .14, 80], ['Banana', 'Banana', 76, .11, 82], ['Cenoura', 'Carrot', 68, .15, 55], ['Espinafre', 'Spinach', 60, .12, 130], ['Papoila', 'Poppy seed', 70, .04, 70], ['Espirulina', 'Spirulina', 52, .1, 165], ['Noz', 'Walnut', 56, .08, 60], ['Amêndoa', 'Almond', 74, .08, 70], ['Pão de ló', 'Sponge cake', 86, .12, 88], ['Bolo de número ou letra', 'Number or letter cake', 82, .09, 80]];
  const RECHEIOS = [['Chantilly', 'Chantilly', 96, .02, 90], ['Creme de leite', 'Milk cream', 93, .04, 85], ['Creme de mascarpone', 'Mascarpone cream', 93, .045, 90], ['Mascarpone com nata e cereja', 'Mascarpone, cream and cherry', 78, .1, 10], ['Cream cheese com frutos vermelhos', 'Cream cheese with red berries', 74, .13, 5], ['Baunilha', 'Vanilla', 89, .09, 88], ['Quatro leites', 'Four milks', 90, .05, 80], ['Manteiga com leite condensado', 'Condensed milk butter', 86, .08, 85], ['Mousse branco', 'White mousse', 95, .025, 80], ['Mousse de chocolate', 'Chocolate mousse', 46, .08, 45], ['Kinder Bueno', 'Kinder Bueno', 72, .09, 65], ['Brigadeiro', 'Brigadeiro', 32, .06, 40], ['Nutella', 'Nutella', 40, .09, 45], ['Nutella e coco', 'Nutella and coconut', 55, .08, 55], ['Brigadeiro com mel', 'Brigadeiro with honey', 48, .09, 60], ['Ferrero Rocher', 'Ferrero Rocher', 52, .1, 60], ['Café', 'Coffee', 50, .07, 60], ['Tiramisù', 'Tiramisu', 66, .08, 65], ['Oreo', 'Oreo', 42, .01, 280], ['Menta e chocolate', 'Mint and chocolate', 75, .1, 165], ['Caramelo salgado', 'Salted caramel', 66, .14, 60], ['Creme de ovos', 'Egg cream', 82, .16, 85], ['Lemon curd', 'Lemon curd', 90, .16, 100], ['Coco', 'Coconut', 94, .02, 90], ['Maracujá', 'Passion fruit', 80, .17, 80], ['Maracujá e coco', 'Passion fruit and coconut', 87, .1, 85], ['Manga', 'Mango', 77, .17, 65], ['Pêssego', 'Peach', 78, .12, 50], ['Frutos vermelhos', 'Red berries', 50, .18, 15]];
  /* the cake book: [photo, pt, en] */
  const CAKES = [['p16', 'Orquídeas brancas', 'White orchids'], ['p34', 'Love, com rosas', 'Love, with roses'], ['p33', 'Lilás, verde e frutos', 'Lilac, green and fruit'], ['p44', 'Preto e dourado', 'Black and gold'], ['p22', 'Três andares', 'Three tiers'], ['p42', 'Festa de patins', 'Roller skate party'], ['p28', 'Rosas e morangos', 'Roses and strawberries'], ['p32', 'Vermelho com rosas', 'Red with roses'], ['p40', 'O primeiro aniversário', 'The first birthday'], ['p36', 'Rosas em cascata', 'Cascading roses'], ['p04', 'Sem glúten, com flores', 'Gluten free, with flowers'], ['p31', 'Iniciais e chocolate', 'Initials and chocolate'], ['p02', 'Bíblia e frutos', 'Bible and berries'], ['p11', 'Frutos vermelhos', 'Red berries']];

  /* ---------- order builder ---------- */
  const form = $('#order'), massa = $('#massa'), recheio = $('#recheio');
  function fill(select, list) {
    const i = Math.max(0, select.selectedIndex);
    select.innerHTML = list.map(x => `<option>${t(x[0], x[1])}</option>`).join('');
    select.selectedIndex = i;
  }
  function choice() {
    const d = new FormData(form);
    const [pt, en] = d.get('ocasiao').split('|');
    return { occasion: t(pt, en), m: MASSAS[massa.selectedIndex], r: RECHEIOS[recheio.selectedIndex], people: d.get('pessoas'), date: d.get('data'), name: (d.get('nome') || '').trim(), idea: (d.get('ideia') || '').trim(), sg: d.has('sg') };
  }
  /* the name is written onto the card like piped cream, from where the last letter ended */
  const nameLine = $('.i-name');
  function writeName(name) {
    const old = nameLine.textContent;
    if (name === old) return;
    const from = nameLine.offsetWidth;
    nameLine.textContent = name;
    nameLine.classList.toggle('long', name.length > 10);
    if (reduced || !name || name.length < old.length) return;
    const now = nameLine.offsetWidth, hidden = old && name.startsWith(old) ? Math.max(0, (1 - from / now) * 100) : 100;
    nameLine.animate([{ clipPath: `inset(-30% ${hidden}% -30% -10%)` }, { clipPath: 'inset(-30% -10% -30% -10%)' }], { duration: old ? 420 : 700, easing: 'cubic-bezier(.4,.1,.4,1)' });
  }
  /* the card shows a real cake for the chosen occasion */
  const CARD = { 'Aniversário': 'hero-aniversario', 'Casamento': 'occ-casamento', 'Batizado': 'hero-batizado', 'Temático': 'hero-tematico', 'Outra data': 'hero-festa' };
  const pic = $('.i-pic');
  let cardCake = 'hero-aniversario', picTimer = 0;
  function showCake(name) {
    if (name === cardCake) return;
    cardCake = name;
    pic.classList.add('out');
    clearTimeout(picTimer);
    picTimer = setTimeout(() => { pic.onload = () => pic.classList.remove('out'); pic.src = `/assets/img/${name}.webp`; }, reduced ? 0 : 380);
  }
  function update() {
    const c = choice(), mix = t(`${c.m[0]} com ${c.r[0]}`, `${c.m[1]} with ${c.r[1]}`);
    showCake(c.sg ? 'hero-semgluten' : CARD[form.ocasiao.value.split('|')[0]]);
    $('.i-oc').textContent = c.occasion;
    $('.i-for').textContent = c.people ? t(`para ${c.people} pessoas`, `for ${c.people} people`) : '';
    $('.i-fl').textContent = mix + (c.sg ? t(', sem glúten e lactose', ', gluten and lactose free') : '');
    $('.i-date').textContent = c.date ? new Date(c.date + 'T12:00').toLocaleDateString(t('pt-PT', 'en-GB'), { day: 'numeric', month: 'long', year: 'numeric' }) : '';
    $('.i-idea').textContent = c.idea;
    writeName(c.name);
    $('#chosen').textContent = mix;
    for (const [k, sel] of [['massa', massa], ['recheio', recheio]]) $$(`[data-panel="${k}"] button`).forEach((b, i) => b.setAttribute('aria-pressed', i === sel.selectedIndex));
  }
  form.addEventListener('input', update);
  form.addEventListener('submit', e => {
    e.preventDefault();
    const c = choice();
    const lines = [t('Olá! Queria encomendar um bolo.', 'Hello! I would like to order a cake.'),
      `${t('Ocasião', 'Occasion')}: ${c.occasion}`,
      `${t('Massa', 'Sponge')}: ${t(c.m[0], c.m[1])}`,
      `${t('Recheio', 'Filling')}: ${t(c.r[0], c.r[1])}`,
      `${t('Pessoas', 'People')}: ${c.people}`];
    if (c.date) lines.push(`${t('Data', 'Date')}: ${c.date.split('-').reverse().join('/')}`);
    if (c.sg) lines.push(t('Sem glúten e lactose', 'Gluten and lactose free'));
    if (c.name) lines.splice(2, 0, `${t('Nome no bolo', 'Name on the cake')}: ${c.name}`);
    if (c.idea) lines.push(`${t('Ideia', 'Idea')}: ${c.idea}`);
    open(WA + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  });
  $('#date').min = new Date().toISOString().slice(0, 10);
  $$('[data-oc]').forEach(a => a.addEventListener('click', () => { form.ocasiao[a.dataset.oc].checked = true; update(); }));
  $('[data-sg]').addEventListener('click', () => { form.sg.checked = true; update(); });

  /* ---------- menu button and flavours ---------- */
  const menuBtn = $('.menu-btn'), nav = $('#nav');
  const closeMenu = () => { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); };
  menuBtn.onclick = () => menuBtn.setAttribute('aria-expanded', nav.classList.toggle('open'));
  nav.addEventListener('click', closeMenu);
  addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  const tabs = $$('[data-tab]');
  tabs.forEach(x => { x.onclick = () => { tabs.forEach(y => y.setAttribute('aria-pressed', y === x)); $$('[data-panel]').forEach(p => { p.hidden = p.dataset.panel !== x.dataset.tab; }); }; });
  const lists = () => [['massa', MASSAS], ['recheio', RECHEIOS]].forEach(([k, list]) => { $(`[data-panel="${k}"]`).innerHTML = list.map(x => `<li><button type="button">${t(x[0], x[1])}</button></li>`).join(''); });
  $$('[data-panel]').forEach(p => p.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    $('#' + p.dataset.panel).selectedIndex = $$('button', p).indexOf(b);
    update();
  }));

  /* ---------- hero: real cakes on a marble turntable ---------- */
  const hero = $('.hero'), orbit = $('#orbit'), cakes = $$('img', orbit), word = $('.word'), pick = $('.pick');
  const N = cakes.length, gap = Math.PI * 2 / N;
  let angle = 0, goal = 0, raf = 0, dragX = null, idle = 0, shown = 0, wordTimer = 0, heroSeen = true;
  const nameOf = i => t(cakes[i].dataset.pt, cakes[i].dataset.name);
  const front = a => ((Math.round(-a / gap) % N) + N) % N;
  /* the ground colour cross-fades between two layers: only opacity moves, so phones stay smooth */
  const tints = [0, 1].map(() => { const d = document.createElement('div'); d.className = 'tint'; hero.prepend(d); return d; });
  let side = 0;
  function present(i, now) {
    if (i === shown && !now) return;
    shown = i;
    tints[side].classList.remove('on');
    side = 1 - side;
    tints[side].style.setProperty('--glow', `var(--cake-${i})`);
    tints[side].classList.add('on');
    $$('button', pick).forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    clearTimeout(wordTimer);
    if (now || reduced) { word.textContent = nameOf(i); word.classList.remove('out'); return; }
    word.classList.add('out');
    wordTimer = setTimeout(() => { word.textContent = nameOf(shown); word.classList.remove("out"); }, 380);
  }
  const landed = cakes.map(() => reduced ? 1 : 0); // 0 = in the air, 1 = on the stand
  let orbitW = orbit.clientWidth;
  function drawOrbit() {
    const w = orbitW, rx = w * .38, lift = w * .19;
    cakes.forEach((img, i) => {
      const a = angle + i * gap, z = (Math.cos(a) + 1) / 2;
      img.style.transform = `translate(calc(-50% + ${(Math.sin(a) * rx).toFixed(2)}px), ${(-(1 - z) * lift - (1 - landed[i]) * 190).toFixed(2)}px) scale(${(.34 + .66 * z * z * z).toFixed(4)})`;
      const layer = Math.round(z * 100) + 1, seen = Math.min(1, landed[i] * 2.2);
      if (img.layer !== layer) img.style.zIndex = img.layer = layer;
      if (img.seen !== seen) img.style.opacity = img.seen = seen;
    });
  }
  function glide() {
    angle += (goal - angle) * .055;
    if (Math.abs(goal - angle) < .0015) angle = goal;
    drawOrbit();
    raf = angle === goal ? 0 : requestAnimationFrame(glide);
  }
  function turnTo(g) {
    goal = g; present(front(g));
    if (reduced) { angle = g; drawOrbit(); } else if (!raf) raf = requestAnimationFrame(glide);
  }
  pick.innerHTML = cakes.map(() => '<li><button type="button"></button></li>').join('');
  $$('button', pick).forEach((b, i) => { b.onclick = () => {
    let d = i - front(goal);
    if (d > N / 2) d -= N; if (d < -N / 2) d += N;
    idle = Date.now() + 4500; turnTo((Math.round(goal / gap) - d) * gap);
  }; });
  /* a tap or a scroll that starts on the cakes does not stop them; only a sideways drag takes hold */
  let downX = null;
  orbit.addEventListener('pointerdown', e => { downX = e.clientX; });
  orbit.addEventListener('pointermove', e => {
    if (dragX === null) {
      if (downX === null || Math.abs(e.clientX - downX) < 6) return;
      dragX = e.clientX; cancelAnimationFrame(raf); raf = 0; orbit.setPointerCapture(e.pointerId);
    }
    angle += (e.clientX - dragX) * .007; goal = angle; dragX = e.clientX; drawOrbit(); present(front(angle)); });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { downX = null; if (dragX === null) return; dragX = null; idle = 0; if (stopped) turnTo(Math.round(angle / gap) * gap); });
  new ResizeObserver(() => { orbitW = orbit.clientWidth; drawOrbit(); }).observe(orbit);
  /* the turntable moves by itself: at an even pace, a touch slower as each cake passes the front */
  const spinBtn = $('.spin');
  let stopped = reduced, ticking = false, before = 0, arrived = reduced;
  const paintSpin = () => { spinBtn.textContent = stopped ? t('Rodar os bolos', 'Turn the cakes') : t('Parar os bolos', 'Stop the cakes'); };
  function drift(now) {
    if (stopped || !heroSeen || document.hidden) { ticking = false; return; }
    const dt = Math.min((now - before) / 1000, .05);
    before = now;
    if (arrived && dragX === null && !raf && Date.now() > idle) {
      angle -= dt * .28 * (1 - .2 * Math.cos(N * angle));
      goal = angle;
      drawOrbit(); present(front(angle));
    }
    requestAnimationFrame(drift);
  }
  const wake = () => { if (!ticking && !stopped) { ticking = true; before = performance.now(); requestAnimationFrame(drift); } };
  spinBtn.onclick = () => { stopped = !stopped; idle = 0; paintSpin(); wake(); };
  new IntersectionObserver(([e]) => { heroSeen = e.isIntersecting; wake(); }).observe(orbit);
  document.addEventListener('visibilitychange', wake);
  /* entrance: the cakes come down onto the stand one after another, the front one last */
  if (!reduced) {
    const order = [3, 4, 2, 5, 1, 0];
    const land = start => requestAnimationFrame(function step(now) {
      const s = (now - start) / 1000;
      order.forEach((c, k) => { const p = Math.min(1, Math.max(0, (s - k * .2) / .95)); landed[c] = 1 - (1 - p) ** 3; });
      drawOrbit();
      if (s < order.length * .2 + .95) requestAnimationFrame(step);
      else { arrived = true; }
    });
    Promise.race([Promise.all(cakes.map(c => c.decode().catch(() => {}))), new Promise(r => setTimeout(r, 1500))]).then(() => land(performance.now()));
  }

  /* ---------- the cake book ---------- */
  const book = $('#book'), small = matchMedia('(max-width: 800px)');
  let leaves = [], at = 0;
  const page = (k, side) => {
    const c = CAKES[k];
    return `<div class="page ${side}"><button type="button" data-k="${k}"><img data-src="/assets/img/c-${c[0]}.webp" alt="${t(c[1], c[2])}"></button><p>${t(c[1], c[2])}</p></div>`;
  };
  function buildBook() {
    const per = small.matches ? 1 : 2, count = CAKES.length / per;
    let html = `<div class="page title l"><strong>Real Doce</strong><p>${t('Bolos feitos à mão em Faro, um a um.', 'Cakes made by hand in Faro, one by one.')}</p></div>
      <div class="page title r"><strong>${t('O próximo é o seu', 'The next one is yours')}</strong><a class="btn gold" href="/montar">${t('Encomendar', 'Order')}</a></div>`;
    for (let i = 0; i < count; i++) html += `<div class="leaf">${page(i * per, 'r')}${per === 2 ? page(i * 2 + 1, 'l') : '<div class="page l"></div>'}</div>`;
    book.innerHTML = html;
    leaves = $$('.leaf', book);
    at = Math.min(at, count);
    leaves.forEach((l, i) => l.classList.toggle('flip', i < at));
    paintBook();
  }
  function paintBook(moving = -1) {
    leaves.forEach((l, i) => {
      l.style.zIndex = i === moving ? 99 : i < at ? i + 1 : leaves.length - i;
      const near = Math.abs(i - at) < 3;
      if (near) $$('img[data-src]', l).forEach(im => { im.src = im.dataset.src; im.removeAttribute('data-src'); });
      l.inert = !(i === at || (!small.matches && i === at - 1)); // only the open pages can be reached
    });
    $('#prev').disabled = at === 0; $('#next').disabled = at === leaves.length;
    const last = CAKES.length;
    $('#count').textContent = small.matches ? `${Math.min(at + 1, last)} / ${last}` : `${at === 0 ? 1 : Math.min(at * 2 + 1, last)} / ${last}`;
  }
  let settle = 0;
  function flip(d) {
    const to = at + d;
    if (to < 0 || to > leaves.length) return;
    const leaf = d > 0 ? at : at - 1;
    at = to;
    paintBook(leaf);
    leaves[leaf].classList.toggle('flip', d > 0);
    clearTimeout(settle);
    settle = setTimeout(() => paintBook(), reduced ? 0 : 1500);
  }
  function turnPage(d) { // keep the whole book on screen, clear of the header
    const box = book.getBoundingClientRect(), top = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar')) + 44;
    if (box.top < top || box.bottom > innerHeight) scrollBy({ top: box.top - top, behavior: reduced ? 'instant' : 'smooth' });
    flip(d);
  }
  $('#prev').onclick = () => turnPage(-1);
  $('#next').onclick = () => turnPage(1);
  book.addEventListener('keydown', e => { if (e.key === 'ArrowRight') flip(1); if (e.key === 'ArrowLeft') flip(-1); });
  let swipe = null, swiped = false;
  book.addEventListener('pointerdown', e => { swipe = e.clientX; swiped = false; });
  addEventListener('pointerup', e => { if (swipe === null) return; const d = e.clientX - swipe; swipe = null; if (Math.abs(d) > 45) { swiped = true; flip(d < 0 ? 1 : -1); } });
  addEventListener('pointercancel', () => { swipe = null; });
  book.addEventListener('dragstart', e => e.preventDefault());
  const box = $('#box');
  book.addEventListener('click', e => {
    const b = e.target.closest('[data-k]');
    if (!b || swiped) return;
    const c = CAKES[b.dataset.k], src = `/assets/img/c-${c[0]}.webp`;
    $('#boxImg').src = src;
    $('#boxImg').alt = t(c[1], c[2]);
    $('#boxAsk').href = WA + encodeURIComponent(t('Olá! Queria um bolo como este: ', 'Hello! I would like a cake like this one: ') + location.origin + src);
    box.showModal();
  });
  $('#boxClose').onclick = () => box.close();
  box.addEventListener('click', e => { if (e.target === box) box.close(); });
  small.addEventListener('change', () => { at = 0; buildBook(); });
  if (!reduced) { // the first page turns by itself once, to show that this is a book
    const hint = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; hint.disconnect(); setTimeout(() => { if (at === 0) flip(1); }, 1400); }, { threshold: .6 });
    hint.observe(book);
  }

  /* ---------- reviews: one at a time, word for word ---------- */
  const slides = $$('.slides figure'), holdBtn = $('.hold');
  slides.forEach(s => { const n = $('blockquote', s).textContent.length; if (n > 600) s.classList.add('long'); else if (n > 240) s.classList.add('mid'); });
  let r = 0, paused = reduced, rTimer = 0, revSeen = false;
  let reading = false;
  const queue = () => { clearTimeout(rTimer); if (!paused && !reading && revSeen) rTimer = setTimeout(() => showReview(r + 1), 5000 + $('blockquote', slides[r]).textContent.length * 28); };
  function showReview(i) { r = (i + slides.length) % slides.length; slides.forEach((s, k) => s.classList.toggle('on', k === r)); queue(); }
  const paintHold = () => { holdBtn.textContent = paused ? t('Continuar', 'Play') : t('Pausar', 'Pause'); };
  holdBtn.onclick = () => { paused = !paused; paintHold(); queue(); };
  for (const [ev, on] of [['mouseenter', true], ['mouseleave', false], ['focusin', true], ['focusout', false]]) $('.reviews').addEventListener(ev, () => { reading = on; queue(); });
  $('#rPrev').onclick = () => showReview(r - 1);
  $('#rNext').onclick = () => showReview(r + 1);
  new IntersectionObserver(([e]) => { revSeen = e.isIntersecting; queue(); }).observe($('.slides'));
  showReview(0);

  /* ---------- slow fade as blocks arrive ---------- */
  const rise = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rise.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach(el => rise.observe(el));
  $$('.panels .rv').forEach((el, i) => { el.style.transitionDelay = i * .16 + 's'; });
  /* ---------- headings rise line by line, then go back to plain text ---------- */
  if (!reduced) {
    const heads = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const h = e.target, text = h.textContent;
      heads.unobserve(h);
      h.innerHTML = text.split(' ').map(w => `<span>${w}</span>`).join(' ');
      const rows = [];
      let y = null;
      [...h.children].forEach(s => { if (y === null || Math.abs(s.offsetTop - y) > 4) { rows.push([]); y = s.offsetTop; } rows.at(-1).push(s.textContent); });
      h.innerHTML = rows.map(r => `<span class="row"><span>${r.join(' ')}</span></span>`).join(' ');
      h.classList.remove('wait');
      const moves = $$('.row > span', h).map((s, i) => s.animate([{ transform: 'translateY(112%)' }, { transform: 'none' }], { duration: 1100, delay: i * 150, easing: 'cubic-bezier(.22,.7,.2,1)', fill: 'backwards' }));
      Promise.all(moves.map(m => m.finished)).then(() => { if ($('.row', h)) h.textContent = text; }).catch(() => {});
    }), { rootMargin: '0px 0px -10% 0px' });
    document.fonts.ready.then(() => $$('main h2, footer h2').forEach(h => { h.classList.remove('rv'); h.classList.add('wait'); heads.observe(h); }));
  }


  /* ---------- open now, Faro time (hours from Google) ---------- */
  const HOURS = [null, [10, 17], [10, 18], [9, 17], [10, 18], [10, 18], [10, 12]];
  function openNow() {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Lisbon', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
    const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday);
    const now = +p.hour + p.minute / 60;
    const h = HOURS[day];
    $('#open').textContent = h && now >= h[0] && now < h[1] ? t(`Aberto agora, até às ${h[1]}:00`, `Open now until ${h[1]}:00`) : t('Fechado agora', 'Closed now');
    $$('.hours tr').forEach(tr => tr.classList.toggle('today', +tr.dataset.d === day));
  }

  /* ---------- language ---------- */
  function setLang(l) {
    lang = l; localStorage.setItem('rd-lang', l);
    document.documentElement.lang = l === 'en' ? 'en' : 'pt-PT';
    document.title = t('Real Doce Faro: bolos personalizados feitos à mão', 'Real Doce Faro: custom cakes made by hand');
    $$('[data-en]').forEach(el => { el.dataset.pt ??= el.textContent; el.textContent = l === 'en' ? el.dataset.en : el.dataset.pt; });
    $$('.lang span').forEach((s, i) => s.classList.toggle('on', (i === 1) === (l === 'en')));
    $$('button', pick).forEach((b, i) => { b.textContent = nameOf(i); });
    fill(massa, MASSAS); fill(recheio, RECHEIOS);
    lists(); update(); openNow(); present(shown, true); buildBook(); paintHold(); paintSpin();
  }
  $('.lang').addEventListener('click', () => setLang(lang === 'en' ? 'pt' : 'en'));
  setLang(lang);
  recheio.selectedIndex = 11; update();
  const head = $('header');
  new ResizeObserver(() => document.documentElement.style.setProperty('--bar', head.offsetHeight + 'px')).observe(head);

  /* ---------- clean section paths ---------- */
  const sections = $$('main > section, footer');
  const byPath = path => sections.find(s => '/' + s.id === path);
  const current = name => $$('#nav a').forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === '/' + name));
  const go = (sec, smooth) => sec.scrollIntoView({ behavior: smooth && !reduced ? 'smooth' : 'instant' });
  let hold = 0;
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="/"]');
    const sec = a && byPath(a.getAttribute('href'));
    if (!sec || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    hold = Date.now() + 1200;
    if (location.pathname !== '/' + sec.id) history.pushState(null, '', '/' + sec.id);
    current(sec.id); go(sec, true);
  });
  addEventListener('popstate', () => { const s = byPath(location.pathname) || sections[0]; hold = Date.now() + 500; current(s.id); go(s); });
  const spy = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting || Date.now() < hold) return;
    history.replaceState(null, '', '/' + en.target.id);
    current(en.target.id);
  }), { rootMargin: '-45% 0px -54% 0px' });
  history.scrollRestoration = 'manual';
  const start = byPath(location.pathname) || sections[0];
  history.replaceState(null, '', '/' + start.id);
  current(start.id);
  if (start !== sections[0]) { hold = Date.now() + 800; go(start); addEventListener('load', () => go(start), { once: true }); }
  sections.forEach(s => spy.observe(s));
})();
