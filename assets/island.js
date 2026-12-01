// The island on the page: real pictures of the real island (tools\site_shots.ps1, taken at 200%),
// so every page and card looks exactly as on the screen. Closed, it's live: the visitor's clock and
// the eyes, which look toward the pointer. On the page's screen it follows the story as the page
// scrolls, and the visitor can take it over: hover or click opens it, the wheel or the arrow keys
// turn its pages, Esc closes it. Only transform and opacity move; nothing runs when nothing changes.
(function () {
  const ar = document.documentElement.lang === 'ar';
  const base = (ar ? '../' : '') + 'assets/shots/' + (ar ? 'ar-' : 'en-');
  const said = ar
    ? { closed: 'الجزيرة مغلقة', music: 'الموسيقى بكلماتها', prayer: 'مواقيت الصلاة', weather: 'الطقس', notes: 'الملاحظات والتذكيرات',
        focus: 'التركيز', notification: 'إشعار', 'prayer-card': 'حان وقت الصلاة', reminder: 'تذكير',
        headphones: 'سماعات متصلة', clipboard: 'ما نسخته مشروحًا', capslock: 'Caps Lock', volume: 'الصوت', charging: 'الشحن',
        download: 'تنزيل انتهى', ramadan: 'رمضان: الوقت الباقي على الإفطار', suhoor: 'رمضان: نهاية السحور' }
    : { closed: 'The island is closed', music: 'Music with its lyrics', prayer: 'Prayer times', weather: 'Weather', notes: 'Notes and reminders',
        focus: 'Focus', notification: 'A notification', 'prayer-card': 'Time to pray', reminder: 'A reminder',
        headphones: 'Headphones connected', clipboard: 'What you copied, explained', capslock: 'Caps Lock', volume: 'Volume', charging: 'Charging',
        download: 'A download finished', ramadan: 'Ramadan: time to iftar', suhoor: 'Ramadan: the end of suhoor' };
  const pages = ['music', 'prayer', 'weather', 'notes', 'focus'];  // the wheel and the arrows turn through these


  const dock = document.querySelector('.island-dock');
  if (!dock) return;
  const two = (n) => String(n).padStart(2, '0');
  const clock = () => { const d = new Date(); return d.getHours() + ':' + two(d.getMinutes()); };

  dock.innerHTML =
    '<div class="island" role="group" tabindex="0" aria-label="' + (ar ? 'الجزيرة: اضغط لفتحها' : 'The island: click to open it') + '">' +
    '<div class="closed on"><div class="ears"><svg class="l" viewBox="0 0 10 10"><path d="M0 0H10V10A10 10 0 0 0 0 0Z"/></svg>' +
    '<svg class="r" viewBox="0 0 10 10"><path d="M10 0H0V10A10 10 0 0 1 10 0Z"/></svg></div>' +
    '<span class="num clk"></span><span class="sep"></span><span class="eyes"><i></i><i></i></span></div></div>' +
    '<p class="sr" aria-live="polite"></p>';
  const island = dock.querySelector('.island');
  const closedEl = island.querySelector('.closed');
  const live = dock.querySelector('.sr');
  const pics = {};
  let state = 'closed';
  Object.keys(said).forEach((k) => {
    if (k === 'closed') return;
    const img = new Image();
    img.decoding = 'async';
    img.alt = said[k];
    img.className = 'shot';
    // Shown at half its pixels: the pictures are 200%, the island's real size is half that.
    img.addEventListener('load', () => { if (state === k) fit(); });
    img.src = base + k + '.png';
    island.appendChild(img);
    pics[k] = img;
  });

  // The island's box follows what it shows, so the pointer's hover matches it.
  function fit() {
    const room = (dock.parentElement ? dock.parentElement.clientWidth : window.innerWidth) - 16;  // the screen it sits on
    if (state === 'closed') {
      island.style.width = closedEl.offsetWidth + 'px';
      island.style.height = closedEl.offsetHeight + 'px';
      return;
    }
    const img = pics[state];
    // A little larger than life on the page's screen (the pictures are 200%), never wider than it.
    const w = (img.naturalWidth || 800) / 2, h = (img.naturalHeight || 300) / 2, k = Math.min(1.25, room / w);
    island.style.width = w * k + 'px';
    island.style.height = h * k + 'px';
    img.style.width = w * k + 'px';
  }
  function show(next, announce) {
    if (next !== 'closed' && !pics[next]) return;
    const old = state === 'closed' ? closedEl : pics[state];
    const neu = next === 'closed' ? closedEl : pics[next];
    if (old !== neu) { old.classList.remove('on'); neu.classList.add('on'); }
    state = next;
    fit();
    if (announce) live.textContent = said[next];
    document.querySelectorAll('[data-show]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.show === next)));
  }
  window.addEventListener('resize', fit);

  function take() {}  // the visitor's hands and the story (below) both just show what they ask for

  // The clock, each second.
  const clocks = island.querySelectorAll('.clk');
  const tick = () => clocks.forEach((c) => (c.textContent = clock()));
  tick();
  setInterval(() => { if (!document.hidden) tick(); }, 1000);

  // The eyes look toward the pointer while it's closed, and blink now and then.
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

  // The visitor's hands.
  let openedByHover = false;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  island.addEventListener('pointerenter', () => {
    if (!fine) return;
    take();
    if (state === 'closed' || state === 'ramadan' || state === 'suhoor') { openedByHover = true; show('music', true); }
  });
  island.addEventListener('pointerleave', () => { if (openedByHover) { openedByHover = false; show('closed', true); } });
  island.addEventListener('click', () => {
    take();
    openedByHover = false;
    show(pages.includes(state) ? 'closed' : 'music', true);  // a card or the closed island: open; a page: close
  });
  const turn = (fwd) => { const at = pages.indexOf(state); show(pages[(at < 0 ? 0 : at + (fwd ? 1 : pages.length - 1)) % pages.length], true); };
  island.addEventListener('wheel', (e) => { take(); e.preventDefault(); openedByHover = false; turn(e.deltaY > 0); }, { passive: false });
  island.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); take(); show(state === 'closed' ? 'music' : 'closed', true); }
    else if (e.key === 'Escape') { take(); show('closed', true); }
    else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { take(); e.preventDefault(); turn((e.key === 'ArrowRight') !== ar); }
  });

  // Anything on the page can ask the island to show something.
  document.querySelectorAll('[data-show]').forEach((b) =>
    b.addEventListener('click', () => { take(); openedByHover = false; show(b.dataset.show, true); }));
  window.isloShow = (v) => { take(); openedByHover = false; show(v, true); };

  // The story: as the page scrolls past each step, the island shows what that step says.
  const caption = document.querySelector('.story-caption');
  const dots = document.querySelectorAll('.story-dots i');
  const steps = [...document.querySelectorAll('.story .step')];
  // The step under the middle of the screen, on scroll (at most once a frame).
  let current = -1, queued = false;
  function follow() {
    queued = false;
    const middle = window.innerHeight / 2;
    const k = steps.findIndex((s) => { const r = s.getBoundingClientRect(); return r.top <= middle && r.bottom > middle; });
    if (k < 0 || k === current) return;
    current = k;
    openedByHover = false;
    show(steps[k].dataset.show, false);
    if (caption) caption.innerHTML = steps[k].innerHTML;
    dots.forEach((d, i) => d.classList.toggle('on', i === k));
  }
  if (steps.length) {
    window.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(follow); } }, { passive: true });
    follow();
    window.isloFollow = follow;  // tests: the step for where the page is now
    // ?step=N: show step N whatever the scroll (photographs of the story for checking it).
    const forced = /[?&]step=([0-9]+)/.exec(location.search);
    if (forced && steps[+forced[1]]) {
      const k = +forced[1];
      show(steps[k].dataset.show, false);
      if (caption) caption.innerHTML = steps[k].innerHTML;
      dots.forEach((d, i) => d.classList.toggle('on', i === k));
      window.removeEventListener('scroll', follow);
      current = k;
    }
  }
  fit();
})();

