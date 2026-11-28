/* sats.js — satellites (sphères) en orbite autour de la Terre, à la fin de l'ouverture, et mise en scène au clic.
   Chaque étape est une entrée du tableau A.SATS : pour ajouter un satellite, ajouter une entrée.
     id       identifiant (classe .sat-<id>) ; une synthèse SITE.dashboard.syntheses[id] alimente « Comprendre … »
     panel    panneau détaillé du tableau de bord (« Tout lire »)
     t        [début, fin] d'apparition, en fraction du défilement de l'ouverture
     size     diamètre relatif (1 = sphère Metis)
     tri      true : le triangle 3D de l'ingénierie de projet émerge de la sphère au clic
     orbit    a : rayon (en rayons terrestres) ; tilt : inclinaison (°) ; rot : rotation dans le plan (°) ; speed : rad/s ; ph : phase
   Orbites : ellipses 3D inclinées ; derrière la Terre (z < 0) la sphère est masquée par le disque terrestre. */
(function () {
  var A = window.A, clamp = A.clamp, esc = A.esc, S = A.sats = {};
  var FADE_OUT = [.972, .996];

  A.SATS = [
    { id: 'metis', panel: 'metis', label: 'Metis', art: 'tri', t: [.835, .865], size: 1, orbit: { a: 1.78, tilt: 66, rot: -22, speed: .12, ph: .6 },
      html: '<span class="sat-disc"><img src="assets/img/metis/metis-logo.png" alt="" draggable="false"></span>' },
    { id: 'archipels', panel: 'archipels', art: 'arch', from: 'metis', label: 'Archipels en partage', t: [.9, .935], size: .62, orbit: { a: 1.95, tilt: 73, rot: 22, speed: -.17, ph: 1.36, widthLimit: .49, heightLimit: .44 },
      html: '<span class="sat-disc"><svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="rgba(255,255,255,.75)" stroke-width="1.2" stroke-linecap="round"><path d="M27 36Q42 22 58 27"/><path d="M58 27Q70 33 75 47"/><path d="M75 47Q74 62 62 68"/><path d="M62 68Q46 74 34 64"/><path d="M34 64Q22 52 27 36"/><path d="M27 36Q42 50 47 47"/><path d="M47 47Q60 40 75 47"/><path d="M47 47Q40 60 34 64"/><path d="M58 27Q50 36 47 47"/></g><g fill="#fff"><circle cx="27" cy="36" r="6" fill="rgba(255,255,255,.22)"/><circle cx="58" cy="27" r="6" fill="rgba(255,255,255,.22)"/><circle cx="75" cy="47" r="6" fill="rgba(255,255,255,.22)"/><circle cx="62" cy="68" r="6" fill="rgba(255,255,255,.22)"/><circle cx="34" cy="64" r="6" fill="rgba(255,255,255,.22)"/><circle cx="47" cy="47" r="6" fill="rgba(255,255,255,.22)"/><circle cx="27" cy="36" r="2.6"/><circle cx="58" cy="27" r="2.6"/><circle cx="75" cy="47" r="3"/><circle cx="62" cy="68" r="2.6"/><circle cx="34" cy="64" r="2.6"/><circle cx="47" cy="47" r="3.2"/></g><text x="50" y="86" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="9.5" fill="#fff" letter-spacing=".3">Archipels</text><text x="50" y="95" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="600" font-size="7" fill="rgba(255,255,255,.9)">en partage</text></svg></span>' }
  ];
  function byId(id) { return A.SATS.filter(function (s) { return s.id === id; })[0]; }

  var born = {}, els = {}, running = false, P = 0, angles = {}, slow = {}, F = null, stage = null;
  S.html = function () {
    return '<div class="sats" aria-label="Metis et Archipels en partage">' + A.SATS.map(function (s) {
      return '<button class="sat sat-' + s.id + '" data-sat="' + s.id + '" aria-label="' + esc(s.label) + '" style="visibility:hidden"><span class="sat-in">' + s.html + '<i class="sat-halo"></i></span></button>';
    }).join('') + '</div>';
  };
  S.bind = function () {
    A.SATS.forEach(function (s) { els[s.id] = A.q('.sat-' + s.id); });
    document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.sat[data-sat]'); if (b) { e.preventDefault(); S.focus(b.dataset.sat); } });
  };
  S.active = function () { return !!F; };

  function orbitPos(s, th, R, W) {
    var o = s.orbit;
    var rot = o.rot * Math.PI / 180, tl = o.tilt * Math.PI / 180;
    var a = Math.min(o.a * R, W * (o.widthLimit || .46), window.innerHeight * (o.heightLimit || .4));
    /* l'orbite passe toujours hors du disque terrestre quand la sphère change de côté (z = 0) : l'occultation ne coupe jamais une sphère qui chevauche le limbe */
    var cross = Math.sqrt(Math.pow(Math.cos(rot), 2) + Math.pow(Math.sin(rot) * Math.cos(tl), 2)), dMax = (W < 760 ? 90 : 130) * s.size * 1.3;
    a = Math.max(a, (R + dMax / 2 + 6) / cross);
    var x = a * Math.cos(th), z = a * Math.sin(th) * .92;
    var x1 = x * Math.cos(rot), y1 = x * Math.sin(rot);
    return { x: x1, y: y1 * Math.cos(tl) - z * Math.sin(tl), z: y1 * Math.sin(tl) + z * Math.cos(tl) };
  }
  S.planetLayout = function (width, height) {
    var compact = width <= 760;
    var radius = Math.min(width * (compact ? .15 : .172), height * (compact ? .16 : .208));
    return { k: radius / Math.min(width, height), tx: compact ? .204 : .224, ty: compact ? .25 : .302 };
  };

  function layoutStage() {
    var width = window.innerWidth, height = window.innerHeight;
    var bar = A.q('.sat-bar', stage).getBoundingClientRect();
    stage.style.setProperty('--sat-panel-top', bar.bottom.toFixed(1) + 'px');
    var rect = A.q('.sat-anchor', stage).getBoundingClientRect();
    F.target = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, size: rect.width };
    F.width = width; F.height = height;
  }

  S.resize = function () {
    if (!F || F.dir < 0 || (F.width === window.innerWidth && F.height === window.innerHeight)) return;
    layoutStage();
    A.story.cam('satf', { dur: 360 });
  };

  var last = 0;
  function frame(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
    var E = A.sky.earthRect(), W = window.innerWidth, base = W < 760 ? 90 : 130;
    if (F) { F.a = clamp(F.a + (F.dir > 0 ? dt / 1.7 : -dt / 1.1), 0, 1); if (F.dir < 0 && F.a <= 0) { finish(); } }
    var fa = F ? A.smooth(F.a) : 0, tnow = now || performance.now();
    /* P3 : l'emblème du tableau (même rendu, même géométrie que la lune) prend le relais d'un coup quand la lune est calée : aucun fondu croisé */
    var emblem = F && F.dir > 0 && fa >= .999 ? 1 : 0;
    if (F) stage.style.setProperty('--sat-emblem-opacity', emblem);
    if (F && F.dir > 0 && fa >= .995 && !stage.classList.contains('on')) { stage.classList.add('on'); F.onAt = tnow; }
    /* étape 1 : la lune se cale ; étape 2 (on) : l'artefact en fondu ; étape 3 (bar-on) : la barre en fondu, une fois l'artefact installé */
    if (F && F.onAt && !stage.classList.contains('bar-on') && (A.reduced || tnow - F.onAt > 1500)) stage.classList.add('bar-on');
    A.SATS.forEach(function (s) {
      var el = els[s.id]; if (!el) return;
      var e = A.smooth(clamp((P - s.t[0]) / (s.t[1] - s.t[0]), 0, 1)), out = 1 - A.smooth(clamp((P - FADE_OUT[0]) / (FADE_OUT[1] - FADE_OUT[0]), 0, 1));
      if (F) out = 1;
      if (s.from) {
        /* naissance chronométrée (indépendante de la vitesse de défilement) : 3 s, départ et arrivée très doux */
        if (P > s.t[0]) { if (!born[s.id]) born[s.id] = tnow; } else born[s.id] = 0;
        var tp = born[s.id] ? clamp((tnow - born[s.id]) / 3000, 0, 1) : 0;
        e = tp * tp * tp * (tp * (tp * 6 - 15) + 10);
        if (P <= s.t[0] - .02) e = 0;
      }
      /* angle d'orbite cumulé : le survol ralentit profondément la rotation (amorti) */
      if (P <= s.t[0] || angles[s.id] == null) { angles[s.id] = s.orbit.ph; slow[s.id] = 1; }
      var hov = el.matches(':hover') && !F;
      slow[s.id] += ((hov ? .15 : 1) - slow[s.id]) * (1 - Math.exp(-dt * (hov ? 3.2 : 1.6)));   /* ralentit sans s'arrêter, repart doucement */
      angles[s.id] += dt * s.orbit.speed * slow[s.id] * (A.reduced ? 0 : 1);
      var q = orbitPos(s, angles[s.id], E.r, W);
      var persp = 1 + .3 * clamp(q.z / (E.r * 1.3), -1, 1);
      var d = base * s.size * persp * (.25 + .75 * e), sx = E.cx + q.x, sy = E.cy + q.y, zi = q.z > 0 ? 6 : 3;
      if (s.from && !F && angles[s.from] != null) {
        /* naissance : le rond sort de la sphère parente puis rejoint son orbite */
        var par = byId(s.from), qp = orbitPos(par, angles[par.id], E.r, W), pe = A.smooth(e), pp = 1 + .3 * clamp(qp.z / (E.r * 1.3), -1, 1);
        sx = E.cx + qp.x + (q.x - qp.x) * pe; sy = E.cy + qp.y + (q.y - qp.y) * pe;
        d = base * s.size * persp * Math.max(.04, pe) + 0; if (pe < .6) zi = (qp.z > 0 ? 6 : 3) - 1;
        if (e > 0 && e < 1) d = Math.min(d, base * par.size * pp * .8);
      }
      var op = e * out;
      if (F) {
        if (F.id === s.id) {
          var target = F.target;
          /* P3 : une seule interpolation continue depuis la position écran RÉELLE au moment du clic (position, taille avec perspective
             et échelle de survol) ; au retour, depuis la position atteinte à l'instant du clic sur Retour vers l'orbite vivante */
          if (F.dir > 0) {
            if (!F.from) { F.from = { x: sx, y: sy, d: d * (F.hov || 1) }; F.behind0 = q.z < 0; }
            sx = F.from.x; sy = F.from.y; d = F.from.d;
            sx += (target.x - sx) * fa; sy += (target.y - sy) * fa; d += (target.size - d) * fa;
            F.last = { x: sx, y: sy, d: d, fa: fa };
          } else {
            if (!F.rt) F.rt = F.last || { x: sx, y: sy, d: d, fa: Math.max(fa, .001) };
            var rr = clamp(fa / Math.max(F.rt.fa, .001), 0, 1);
            sx += (F.rt.x - sx) * rr; sy += (F.rt.y - sy) * rr; d += (F.rt.d - d) * rr;
          }
          op = (op + (1 - op) * fa) * (1 - emblem);
          zi = 46;
        }
        else op *= (1 - fa);
      }
      el.style.visibility = (op > .005) ? 'visible' : 'hidden';
      el.style.opacity = op.toFixed(3);
      el.style.width = el.style.height = d.toFixed(1) + 'px';
      el.style.transform = 'translate3d(' + (sx - d / 2).toFixed(1) + 'px,' + (sy - d / 2).toFixed(1) + 'px,0)';
      el.style.zIndex = zi;
      /* occultation géométrique : derrière la Terre (z < 0), tout ce qui tombe dans le disque est coupé au limbe */
      var mine = F && F.id === s.id, mk = 1;
      /* lune cliquée alors qu'elle passait derrière la Terre : le masque se dissout avec le trajet (pas de saut) */
      if (mine) mk = F.dir > 0 && F.behind0 ? 1 - A.smooth(clamp(fa * 2.2, 0, 1)) : 0;
      var behind = (mine ? mk > .01 : q.z < 0) && E.amt > .5;
      if (behind) {
        var m = 'radial-gradient(circle at ' + (E.cx - (sx - d / 2)).toFixed(1) + 'px ' + (E.cy - (sy - d / 2)).toFixed(1) + 'px, transparent ' + (E.r * mk - .5).toFixed(1) + 'px, #000 ' + (E.r * mk + .8).toFixed(1) + 'px)';
        el.style.webkitMaskImage = el.style.maskImage = m;
      } else { el.style.webkitMaskImage = el.style.maskImage = 'none'; }
      el.style.pointerEvents = (op > .15 && !F) ? 'auto' : 'none';
    });
    requestAnimationFrame(frame);
  }
  S.update = function (p) {
    P = p;
    var on = p > A.SATS[0].t[0] - .004;
    if (on && !running) { if (!els.metis) S.bind(); running = true; last = 0; angles = {}; born = {}; requestAnimationFrame(frame); }
    else if (!on && running && !F) { running = false; A.SATS.forEach(function (s) { if (els[s.id]) els[s.id].style.visibility = 'hidden'; }); }
  };

  /* ------------------------- mise en scène au clic ----------------------- */
  function panelHtml(content) {
    function sectionHtml(section) {
      var tag = section.etapes ? 'ol' : 'ul';
      var items = section.etapes || section.liste;
      return '<section><h3>' + esc(section.titre) + '</h3>' +
        (section.lignes || []).map(function (line) { return '<p>' + A.inline(line) + '</p>'; }).join('') +
        (items ? '<' + tag + '>' + items.map(function (item) {
          return '<li>' + A.inline(item) + '</li>';
        }).join('') + '</' + tag + '>' : '') + '</section>';
    }
    var figures = (content.chiffres || []).map(function (figure) {
      return '<li><strong>' + esc(figure.valeur) + '</strong><span>' + esc(figure.label) + '</span></li>';
    }).join('');
    var lib = content.bibliotheque
      ? '<button type="button" class="sat-action" data-satact="library">' + A.icon('doc') + esc(content.bibliotheque) + '</button>' : '';
    var doc = content.document
      ? '<a class="sat-action" href="' + esc(A.safeUrl(content.document.url)) + '" target="_blank" rel="noopener">' + A.icon('doc') + esc(content.document.titre) + '</a>' : '';
    /* brochure en haut à droite ; la bibliothèque se range sous le dernier bloc de la colonne centrale */
    var columns = content.colonnes.map(function (column, n) {
      return '<div class="sat-overview-column">' + column.map(sectionHtml).join('') +
        (n === 1 && doc && lib ? '<p class="sat-source">' + lib + '</p>' : '') + '</div>';
    }).join('');
    var source = content.source;
    var cite = content.citation;
    var quote = cite ? '<blockquote class="sat-quote"><p>« ' + esc(cite.texte) + ' »</p><footer>' + esc(cite.auteur) + ', ' + esc(cite.fonction) +
      (cite.url ? ' · <a href="' + esc(A.safeUrl(cite.url)) + '" target="_blank" rel="noopener">metis.afd.fr</a>' : '') + '</footer></blockquote>' : '';
    var citation = source ? '<p class="sat-source"><a href="' + esc(A.safeUrl(source.url)) + '" target="_blank" rel="noopener">' +
      esc(source.texte) + '</a></p>' : '';
    var action = doc || lib;
    return '<header class="sat-overview-head"><div><h2 class="sat-lead">' + esc(content.accroche) + '</h2>' +
      (content.sous_titre ? '<p class="sat-sub">' + esc(content.sous_titre) + '</p>' : '') + '</div><div class="sat-actions">' + action + '</div></header>' +
      quote + '<div class="sat-overview-grid" style="--n:' + content.colonnes.length + '">' + columns + '</div>' +
      (figures ? '<ul class="sat-stats">' + figures + '</ul>' : '') + citation;
  }

  function libraryHtml(title) {
    return '<dialog class="sat-library" aria-labelledby="sat-library-title"><header>' +
      '<h2 id="sat-library-title">' + esc(title) + '</h2>' +
      '<button type="button" class="sat-back" data-satact="close-library">' + A.icon('arrow') + '<span>Retour</span></button>' +
      '</header><div class="sat-library-body" data-lenis-prevent></div></dialog>';
  }

  function openLibrary(dialog, title, scope) {
    if (!dialog.open) {
      var body = A.q('.sat-library-body', dialog);
      if (!body.firstElementChild) {
        var library = A.panels.custom.bibliotheque({ titre: title, scope: scope });
        body.innerHTML = library.html;
        library.after(body);
      }
      dialog.showModal();
    }
  }

  /* Archipels (P16) : le rond des 10 initiatives est DE FACE (cercle quasi plein face caméra) et tourne dans son plan ; la rosace des 8 ateliers est
     presque couchée (vue en perspective) et son CENTRE est posé SUR le cercle du rond : chaque nœud, en tournant, passe exactement par le centre de
     la rosace. Le plan de la rosace coupe le plan du rond selon une corde horizontale : la partie du rond sous la corde passe derrière la rosace.
     Un nœud (ou un bout du trait) qui y entre, dans le disque de la rosace, s'estompe PROGRESSIVEMENT (opacité continue de la profondeur,
     sur ~25° de rotation) : aucune coupure nette. Rosace = lignes croisées {8/3}, sans circonférence. Bourses inchangées (arcs extérieurs, néon lent). */
  S.arch3d = function (cv) {
    var ctx = cv.getContext('2d'), W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, 2), t0 = performance.now();
    var gold = '242,196,109', cyan = '95,225,217', turn = Math.PI * 2, RING = 10, AT = 8, ALPHA_C = .42;
    var BOURSES = [{ a: 1, b: 2, apex: 1.22 }, { a: 6, b: 9, apex: 1.22 }];
    function size() {
      W = cv.clientWidth; H = cv.clientHeight; cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
      ctx.setTransform(cv.width / Math.max(1, W), 0, 0, cv.height / Math.max(1, H), 0, 0);
    }
    size();
    function sstep(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
    var dbg = cv._arch = { nodes: [], centre: null, t: 0 };
    function frame(now) {
      if (!document.body.contains(cv)) return;
      if (cv.clientWidth !== W || cv.clientHeight !== H) size();
      ctx.clearRect(0, 0, W, H);
      var t = A.reduced ? 2.4 : (now - t0) / 1000;
      var R0 = Math.min(W * .3, H * .31), R = R0 * .83, rs = R0 * .88; /* P17-V2 : rond un peu réduit (≈ taille de la rosace) */
      var pitch = .44 + .02 * Math.sin(t * .27), tau = .12 + .04 * Math.sin(t * .31), /* P17-V2 : rond incliné ≈ 25°, haut vers le spectateur ; tau réduit pour garder la rosace aussi couchée à l'écran */ roll = .1 * Math.sin(t * .23 + 1), spin = t * .13, rot0 = t * .035;
      var cp = Math.cos(pitch), sp = Math.sin(pitch);
      /* le groupe (rond + rosace qui déborde à gauche + bourses) est centré dans la boîte */
      var cx = W / 2 + .4 * R, cy = H * .5;
      /* centre de la rosace : SUR le cercle du rond (à gauche, un peu sous l'horizontale) */
      var Cx = -R * Math.cos(ALPHA_C), Cy = -R * Math.sin(ALPHA_C);
      /* repère du plan de la rosace : e1, e2 (dans le plan), n (normale), incliné de tau vers le spectateur et un peu roulé autour de l'axe de visée */
      var st = Math.sin(tau), ct = Math.cos(tau), sr = Math.sin(roll), cr = Math.cos(roll);
      var e1 = [cr, sr, 0], e2 = [sr * st, -cr * st, ct], nn = [-sr * ct, cr * ct, st];
      function proj(X, Y, Z) {
        var up = Y * cp - Z * sp, D = Y * sp + Z * cp, f = 1 / (1 - D * .16 / R);
        return { x: cx + X * f, y: cy - up * f, z: D / R, f: f };
      }
      /* visibilité d'un point du monde : 1 = plein ; < 1 s'il est derrière le plan de la rosace ET dans son disque (fonction continue) */
      function vis(X, Y, Z) {
        var dx = X - Cx, dy = Y - Cy, dz = Z;
        var s = dx * nn[0] + dy * nn[1] + dz * nn[2], u = dx * e1[0] + dy * e1[1] + dz * e1[2], v = dx * e2[0] + dy * e2[1] + dz * e2[2];
        /* P17-V2 : estompage ~9° de rotation, commençant avant le plan (s > 0) ; rallumage plus tôt (rayon d'estompage réduit) */
        var b = sstep((-s + R * .035) / (R * .14)), m = 1 - sstep((Math.hypot(u, v) - rs * .25) / (rs * .3));
        return { a: 1 - .8 * b * m, s: s };
      }
      var back = [], front = [];
      function line(list, a, b, color, al, w) { list.push(function () {
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = 'rgba(' + color + ',' + al * .2 + ')'; ctx.lineWidth = w * 3.2; ctx.stroke();
        ctx.strokeStyle = 'rgba(' + color + ',' + al + ')'; ctx.lineWidth = w; ctx.stroke();
      }); }
      function dot(list, p, color, r0, al) { list.push(function () {
        var r = Math.max(1.6, r0 * p.f), g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3);
        g.addColorStop(0, 'rgba(' + color + ',' + .5 * al + ')'); g.addColorStop(1, 'rgba(' + color + ',0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r * 3, 0, turn); ctx.fill();
        ctx.fillStyle = 'rgba(' + color + ',' + al + ')'; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, turn); ctx.fill();
      }); }
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      /* le rond : UNE ligne fine et nette ; 240 petits segments, chacun avec l'opacité continue de sa position (jamais de coupure) ;
         les segments pleinement visibles consécutifs sont tracés d'un seul trait */
      var SEG = 240, run = null;
      function flush() {
        if (!run) return; var r = run; run = null;
        (r.layer ? back : front).push(function () {
          ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(r.pts[0].x, r.pts[0].y);
          for (var m = 1; m < r.pts.length; m++) ctx.lineTo(r.pts[m].x, r.pts[m].y);
          ctx.strokeStyle = 'rgba(' + gold + ',.9)'; ctx.lineWidth = 1; ctx.stroke(); ctx.lineCap = 'round';
        });
      }
      var prev = null, prevV = null;
      for (var k = 0; k <= SEG; k++) {
        var th = k / SEG * turn, X = R * Math.cos(th), Y = R * Math.sin(th), pr = proj(X, Y, 0), vv = vis(X, Y, 0);
        if (prev) {
          var al = (vv.a + prevV.a) / 2, layer = (vv.s + prevV.s) / 2 < 0;
          if (al > .997) {
            if (!run || run.layer !== layer) { flush(); run = { layer: layer, pts: [prev] }; }
            run.pts.push(pr);
          } else {
            flush();
            (function (p0, p1, a, ly) { (ly ? back : front).push(function () {
              ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y);
              ctx.strokeStyle = 'rgba(' + gold + ',' + (.9 * a).toFixed(3) + ')'; ctx.lineWidth = 1; ctx.stroke(); ctx.lineCap = 'round';
            }); })(prev, pr, al, layer);
          }
        }
        prev = pr; prevV = vv;
      }
      flush();
      /* nœuds du rond (rotation dans le plan du rond) */
      var ringU = [], Cp = proj(Cx, Cy, 0);
      dbg.nodes.length = 0; dbg.centre = { x: Cp.x, y: Cp.y }; dbg.t = t;
      for (var i = 0; i < RING; i++) {
        var a = spin + i / RING * turn, u = R * Math.cos(a), v = R * Math.sin(a), p = proj(u, v, 0), vi = vis(u, v, 0);
        ringU.push([u, v, a]);
        dot(vi.s < 0 ? back : front, p, gold, 3.4, vi.a);
        dbg.nodes.push({ d: Math.hypot(p.x - Cp.x, p.y - Cp.y), a: vi.a, s: vi.s });
      }
      /* bourses : arcs extérieurs dans le plan du rond, néon lent (fondu sinusoïdal, balayage doux) */
      BOURSES.forEach(function (bo, kk) {
        var A0 = ringU[bo.a], B0 = ringU[bo.b], mx = (A0[0] + B0[0]) / 2, my = (A0[1] + B0[1]) / 2, nl = Math.hypot(mx, my) || 1, nx = mx / nl, ny = my / nl;
        var c = Math.hypot(B0[0] - A0[0], B0[1] - A0[1]), h = Math.max(c * .12, R * bo.apex - nl), rr = (c * c / 4 + h * h) / (2 * h), ox = mx - nx * (rr - h), oy = my - ny * (rr - h);
        var a1 = Math.atan2(A0[1] - oy, A0[0] - ox), a2 = Math.atan2(B0[1] - oy, B0[0] - ox), dd = ((a2 - a1 + 3 * Math.PI) % turn) - Math.PI, N = 36, pts = [], wv = [], xmin = 1e9, xmax = -1e9;
        for (var n = 0; n <= N; n++) { var an = a1 + dd * n / N, wx = ox + rr * Math.cos(an), wy = oy + rr * Math.sin(an), pp = proj(wx, wy, 0); pts.push(pp); wv.push(vis(wx, wy, 0).a); xmin = Math.min(xmin, pp.x); xmax = Math.max(xmax, pp.x); }
        var T = 7, ph = ((t / T) + kk * .5) % 1, env = A.reduced ? .8 : Math.pow(Math.sin(Math.PI * ph), 2);
        var sw = (t / 9 + kk * .3) % 1, head = sw < .5 ? sw * 2 : 2 - sw * 2;
        for (var q = 0; q < N; q++) (function (p0, p1, va) {
          var s = ((p0.x + p1.x) / 2 - xmin) / Math.max(1, xmax - xmin), br = env * va * (.8 + .2 * Math.exp(-Math.pow((s - head) / .3, 2)));
          if (br < .01) return;
          front.push(function () {
            ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y);
            ctx.strokeStyle = 'rgba(255,190,208,' + br + ')'; ctx.lineWidth = 1.1; ctx.stroke(); ctx.lineCap = 'round';
          });
        })(pts[q], pts[q + 1], (wv[q] + wv[q + 1]) / 2);
      });
      /* rosace : 8 ateliers, étoile {8/3}, centrée sur le point C du rond ; aucun trait de circonférence */
      var rose = [];
      for (var j = 0; j < AT; j++) {
        var ar = j / AT * turn + rot0, ca = Math.cos(ar) * rs, sa = Math.sin(ar) * rs;
        rose.push(proj(Cx + ca * e1[0] + sa * e2[0], Cy + ca * e1[1] + sa * e2[1], ca * e1[2] + sa * e2[2]));
      }
      var mid = [];
      for (j = 0; j < AT; j++) (function (p0, p1) { mid.push({ z: (p0.z + p1.z) / 2, f: function () { var tmp = []; line(tmp, p0, p1, cyan, .5 + .22 * (p0.z + p1.z) / 2, 1.1); tmp[0](); } }); })(rose[j], rose[(j + 3) % AT]);
      rose.forEach(function (p) { mid.push({ z: p.z, f: function () { var tmp = []; dot(tmp, p, cyan, 2.7, .95); tmp[0](); } }); });
      /* assemblage : arrière (rond derrière la rosace) -> voile de rosace -> rosace -> avant */
      back.forEach(function (f) { f(); });
      var pe1 = proj(Cx + e1[0] * rs, Cy + e1[1] * rs, e1[2] * rs), pe2 = proj(Cx + e2[0] * rs, Cy + e2[1] * rs, e2[2] * rs);
      ctx.save(); ctx.translate(Cp.x, Cp.y); ctx.transform(pe1.x - Cp.x, pe1.y - Cp.y, pe2.x - Cp.x, pe2.y - Cp.y, 0, 0);
      var gr = ctx.createRadialGradient(0, 0, 0, 0, 0, 1); gr.addColorStop(0, 'rgba(' + cyan + ',.12)'); gr.addColorStop(.7, 'rgba(' + cyan + ',.07)'); gr.addColorStop(1, 'rgba(' + cyan + ',0)');
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, 0, 1, 0, turn); ctx.fill(); ctx.restore();
      mid.sort(function (m, n) { return m.z - n.z; }).forEach(function (m) { m.f(); });
      front.forEach(function (f) { f(); });
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  };

  function archLegend() {
    return '<figcaption><ul class="sat-legend"><li>10 initiatives socio-artistiques</li>' +
      '<li>8 ateliers de renforcement</li><li>2 bourses de mobilité</li></ul></figcaption>';
  }

  S.focus = function (id) {
    if (F) return;
    var s = byId(id);
    if (!s) return;
    var content = window.SITE.dashboard.syntheses[id];
    var chapter = A.chap(s.panel);
    var tri = (chapter.blocs || []).find(function (block) { return block.type === 'triangle'; });
    var arch = s.art === 'arch';
    var label = arch ? 'Dix initiatives, huit ateliers, deux bourses de mobilité'
      : (tri ? (tri.sommets || []).join(', ') + ' autour de ' + (tri.centre || '') : s.label);

    F = { id: id, a: A.reduced ? 1 : 0, dir: 1, hov: 1 };
    try {   /* échelle de survol au moment du clic : elle entre dans l'interpolation (la lune ne « saute » pas) */
      var inEl = els[id] && els[id].querySelector('.sat-in'), tr = inEl && getComputedStyle(inEl).transform, mm = tr && tr !== 'none' && tr.match(/matrix\(([^,]+)/);
      if (mm) F.hov = parseFloat(mm[1]) || 1;
    } catch (err) {}
    document.documentElement.classList.add('sat-lk');
    A.story.lock(true, 'sat');
    stage = document.createElement('div');
    stage.id = 'satstage'; stage.className = 'satstage s-' + id;
    stage.setAttribute('role', 'region');
    stage.setAttribute('aria-label', s.label);
    stage.innerHTML = '<div class="sat-work"><div class="sat-work-head">' +
      '<button type="button" class="sat-back" data-satact="back">' + A.icon('arrow') + '<span>Retour</span></button></div>' +
      '<div class="sat-tableau"><div class="sat-anchor" aria-hidden="true">' +
      '<span class="sat-emblem sat-' + id + '"><span class="sat-in">' + s.html + '<i class="sat-halo"></i></span></span></div>' +
      '<figure class="sat-artwork"><canvas role="img" aria-label="' + esc(label) + '"></canvas>' +
      (arch ? archLegend() : '') + '</figure></div>' +
      '<div class="sat-dock"><button type="button" class="sat-bar" aria-expanded="false" aria-controls="sat-summary" data-satact="syn">' +
      '<span>' + esc(content.titre) + '</span>' + A.icon('chev') + '</button>' +
      '<div id="sat-summary" class="sat-summary" inert><div class="sat-clip">' +
      '<div class="sat-overview" data-lenis-prevent>' + panelHtml(content) + '</div></div></div></div></div>' +
      (content.bibliotheque ? libraryHtml(content.bibliotheque) : '');
    document.body.appendChild(stage);
    layoutStage();
    if (A.reduced) stage.style.setProperty('--sat-emblem-opacity', '1');
    A.story.cam('satf', { dur: 1600 });

    var scene = stage, summary = A.q('#sat-summary', scene), dialog = A.q('.sat-library', scene);
    var canvas = A.q('.sat-artwork canvas', scene);
    if (arch) S.arch3d(canvas);
    else if (tri) A.tri3d(canvas, tri, [], true);

    function closeSummary() {
      scene.classList.remove('syn-open');
      A.q('.sat-bar', scene).setAttribute('aria-expanded', 'false');
      summary.inert = true;
    }
    scene.addEventListener('click', function (e) {
      var button = e.target.closest('[data-satact]');
      if (!button) {
        /* clic à l'extérieur : referme d'abord la fenêtre, puis le tableau */
        if (!e.target.closest('.sat-dock, .sat-work-head, .sat-library')) {
          if (scene.classList.contains('syn-open')) closeSummary();
          else if (e.target === scene) S.unfocus();
        }
        return;
      }
      switch (button.dataset.satact) {
        case 'back':
          S.unfocus(false, true);   /* P4 : un seul clic suffit, quel que soit l'état (fenêtre ouverte, bibliothèque, animation d'arrivée) */
          break;
        case 'syn':
          if (button.getAttribute('aria-expanded') === 'true') closeSummary();
          else {
            scene.classList.add('syn-open');
            button.setAttribute('aria-expanded', 'true');
            summary.inert = false;
          }
          break;
        case 'library':
          openLibrary(dialog, content.bibliotheque, id);
          break;
        case 'close-library':
          dialog.close();
          break;
      }
    });
    if (dialog) dialog.addEventListener('close', function () {
      if (stage === scene && F.dir > 0) A.q('[data-satact="library"]', scene).focus({ preventScroll: true });
    });
    /* la séquence d'apparition (retour, œuvre, légende, barre) démarre quand la lune est en place (voir frame) */
    A.q('.sat-back', scene).focus({ preventScroll: true });
  };

  function finish() {
    var selected = els[F.id], instant = F.instant;
    stage.remove(); stage = null; F = null;
    document.documentElement.classList.remove('sat-lk');
    A.story.lock(false, 'sat');
    if (!instant) {
      A.story.camRelease(1400);
      if (selected) selected.focus({ preventScroll: true });
    }
  }

  S.unfocus = function (instant, direct) {
    if (!F || F.dir < 0) return;
    var dialog = A.q('.sat-library[open]', stage);
    if (direct) {
      /* Retour : on quitte tout de suite (fenêtre et bibliothèque se referment avec la scène) ; seul Échap les ferme d'abord */
      if (dialog) { try { dialog.close(); } catch (err) {} }
      stage.classList.remove('syn-open'); var bar = A.q('.sat-bar', stage); if (bar) bar.setAttribute('aria-expanded', 'false');
      var sm = A.q('#sat-summary', stage); if (sm) sm.inert = true;
    } else {
      if (dialog && instant !== true) { dialog.close(); return; }
      if (instant !== true && stage.classList.contains('syn-open')) { A.q('.sat-bar', stage).click(); return; }
    }
    if (instant === true || A.reduced) {
      F.instant = instant === true;
      finish();
      return;
    }
    F.dir = -1;
    stage.inert = true;
    stage.classList.add('out');
  };
})();
