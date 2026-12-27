(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); }, SITE = window.SITE, L = window.I18N, KEY = 'one-shot-1';
  // letter, who plays it, how tall it stands
  var RUNS = [['A', 'rain', 1], ['B', 'sun', 0.96], ['C', 'snow', 0.98], ['D', 'bolt', 1], ['E', 'fog', 0.72], ['F', 'typhoon', 1],
    ['G', 'night', 1.02], ['H', 'heat', 0.86], ['I', 'rainbow', 0.7], ['J', 'hail', 0.88], ['K', 'wind', 0.98], ['L', 'drizzle', 0.92]].slice(0, L.en.who.length);
  var READY = ['en', 'es', 'pt-BR', 'ja', 'ko', 'vi', 'th']; // languages the machines are translated into; others fall back to English
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var store = { s: {}, seen: {} }, cur = -1, open = false, T = L.en, lang = 'en', cast = [];
  try { store = Object.assign(store, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function score(l) { return store.s[l] || (store.s[l] = { p: [], c: [] }); }
  function total(l) {
    var s = store.s[l]; if (!s || !s.p.some(function (v) { return v != null; })) return null;
    return s.p.reduce(function (a, v) { return a + (v || 0); }, 0) - s.c.filter(Boolean).length;
  }

  /* ---- language ---- */
  var FONT = { 'zh-TW': 'TC', ja: 'JP', ko: 'KR', th: 'Thai' };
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
    T = L[k]; lang = k; document.documentElement.lang = k; document.title = T.title; $('lang').value = k;
    if (FONT[k] && !$('f-' + k)) {
      var f = el('link'); f.id = 'f-' + k; f.rel = 'stylesheet';
      f.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+' + FONT[k] + ':wght@400;700&family=Noto+Serif+' + FONT[k] + ':wght@900&display=swap'; document.head.appendChild(f);
    }
    document.querySelectorAll('[data-t]').forEach(function (e) { e.textContent = T[e.dataset.t] || ''; });
    $('by').textContent = $('home').textContent = T.by.replace('{n}', SITE.author);
    $('row').setAttribute('aria-label', T.row);
    $('rl').textContent = ''; T.rules.forEach(function (r) { $('rl').appendChild(el('li', '', r)); });
    $('h1').textContent = T.h1; $('zh').hidden = k === 'zh-TW';
    tags(); sheet(); who(); heading(); if (cur >= 0) load();
  }

  /* ---- the machines ---- */
  RUNS.forEach(function (r, i) {
    var c = CAST[r[1]], b = el('button', 'm'), box = el('span', 'box'), img = el('img'), m = { el: b, box: box, pupils: [] };
    b.type = 'button'; b.style.setProperty('--tall', r[2]); box.style.aspectRatio = c.w + '/' + c.h; box.style.setProperty('--lid', c.lid);
    box.style.animationDelay = -i * 0.37 + 's'; img.alt = ''; img.src = 'img/' + r[1] + '.webp'; img.width = c.w; img.height = c.h; box.appendChild(img);
    c.eyes.forEach(function (e) {
      var o = el('span', 'eye'), p = el('i'); o.style.cssText = 'left:' + (e[0] - e[2] / 2) * 100 + '%;top:' + (e[1] - e[3] / 2) * 100 + '%;width:' + e[2] * 100 + '%;height:' + e[3] * 100 + '%';
      o.append(p, el('b')); box.appendChild(o); m.pupils.push(p);
    });
    b.append(box, el('span', 'tag')); b.onclick = function () { pay(i); }; $('row').appendChild(b); cast.push(m);
  });
  /* Everyone watches the pointer. On a phone they watch the dog. */
  function look(x, y) {
    cast.forEach(function (m) { m.pupils.forEach(function (p) {
      var r = p.parentNode.getBoundingClientRect(), dx = x - r.left - r.width / 2, dy = y - r.top - r.height / 2, d = Math.hypot(dx, dy) || 1, f = Math.min(1, d / 90);
      p.style.transform = 'translate(-50%,-50%) translate(' + dx / d * f * r.width * 0.24 + 'px,' + dy / d * f * r.height * 0.2 + 'px)';
    }); });
  }
  function watchDog() { var r = $('dog').getBoundingClientRect(); look(r.left + r.width * 0.8, r.top + r.height * 0.3); }
  var ask = 0, px = 0, py = 0;
  addEventListener('pointermove', function (e) { if (e.pointerType === 'touch') return; px = e.clientX; py = e.clientY; if (!ask) ask = requestAnimationFrame(function () { ask = 0; look(px, py); }); });

  /* ---- the dog brings a coin ---- */
  var dogAt = -1, busy = 0;
  function dogTo(i) {
    var d = $('dog'), lot = $('lot').getBoundingClientRect(), w = d.offsetWidth;
    if (i < 0) { var l = $('lead').getBoundingClientRect(), wide = lot.width > 760; return [wide ? lot.width - w - Math.max(16, lot.width * 0.045) : lot.width - w - 12, l.bottom - lot.top + (wide ? 8 - d.offsetHeight : 8)]; }
    var r = cast[i].box.getBoundingClientRect(); return [Math.max(4, r.left - lot.left - w * 0.62), r.bottom - lot.top - d.offsetHeight + 8];
  }
  function place() { var p = dogTo(dogAt); $('dog').style.transform = 'translate(' + p[0] + 'px,' + p[1] + 'px)'; }
  function pay(i) {
    if (busy) return;
    if (store.seen[RUNS[i][0]] || still) { dogAt = i; $('dog').src = 'img/dog-sit.webp'; place(); return go(i, 0); }
    busy = 1; var d = $('dog'), a = d.style.transform, w0 = new DOMMatrix(getComputedStyle(d).transform); d.src = 'img/dog-walk.webp'; d.classList.add('walk'); dogAt = i;
    var p = dogTo(i), left = p[0] < w0.e, flip = left ? ' scaleX(-1)' : '', ms = Math.min(900, 380 + Math.hypot(p[0] - w0.e, p[1] - w0.f) * 0.6), b = 'translate(' + p[0] + 'px,' + p[1] + 'px)';
    var run = d.animate([{ transform: a + flip }, { transform: b + flip }], { duration: ms, easing: 'ease-in-out' }), t = setInterval(watchDog, 60);
    run.onfinish = function () {
      clearInterval(t); d.classList.remove('walk'); d.src = 'img/dog-sit.webp'; d.style.transform = b;
      cast[i].box.classList.add('gulp'); go(i, 620); setTimeout(function () { busy = 0; cast[i].box.classList.remove('gulp'); }, 700);
    };
  }
  function tags() {
    RUNS.forEach(function (r, i) {
      var b = cast[i].el, s = b.querySelector('.tag'), n = total(r[0]);
      s.textContent = r[0] + (n == null ? '' : ' · ' + n);
      if (open) s.appendChild(el('small', '', T.who[i][0]));
      b.setAttribute('aria-pressed', String(i === cur));
      b.setAttribute('aria-label', T.machine.replace('{x}', r[0]) + (n == null ? '' : ', ' + n + ' / 15') + (open ? ', ' + T.who[i][0] : ''));
    });
  }
  function wakeUp(i) { store.seen[RUNS[i][0]] = 1; cast[i].el.classList.add('up'); save(); }
  function heading() {
    if (cur < 0) return;
    $('which').textContent = T.machine.replace('{x}', RUNS[cur][0]) + (open ? ' · ' + T.who[cur][0] : ''); $('fr').title = $('which').textContent;
  }
  function load() {
    var f = RUNS[cur][0].toLowerCase() + '.html', u = 'runs/' + (lang === 'zh-TW' ? '' : (READY.indexOf(lang) > -1 ? lang : 'en') + '/') + f;
    $('zh').href = 'runs/' + f; $('full').href = u; if ($('fr').getAttribute('src') !== u) $('fr').src = u;
  }
  function go(i, wait) {
    cur = i; wakeUp(i); $('stage').hidden = false; load(); tags(); sheet(); heading();
    setTimeout(function () { $('stage').scrollIntoView(); $('which').focus({ preventScroll: true }); }, wait);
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
  $('show').onclick = function () { open = !open; if (open) RUNS.forEach(function (r, i) { wakeUp(i); }); who(); tags(); heading(); };

  function copy(b, key, text) {
    function say(k) { b.textContent = T[k]; setTimeout(function () { b.textContent = T[key]; }, 1600); }
    (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(function () { say('copied'); }, function () { say('copyFail'); });
  }
  $('copy').onclick = function () { copy(this, 'copy', T.prompt); };
  $('out').onclick = function () {
    copy(this, 'copyScores', T.h1 + '\n' + RUNS.map(function (r, i) { var n = total(r[0]); return r[0] + (open ? ' (' + T.who[i][0] + ')' : '') + ': ' + (n == null ? '–' : n + ' / 15'); }).join('\n') + '\n' + location.origin + location.pathname);
  };
  $('wipe').onclick = function () {
    store = { s: {}, seen: {} }; save(); open = false; cur = -1; $('stage').hidden = true; $('fr').removeAttribute('src');
    cast.forEach(function (m) { m.el.classList.remove('up'); }); dogAt = -1; place(); who(); tags(); $('lot').scrollIntoView();
  };

  /* ---- signature, coffee, email ---- */
  $('by').href = $('home').href = SITE.home; $('coffee').href = SITE.coffee; $('repo').href = SITE.repo;
  $('mail').hidden = !SITE.kitForm;
  if (SITE.kitForm) $('mf').action = 'https://app.kit.com/forms/' + encodeURIComponent(SITE.kitForm) + '/subscriptions';
  $('mf').addEventListener('submit', function (e) { if (!SITE.kitForm) e.preventDefault(); $('ms').textContent = SITE.kitForm ? T.mailOk : T.mailOff; });

  cast.forEach(function (m, i) { if (store.seen[RUNS[i][0]]) m.el.classList.add('up'); });
  new ResizeObserver(function () { place(); watchDog(); }).observe($('lot'));
  if (!still) setInterval(function () { // someone blinks
    if (document.hidden) return; var m = cast[Math.floor(Math.random() * cast.length)].box; m.classList.add('blink'); setTimeout(function () { m.classList.remove('blink'); }, 130);
  }, 900);

  for (var k in L) { var o = el('option', '', L[k].name); o.value = k; $('lang').appendChild(o); }
  $('lang').onchange = function () { try { localStorage.setItem('one-shot-lang', this.value); } catch (e) {} setLang(this.value); };
  setLang(pick());
})();
