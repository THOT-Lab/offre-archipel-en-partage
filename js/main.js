/* main.js — initialisation */
(function () {
  var A = window.A;
  /* chargement : écran noir, fondu vers le ciel, « Il était une fois… » s'écrit, la barre de plan apparaît, puis seulement le défilement,
     et « Faites défiler » en dernier. Sans animation (reduced-motion, lien profond) : tout est là immédiatement. */
  function boot() {
    var b = document.body, de = document.documentElement, fast = A.reduced || !!location.hash;
    function done() { setTimeout(function () { var l = A.q('#loader'); if (l) l.remove(); }, 1800); }
    if (fast) {
      b.classList.add('boot-once', 'boot-nav', 'boot-hint'); A.bootHint = true; b.classList.remove('is-loading'); done(); return;
    }
    de.classList.add('boot-lock'); A.story.lock(true, 'boot');
    setTimeout(function () { b.classList.remove('is-loading'); done(); }, 600);          /* noir, puis fondu 1,6 s */
    setTimeout(function () { b.classList.add('boot-once'); }, 2300);                       /* « Il était une fois… » s'écrit */
    setTimeout(function () { b.classList.add('boot-nav'); }, 4700);                        /* barre de plan en fondu */
    setTimeout(function () { de.classList.remove('boot-lock'); A.story.lock(false, 'boot'); }, 5900);   /* le défilement devient possible */
    setTimeout(function () { A.bootHint = true; b.classList.add('boot-hint'); }, 6300);    /* « Faites défiler » en dernier */
  }
  /* P10 : tous les accordéons du site s'ouvrent ET se ferment en douceur (hauteur animée ~300 ms), sans saut.
     <details> : on anime le conteneur ; groupes de bibliothèque (.lg) : on anime la liste quand la classe « open » change. */
  (function accordions() {
    var DUR = 300, EASE = 'cubic-bezier(.22,.8,.3,1)';
    function run(el, from, to, done) {
      if (el._acc) el._acc.cancel();
      var prev = el.style.overflow; el.style.overflow = 'hidden';
      var an = el.animate([{ height: from + 'px' }, { height: to + 'px' }], { duration: DUR, easing: EASE, fill: 'both' });
      el._acc = an;
      /* l'état final (ouvert / fermé) est posé AVANT de relâcher l'animation : pas d'image intermédiaire */
      function end() { if (el._acc === an) { el._acc = null; if (done) done(); el.style.overflow = prev; an.oncancel = null; an.cancel(); } }
      an.onfinish = end; an.oncancel = function () { if (el._acc === an) el._acc = null; el.style.overflow = prev; };
    }
    document.addEventListener('click', function (e) {
      var s = e.target.closest && e.target.closest('details > summary');
      if (!s || A.reduced) return;
      var d = s.parentNode; if (!d.animate) return;
      e.preventDefault();
      var from = d.getBoundingClientRect().height, wantOpen = d._acc ? d._to === 'close' : !d.open;
      d._to = wantOpen ? 'open' : 'close';
      if (wantOpen) { d.open = true; run(d, from, d.getBoundingClientRect().height, function () { d._to = null; }); }
      else run(d, from, s.getBoundingClientRect().height, function () { d.open = false; d._to = null; });
    });
    if (window.MutationObserver) {
      new MutationObserver(function (list) {
        list.forEach(function (m) {
          var el = m.target; if (!el.classList || !el.classList.contains('lg')) return;
          var was = /(^|\s)open(\s|$)/.test(m.oldValue || ''), is = el.classList.contains('open');
          var body = el.querySelector('.lg-l'); if (was === is || !body || A.reduced || !body.animate) return;
          if (is) {
            var cur = el.classList.contains('lg-closing') && body._acc ? body.getBoundingClientRect().height : 0;
            if (body._acc) body._acc.cancel();
            el.classList.remove('lg-closing'); run(body, cur, body.getBoundingClientRect().height);
          } else {
            el.classList.add('lg-closing');   /* garde la liste affichée pendant la fermeture animée */
            run(body, body.getBoundingClientRect().height, 0, function () { el.classList.remove('lg-closing'); });
          }
        });
      }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'], attributeOldValue: true });
    }
  })();
  function start() {
    try {
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
      if (!location.hash) window.scrollTo(0, 0);
      A.build();
      A.sky.init();
      A.story.init();
      A.territory.init();
      A.dash.route();
    } catch (e) { console.error(e); }
    boot();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