// The rest of the page: entrances, the feature list's picture, the link for another device.
(function () {
  // ?still: no entrances (whole-page photographs for checking it).
  if (!/[?&]still/.test(location.search)) document.documentElement.classList.add('js');
  else document.documentElement.classList.add('still');
  // ?at=<pixels>: start scrolled there (photographs of the story for checking it).
  const at = /[?&]at=(\d+)/.exec(location.search);
  if (at) window.addEventListener('load', () => { window.scrollTo(0, +at[1]); if (window.isloFollow) window.isloFollow(); });
  const items = document.querySelectorAll('.rise');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    items.forEach((el) => io.observe(el));
  } else items.forEach((el) => el.classList.add('in'));

  const shot = document.querySelector('.stage img'), cap = document.querySelector('.stage figcaption');
  document.querySelectorAll('.feature').forEach((f) => {
    const pick = (drive) => {
      document.querySelectorAll('.feature').forEach((o) => o.classList.toggle('on', o === f));
      if (shot && f.dataset.shot) { shot.src = f.dataset.shot; shot.alt = f.dataset.alt || ''; }
      if (cap) cap.textContent = f.dataset.alt || '';
      if (drive && f.dataset.island && window.isloShow) window.isloShow(f.dataset.island);
    };
    f.addEventListener('mouseenter', () => pick(false));
    f.querySelector('button').addEventListener('click', () => pick(true));
  });

  // Not on Windows (a phone, a Mac): Islo can't be installed here, so offer the link to send yourself.
  if (!/Windows/i.test(navigator.userAgent)) document.documentElement.classList.add('is-phone');
  document.querySelectorAll('.copy-link').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(location.href.split('#')[0]); b.textContent = b.dataset.done; } catch (e) { /* no clipboard: the address bar has it */ }
  }));
})();
