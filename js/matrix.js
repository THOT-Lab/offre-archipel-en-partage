/* matrix.js — « Enter the Matrix » : séquence plein écran (≈ 14 s) autour de la planète maillée par les territoires.
   Les dix principes d'interaction design et les données de la plateforme apparaissent dans le flux ; puis « Rendez-vous en 2028 » et « Retour ».
   Échap ou clic : passe à la fin. Mouvement réduit : version statique. */
(function () {
  var A = window.A, esc = A.esc, M = A.matrix = {}, el, cv, ctx, W, H, DPR, raf = 0, t0 = 0, running = false, finished = false, lastFocus = null;
  /* P9 : réseau de base = les nœuds de la plateforme (territoires + Paris) et leurs liens (mêmes arcs que le ciel) ; maillage fin de la planète
     qui ne s'allume que sous les fronts d'onde (essuie-glace, un peu chaotiques) ; dix principes qui apparaissent lentement. */
  var T1 = 3.2, HEADT = 1.8, HEAD = '', PER = 4.6, T_END = 0, net = { nodes: [], arcs: [] }, mesh = { v: [], s: [] }, fronts = [], flows = [], lines = [], LAST_BRIQUE = '';
  var PRINCIPES = [['Narration progressive', 'Chaque scène : une idée, un récit, une preuve.'], ['Divulgation progressive', 'Un message clé, trois chiffres, un verbatim ; le détail à la demande.'],
    ['Accessibilité', 'WCAG 2.2 niveau AA et RGAA ; sous-titres et transcriptions ; mouvement réduit respecté.'], ['Multilinguisme', 'Interface et contenus traduisibles ; place aux créoles et langues locales, en audio et en texte.'],
    ['Sobriété numérique', 'Pages légères, pas de vidéo automatique, peu de dépendances externes.'], ['Co-création', 'Contenus relus par les personnes concernées ; test avec cinq à huit utilisateurs de territoires différents.'],
    ['Modules participatifs', 'Témoignage audio, carte postale sonore, commentaire modéré, proposition de thèse, sans compte.'], ['Pérennité', 'Format ouvert, versionnage, plan de conservation après 2028.'],
    ['Données ouvertes', 'Jeux de données agrégés en licence explicite ; principes CARE pour les données autochtones.'], ['Protection des données', 'Pas de traceur tiers ; consentement distinct pour voix et images ; retrait sous 30 jours.']];

  function content() {
    /* les dix principes viennent du contenu (bloc de cartes qui suit « Dix principes ») ; repli sur la copie locale si la page Brique 3 change */
    var c = (A.chap && A.chap('brique3')) || { blocs: [] }, pr = [];
    (c.blocs || []).forEach(function (b, i) { var prev = c.blocs[i - 1]; if (b.type === 'cartes' && prev && /principes/i.test(prev.md || '') && b.items) pr = b.items.map(function (p) { return [p.titre, p.texte]; }); });
    if (pr.length < 5) pr = PRINCIPES;
    /* P17-V7 : d'abord une ligne qui dit ce que c'est, puis chaque principe, sans « Principe n / 10 » */
    var NUM = { 5: 'Cinq', 6: 'Six', 7: 'Sept', 8: 'Huit', 9: 'Neuf', 10: 'Dix', 11: 'Onze', 12: 'Douze' };
    /* P18-V3 : titre puis seulement le nom de chaque principe */
    HEAD = pr.length + ' principes d’interaction design';
    lines = pr.map(function (p) { return { k: '', t: p[0], s: '' }; });
    T_END = T1 + HEADT + lines.length * PER + 1.4;
  }
  function build() {
    el = document.createElement('div'); el.id = 'matrix'; el.hidden = true; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Enter the Matrix');
    el.innerHTML = '<canvas aria-hidden="true"></canvas><p class="mx-head" aria-hidden="true"></p><div class="mx-txt" aria-live="polite"><p class="mx-t"></p><p class="mx-s"></p></div>' +
      '<div class="mx-end"><p class="mx-fin">Rendez-vous en 2028</p><button type="button" class="ed-cta mx-back">Retour</button></div><button type="button" class="mx-skip">Passer</button>';
    document.body.appendChild(el); cv = A.q('canvas', el); ctx = cv.getContext('2d');
    el.addEventListener('click', function (e) { if (e.target.closest('.mx-back')) M.stop(); else if (!finished) finish(); });
    window.addEventListener('resize', function () { if (running) size(); });
  }
  function size() {
    DPR = Math.min(window.devicePixelRatio || 1, 2); W = window.innerWidth; H = window.innerHeight;
    cv.width = W * DPR; cv.height = H * DPR; cv.style.width = W + 'px'; cv.style.height = H + 'px'; ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  var RAD = Math.PI / 180;
  function xyz(lon, lat) { var la = lat * RAD, lo = lon * RAD; return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)]; }
  function sphere() {
    var i, j, dbg = A.sky && A.sky.debugNet ? A.sky.debugNet() : null;
    net = { nodes: [], arcs: [] }; mesh = { v: [], s: [] }; flows = [];
    if (dbg) {
      net.nodes = dbg.nodes.map(function (p) { return xyz(p[0], p[1]); });
      net.arcs = dbg.edges.map(function (e) { return e.pts.map(function (p) { return xyz(p[0], p[1]); }); });
    } else {
      net.nodes = (window.TERRITOIRES || []).map(function (t) { return xyz(t.coords.lon, t.coords.lat); });
    }
    /* maillage fin : méridiens tous les 10°, parallèles tous les 10° (invisible tant qu'aucun front ne passe) */
    var idx = {};
    function V(lon, lat) { var k = lon + '_' + lat; if (idx[k] == null) { idx[k] = mesh.v.length; mesh.v.push(xyz(lon, lat)); } return idx[k]; }
    for (var lo = -180; lo < 180; lo += 10) for (var la = -80; la < 80; la += 5) mesh.s.push([V(lo, la), V(lo, la + 5)]);
    for (la = -80; la <= 80; la += 10) for (lo = -180; lo < 180; lo += 5) mesh.s.push([V(lo, la), V((lo + 5) >= 180 ? -180 : lo + 5, la)]);
    /* fronts d'onde : un axe, une base, une oscillation d'essuie-glace (amplitude, pulsation, phase) + un peu de chaos */
    var seeds = [[.3, .9, .2, 1.1, .35, .0], [-.7, .5, .6, .8, .6, 1.7], [.8, -.4, .4, 1.35, .3, 3.1], [.1, -.8, .7, .62, .75, 4.4]];
    fronts = seeds.map(function (s) {
      var a = norm([s[0], s[1], s[2]]), b = norm(cross(a, Math.abs(a[1]) < .9 ? [0, 1, 0] : [1, 0, 0])), c = cross(a, b);
      return { a: a, b: b, c: c, w: s[3], amp: .8 + s[4] * .9, ph: s[5], th0: s[5] * .9 };
    });
    var nl = net.arcs.length || 1;
    for (i = 0; i < 16; i++) flows.push({ l: Math.floor(Math.random() * nl), p: Math.random(), v: .05 + Math.random() * .08 });
  }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(a) { var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  /* intensité lumineuse d'un point de la sphère (repère monde) : bande étroite devant le front, longue traîne derrière */
  function prepFronts(t) {
    fronts.forEach(function (f) {
      /* P17-V7 : somme de trois sinusoïdes basse fréquence (vitesse ÷ ~3, aucun bruit haute fréquence) : ondulation lente et fluide */
      var w1 = f.w * .2, w2 = f.w * .12, w3 = f.w * .29;
      f.th = f.th0 + f.amp * (.62 * Math.sin(t * w1 + f.ph) + .28 * Math.sin(t * w2 + f.ph * 1.9) + .16 * Math.sin(t * w3 + f.ph * 2.7));
      f.dir = (.62 * w1 * Math.cos(t * w1 + f.ph) + .28 * w2 * Math.cos(t * w2 + f.ph * 1.9) + .16 * w3 * Math.cos(t * w3 + f.ph * 2.7)) >= 0 ? 1 : -1;   /* sens de balayage = signe de dθ/dt */
    });
  }
  function lightAt(p) {
    var s = 0;
    for (var k = 0; k < fronts.length; k++) {
      var f = fronts[k], az = Math.atan2(p[0] * f.c[0] + p[1] * f.c[1] + p[2] * f.c[2], p[0] * f.b[0] + p[1] * f.b[1] + p[2] * f.b[2]);
      var d = az - f.th; d = Math.atan2(Math.sin(d), Math.cos(d)) * f.dir;     /* d > 0 : en avant du front */
      var pole = Math.abs(p[0] * f.a[0] + p[1] * f.a[1] + p[2] * f.a[2]);   /* l'axe de rotation est un point fixe : on éteint autour */
      s += (d > 0 ? Math.exp(-d * d / .1) : Math.exp(-d * d / .45)) * (1 - pole * pole * pole);   /* bande avant large et fondue, longue traîne */
    }
    return Math.min(1, s);
  }
  function rot(p, a, tilt) {
    var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1];
    var c = Math.cos(tilt), s = Math.sin(tilt); return [x, y * c - z * s, y * s + z * c];
  }
  function draw(t, still) {
    ctx.clearRect(0, 0, W, H);
    var cx = W / 2, cy = H * .5, R = Math.min(W, H) * (W < 700 ? .34 : .36), ang = still ? .6 : t * .12, tilt = .35;
    var grow = still ? 1 : Math.min(1, t / 3.5), tl = still ? 6 : t;
    /* halo + disque très sombre : la planète se lit par ce que la lumière révèle */
    var g = ctx.createRadialGradient(cx, cy, R * .2, cx, cy, R * 1.9);
    g.addColorStop(0, 'rgba(60,140,170,' + (.14 * grow) + ')'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    var dg = ctx.createRadialGradient(cx - R * .25, cy - R * .3, R * .1, cx, cy, R); dg.addColorStop(0, 'rgba(14,34,62,' + .55 * grow + ')'); dg.addColorStop(1, 'rgba(3,9,20,' + .7 * grow + ')');
    ctx.fillStyle = dg; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(120,210,225,' + .22 * grow + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke();
    /* maillage fin : allumé uniquement là où passe un front d'onde */
    var wiper = still ? 1 : Math.min(1, Math.max(0, (t - 1.2) / 2.5)), mv = mesh.v, lit = new Array(mv.length), sc = [], i, k, q, p;
    prepFronts(tl);
    for (i = 0; i < mv.length; i++) {
      q = rot(mv[i], ang, tilt); sc[i] = q;
      lit[i] = q[2] < -.02 ? 0 : lightAt(q) * wiper;   /* plus de scintillement par sommet */
    }
    ctx.lineWidth = 1; ctx.lineCap = 'round';
    var NB = 10, buckets = []; for (i = 0; i < NB; i++) buckets.push([]);
    mesh.s.forEach(function (s) {
      var a = lit[s[0]], b = lit[s[1]], l = (a + b) / 2; if (l < .06) return;
      var z = (sc[s[0]][2] + sc[s[1]][2]) / 2; buckets[Math.min(NB - 1, Math.floor(l * NB))].push([s, z]);
    });
    buckets.forEach(function (bk, bi) {
      if (!bk.length) return;
      ctx.strokeStyle = 'rgba(130,235,228,' + (.07 + bi * .085) + ')'; ctx.beginPath();
      bk.forEach(function (e) { var A0 = sc[e[0][0]], B0 = sc[e[0][1]]; ctx.moveTo(cx + A0[0] * R, cy - A0[1] * R); ctx.lineTo(cx + B0[0] * R, cy - B0[1] * R); });
      ctx.stroke();
    });
    ctx.fillStyle = 'rgba(200,255,250,.9)';
    for (i = 0; i < mv.length; i += 1) { if (lit[i] > .3) { q = sc[i]; ctx.globalAlpha = Math.min(1, (lit[i] - .3) * 1.4); ctx.fillRect(cx + q[0] * R - .8, cy - q[1] * R - .8, 1.7, 1.7); } }
    ctx.globalAlpha = 1;
    /* réseau de base : liens entre les nœuds de la plateforme (les mêmes arcs que sur la planète), tissés au début */
    var arcs = net.arcs, sca = [];
    ctx.lineWidth = 1.1;
    for (i = 0; i < arcs.length; i++) {
      var wave = still ? 1 : Math.min(1, Math.max(0, (t - .6 - i / Math.max(1, arcs.length) * 3.4) / 1.1)); if (!wave) continue;
      var ar = arcs[i], pts = [], zsum = 0, last = ar.length - 1;
      for (k = 0; k <= last; k++) { var lift = 1 + .035 * Math.sin(Math.PI * k / last); q = rot([ar[k][0] * lift, ar[k][1] * lift, ar[k][2] * lift], ang, tilt); pts.push(q); zsum += q[2]; }
      sca[i] = pts;
      ctx.beginPath(); var on = false;
      for (k = 0; k <= last; k++) { q = pts[k]; if (q[2] < -.03) { on = false; continue; } if (!on) { ctx.moveTo(cx + q[0] * R, cy - q[1] * R); on = true; } else ctx.lineTo(cx + q[0] * R, cy - q[1] * R); }
      ctx.strokeStyle = 'rgba(120,225,220,' + (.34 * wave) + ')'; ctx.stroke();
    }
    if (!still) flows.forEach(function (f) {
      f.p += f.v * .016; if (f.p > 1) { f.p = 0; f.l = Math.floor(Math.random() * Math.max(1, arcs.length)); }
      var pts = sca[f.l]; if (!pts || t < 3) return; var j = Math.min(pts.length - 1, Math.floor(f.p * (pts.length - 1))), q2 = pts[j]; if (q2[2] < 0) return;
      ctx.fillStyle = 'rgba(255,230,160,.85)'; ctx.beginPath(); ctx.arc(cx + q2[0] * R, cy - q2[1] * R, 1.8, 0, 7); ctx.fill();
    });
    /* gros nœuds = les nœuds du réseau (territoires + Paris) */
    for (k = 0; k < net.nodes.length; k++) {
      q = rot(net.nodes[k], ang, tilt); if (q[2] < -.04) continue;
      var pulse = still ? .6 : .5 + .5 * Math.sin(t * 1.6 + k), nx = cx + q[0] * R, ny = cy - q[1] * R, al = Math.min(1, .35 + q[2]) * grow;
      ctx.fillStyle = 'rgba(255,214,130,' + (.7 + .3 * pulse) * al + ')'; ctx.beginPath(); ctx.arc(nx, ny, 3.4 + 2.4 * pulse, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(255,214,130,' + (.32 * (1 - pulse)) * al + ')'; ctx.beginPath(); ctx.arc(nx, ny, 7 + 14 * pulse, 0, 7); ctx.stroke();
    }
  }
  function textAt(t) {
    var tt = A.q('.mx-t', el), s = A.q('.mx-s', el), box = A.q('.mx-txt', el);
    /* P17-V7 : un principe toutes les 4,6 s, fondus lents et rêveurs (≈ 1,7 s) */
    /* P19 : le titre « N principes d'interaction design » apparaît doucement et reste pendant tout le défilement des principes */
    var hd = A.q('.mx-head', el), tEnd = T1 + HEADT + lines.length * PER;
    if (hd) { if (hd.textContent !== HEAD) hd.textContent = HEAD; var hi = Math.min(1, Math.max(0, (t - T1) / 1.6)), ho = Math.min(1, Math.max(0, (tEnd + .6 - t) / 1.2)); hi = Math.min(hi, ho); hd.style.opacity = (hi * hi * (3 - 2 * hi)).toFixed(3); }
    var t2 = T1 + HEADT, n = Math.floor((t - t2) / PER);
    if (t < t2 || n >= lines.length) { box.style.opacity = 0; return; }
    var L = lines[n], f = (t - t2) / PER - n, e = Math.min(f / .37, (1 - f) / .37, 1), o = e * e * (3 - 2 * e);
    if (box.dataset.n !== String(n)) { box.dataset.n = n; tt.textContent = L.t; s.textContent = L.s; box.classList.toggle('intro', !!L.intro); }
    box.style.opacity = Math.max(0, o).toFixed(3);
  }
  function tick(now) {
    if (!running) return;
    var t = (now - t0) / 1000; draw(t, false); textAt(t);
    if (t >= T_END && !finished) { finished = true; el.classList.add('fin'); A.q('.mx-back', el).focus({ preventScroll: true }); }
    raf = requestAnimationFrame(tick);
  }
  function finish() {
    finished = true; el.classList.add('fin'); A.q('.mx-txt', el).style.opacity = 0; t0 = performance.now() - (T_END + .1) * 1000; A.q('.mx-back', el).focus({ preventScroll: true });
  }
  M.on = function () { return running; };
  M.start = function () {
    if (running) return; if (!el) build();
    content(); sphere();
    LAST_BRIQUE = (A.dash.current && A.dash.current()) || '';   /* P9 : Retour ramène dans cette fenêtre (Brique 3) */
    A.dash.close(); lastFocus = document.activeElement; A.story.lock(true, 'matrix');
    el.hidden = false; el.classList.remove('fin'); finished = false; A.q('.mx-txt', el).style.opacity = 0; A.q('.mx-txt', el).dataset.n = '';
    size(); running = true; void el.offsetWidth; el.classList.add('on'); document.body.classList.add('mx-on');
    if (A.reduced) { draw(0, true); finished = true; el.classList.add('fin'); running = false; running = true; A.q('.mx-back', el).focus({ preventScroll: true }); return; }
    t0 = performance.now(); raf = requestAnimationFrame(tick);
  };
  M.stop = function () {
    if (!running) return; running = false; cancelAnimationFrame(raf);
    el.classList.remove('on', 'fin'); document.body.classList.remove('mx-on'); A.story.lock(false, 'matrix');
    setTimeout(function () { if (!running) el.hidden = true; }, 600);
    /* Retour : on revient dans la fenêtre d'où l'on était parti (Brique 3 · Restituer ouverte), pas ailleurs */
    var back = LAST_BRIQUE; LAST_BRIQUE = '';
    if (back && A.dash && A.dash.open) { A.dash.open(back, lastFocus && lastFocus.isConnected ? lastFocus : undefined); return; }
    if (lastFocus && lastFocus.isConnected) lastFocus.focus({ preventScroll: true });
  };
  document.addEventListener('keydown', function (e) {
    if (!running || e.key !== 'Escape') return;
    e.stopPropagation(); if (finished) M.stop(); else finish();
  }, true);
})();
