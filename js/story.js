/* story.js — chef d'orchestre du défilement : états caméra (ouverture, tableau de bord, conclusion),
   séquences épinglées, progression, verrous de défilement, navigation. */
(function () {
  var A = window.A, Sky = A.sky, S = A.story = {};
  var lenis = null, vh = 800, vw = 1200, docH = 1, scrollY = 0;
  var segs = [], stages = [], secs = [], X = {};
  var N = 9, locks = {};
  var chapterNav, chapterButtons, chapterStops, activeChapter = -1;
  var mapLanding = .35, parcours = window.SITE.dashboard.parcours;
  var chapters = [{ id: 'intro', label: 'Introduction' }].concat(A.SATS.map(function (sat) {
    return { id: sat.id, label: sat.label, short: sat.id === 'archipels' ? 'Archipels' : '', appearance: sat.t };
  }), [
    { id: 'outre', label: parcours.outre.titre, short: 'Outre-mer', landing: mapLanding },
    { id: 'mission', label: parcours.mission.titre, short: 'Mission', landing: .245 },
    { id: 'team', label: parcours.team.titre, landing: .66 },
    { id: 'epilogue', label: 'Conclusion', landing: .975 }
  ]);

  /* ------------------------------- états --------------------------------- */
  function st(o, base) { return Object.assign({}, Sky.DEF, base || {}, o); }
  function states() {
    var mob = vw < 760, MIN = Math.min(vw, vh), o = {};
    var kP = mob ? .47 : .42;
    var txP = .5, tyP = mob ? .3 : .47;
    o.void = st({ earth: 0, k: .0035, lon: -55, lat: 14, stars: 1, tx: txP, ty: tyP, spin: 1 });
    o.planet = st({ earth: 1, k: kP, lon: -55, lat: 14, stars: .95, tx: txP, ty: tyP, spin: 1, lbl: 1 });
    o.dash = st({ earth: 1, k: kP * 1.15, lon: -55, lat: 14, hl: N, net: 1, mat: 0, stars: .75, tx: .5, ty: .5, spin: 1, lbl: .22 });
    o.paris = st({ k: mob ? 3.2 : 3.4, lon: (window.PARIS || { lon: 2.38 }).lon - .3, lat: (window.PARIS || { lat: 48.84 }).lat - .15, hl: N, paris: 1, tx: mob ? .5 : .24, ty: .55, stars: .45, lbl: 0 });
    o.parisHub = st({ k: kP * .85, lon: -22, lat: 30, hl: N, hub: 1, paris: 1, tx: mob ? .5 : .24, ty: mob ? .3 : .5, stars: .6, lbl: .5, spin: 0 });
    o.side = st({ earth: 1, k: kP * .7, lon: -55, lat: 14, hl: N, net: 1, mat: .3, stars: .7, tx: mob ? .5 : .22, ty: mob ? .22 : .5, spin: 1, lbl: .4 });
    o.epi1 = st({ k: kP * .5, lon: -30, lat: 18, hl: N, tx: .5, ty: .5, stars: 1, lbl: 0, spin: 1 });
    o.epi2 = st({ k: .008, lon: -30, lat: 18, hl: N, tx: .5, ty: .17, stars: 1, lbl: 0 });
    o.satf = st(Object.assign({ earth: 1, lon: 2.35, lat: 20, hl: N, net: 1, link: 0, mat: 0, stars: .9, spin: 0, lbl: 0 }, A.sats.planetLayout(vw, vh)));
    o.pro = st({ earth: 1, pro: 1, k: mob ? kP * .62 : kP * .74, lon: -60, lat: 16, hl: N, net: 1, link: 1, mat: 0, stars: .55, tx: mob ? .5 : .2, ty: mob ? .19 : .46, spin: .35, lbl: 0 });
    o.outreGlobe = st({ lon: -43, lat: 8, k: kP * .92, tx: mob ? .56 : .54, ty: mob ? .55 : .51,
      spin: 0, net: 1, link: 1, hl: N, lbl: mob ? .2 : .61 }, o.dash);
    o.outreLeft = st({ k: kP * (mob ? .6 : .64), tx: mob ? .5 : .12, ty: mob ? .3 : .52 }, o.outreGlobe);
    /* P8 : planète d'Organisation un peu plus à gauche (.24 -> .19) ; elle garde la dérive de la planète de la Mission (une seule continuité) */
    o.team = st({ earth: 1, pro: .9, k: kP * .65, lon: -74, lat: 8, stars: .7, tx: mob ? .24 : .19, ty: .49, lbl: 0, spin: 1 });
    o.teamRise = st({ earth: 1, pro: .3, k: kP * .8, lon: -74, lat: 8, stars: .8, tx: .5, ty: .5, lbl: 0, spin: 1, net: .6, link: 1, hl: N });
    return o;
  }
  /* Le récit quitte le globe interactif et descend vers l'horizon de La Réunion. */
  function missionKeys() {
    var territory = (window.TERRITOIRES || []).find(function (t) { return t.id === 'reunion'; });
    var reunion = territory ? territory.coords : { lon: 55.45, lat: -20.88 };
    var min = Math.min(vw, vh), near = vw <= 760 ? 3.15 : 2.65;
    /* P6 : la planète rapprochée est CELLE du tableau Comprendre les Outre-mer : elle continue de tourner (dérive) et
       d'afficher le réseau (liens entre territoires, nœuds en surbrillance) ; seuls le zoom et le cadrage changent. */
    var live = { net: 1, link: 1, hl: N, spin: 1, lon: X.outreGlobe.lon };
    var approach = st({ lat: reunion.lat - 7, k: .64, tx: .5, ty: .52, lbl: 0 }, live);
    var horizon = st({ k: near, lat: reunion.lat - 25, ty: .55 + near * min / vh,
      tx: .5, lbl: 0, stars: .86, neb: .8, earth: 1 }, live);
    var end = st({ k: near * 1.14, ty: .54 + near * 1.14 * min / vh }, horizon);
    S.missionLast = end;
    return [{ p: 0, s: X.outreGlobe }, { p: .09, s: approach }, { p: .258, s: horizon }, { p: 1, s: end }];
  }
  function introKeys() {
    var T = A.INTRO_TL, keys = [], n = N, kP = X.planet.k;
    function K(p, s) { keys.push({ p: p, s: s }); }
    /* la Terre reste au centre ; tous les territoires s'allument d'un coup pendant l'approche ; le réseau se tisse avec le défilement */
    var far = st({ earth: 1, hl: 0, lbl: 0, net: 1, link: 1, mat: 0, spin: 1 }, X.planet);
    var kE = kP * .8;
    /* territoires allumés un à un dès le début de l'approche ; un lien se trace dès que ses deux nœuds existent */
    K(0, X.void); K(.625, X.void);
    K(.64, st({ k: .0035 }, far));
    K(.655, st({ k: .0074 }, far));
    K(.668, st({ k: .0141 }, far));
    K(.675, st({ k: .02 }, far));
    K(.705, st({ k: .044 }, far));
    K(.725, st({ k: kE * .24 }, far));     /* aucun territoire tant que la Terre n'est pas assez grande pour qu'ils se distinguent */
    K(.745, st({ k: kE * .36, hl: n * .45 }, far));
    K(.79, st({ k: kE, hl: n }, far));
    K(.985, st({ k: kE, hl: n }, far));
    K(1, X.dash);
    return keys;
  }

  function buildSegs() {
    X = states(); segs = [];
    function seg(a, keys) { var ea = A.q(a); if (ea) segs.push({ a: ea, keys: keys }); }
    seg('#ch-intro .stage-track', introKeys());
    seg('#ch-outre .stage-track', [{ p: 0, s: X.dash }, { p: .22, s: X.outreGlobe }, { p: 1, s: X.outreGlobe }]);
    var mk = missionKeys();
    seg('#ch-mission .stage-track', mk);
    /* P8 : on remonte au-dessus de la planète (vue d'ensemble centrée), puis elle glisse vers la gauche et devient la planète d'Organisation */
    /* P16 : une seule chaîne continue, étalée sur ~170 vh de défilement : on s'éloigne de la planète, qui revient au centre, puis glisse à gauche et devient celle d'Organisation */
    var teamKeys = [{ p: 0, s: S.missionLast }, { p: .19, s: X.teamRise }, { p: .414, s: X.team }]; teamKeys.flow = true;
    seg('#ch-team .stage-track', teamKeys);
    /* P17-V6 : piste allongée (6,6 unités), la Terre s'éloigne lentement (easing doux), puis plus rien : le défilement s'arrête avec le contact */
    seg('#ch-epilogue .stage-track', [{ p: 0, s: X.team }, { p: .36, s: X.epi1 }, { p: .76, s: X.epi2 }, { p: 1, s: X.epi2 }]);   /* P18-V2, P19 : éloignement plus lent */
  }

  /* ------------------------------ mesures -------------------------------- */
  function top(el) { var r = el.getBoundingClientRect(); return r.top + window.pageYOffset; }
  S.top = top;
  S.measure = function () {
    vh = window.innerHeight; vw = window.innerWidth; docH = document.documentElement.scrollHeight;
    N = (window.TERRITOIRES || []).length;
    buildSegs();
    segs.forEach(function (s) { s.top = top(s.a); s.end = s.top + s.a.offsetHeight; });
    segs.sort(function (x, y) { return x.top - y.top; });
    stages = A.qa('.stage-track').map(function (tr) {
      var items = A.qa('.sc', tr).map(function (el) { return { el: el, w: el.dataset.w.split(' ').map(Number), o: -1, cnt: el.dataset.count, moon: A.q('.moon', el) }; });
      return { tr: tr, top: top(tr), h: tr.offsetHeight, items: items, id: tr.dataset.stage || (tr.classList.contains('intro') ? 'intro' : 'epi') };
    });
    secs = A.qa('.chap').map(function (s) { return { el: s, id: s.dataset.id, top: top(s), h: s.offsetHeight }; });
    S.dashTop = secs.find(function (s) { return s.id === 'outre'; }).top;
    S.missionTop = secs.find(function (s) { return s.id === 'mission'; }).top;
    S.teamTop = secs.find(function (s) { return s.id === 'team'; }).top;
    measureChapters();
    A.intro.collect();
    A.sats.resize();
  };

  /* P16 : chaîne continue (spline de Hermite, vitesse jamais nulle aux clés intermédiaires) : une seule interpolation de bout en bout,
     doux au départ et à l'arrivée, sans arrêt sur l'état intermédiaire */
  function interpFlow(keys, p) {
    var n = keys.length, p0 = keys[0].p, p1 = keys[n - 1].p;
    if (p <= p0) return keys[0].s; if (p >= p1) return keys[n - 1].s;
    var f = keys.map(function (kk) { return (kk.p - p0) / (p1 - p0); }), u = (p - p0) / (p1 - p0), i = 0;
    while (i < n - 2 && u > f[i + 1]) i++;
    var h = f[i + 1] - f[i], t = (u - f[i]) / h, t2 = t * t, t3 = t2 * t, o = {};
    var h00 = 2 * t3 - 3 * t2 + 1, h10 = t3 - 2 * t2 + t, h01 = -2 * t3 + 3 * t2, h11 = t3 - t2;
    Object.keys(keys[0].s).forEach(function (k) {
      var y = keys.map(function (kk) { return kk.s[k]; });
      if (typeof y[0] !== 'number') { o[k] = y[0]; return; }
      if (k === 'k') y = y.map(Math.log);
      if (k === 'lon') for (var j = 1; j < n; j++) y[j] = y[j - 1] + (((y[j] - y[j - 1]) % 360 + 540) % 360 - 180);
      /* tangentes monotones (moyenne harmonique) : vitesse non nulle aux clés, aucun dépassement */
      var m = y.map(function (v, j) {
        if (j === 0 || j === n - 1) return 0;
        var dl = (y[j] - y[j - 1]) / (f[j] - f[j - 1]), dr = (y[j + 1] - y[j]) / (f[j + 1] - f[j]);
        return dl * dr <= 0 ? 0 : 2 * dl * dr / (dl + dr);
      });
      var v = h00 * y[i] + h10 * h * m[i] + h01 * y[i + 1] + h11 * h * m[i + 1];
      o[k] = k === 'k' ? Math.exp(v) : v;
    });
    return o;
  }
  function interp(keys, p) {
    if (keys.flow && keys.length > 2) return interpFlow(keys, p);
    if (keys.length === 1 || p <= keys[0].p) return keys[0].s;
    for (var i = 0; i < keys.length - 1; i++) {
      var a = keys[i], b = keys[i + 1];
      if (p <= b.p) {
        var t = A.smooth((p - a.p) / Math.max(1e-6, b.p - a.p)), o = {};
        for (var k in a.s) { if (k === 'k') o.k = Math.exp(lv(Math.log(a.s.k), Math.log(b.s.k), t)); else if (k === 'lon') { var d = ((b.s.lon - a.s.lon) % 360 + 540) % 360 - 180; o.lon = a.s.lon + d * t; } else o[k] = lv(a.s[k], b.s[k], t); }
        return o;
      }
    }
    return keys[keys.length - 1].s;
  }
  function lv(a, b, t) { return a + (b - a) * t; }

  function currentTarget() {
    var y = scrollY + vh * .5, cur = null;
    for (var i = 0; i < segs.length; i++) { if (segs[i].top <= scrollY) cur = segs[i]; }
    if (!cur) cur = segs[0];
    var len = Math.max(1, cur.end - cur.top), p = A.clamp((y - cur.top) / len, 0, 1);
    if (cur.a.classList && cur.a.classList.contains('stage-track')) { p = A.clamp((scrollY - cur.top) / Math.max(1, len - vh), 0, 1); if (cur.a.classList.contains('intro')) p = A.warp(p); }
    return interp(cur.keys, p);
  }
  /* rythme de l'ouverture : défilement brut -> temps interne (Art & Société plus long, approche/tissage/lune Metis plus courts) */
  var WB = [0, .075, .148, .655, .865, 1], WL = [.075, .073 * 1.6, .507, .21 * .6, .135], WC = [0];
  WL.forEach(function (l) { WC.push(WC[WC.length - 1] + l); });
  A.warp = function (r) {
    r = A.clamp(r, 0, 1) * WC[WC.length - 1];
    for (var i = 0; i < WL.length; i++) if (r <= WC[i + 1] || i === WL.length - 1) return WB[i] + (WB[i + 1] - WB[i]) * A.clamp((r - WC[i]) / WL[i], 0, 1);
    return 1;
  };

  function unwarp(p) {
    for (var i = 0; i < WL.length; i++) {
      if (p <= WB[i + 1]) {
        var t = (p - WB[i]) / (WB[i + 1] - WB[i]);
        return (WC[i] + t * WL[i]) / WC[WL.length];
      }
    }
    return 1;
  }

  /* -------------------------- séquences épinglées ------------------------- */
  function updateStages() {
    Sky.fast = false;
    for (var si = 0; si < stages.length; si++) {
      var s = stages[si];
      if (scrollY + vh * 1.2 < s.top || scrollY > s.top + s.h + vh * .2) { if (s.on) { s.on = false; hideAll(s); } continue; }
      s.on = true; if (s.id === 'intro') Sky.fast = true;
      var p = A.clamp((scrollY - s.top) / Math.max(1, s.h - vh), 0, 1);
      if (s.id === 'intro') p = A.warp(p);
      s.p = p;
      for (var i = 0; i < s.items.length; i++) {
        var it = s.items[i], w = it.w, o = A.win(p, w[0], w[1], w[2], w[3]);
        if (Math.abs(o - it.o) < .002) continue;
        it.o = o;
        it.el.style.setProperty('--o', o.toFixed(3)); it.el.style.opacity = o.toFixed(3); it.el.style.visibility = o < .005 ? 'hidden' : 'visible';
        it.el.style.pointerEvents = o > .6 ? '' : 'none';
        if (it.cnt && o > .25) A.qa('.count', it.el).forEach(A.runCounter);
      }
      if (s.id === 'mission') placeMoons(s);
      if (s.id === 'team') placeOrg(s);
      if (s.id === 'outre') S.outreP = p;
      if (s.id === 'intro') { A.intro.update(p); if (!S.hint) S.hint = A.q('#ch-intro .scroll-hint'); S.hint.style.opacity = A.bootHint ? (1 - A.clamp(p / .03, 0, 1)).toFixed(2) : 0; }
    }
  }
  /* lunes de la mission : sortent de derrière la planète (masque du globe), montent, puis se rangent côte à côte au-dessus de l'horizon */
  var MOON_RISE = [[.27, .37], [.38, .48], [.49, .59]], MOON_DX = [-.17, 0, .17], MOON_EMERGE_DX = [-.2, 0, .2];
  function placeMoons(s) {
    var E = Sky.earthRect(), mob = vw < 760, glide = A.smooth(A.clamp((s.p - .62) / .16, 0, 1));
    var d = mob ? Math.min(82, Math.max(58, vw * .15)) : Math.min(133, Math.max(72, vw * .091));
    var cxF = mob ? .5 : E.cx / vw, slotsD = mob ? [-.3, 0, .3] : MOON_DX, emD = mob ? [-.3, 0, .3] : MOON_EMERGE_DX, rises = [], allUp = true;
    s.items.forEach(function (it) { if (it.moon) { var w = MOON_RISE[+it.moon.dataset.i]; var r = A.smooth(A.clamp((s.p - w[0]) / (w[1] - w[0]), 0, 1)); rises.push(r); if (r < .98) allUp = false; } });
    if (rises.length < 3) allUp = false;
    s.items.forEach(function (it) {
      if (!it.moon) return;
      var i = +it.moon.dataset.i, w = MOON_RISE[i], rise = A.smooth(A.clamp((s.p - w[0]) / (w[1] - w[0]), 0, 1));
      var x = vw * (cxF + emD[i] + (slotsD[i] - emD[i]) * glide);
      var dx = x - E.cx, hy = E.cy - Math.sqrt(Math.max(0, E.r * E.r - dx * dx));
      /* les trois lunes suivent l'arc de la planète : la brique 2 au sommet, les deux autres un peu plus bas */
      var y0 = hy + d * .62, y1 = hy - d * .5 - (mob ? 54 : 78), y = y0 + (y1 - y0) * rise;
      it.moon.style.left = x.toFixed(1) + 'px'; it.moon.style.top = y.toFixed(1) + 'px'; it.moon.style.setProperty('--d', d.toFixed(1) + 'px');
      var m = 'radial-gradient(circle at ' + E.cx.toFixed(1) + 'px ' + E.cy.toFixed(1) + 'px, transparent ' + (E.r - 1).toFixed(1) + 'px, #000 ' + (E.r + 1.5).toFixed(1) + 'px)';
      it.el.style.webkitMaskImage = it.el.style.maskImage = rise >= 1 ? 'none' : m;
      /* interaction seulement quand les trois lunes sont sorties */
      it.moon.style.pointerEvents = allUp ? 'auto' : 'none'; it.moon.tabIndex = allUp ? 0 : -1;
    });
  }
  /* P17-V5 : la bulle « Organisation de la mission » naît à la fin du mouvement de la planète (p >= .745), à droite de la planète ; elle s'estompe dès qu'on défile */
  var orgBtn = null, orgHint = null, orgOn = false, orgOpenNow = false;
  function placeOrg(s) {
    if (!orgBtn) { orgBtn = A.q('.org-bub'); orgHint = A.q('.org-hint'); }
    if (!orgBtn) return;
    var E = Sky.earthRect(), mob = vw < 760, p = s.p;
    if (p >= .4225 && !orgOn) { orgOn = true; orgBtn.classList.add('on'); }
    else if (p < .39 && orgOn) { orgOn = false; orgBtn.classList.remove('on'); }
    /* P21 : piste de 480 vh (au lieu de 390) ; même entrée en vh, palier visible de p .42 à .90 (≈ 230 vh au lieu de 140), puis fondu seulement quand on file vers la conclusion */
    var f = 1 - A.smooth(A.clamp((p - .9025) / .08, 0, 1)), live = orgOn && f > .7 && !orgOpenNow;
    orgBtn.style.setProperty('--f', f.toFixed(3));
    if (orgHint) orgHint.style.opacity = orgOn ? (f * A.smooth(A.clamp((p - .4225) / .016, 0, 1))).toFixed(3) : 0;
    orgBtn.style.left = (mob ? vw / 2 : Math.min(E.cx + E.r + 198, vw - 330)).toFixed(1) + 'px';
    orgBtn.style.top = (mob ? E.cy + E.r + 40 : E.cy).toFixed(1) + 'px';
    orgBtn.classList.toggle('live', live);
    orgBtn.style.pointerEvents = live ? 'auto' : 'none'; orgBtn.tabIndex = live ? 0 : -1;
  }
  /* P17-V6 : photo de Glissant à gauche de la planète (au-dessus sur mobile) */
  var phEl = null;
  function placePhoto(s) {
    if (!phEl) phEl = A.q('.epi-photo');
    if (!phEl) return;
    var E = Sky.earthRect(), mob = vw < 760, w = phEl.offsetWidth || 140, h = phEl.offsetHeight || 170;
    var x = mob ? vw / 2 : Math.max(w / 2 + 18, E.cx - E.r - 26 - w / 2), y = mob ? Math.max(h / 2 + 70, E.cy - E.r - 20 - h / 2) : E.cy - h * .38;
    phEl.style.left = x.toFixed(1) + 'px'; phEl.style.top = y.toFixed(1) + 'px';
  }
  /* fenêtre Organisation : ouverture « magique » (fondu + léger zoom), fermeture par croix, clic dehors, Échap */
  S.orgOpen = function (tabRoute) {
    var m = A.q('#orgwin'); if (!m || orgOpenNow) { if (m && tabRoute && A.pro.open) A.pro.open(tabRoute); return; }
    orgOpenNow = true; A.territory.close(false);
    m.setAttribute('aria-hidden', 'false'); m.classList.add('open'); S.lock(true, 'org');
    if (tabRoute && A.pro.open) A.pro.open(tabRoute);
    setTimeout(function () { var c = A.q('.team-card', m); if (c) { c.setAttribute('tabindex', '-1'); c.focus({ preventScroll: true }); } }, 80);
  };
  S.orgClose = function () {
    var m = A.q('#orgwin'); if (!m || !orgOpenNow) return;
    orgOpenNow = false; m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); S.lock(false, 'org');
    if (orgBtn && orgBtn.classList.contains('live')) try { orgBtn.focus({ preventScroll: true }); } catch (e) {}
  };
  S.orgIsOpen = function () { return orgOpenNow; };
  function hideAll(s) {
    if (s.id === 'outre') S.outreP = -1;
    if (s.id === 'team' && orgBtn) { orgOn = false; orgBtn.classList.remove('on', 'live'); orgBtn.style.pointerEvents = 'none'; orgBtn.tabIndex = -1; }
    s.items.forEach(function (it) {
      it.o = -1; it.el.style.opacity = 0; it.el.style.visibility = 'hidden';
      if (it.moon) { it.moon.tabIndex = -1; it.moon.style.pointerEvents = 'none'; }
    });
    if (s.id === 'intro') A.intro.update(-1);
  }

  /* -------------------------- progression & nav -------------------------- */
  var lastSec = '';
  function buildChapterNav() {
    chapterNav = A.q('#chapter-nav');
    chapterNav.style.setProperty('--chapter-count', chapters.length);
    chapterNav.innerHTML = '<div class="chapter-spine" aria-hidden="true"></div><ol>' + chapters.map(function (chapter, i) {
      var shown = A.esc(chapter.label).replace(/-/g, '‑');   /* pas de coupure sur le trait d'union */
      var labels = chapter.short ? '<span class="chapter-full">' + shown +
        '</span><span class="chapter-short" aria-hidden="true">' + A.esc(chapter.short) + '</span>' : shown;
      return '<li><button type="button" data-chapter="' + i + '" aria-label="' + A.esc(chapter.label) + '">' + labels + '</button></li>';
    }).join('') + '</ol>';
    chapterButtons = A.qa('[data-chapter]', chapterNav);
    chapterNav.addEventListener('click', function (e) {
      var button = e.target.closest('[data-chapter]');
      if (!button) return;
      A.territory.close(false);
      if (A.dash.current()) A.dash.close();
      S.scrollTo(chapterStops[+button.dataset.chapter].target);
    });
  }

  function measureChapters() {
    chapterStops = chapters.map(function (chapter) {
      var stageId = chapter.appearance ? 'intro' : chapter.id;
      var stage = stages.find(function (s) { return s.id === stageId; });
      var length = Math.max(0, stage.h - vh);
      var start = chapter.appearance ? unwarp(chapter.appearance[0]) : 0;
      var landing = chapter.appearance ? unwarp(chapter.appearance[1]) : (chapter.landing || 0);
      return { start: stage.top + start * length, target: stage.top + landing * length + (landing || chapter.appearance ? 0 : 4) };
    });
  }

  function updateChapters(end) {
    var current = 0;
    for (var i = 1; i < chapterStops.length; i++) {
      if (scrollY < chapterStops[i].start - 3) break;   /* tolérance : l'arrivée du défilement lissé peut tomber à quelques pixels avant le seuil */
      current = i;
    }
    if (current !== activeChapter) {
      if (activeChapter !== -1) chapterButtons[activeChapter].removeAttribute('aria-current');
      chapterButtons[current].setAttribute('aria-current', 'step');
      activeChapter = current;
    }

    /* le point reste exactement sur l'entrée tant qu'on n'a pas quitté sa page d'arrivée, puis glisse vers l'entrée suivante */
    var start = Math.max(chapterStops[current].start, chapterStops[current].target);
    var next = chapterStops[current + 1];
    var distance = (next ? next.start : end) - start;
    var fraction = A.clamp((scrollY - start) / Math.max(1, distance), 0, 1);
    // La ligne commence au milieu de la première ligne et se prolonge sous la dernière.
    var position = current + fraction * (next ? 1 : .5);
    chapterNav.style.setProperty('--chapter-progress', (position / (chapterStops.length - .5)).toFixed(5));
  }

  function updateNav() {
    var m = Math.max(1, docH - vh);
    updateChapters(m);
    var y = scrollY + vh * .4, cur = '';
    for (var i = 0; i < secs.length; i++) if (secs[i].top <= y) cur = secs[i].id;
    if (cur !== lastSec) { lastSec = cur; document.body.dataset.chap = cur; }
    var inIntro = scrollY < S.dashTop - vh * .55;
    if (inIntro !== S.inIntro) { S.inIntro = inIntro; document.body.classList.toggle('in-intro', inIntro); }
  }

  /* -------------------------------- boucle -------------------------------- */
  function frame() {
    scrollY = window.pageYOffset; Sky.scrollY = scrollY;
    if (document.hidden) return;
    var pd = A.pd && A.pd.on();
    if (Sky.mode() === 'scroll' && !pd) Sky.setTarget(currentTarget());
    updateStages(); updateNav();
    var hold = S.outreP >= .13 && scrollY >= S.dashTop && scrollY < S.missionTop;
    if (!hold && S.outreHold) A.territory.close(false);
    S.outreHold = hold;
    var overlay = A.sats.active() || A.dash.current();
    Sky.setInteractive(pd || (hold && !overlay));
    Sky.setRotation(!pd && scrollY < S.missionTop && !overlay);
    var onMap = scrollY >= S.dashTop && scrollY < S.missionTop;
    if (onMap !== S.inOutre) { S.inOutre = onMap; document.body.classList.toggle('in-outre', onMap); }
  }

  S.scrollToId = function (id, immediate, frac) {
    if (id === 'dash') id = 'outre';
    var el = A.q('#ch-' + id); if (!el) return;
    var y = top(el);
    if (frac) y += frac * Math.max(0, el.offsetHeight - vh);
    S.scrollTo(y, immediate);
  };
  S.isMission = function () { return window.pageYOffset >= S.missionTop && window.pageYOffset < S.teamTop; };
  S.goToMap = function (immediate) {
    S.scrollToId('outre', immediate, mapLanding);
    if (immediate) {
      scrollY = window.pageYOffset;
      Sky.snapCam(X.outreGlobe);
      S.outreHold = true;
      Sky.setInteractive(true);
    }
  };
  S.scrollTo = function (y, immediate) {
    if (A.reduced) immediate = true;
    if (lenis && !immediate) lenis.scrollTo(y, { duration: 2.4, easing: function (t) { return 1 - Math.pow(1 - t, 4); } });
    else { if (lenis) lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y); }
  };
  S.lock = function (v, key) {
    key = key || 'x'; if (v) locks[key] = 1; else delete locks[key];
    var any = Object.keys(locks).length > 0;
    document.documentElement.classList.toggle('lock', any);
    if (lenis) { if (any) lenis.stop(); else lenis.start(); }
  };
  /* caméra : voyage libre (panneaux, carte) puis retour au pilotage par le défilement */
  S.cam = function (name, opts) { Sky.goto(Object.assign({}, X[name], (opts && opts.over) || {}), opts); };
  S.camRelease = function (dur) { Sky.release(currentTarget(), dur); };

  S.init = function () {
    buildChapterNav();
    if (!A.reduced && window.Lenis) {
      try {
        lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: .95, touchMultiplier: 1.4 });
        gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
        gsap.ticker.lagSmoothing(0);
      } catch (e) { lenis = null; }
    }
    S.measure();
    gsap.ticker.add(frame);
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(S.measure, 150); });
    if (window.ResizeObserver) { var ro = new ResizeObserver(function () { clearTimeout(rt); rt = setTimeout(S.measure, 200); }); ro.observe(A.q('#story')); }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(S.measure);
    window.addEventListener('load', function () { S.measure(); });
    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-org-open]')) { S.orgOpen(); return; }
      if (orgOpenNow && (e.target.closest('[data-org-close]') || e.target.id === 'orgwin')) { S.orgClose(); return; }
      var a = e.target.closest('[data-go]'); if (!a) return;
      e.preventDefault(); S.scrollToId(a.dataset.go);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && orgOpenNow && !(A.popup && A.popup.open)) { S.orgClose(); } });
    scrollY = window.pageYOffset; Sky.snapCam(currentTarget());
  };
})();
