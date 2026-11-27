(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* greeting by time of day */
  var h = new Date().getHours();
  var hi = h < 12 ? 'Hello, good morning!' : h < 17 ? 'Hello, good afternoon!' : 'Hello, good evening!';
  var g = $('#greet-hi'); if (g) g.textContent = hi;

  /* split name into letters */
  var k = 0;
  $$('[data-split]').forEach(function (el) {
    var t = el.textContent; el.setAttribute('aria-label', t); el.textContent = '';
    t.split('').forEach(function (c) {
      var s = document.createElement('span'); s.className = 'ch'; s.setAttribute('aria-hidden', 'true');
      s.style.setProperty('--k', k++); s.textContent = c; el.appendChild(s);
    });
  });

  /* reveal on scroll */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .12, rootMargin: '0px 0px -40px 0px' }) : null;
  $$('.reveal').forEach(function (el, i) {
    if (!io) return el.classList.add('in');
    if (!el.style.getPropertyValue('--i') && el.parentElement && /grid|xp-body|cert-list/.test(el.parentElement.className)) {
      el.style.setProperty('--i', Math.min($$(':scope > .reveal', el.parentElement).indexOf(el), 6));
    }
    io.observe(el);
  });

  /* nav */
  var nav = $('#nav-links'), tog = $('.nav-toggle');
  tog.addEventListener('click', function () { var o = nav.classList.toggle('open'); tog.setAttribute('aria-expanded', o); });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); tog.setAttribute('aria-expanded', false); }); });
  var links = $$('a[href^="#"]', nav), secs = links.map(function (a) { return $(a.getAttribute('href')); });
  var bar = $('#progress'), ink = $('.nav-ink'), inkCur = -2, inkT;
  function setInk(i) {
    if (!ink || i === inkCur) return; inkCur = i;
    links.forEach(function (a, n) { a.classList.toggle('active', n === i); });
    clearTimeout(inkT);
    if (i < 0 || getComputedStyle(ink).display === 'none') { ink.style.opacity = 0; return; }
    var a = links[i], cx = a.offsetLeft + a.offsetWidth / 2;
    ink.style.opacity = 1; ink.classList.add('dot'); ink.style.left = (cx - 5) + 'px'; ink.style.width = '10px';
    inkT = setTimeout(function () { ink.classList.remove('dot'); ink.style.left = (a.offsetLeft + 8) + 'px'; ink.style.width = (a.offsetWidth - 16) + 'px'; }, 340);
  }
  function onScroll() {
    var d = document.documentElement, max = d.scrollHeight - d.clientHeight;
    bar.style.width = (max > 0 ? d.scrollTop / max * 100 : 0) + '%';
    var y = d.scrollTop + 140, cur = -1;
    secs.forEach(function (s, i) { if (s && s.offsetTop <= y && !links[i].classList.contains('nav-cta')) cur = i; });
    setInk(cur);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', function () { inkCur = -2; onScroll(); }); onScroll();

  /* project filters */
  $$('.pill').forEach(function (p) {
    p.addEventListener('click', function () {
      $$('.pill').forEach(function (x) { x.setAttribute('aria-pressed', x === p); });
      var f = p.dataset.filter;
      $$('.project-grid .card').forEach(function (c) { c.hidden = !(f === 'all' || c.dataset.cat.split(' ').indexOf(f) > -1); });
    });
  });

  $('#year').textContent = new Date().getFullYear();

  /* lightbox + galleries */
  var lb = $('#lightbox'), lbi = $('#lb-img'), lbc = $('#lb-cap');
  function openLb(src, alt, cap) { lbi.src = src; lbi.alt = alt || ''; lbc.textContent = cap || ''; lb.hidden = false; }
  function closeLb() { lb.hidden = true; lbi.src = ''; }
  $('#lb-x').addEventListener('click', closeLb);
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  var imgs = window.PORTFOLIO_IMAGES || {};
  if (imgs.about && imgs.about.length) {
    var ps = $('#about-gallery');
    imgs.about.forEach(function (m) {
      var i = document.createElement('img'); i.src = m.src; i.alt = m.alt || ''; i.loading = 'lazy';
      i.addEventListener('click', function () { openLb(m.src, m.alt, m.caption); }); ps.appendChild(i);
    });
    ps.hidden = false;
  }
  if (imgs.certs && imgs.certs.length) {
    var grid = $('#cert-grid'), cols = ['c-yellow', 'c-coral', 'c-sky', 'c-mint', 'c-lav', 'c-peach'];
    imgs.certs.forEach(function (m, n) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'gal ' + cols[n % 6];
      b.innerHTML = '<img loading="lazy" alt=""><div><b></b><small></small></div>';
      $('img', b).src = m.src; $('img', b).alt = m.title || 'Certificate';
      $('b', b).textContent = m.title || ''; $('small', b).textContent = m.org || '';
      b.addEventListener('click', function () { openLb(m.src, m.title, (m.title || '') + (m.org ? ' · ' + m.org : '')); });
      grid.appendChild(b);
    });
    $('#cert-gallery').hidden = false;
  }


  /* v3-style extras: cursor, parallax, tilt, magnetic, count-up */
  var fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  if (fine && !reduce) {
    var cur2 = $('#cursor'), cx = 0, cy = 0, tx = 0, ty = 0;
    document.addEventListener('mousemove', function (e) { tx = e.clientX; ty = e.clientY; cur2.classList.add('on'); });
    (function loop() { cx += (tx - cx) * .2; cy += (ty - cy) * .2; cur2.style.left = cx + 'px'; cur2.style.top = cy + 'px'; requestAnimationFrame(loop);   document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb(); });
})();
    document.addEventListener('mouseover', function (e) { cur2.classList.toggle('big', !!e.target.closest('a,button,.card,.soft,.org,.gal')); });
    var art = $('.hero-art');
    if (art) document.addEventListener('mousemove', function (e) {
      var x = (e.clientX / innerWidth - .5), y = (e.clientY / innerHeight - .5);
      $$('[data-depth]', art).forEach(function (n) { var d = +n.dataset.depth; n.style.translate = (x * d) + 'px ' + (y * d) + 'px'; });
    });
    $$('.card').forEach(function (c) {
      c.addEventListener('mousemove', function (e) {
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = 'perspective(700px) rotateY(' + (x * 8) + 'deg) rotateX(' + (-y * 8) + 'deg) translate(-3px,-3px)';
      });
      c.addEventListener('mouseleave', function () { c.style.transform = ''; });
    });
    $$('.btn').forEach(function (b) {
      b.addEventListener('mousemove', function (e) { var r = b.getBoundingClientRect(); b.style.translate = ((e.clientX - r.left - r.width / 2) * .18) + 'px ' + ((e.clientY - r.top - r.height / 2) * .25) + 'px'; });
      b.addEventListener('mouseleave', function () { b.style.translate = ''; });
    });
  }
  var cio = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return; cio.unobserve(e.target);
      var el = e.target, to = +el.dataset.count, pre = el.dataset.prefix || '', suf = el.dataset.suffix || '', t0 = performance.now();
      if (reduce) return;
      (function step(t) { var p = Math.min((t - t0) / 1400, 1), v = Math.round(to * (1 - Math.pow(1 - p, 3))); el.textContent = pre + v.toLocaleString('en-US') + suf; if (p < 1) requestAnimationFrame(step); })(t0);
    });
  }, { threshold: .6 }) : null;
  if (cio) $$('[data-count]').forEach(function (el) { cio.observe(el); });


  /* calm view toggle */
  var cb = $('#calm');
  function setCalm(on) { document.body.classList.toggle('calm', on); cb.setAttribute('aria-pressed', on); cb.textContent = on ? 'Playful view' : 'Calm view'; try { localStorage.setItem('calm', on ? '1' : '0'); } catch (e) {} }
  try { if (localStorage.getItem('calm') === '1') setCalm(true); } catch (e) {}
  cb.addEventListener('click', function () { setCalm(!document.body.classList.contains('calm')); });

  /* typewriter tagline */
  var ty = $('#type');
  if (ty) {
    var full = ty.dataset.text.replace('&amp;', '&'), n2 = 0;
    if (reduce) ty.textContent = full; else setTimeout(function tick() { ty.textContent = full.slice(0, ++n2); if (n2 < full.length) setTimeout(tick, 55); }, 1300);
  }
  /* name wave every few seconds */
  var nm = $('#name');
  if (nm && !reduce) setInterval(function () {
    $$('.ch', nm).forEach(function (c, i) { c.style.animation = 'none'; c.offsetWidth; c.style.opacity = 1; c.style.transform = 'none'; c.style.animation = 'wave .9s ease ' + (i * 55) + 'ms 1'; });
  }, 7000);

  /* official WIE logo, if you add images/logos/ieee-wie.png */
  var wl = $('#wie-logo');
  if (wl) { var t = new Image(); t.onload = function () { wl.innerHTML = ''; wl.classList.remove('wie'); wl.appendChild(t); t.alt = 'IEEE Women in Engineering logo'; }; t.src = 'images/logos/ieee-wie.png'; }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb(); });
})();
