// The island on the page's Windows screen: real pictures of the real island (tools\site_shots.ps1,
// taken at 200%), so every page and card looks exactly as on the screen, with invisible buttons
// over their real controls: the page row turns pages, the song plays and pauses, a note ticks off,
// focus starts and stops, a reminder's Done and Later close it. Closed, it's live: the visitor's
// clock and the eyes, which follow the pointer. As the page scrolls it follows the story's chapters;
// the chapter buttons under the screen jump to one. Only transform and opacity move.
(function () {
  const ar = document.documentElement.lang === 'ar';
  const lang = ar ? 'ar' : 'en';
  const base = (ar ? '../' : '') + 'assets/shots/' + lang + '-';
  const T = ar
    ? { closed: 'الجزيرة مغلقة', music: 'الموسيقى بكلماتها', 'music-paused': 'الأغنية متوقفة', prayer: 'مواقيت الصلاة', weather: 'الطقس',
        notes: 'الملاحظات والتذكيرات', 'notes-done': 'علّمت على الملاحظة', focus: 'التركيز', 'focus-running': 'جلسة تركيز تعمل',
        notification: 'رسالة وصلت', 'prayer-card': 'حان وقت الصلاة', reminder: 'تذكير', headphones: 'سماعات متصلة',
        clipboard: 'ما نسخته مشروحًا', capslock: 'Caps Lock', volume: 'الصوت', charging: 'الشحن', download: 'تنزيل انتهى',
        ramadan: 'رمضان: الوقت الباقي على الإفطار', suhoor: 'رمضان: نهاية السحور' }
    : { closed: 'The island is closed', music: 'Music with its lyrics', 'music-paused': 'The song is paused', prayer: 'Prayer times', weather: 'Weather',
        notes: 'Notes and reminders', 'notes-done': 'The note is ticked off', focus: 'Focus', 'focus-running': 'A focus session runs',
        notification: 'A message came', 'prayer-card': 'Time to pray', reminder: 'A reminder', headphones: 'Headphones connected',
        clipboard: 'What you copied, explained', capslock: 'Caps Lock', volume: 'Volume', charging: 'Charging', download: 'A download finished',
        ramadan: 'Ramadan: time to iftar', suhoor: 'Ramadan: the end of suhoor' };
  const L = ar
    ? { play: 'تشغيل أو إيقاف مؤقت', tick: 'علّم على الملاحظة', start: 'ابدأ التركيز', stop: 'أوقف التركيز', done: 'تم', later: 'لاحقًا',
        open: 'الجزيرة: اضغط لتفتح', go: 'افتح صفحة: ' }
    : { play: 'Play or pause', tick: 'Tick off the note', start: 'Start focus', stop: 'Stop focus', done: 'Done', later: 'Later',
        open: 'The island: click to open it', go: 'Open the page: ' };
  // The page each state belongs to (its row of page icons), and the pages in order.
  const pageOf = { music: 'music', 'music-paused': 'music', prayer: 'prayer', weather: 'weather', notes: 'notes', 'notes-done': 'notes', focus: 'focus', 'focus-running': 'focus' };
  const pages = ['music', 'prayer', 'weather', 'notes', 'focus'];
  const mirror = (x) => (ar ? 1 - x : x);  // the island mirrors in Arabic, except the player's controls
  // Buttons over the real controls: x, y (their middle) and w, h, as fractions of the picture.
  const spots = {
    music: [{ x: 0.5, y: 0.853, w: 0.095, h: 0.21, go: 'music-paused', label: L.play }],
    'music-paused': [{ x: 0.5, y: 0.853, w: 0.095, h: 0.21, go: 'music', label: L.play }],
    notes: [{ x: mirror(0.082), y: 0.397, w: 0.06, h: 0.1, go: 'notes-done', label: L.tick }],
    'notes-done': [{ x: mirror(0.082), y: 0.397, w: 0.06, h: 0.1, go: 'notes', label: L.tick }],
    focus: [{ x: mirror(0.826), y: 0.47, w: 0.21, h: 0.15, go: 'focus-running', label: L.start }],
    'focus-running': [{ x: mirror(0.89), y: 0.49, w: 0.1, h: 0.2, go: 'focus', label: L.stop }],
    reminder: [{ x: ar ? 0.811 : 0.205, y: 0.74, w: 0.13, h: 0.26, go: 'closed', label: L.done },
               { x: ar ? 0.703 : 0.335, y: 0.74, w: 0.12, h: 0.26, go: 'closed', label: L.later }],
  };

  const dock = document.querySelector('.island-dock');
  if (!dock) return;
  const two = (n) => String(n).padStart(2, '0');
  const clock = () => { const d = new Date(); return d.getHours() + ':' + two(d.getMinutes()); };

  dock.innerHTML =
    '<div class="island" role="group" tabindex="0" aria-label="' + L.open + '">' +
    '<div class="closed on"><div class="ears"><svg class="l" viewBox="0 0 10 10"><path d="M0 0H10V10A10 10 0 0 0 0 0Z"/></svg>' +
    '<svg class="r" viewBox="0 0 10 10"><path d="M10 0H0V10A10 10 0 0 1 10 0Z"/></svg></div>' +
    '<span class="num clk"></span><span class="sep"></span><span class="eyes"><i></i><i></i></span></div></div>' +
    '<p class="sr" aria-live="polite"></p>';
  const island = dock.querySelector('.island');
  const closedEl = island.querySelector('.closed');
  const live = dock.querySelector('.sr');
  const pics = {};
  let state = 'closed';
  let wanted = 'closed';  // what's asked for: a picture that isn't here yet shows once it is
  Object.keys(T).forEach((k) => {
    if (k === 'closed') return;
    const img = new Image();
    img.decoding = 'async';
    img.alt = T[k];
    img.className = 'shot';
    img.addEventListener('load', () => { if (wanted === k) show(k, announceNext); });
    island.appendChild(img);
    pics[k] = img;
  });
  let announceNext = false;
  // A picture loads when it's asked for, or when it's one step away (all of them are a megabyte).
  function load(k) { if (pics[k] && !pics[k].getAttribute('src')) pics[k].src = base + k + '.png'; }
  const story = [...document.querySelectorAll('.story .step')].map((s) => s.dataset.show);
  function loadNear() {
    const at = story.indexOf(state);
    if (at >= 0) { load(story[at + 1]); load(story[at - 1]); }
    (spots[state] || []).forEach((s) => load(s.go));
  }

  // The island's box is what it shows (so the pointer's hover and the buttons match it): a little
  // larger than life on the page's screen (the pictures are 200%), never wider than the screen.
  function fit() {
    const room = (dock.parentElement ? dock.parentElement.clientWidth : window.innerWidth) - 16;
    if (state === 'closed') {
      island.style.width = closedEl.offsetWidth + 'px';
      island.style.height = closedEl.offsetHeight + 'px';
      return;
    }
    const img = pics[state];
    const w = (img.naturalWidth || 800) / 2, h = (img.naturalHeight || 300) / 2, k = Math.min(1.25, room / w);
    island.style.width = w * k + 'px';
    island.style.height = h * k + 'px';
    img.style.width = w * k + 'px';
  }
  // The invisible buttons for what shows now: its own controls, and its page row's icons.
  function buttons() {
    island.querySelectorAll('.hot').forEach((b) => b.remove());
    const list = (spots[state] || []).slice();
    const row = pageOf[state] && window.ISLO_PAGEROW && window.ISLO_PAGEROW[lang + '-' + pageOf[state]];
    if (row) {
      pages.forEach((p) => {
        if (row[p] && p !== pageOf[state]) list.push({ x: row[p][0], y: row[p][1], w: 0.055, h: 0.12, go: p, label: L.go + T[p] });
      });
    }
    list.forEach((s) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'hot';
      b.setAttribute('aria-label', s.label);
      b.style.left = s.x * 100 + '%';
      b.style.top = s.y * 100 + '%';
      b.style.width = s.w * 100 + '%';
      b.style.height = s.h * 100 + '%';
      b.addEventListener('click', (e) => { e.stopPropagation(); openedByHover = false; show(s.go, true); });
      island.appendChild(b);
    });
  }
  function show(next, announce) {
    if (next !== 'closed' && !pics[next]) return;
    wanted = next;
    if (next === state) return;
    if (next !== 'closed' && !(pics[next].complete && pics[next].naturalWidth)) {
      announceNext = !!announce;
      load(next);
      return;
    }
    const old = state === 'closed' ? closedEl : pics[state];
    const neu = next === 'closed' ? closedEl : pics[next];
    // A state of the same page (the song paused, a note ticked): a quick cross-fade, no spring.
    const same = !!pageOf[state] && pageOf[state] === pageOf[next];
    neu.classList.toggle('same', same);
    old.classList.toggle('same', same);
    old.classList.remove('on');
    neu.classList.add('on');
    state = next;
    fit();
    buttons();
    loadNear();
    if (announce) live.textContent = T[next];
    document.querySelectorAll('.chapters button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.show === next)));
  }
  window.addEventListener('resize', fit);

  // The clocks (the island's and the taskbar's), each second.
  const clocks = document.querySelectorAll('.clk');
  const day = document.querySelector('.tray .day');
  const tick = () => {
    clocks.forEach((c) => (c.textContent = clock()));
    if (day) day.textContent = new Date().toLocaleDateString(ar ? 'ar-EG-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };
  tick();
  setInterval(() => { if (!document.hidden) tick(); }, 1000);

  // The eyes follow the pointer while it's closed, and blink now and then.
  const eyes = closedEl.querySelectorAll('.eyes i');
  let looked = 0;
  window.addEventListener('pointermove', (e) => {
    if (state !== 'closed' || e.timeStamp - looked < 120) return;
    looked = e.timeStamp;
    const r = island.getBoundingClientRect();
    const dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 400));
    const dy = Math.max(-1, Math.min(1, (e.clientY - r.bottom) / 400));
    eyes.forEach((i) => (i.style.transform = 'translate(' + (dx * 2.5).toFixed(1) + 'px,' + (dy * 2).toFixed(1) + 'px)'));
  }, { passive: true });
  setInterval(() => {
    if (state !== 'closed' || document.hidden) return;
    eyes.forEach((i) => i.classList.add('blink'));
    setTimeout(() => eyes.forEach((i) => i.classList.remove('blink')), 160);
  }, 4200);

  // The visitor's hands: the pointer on the closed island opens it (as on a PC), a click on it
  // opens it too; inside, only its buttons act. A click on the screen around it, or Esc, closes it.
  let openedByHover = false;
  // A hand on the island: its other pages may be next.
  island.addEventListener('pointerenter', () => pages.forEach(load), { once: true });
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  island.addEventListener('pointerenter', () => {
    if (fine && state === 'closed') { openedByHover = true; show('music', true); }
  });
  island.addEventListener('pointerleave', () => { if (openedByHover) { openedByHover = false; show('closed', true); } });
  island.addEventListener('click', () => {
    openedByHover = false;  // clicked: it stays open when the pointer leaves
    if (state === 'closed' || state === 'ramadan' || state === 'suhoor') show('music', true);
    else if (state === 'notification' || state === 'prayer-card') show('closed', true);  // a card: a click closes it, as on a PC
  });
  const screen = dock.closest('.screen');
  if (screen) screen.addEventListener('click', (e) => { if (!island.contains(e.target)) { openedByHover = false; show('closed', true); } });
  island.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target === island) { e.preventDefault(); show(state === 'closed' ? 'music' : 'closed', true); }
    else if (e.key === 'Escape') show('closed', true);
    else if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && pageOf[state]) {
      e.preventDefault();
      const at = pages.indexOf(pageOf[state]), fwd = (e.key === 'ArrowRight') !== ar;
      show(pages[(at + (fwd ? 1 : pages.length - 1)) % pages.length], true);
    }
  });

  // The story: the chapter under the middle of the screen, as the page scrolls (once a frame).
  const caption = document.querySelector('.story-caption');
  const steps = [...document.querySelectorAll('.story .step')];
  let current = -1, queued = false;
  function chapter(k) {
    current = k;
    openedByHover = false;
    show(steps[k].dataset.show, false);
    if (caption) caption.innerHTML = steps[k].innerHTML;
  }
  function follow() {
    queued = false;
    if (getComputedStyle(steps[0].parentElement).display === 'none') return;  // a phone: the chapters lead
    const middle = window.innerHeight / 2;
    const k = steps.findIndex((s) => { const r = s.getBoundingClientRect(); return r.top <= middle && r.bottom > middle; });
    if (k >= 0 && k !== current) chapter(k);
  }
  if (steps.length) {
    window.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(follow); } }, { passive: true });
    window.isloFollow = follow;  // tests: the chapter for where the page is now
    // The chapter buttons: show that chapter (and, on a big screen, scroll the story to it).
    document.querySelectorAll('.chapters button').forEach((b, k) => b.addEventListener('click', () => {
      const s = steps[k];
      if (getComputedStyle(s.parentElement).display !== 'none') {
        const r = s.getBoundingClientRect();
        window.scrollTo({ top: window.scrollY + r.top + r.height / 2 - window.innerHeight / 2 + 1 });
      }
      chapter(k);
    }));
    // First look: the island open on its best page (prayer times in Arabic, music in English).
    const first = steps.findIndex((s) => s.dataset.show === (ar ? 'prayer' : 'music'));
    // ?step=N: that chapter, whatever the scroll (photographs of the page for checking it).
    const forced = /[?&]step=([0-9]+)/.exec(location.search);
    chapter(forced && steps[+forced[1]] ? +forced[1] : Math.max(0, first));
    if (forced) window.isloFollow = () => {};
  }
  fit();
})();

// The rest of the page: entrances, the bar's Store button past the top, the link for another device.
(function () {
  // ?still: no entrances and the story as one screen (whole-page photographs for checking it).
  if (!/[?&]still/.test(location.search)) document.documentElement.classList.add('js');
  else document.documentElement.classList.add('still');
  if (/[?&]hot/.test(location.search)) document.documentElement.classList.add('show-hot');  // ?hot: the invisible buttons outlined (checking them)
  const items = document.querySelectorAll('.rise');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    items.forEach((el) => io.observe(el));
  } else items.forEach((el) => el.classList.add('in'));

  const hero = document.querySelector('.hero');
  const past = () => document.documentElement.classList.toggle('scrolled', !!hero && hero.getBoundingClientRect().bottom < 0);
  window.addEventListener('scroll', past, { passive: true });
  past();

  // Not on Windows (a phone, a Mac): Islo can't be installed here, so offer the link to send yourself.
  if (!/Windows/i.test(navigator.userAgent)) document.documentElement.classList.add('is-phone');
  document.querySelectorAll('.copy-link').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(location.href.split('#')[0]); b.textContent = b.dataset.done; } catch (e) { /* no clipboard: the address bar has it */ }
  }));
})();
