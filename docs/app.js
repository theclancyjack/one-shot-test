(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); }, SITE = window.SITE, L = window.I18N, KEY = 'one-shot-1';
  var RUNS = [['A', 0.623], ['B', 0.669], ['C', 0.426], ['D', 0.601], ['E', 0.581]]; // letter, width / height of the machine
  var TALL = [0.86, 0.94, 1, 0.98, 0.96];
  var store = { s: {}, seen: {} }, cur = -1, open = false, T = L.en, tarps = [];
  try { store = Object.assign(store, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function score(l) { return store.s[l] || (store.s[l] = { p: [], c: [] }); }
  function total(l) {
    var s = store.s[l]; if (!s || !s.p.some(function (v) { return v != null; })) return null;
    return s.p.reduce(function (a, v) { return a + (v || 0); }, 0) - s.c.filter(Boolean).length;
  }

  /* ---- language ---- */
  var FONT = { 'zh-TW': 'Noto+Sans+TC', ja: 'Noto+Sans+JP', ko: 'Noto+Sans+KR', th: 'Noto+Sans+Thai' };
  function pick() {
    var q = new URLSearchParams(location.search).get('lang'), saved = null;
    try { saved = localStorage.getItem('one-shot-lang'); } catch (e) {}
    var want = [q, saved].concat(navigator.languages || [navigator.language]);
    for (var i = 0; i < want.length; i++) {
      var w = String(want[i] || '').toLowerCase(); if (!w) continue;
      for (var k in L) if (k.toLowerCase() === w) return k;
      for (var j in L) if (j.slice(0, 2) === w.slice(0, 2)) return j;
    }
    return 'en';
  }
  function setLang(k) {
    T = L[k]; document.documentElement.lang = k; document.title = T.title; $('lang').value = k;
    if (FONT[k] && !$('f-' + k)) {
      var f = el('link'); f.id = 'f-' + k; f.rel = 'stylesheet';
      f.href = 'https://fonts.googleapis.com/css2?family=' + FONT[k] + ':wght@400;700;900&display=swap'; document.head.appendChild(f);
    }
    document.querySelectorAll('[data-t]').forEach(function (e) { e.textContent = T[e.dataset.t] || ''; });
    $('by').textContent = $('home').textContent = T.by.replace('{n}', SITE.author);
    $('row').setAttribute('aria-label', T.row);
    $('rl').textContent = ''; T.rules.forEach(function (r) { $('rl').appendChild(el('li', '', r)); });
    tags(); sheet(); who(); heading();
  }

  /* ---- the five machines ---- */
  RUNS.forEach(function (r, i) {
    var b = el('button', 'm'), box = el('span', 'box'), img = el('img'), cv = el('canvas');
    b.type = 'button'; box.style.width = Math.min(100, r[1] * TALL[i] * 150) + '%'; box.style.aspectRatio = String(r[1]);
    img.alt = ''; img.src = 'img/' + r[0].toLowerCase() + '.jpg'; img.style.visibility = store.seen[r[0]] ? '' : 'hidden';
    box.append(img, cv); b.append(box, el('span', 'tag')); $('row').appendChild(b);
    b.onclick = function () { go(i); };
    var t = { el: b, img: img, tarp: Tarp.make(cv, r[0], 7 + i * 31), lift: store.seen[r[0]] ? 1 : 0, to: store.seen[r[0]] ? 1 : 0, gust: 1 };
    b.onpointerenter = function () { t.gust = 3.2; };
    tarps.push(t);
  });
  function tags() {
    RUNS.forEach(function (r, i) {
      var b = tarps[i].el, s = b.querySelector('.tag'), n = total(r[0]);
      s.textContent = r[0] + (n == null ? '' : ' · ' + n);
      if (open) s.appendChild(el('small', '', T.who[i][0]));
      b.setAttribute('aria-pressed', String(i === cur));
      b.setAttribute('aria-label', T.machine.replace('{x}', r[0]) + (n == null ? '' : ', ' + n + ' / 15') + (open ? ', ' + T.who[i][0] : ''));
    });
  }
  function uncover(i) {
    var t = tarps[i]; t.img.style.visibility = ''; t.to = 1; store.seen[RUNS[i][0]] = 1; save(); wake();
  }
  function heading() {
    if (cur < 0) return;
    $('which').textContent = T.machine.replace('{x}', RUNS[cur][0]) + (open ? ' · ' + T.who[cur][0] : ''); $('fr').title = $('which').textContent;
  }
  function go(i) {
    var was = cur; cur = i; uncover(i); $('stage').hidden = false;
    if (was !== i) { $('fr').src = 'runs/' + RUNS[i][0].toLowerCase() + '.html'; $('full').href = $('fr').src; }
    tags(); sheet(); heading();
    setTimeout(function () { $('stage').scrollIntoView(); $('which').focus({ preventScroll: true }); }, still ? 0 : 650);
  }

  /* ---- score sheet ---- */
  function sheet() {
    if (cur < 0) return;
    var l = RUNS[cur][0], s = score(l), box = $('sheet'), n = total(l); box.textContent = '';
    box.setAttribute('aria-label', T.sheet);
    var sum = el('div', 'sum', n == null ? '–' : String(n)); sum.appendChild(el('small', '', ' / 15')); box.appendChild(sum);
    function add(row, label, on, key, fn, aria) {
      var b = el('button', '', label); b.type = 'button'; b.dataset.k = key; b.setAttribute('aria-pressed', String(!!on));
      if (aria) b.setAttribute('aria-label', aria);
      b.onclick = function () { fn(); save(); sheet(); tags(); box.querySelector('[data-k="' + key + '"]').focus(); }; row.appendChild(b);
    }
    T.items.forEach(function (t, i) {
      var q = el('div', 'q'), p = el('div', 'pts'); q.append(el('b', '', t[0]), el('span', '', t[1]), p);
      [0, 1, 2, 3].forEach(function (v) { add(p, String(v), s.p[i] === v, i + '-' + v, function () { s.p[i] = s.p[i] === v ? null : v; }, t[0] + ': ' + v); });
      box.appendChild(q);
    });
    var q = el('div', 'q'), c = el('div', 'pts cut'); q.append(el('b', '', T.cutH), c);
    T.cuts.forEach(function (t, i) { add(c, t + ' −1', s.c[i], 'c' + i, function () { s.c[i] = !s.c[i]; }); }); box.appendChild(q);
  }

  /* ---- reveal ---- */
  function who() {
    var w = $('who'); w.textContent = ''; w.hidden = !open; $('show').textContent = open ? T.hide : T.show; $('show').setAttribute('aria-expanded', String(open));
    RUNS.forEach(function (r, i) {
      var d = el('div', 'r'), b = el('b', '', T.who[i][0]); b.appendChild(el('small', '', T.who[i][1]));
      d.append(el('i', '', r[0]), b, el('p', '', T.who[i][2])); w.appendChild(d);
    });
    w.appendChild(el('p', '', T.whoNote));
  }
  $('show').onclick = function () { open = !open; if (open) RUNS.forEach(function (r, i) { uncover(i); }); who(); tags(); heading(); };

  function copy(b, key, text) {
    function say(k) { b.textContent = T[k]; setTimeout(function () { b.textContent = T[key]; }, 1600); }
    (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(function () { say('copied'); }, function () { say('copyFail'); });
  }
  $('copy').onclick = function () { copy(this, 'copy', T.prompt); };
  $('out').onclick = function () {
    copy(this, 'copyScores', T.h1.replace(/\u200b/g, '') + '\n' + RUNS.map(function (r, i) { var n = total(r[0]); return r[0] + (open ? ' (' + T.who[i][0] + ')' : '') + ': ' + (n == null ? '–' : n + ' / 15'); }).join('\n') + '\n' + location.origin + location.pathname);
  };
  $('wipe').onclick = function () {
    store = { s: {}, seen: {} }; save(); open = false; cur = -1; $('stage').hidden = true; $('fr').removeAttribute('src');
    tarps.forEach(function (t) { t.to = 0; }); wake(); who(); tags(); $('yard').scrollIntoView();
  };

  /* ---- signature, coffee, email ---- */
  $('by').href = $('home').href = SITE.home; $('coffee').href = SITE.coffee; $('repo').href = SITE.repo;
  var live = /github\.io$|theclancyjack\.art$/.test(location.hostname);
  $('mail').hidden = !SITE.kitForm && live;
  if (SITE.kitForm) $('mf').action = 'https://app.kit.com/forms/' + encodeURIComponent(SITE.kitForm) + '/subscriptions';
  $('mf').addEventListener('submit', function (e) { if (!SITE.kitForm) e.preventDefault(); $('ms').textContent = SITE.kitForm ? T.mailOk : T.mailOff; });

  /* ---- wind ---- */
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches, seen = true, running = false, last = 0;
  function frame(ms) {
    var moving = false, dt = Math.min(0.1, (ms - last) / 1000 || 0.03);
    if (ms - last < 36) return requestAnimationFrame(frame);
    last = ms;
    tarps.forEach(function (t) {
      if (still) t.lift = t.to; else t.lift += (t.to - t.lift) * Math.min(1, dt * 6);
      if (Math.abs(t.to - t.lift) < 0.004) t.lift = t.to; else moving = true;
      if (!t.to && !t.lift) t.img.style.visibility = 'hidden';
      t.gust += (1 - t.gust) * Math.min(1, dt * 1.1); t.tarp.draw(still ? 0 : ms / 1000, t.lift, t.gust);
    });
    running = (seen && !document.hidden && !still) || moving;
    if (running) requestAnimationFrame(frame);
  }
  function wake() { if (!running) { running = true; requestAnimationFrame(frame); } }
  function size() { tarps.forEach(function (t) { t.tarp.size(); }); wake(); }
  var width = 0;
  new ResizeObserver(function () { var w = $('row').clientWidth; if (w !== width) { width = w; size(); } }).observe($('row'));
  new IntersectionObserver(function (e) { seen = e[0].isIntersecting; if (seen) wake(); }).observe($('row'));
  document.addEventListener('visibilitychange', function () { if (!document.hidden) wake(); });
  if (document.fonts && document.fonts.load) document.fonts.load('900 40px Archivo').then(size, function () {});

  for (var k in L) { var o = el('option', '', L[k].name); o.value = k; $('lang').appendChild(o); }
  $('lang').onchange = function () { try { localStorage.setItem('one-shot-lang', this.value); } catch (e) {} setLang(this.value); };
  setLang(pick());
})();
