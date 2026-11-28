/* panels.js — rendu des panneaux du tiroir : chapitres génériques, Art & Société, Diagnostic, Partenariat, Temps de travail, lightbox. */
(function () {
  var A = window.A, esc = A.esc, t = A.t, Pn = A.panels = { custom: {} };

  function chapo(c) { return c && c.chapo ? '<div class="dp-chapo prose lead">' + A.md(c.chapo) + '</div>' : ''; }
  function generic(id, def) {
    var c = A.chap(def.src || id);
    return { title: def.titre, kicker: def.kicker, html: chapo(c) + A.renderBlocks(c.blocs) };
  }
  Pn.render = function (id, def) {
    var f = Pn.custom[id];
    if (f) return f(def);
    if (!def.src && !f) return null;
    return generic(id, def);
  };
  function sectionTitle(txt, n) { return '<h3 class="sec-t">' + esc(txt) + (n != null ? ' <em>' + n + '</em>' : '') + '</h3>'; }
  function tabs(items) {
    var id = 'pt' + Math.random().toString(36).slice(2, 6);
    return '<div class="tabs" data-tabs><div class="tablist" role="tablist">' + items.map(function (it, i) { return '<button role="tab" id="' + id + 't' + i + '" aria-controls="' + id + 'p' + i + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + esc(it.t) + '</button>'; }).join('') + '</div>' +
      items.map(function (it, i) { return '<div class="tabpanel" role="tabpanel" id="' + id + 'p' + i + '" aria-labelledby="' + id + 't' + i + '"' + (i ? ' hidden' : '') + '>' + it.h + '</div>'; }).join('') + '</div>';
  }

  /* ------------------------------ lightbox ------------------------------- */
  var LB = A.lightbox = { items: [], i: 0, el: null };
  LB.isOpen = function () { return !!LB.el && !LB.el.hidden; };
  LB.open = function (items, i) {
    LB.items = items; LB.i = i;
    if (!LB.el) {
      var el = LB.el = document.createElement('div'); el.id = 'lightbox'; el.className = 'lightbox'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Visionneuse'); el.hidden = true;
      el.innerHTML = '<button class="lb-x" aria-label="Fermer">' + A.icon('close') + '</button><button class="lb-p" aria-label="Précédent">' + A.icon('arrow') + '</button><button class="lb-n" aria-label="Suivant">' + A.icon('arrow') + '</button><figure class="lb-f"><div class="lb-m"></div><figcaption></figcaption></figure>';
      document.body.appendChild(el);
      el.addEventListener('click', function (e) { if (e.target.closest('.lb-x') || e.target === el) LB.close(); else if (e.target.closest('.lb-p')) LB.go(-1); else if (e.target.closest('.lb-n')) LB.go(1); });
      document.addEventListener('keydown', function (e) { if (!LB.isOpen()) return; if (e.key === 'ArrowRight') LB.go(1); if (e.key === 'ArrowLeft') LB.go(-1); });
    }
    LB.prevFocus = document.activeElement; LB.el.hidden = false; void LB.el.offsetWidth; LB.el.classList.add('open'); LB.show();
    A.q('.lb-x', LB.el).focus();
  };
  LB.show = function () {
    var it = LB.items[LB.i]; if (!it) return;
    A.q('.lb-m', LB.el).innerHTML = it.media; A.q('figcaption', LB.el).innerHTML = it.cap || '';
    LB.el.classList.toggle('single', LB.items.length < 2);
  };
  LB.go = function (d) { LB.i = (LB.i + d + LB.items.length) % LB.items.length; LB.show(); };
  LB.close = function () { if (!LB.el) return; LB.el.classList.remove('open'); var e = LB.el; setTimeout(function () { if (!e.classList.contains('open')) e.hidden = true; }, 300); if (LB.prevFocus && LB.prevFocus.focus) try { LB.prevFocus.focus(); } catch (x) {} };

  /* ----------------------------- Art & Société --------------------------- */
  function workItems() {
    return (window.OEUVRES || []).map(function (o, i) {
      var u = A.safeUrl(o.url);
      var av = (o.video && o.video.src ? '<video controls preload="none" playsinline' + (o.video.poster ? ' poster="' + esc(o.video.poster) + '"' : '') + ' src="' + esc(o.video.src) + '"></video>' : '') + (o.audio && o.audio.src ? '<audio controls preload="none" src="' + esc(o.audio.src) + '"></audio>' : '');
      return { media: '<div class="lb-work">' + (o.video && o.video.src ? av : A.workInner(o, i) + (av ? '<div class="lb-av">' + av + '</div>' : '')) + '</div>', cap: '<h4>' + esc(o.titre) + '</h4><p class="m">' + esc([o.artiste, o.territoire, o.annee, o.lieu].filter(Boolean).join(' · ')) + '</p><p>' + A.inline(o.texte || '') + '</p>' + (o.symbole ? '<p class="sym-t">' + A.inline(o.symbole) + '</p>' : '') + (o.credit ? '<small>' + esc(o.credit + (o.licence ? ' — ' + o.licence : '')) + (u ? '' : '') + '</small>' : '') + (u ? ' <a href="' + esc(u) + '" target="_blank" rel="noopener">source</a>' : '') };
    });
  }
  Pn.custom['art-societe'] = function (def) {
    var c = A.chap('art-societe'), qs = (c.questions || []).map(function (q) { return typeof q === 'string' ? { question: q } : q; }), syms = c.symboles || [], cits = c.citations || [], oe = window.OEUVRES || [];
    var q = '<div class="qgrid">' + qs.map(function (x, i) { return '<article class="qcard"><span class="qn">' + String(i + 1).padStart(2, '0') + '</span><h4>' + esc(x.question) + '</h4>' + (x.reponse ? '<p>' + A.inline(x.reponse) + '</p>' : '') + '</article>'; }).join('') + '</div>';
    var s = '<div class="sgrid">' + syms.map(function (x) { var sym = typeof x === 'string' ? { nom: x } : x; return '<article class="scard">' + A.symbolSVG(A.resolveSymbol(sym)).replace('class="sym ', 'class="sym in ') + '<h4>' + esc(sym.nom || sym.label || '') + '</h4><p>' + esc(sym.signification || sym.texte || '') + '</p></article>'; }).join('') + '</div>';
    var ci = '<div class="cgrid">' + cits.map(function (x) {
      var u = A.safeUrl(x.url || x.source_url), src = x.source || x.oeuvre_ou_contexte || '';
      return '<blockquote class="ccard"><p>' + A.inline(x.texte) + '</p>' + (x.texte_original ? '<p class="orig">' + esc(x.texte_original) + '</p>' : '') + '<footer><cite>' + esc(x.auteur || '') + '</cite><span>' + esc(src) + (x.annee ? ', ' + esc(x.annee) : '') + '</span>' + (u ? '<a href="' + esc(u) + '" target="_blank" rel="noopener">source</a>' : '') + '</footer></blockquote>';
    }).join('') + '</div>';
    var w = '<div class="wgrid">' + oe.map(function (o, i) {
      return '<button class="wcell" data-work="' + i + '" aria-label="Ouvrir : ' + esc(o.titre) + '"><div class="wcell-m">' + A.workInner(o, i) + '</div><div class="wcell-t"><b>' + esc(o.titre) + '</b><span>' + esc([o.artiste, o.territoire, o.annee].filter(Boolean).join(' · ')) + '</span></div></button>';
    }).join('') + '</div>';
    var html = chapo(c) + tabs([{ t: 'Questions', h: q }, { t: 'Symboles', h: s }, { t: 'Citations', h: ci }, { t: 'Œuvres (' + oe.length + ')', h: w }, { t: 'Lectures', h: A.renderBlocks(c.blocs) }]);
    return { title: def.titre, kicker: def.kicker, html: html, wide: true, after: function (root) {
      A.qa('[data-work]', root).forEach(function (b) { b.addEventListener('click', function () { LB.open(workItems(), +b.dataset.work); }); });
    } };
  };

  /* ------------------------------ Diagnostic ----------------------------- */

  Pn.custom['brique2'] = function (def) {
    var r = generic('brique2', def);
    r.html += A.territory.fieldworkHtml();
    r.after = A.territory.bindFieldwork;
    return r;
  };
  Pn.custom['brique1'] = function (def) {
    var c = A.chap('brique1'), sp = c.special || {}, ter = window.TERRITOIRES || [];
    var ex = '<div class="explorer"><div><p class="kicker">' + esc(sp.explorer_kicker || t('territoires')) + '</p><h3>' + esc(sp.explorer_titre || t('explorer')) + '</h3><p>' + A.inline(sp.explorer_texte || t('explorer_texte')) + '</p><button class="btn btn-fill" data-act="map">' + A.icon('globe') + esc((window.SITE.dashboard.ui || {}).deployer || 'Déployer la carte') + '</button></div><ul class="tgrid">' +
      ter.map(function (x, i) { return '<li><button data-terr="' + i + '"><span class="n">' + String(i + 1).padStart(2, '0') + '</span><b>' + esc(x.nom) + '</b><small>' + esc(x.bassin || '') + '</small></button></li>'; }).join('') + '</ul></div>';
    return { title: def.titre, kicker: def.kicker, html: chapo(c) + ex + A.renderBlocks(c.blocs) };
  };

  /* ------------------------------- Prologue ------------------------------ */
  /* triangle de l'ingénierie de projet, en 3D (projection maison) : un triangle tourne autour d'une sphère « Œuvre » */
  Pn.custom['metis'] = function (def) {
    var c = A.chap('metis'), tri = (c.blocs || []).filter(function (b) { return b.type === 'triangle'; })[0], rest = (c.blocs || []).filter(function (b) { return b !== tri; });
    var lead = tri ? '<div class="tri3d"><canvas aria-label="' + esc((tri.sommets || []).join(', ') + ' autour de ' + (tri.centre || '')) + '" role="img"></canvas><ol class="tri3d-ph">' + (tri.phases || []).map(function (p, i) { return '<li data-i="' + i + '"><i>Phase ' + (i + 1) + '</i>' + esc(p) + '</li>'; }).join('') + '</ol></div>' : '';
    return { title: def.titre, kicker: def.kicker, html: lead + chapo(c) + A.renderBlocks(rest), after: function (root) { var cv = A.q('.tri3d canvas', root); if (cv && tri) A.tri3d(cv, tri, A.qa('.tri3d-ph li', root)); } };
  };
  var clamp = A.clamp;
  A.tri3d = function (cv, b, phEls, compact) {
    var ctx = cv.getContext('2d'), W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, 2), t0 = performance.now();
    var names = b.sommets || [], centre = b.centre || '', SEG = 18;
    var V = [0, 1, 2].map(function (i) { var a = i / 3 * Math.PI * 2 - Math.PI / 2; return [Math.cos(a), 0, Math.sin(a)]; });
    var COL = ['242,196,109', '95,225,217', '255,122,107'];
    function size() { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * DPR; cv.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0); }
    size();
    function lines(txt) { var w = String(txt).split(' '); if (w.length < 3) return [txt]; var h = Math.ceil(w.length / 2); return [w.slice(0, h).join(' '), w.slice(h).join(' ')]; }
    function label(txt, x, y, al, fs) {
      if (compact) {
        fs = Math.min(fs, Math.max(11, W * .071));
        /* -30 % jusqu'à 1440 px, retour progressif à la taille pleine vers 2300 px */
        if (window.innerWidth > 760) fs = Math.max(11, fs * clamp(.7 + (window.innerWidth - 1440) / 1600, .7, 1));
      }
      ctx.font = '600 ' + fs + 'px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(243,239,230,' + al + ')';
      var rows = lines(txt), maxWidth = Math.max(1, W - 8);
      if (compact) {
        var measured = Math.max.apply(null, rows.map(function (row) { return ctx.measureText(row).width; }));
        var inset = Math.min(measured, maxWidth) / 2 + 4;
        x = clamp(x, inset, W - inset);
        var spread = (rows.length - 1) * (fs + 3) / 2;
        y = clamp(y, fs + spread + 1, H - spread - 2);
      }
      rows.forEach(function (row, i) {
        ctx.fillText(row, x, y + (i - (rows.length - 1) / 2) * (fs + 3), maxWidth);
      });
    }
    function frame(now) {
      if (!document.body.contains(cv)) return;
      var t = A.reduced ? 1.2 : (now - t0) / 1000;
      if (Math.abs(cv.clientWidth - W) > 2 || Math.abs(cv.clientHeight - H) > 2) size();
      ctx.clearRect(0, 0, W, H);
      var sc = compact ? Math.min(W * .32, H * .40) : Math.min(W * .25, H * .3);
      var cx = W / 2, cy = compact ? H * .59 : H * .5 + 10;
      var ry = t * .42, rx = .5 + .16 * Math.sin(t * .31), rz = .12 * Math.sin(t * .23);
      function rot(p) {
        var x = p[0] * Math.cos(ry) + p[2] * Math.sin(ry), z = -p[0] * Math.sin(ry) + p[2] * Math.cos(ry), y = p[1];
        var y2 = y * Math.cos(rx) - z * Math.sin(rx), z2 = y * Math.sin(rx) + z * Math.cos(rx);
        return [x * Math.cos(rz) - y2 * Math.sin(rz), x * Math.sin(rz) + y2 * Math.cos(rz), z2];
      }
      function scr(q) { var f = 1 / (1 - q[2] * .22); return { x: cx + q[0] * sc * f, y: cy + q[1] * sc * f, z: q[2], f: f }; }
      var R = sc * .3, ph = Math.floor(t / 3.2) % 3, items = [];
      var pv = V.map(function (v) { return scr(rot(v)); });
      /* arêtes : découpées en segments, chacun trié en profondeur (devant / derrière la sphère) */
      for (var i = 0; i < 3; i++) {
        (function (i) {
          var A0 = V[i], B0 = V[(i + 1) % 3], on = ph === i;
          for (var k = 0; k < SEG; k++) {
            var p0 = scr(rot([A0[0] + (B0[0] - A0[0]) * k / SEG, 0, A0[2] + (B0[2] - A0[2]) * k / SEG])), p1 = scr(rot([A0[0] + (B0[0] - A0[0]) * (k + 1) / SEG, 0, A0[2] + (B0[2] - A0[2]) * (k + 1) / SEG]));
            items.push({ z: (p0.z + p1.z) / 2 - .001, d: (function (p0, p1) { return function () {
              var al = Math.max(.12, .5 + .3 * (p0.z + p1.z) / 2) * (on ? 1.7 : 1);
              ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
              ctx.strokeStyle = 'rgba(' + COL[i] + ',' + Math.min(1, al * .26) + ')'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
              ctx.strokeStyle = 'rgba(' + COL[i] + ',' + Math.min(1, al + .25) + ')'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
              ctx.globalCompositeOperation = 'source-over';
            }; })(p0, p1) });
          }
        })(i);
      }
      pv.forEach(function (p, k) {
        items.push({ z: p.z, d: function () {
          var r = (7 + 3 * p.z) * p.f, al = .72 + .28 * p.z;
          var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 4); g.addColorStop(0, 'rgba(' + COL[k] + ',.55)'); g.addColorStop(1, 'rgba(' + COL[k] + ',0)');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r * 4, 0, 6.2832); ctx.fill();
          ctx.fillStyle = 'rgba(255,248,230,' + al + ')'; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 6.2832); ctx.fill();
          var fsz = (14.5 + 2.5 * p.z) * p.f, la = .42 + .58 * (p.z + 1) / 2;
          var offset = compact ? 13 : 24;
          label(names[k] || '', p.x, p.y - (offset + 9 * (lines(names[k] || '').length - 1)) * p.f, clamp(la, .3, 1), fsz);
        } });
      });
      items.push({ z: 0, d: function () {
        var halo = ctx.createRadialGradient(cx, cy, R * .8, cx, cy, R * 2.6); halo.addColorStop(0, 'rgba(255,214,130,.45)'); halo.addColorStop(1, 'rgba(255,214,130,0)');
        ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(cx, cy, R * 2.6, 0, 6.2832); ctx.fill();
        var g2 = ctx.createRadialGradient(cx - R * .3, cy - R * .35, R * .1, cx, cy, R * 1.05); g2.addColorStop(0, '#fff4d4'); g2.addColorStop(.5, '#f2c46d'); g2.addColorStop(1, '#a8651f');
        ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.fill();
        ctx.font = '600 ' + Math.round(R * .51) + 'px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#2a1706'; ctx.fillText(centre, cx, cy + R * .17, R * 1.72);
      } });
      items.sort(function (m, n) { return m.z - n.z; }).forEach(function (it) { it.d(); });
      phEls.forEach(function (li, k) { li.classList.toggle('on', k === ph); });
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  };
  /* Archipels : le rond des 10 initiatives, vu de face (plein cercle), tourne lentement dans son plan ; la rosace des 8 ateliers,
     presque couchée (vue en perspective), est centrée sur le point bas du rond : les nœuds du rond passent par son centre.
     La rosace tourne très lentement et son plan oscille un peu ; les 2 bourses sont de petits arcs de cercle extérieurs
     qui relient deux nœuds voisins du rond et clignotent doucement. */
  A.arch3d = function (cv) {
    var ctx = cv.getContext('2d'), W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, 2), t0 = performance.now();
    var gold = '242,196,109', cyan = '95,225,217', pink = '255,184,203', turn = Math.PI * 2;
    var RING = 10, ATELIERS = 8;
    var BOURSES = [[1, 2], [6, 7]];   /* paires de nœuds du rond reliées par un arc extérieur */

    function size() {
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * DPR; cv.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    size();

    function frame(now) {
      if (!document.body.contains(cv)) return;
      if (cv.clientWidth !== W || cv.clientHeight !== H) size();
      ctx.clearRect(0, 0, W, H);
      var t = A.reduced ? 1 : (now - t0) / 1000;
      var rR = Math.min(W * .27, H * .36), cx = W / 2, cy = H * .46;       /* rayon du rond, centre du rond */
      var bx = cx, by = cy + rR;                                             /* point bas du rond = centre de la rosace */
      var spin = t * .13;                                                    /* rotation du rond dans son plan (lente) */
      var pitch = 1.3 + .05 * Math.sin(t * .45), roll = .09 * Math.sin(t * .33 + 1), rs = rR * .92, rot0 = t * .035;
      function rosePoint(i) {
        var a = i / ATELIERS * turn - Math.PI / 2 + rot0, x = Math.cos(a), y = Math.sin(a);
        var y1 = y * Math.cos(pitch), z1 = y * Math.sin(pitch);                                  /* plan presque couché */
        var x2 = x * Math.cos(roll) + z1 * Math.sin(roll), z2 = -x * Math.sin(roll) + z1 * Math.cos(roll);
        var f = 1 / (1 - z2 * .22);
        return { x: bx + x2 * rs * f, y: by + y1 * rs * f, z: z2 };
      }
      function ringAngle(i) { return spin + i / RING * turn - Math.PI / 2 + Math.PI / 2; }
      function ringPt(i) { var a = ringAngle(i); return { x: cx + rR * Math.cos(a), y: cy + rR * Math.sin(a), z: 0, a: a }; }

      function line(a, b, color, al, w) {
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = 'rgba(' + color + ',' + al * .22 + ')'; ctx.lineWidth = w * 3.2; ctx.stroke();
        ctx.strokeStyle = 'rgba(' + color + ',' + al + ')'; ctx.lineWidth = w; ctx.stroke();
      }
      function node(p, color, radius) {
        var r = Math.max(1.8, radius + .9 * p.z);
        var glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3);
        glow.addColorStop(0, 'rgba(' + color + ',.5)'); glow.addColorStop(1, 'rgba(' + color + ',0)');
        ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(p.x, p.y, r * 3, 0, turn); ctx.fill();
        ctx.fillStyle = 'rgb(' + color + ')'; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, turn); ctx.fill();
      }
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      var rose = Array.from({ length: ATELIERS }, function (_, i) { return rosePoint(i); });
      var ring = Array.from({ length: RING }, function (_, i) { return ringPt(i); });
      var items = [];
      /* rosace : étoile {8/3} entre les huit ateliers + contour */
      for (var i = 0; i < ATELIERS; i++) (function (a, b, c) {
        items.push({ z: (a.z + b.z) / 2, d: function () { line(a, b, cyan, .5 + .25 * (a.z + b.z) / 2, 1.2); } });
        items.push({ z: (a.z + c.z) / 2 - .01, d: function () { line(a, c, cyan, .28, .9); } });
      })(rose[i], rose[(i + 3) % ATELIERS], rose[(i + 1) % ATELIERS]);
      /* rond : cercle plein face caméra (z = 0 : entre l'arrière et l'avant de la rosace) */
      items.push({ z: 0, d: function () {
        ctx.beginPath(); ctx.arc(cx, cy, rR, 0, turn);
        ctx.strokeStyle = 'rgba(' + gold + ',.16)'; ctx.lineWidth = 5; ctx.stroke();
        ctx.strokeStyle = 'rgba(' + gold + ',.62)'; ctx.lineWidth = 1.4; ctx.stroke();
      } });
      ring.forEach(function (p) { items.push({ z: .001, d: function () { node(p, gold, 3.6); } }); });
      rose.forEach(function (p) { items.push({ z: p.z, d: function () { node(p, cyan, 2.8); } }); });
      items.sort(function (m, n) { return m.z - n.z; }).forEach(function (it) { it.d(); });
      /* bourses : petit arc de cercle extérieur entre deux nœuds voisins, clignotement doux */
      BOURSES.forEach(function (pair, k) {
        var A0 = ring[pair[0]], B0 = ring[pair[1]], blink = .3 + .7 * Math.pow(.5 + .5 * Math.sin(t * 1.25 + k * Math.PI), 1.6);
        var mx = (A0.x + B0.x) / 2, my = (A0.y + B0.y) / 2, nx = mx - cx, ny = my - cy, nl = Math.hypot(nx, ny) || 1; nx /= nl; ny /= nl;
        var c = Math.hypot(B0.x - A0.x, B0.y - A0.y), h = c * .3;
        var rr = (c * c / 4 + h * h) / (2 * h), ox = mx - nx * (rr - h), oy = my - ny * (rr - h);
        var a1 = Math.atan2(A0.y - oy, A0.x - ox), a2 = Math.atan2(B0.y - oy, B0.x - ox), d = ((a2 - a1 + 3 * Math.PI) % turn) - Math.PI;
        ctx.beginPath();
        for (var n = 0; n <= 28; n++) { var a = a1 + d * n / 28, px = ox + rr * Math.cos(a), py = oy + rr * Math.sin(a); n ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
        ctx.strokeStyle = 'rgba(' + pink + ',' + blink * .22 + ')'; ctx.lineWidth = 9; ctx.stroke();
        ctx.strokeStyle = 'rgba(' + pink + ',' + blink * .92 + ')'; ctx.lineWidth = 2.6; ctx.stroke();
      });

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  };
  Pn.custom['citations'] = function (def) {
    var list = A.sp(A.chap('art-societe'), 'citations') || [];
    var ok = list.filter(function (c) { return /^verifiee/.test(c.verif || ''); }), ko = list.filter(function (c) { return !/^verifiee/.test(c.verif || ''); });
    function q(c) {
      var v = /^verifiee/.test(c.verif || ''), u = A.safeUrl(c.url);
      return '<blockquote class="cit"><p>' + A.inline(c.texte) + '</p>' + (c.texte_original ? '<p class="cit-o" lang="en">' + esc(c.texte_original) + '</p>' : '') + '<footer><cite>' + esc(c.auteur || '') + '</cite><span>' + esc([c.source, c.annee].filter(Boolean).join(', ')) + '</span>' + (v ? '<em class="qok">Vérifiée</em>' : '<em class="qv">à vérifier</em>') + (u ? ' <a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(A.t('ouvrir')) + '</a>' : '') + '</footer></blockquote>';
    }
    return { title: def.titre, kicker: def.kicker, html: '<div class="cits">' + sectionTitle('Citations vérifiées', ok.length) + ok.map(q).join('') + (ko.length ? sectionTitle('À vérifier avant diffusion', ko.length) + ko.map(q).join('') : '') + '</div>' };
  };
  Pn.custom['prologue'] = function (def) {
    var c = A.chap('prologue');
    return { title: def.titre, kicker: def.kicker, html: '<div class="prolog">' + (c.lignes || []).map(function (l) { return '<p>' + A.inline(l) + '</p>'; }).join('') + '</div>' };
  };

  /* ------------------------------ Partenariat ---------------------------- */
  Pn.custom['partenariat'] = function (def) {
    var P = window.PARTENARIAT || {}, md = P.medias || [], imgs = md.filter(function (m) { return m.type === 'image'; }), pano = md.filter(function (m) { return m.type === 'panorama'; })[0], vid = md.filter(function (m) { return m.type === 'video'; })[0];
    var h = '<div class="pa-hero"><p class="kicker">' + esc(P.sous_titre || '') + '</p><ul class="roles">' + (P.roles || []).map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul><div class="prose lead"><p>' + esc(P.chapo || '') + '</p></div></div>';
    if (P.projet) h += '<section class="pa-sec"><h3 class="sec-t">' + esc(P.projet.nom) + '</h3><div class="prose"><p>' + esc(P.projet.texte) + '</p></div>' + (A.safeUrl(P.projet.url) ? '<p><a class="btn-s" href="' + esc(A.safeUrl(P.projet.url)) + '" target="_blank" rel="noopener">' + A.icon('ext') + 'Voir le projet</a></p>' : '') + '</section>';
    if (imgs.length) h += '<section class="pa-sec">' + sectionTitle('Galerie', imgs.length) + '<div class="pa-gal">' + imgs.map(function (m, i) { return '<button class="pa-ph" data-ph="' + i + '" aria-label="Agrandir : ' + esc(m.legende) + '"><img src="' + esc(m.src) + '" alt="' + esc(m.legende) + '" loading="lazy"></button>'; }).join('') + '</div></section>';
    if (pano) h += '<section class="pa-sec">' + sectionTitle('Panorama : les trois murs du Musée Rietberg') + '<div class="pano-wrap"><button class="pano-b pb-p" aria-label="Défiler vers la gauche">' + A.icon('arrow') + '</button><div class="pano" tabindex="0" role="group" aria-label="' + esc(pano.legende) + '" data-lenis-prevent>' + pano.src.map(function (s, i) { return '<img src="' + esc(s) + '" alt="Mur ' + (i + 1) + ' de l\'installation, Musée Rietberg" loading="lazy" draggable="false">'; }).join('') + '</div><button class="pano-b pb-n" aria-label="Défiler vers la droite">' + A.icon('arrow') + '</button></div><p class="cap">' + esc(pano.legende) + ' · faites défiler horizontalement</p></section>';
    if (vid) h += '<section class="pa-sec">' + sectionTitle('Vidéo') + '<figure class="pa-vid"><video controls preload="none" playsinline poster="' + esc(vid.poster || '') + '"><source src="' + esc(vid.src) + '" type="video/mp4">Votre navigateur ne lit pas la vidéo.</video><figcaption>' + esc(vid.legende) + '</figcaption></figure></section>';
    if ((P.etapes || []).length) h += '<section class="pa-sec">' + sectionTitle('Les étapes') + '<ol class="pa-steps">' + P.etapes.map(function (e) { return '<li><time>' + esc(e.date) + '</time><h4>' + esc(e.lieu) + '</h4><p>' + esc(e.texte) + '</p></li>'; }).join('') + '</ol></section>';
    if ((P.apport || []).length) h += '<section class="pa-sec">' + sectionTitle('Ce que cela apporte à l\'étude') + '<ul class="pa-app">' + P.apport.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></section>';
    var lg = P.logos || [], nm = P.partenaires || [];
    h += '<section class="pa-sec">' + sectionTitle('Partenaires') + '<ul class="logos">' + nm.map(function (n, i) { return '<li title="' + esc(n) + '">' + (lg[i] ? '<img src="assets/img/chiribiquete/partners/' + esc(lg[i]) + '.png" alt="' + esc(n) + '" loading="lazy" onerror="this.outerHTML=\'<span>' + esc(n).replace(/'/g, '&#39;') + '</span>\'">' : '<span>' + esc(n) + '</span>') + '</li>'; }).join('') + '</ul>' + (P.credits ? '<p class="cap">' + esc(P.credits) + '</p>' : '') + '</section>';
    return { title: def.titre, kicker: def.kicker, html: h, wide: true, after: function (root) {
      var items = imgs.map(function (m) { return { media: '<img src="' + esc(m.src) + '" alt="' + esc(m.legende) + '">', cap: esc(m.legende) + (P.credits ? '<small>' + esc(P.credits.split('—')[0]) + '</small>' : '') }; });
      A.qa('[data-ph]', root).forEach(function (b) { b.addEventListener('click', function () { LB.open(items, +b.dataset.ph); }); });
      var pn = A.q('.pano', root);
      if (pn) {
        A.q('.pb-p', root).addEventListener('click', function () { pn.scrollBy({ left: -pn.clientWidth * .7, behavior: 'smooth' }); });
        A.q('.pb-n', root).addEventListener('click', function () { pn.scrollBy({ left: pn.clientWidth * .7, behavior: 'smooth' }); });
        var x0 = null, s0 = 0;
        pn.addEventListener('pointerdown', function (e) { if (e.pointerType === 'touch') return; x0 = e.clientX; s0 = pn.scrollLeft; pn.classList.add('drag'); });
        window.addEventListener('pointermove', function (e) { if (x0 != null) pn.scrollLeft = s0 - (e.clientX - x0); });
        window.addEventListener('pointerup', function () { x0 = null; pn.classList.remove('drag'); });
        pn.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') pn.scrollBy({ left: 200, behavior: 'smooth' }); if (e.key === 'ArrowLeft') pn.scrollBy({ left: -200, behavior: 'smooth' }); });
      }
    } };
  };

  Pn.custom.equipe = function (def) {
    var chapter = A.chap('equipe'), profile = chapter.special;
    var quote = chapter.blocs.find(function (block) { return block.type === 'citation'; });
    var intro = chapter.blocs.find(function (block) { return block.type === 'texte'; });
    var frise = chapter.blocs.find(function (block) { return block.type === 'frise_parcours'; });
    /* deux chapitres, chacun une pastille : le profil, puis la mobilisation des compétences */
    var html = '<section class="pf-chap pf-chap-1"><header class="profile-header"><h3 class="pf-pill">' + esc(profile.nom) + ' <span class="pf-role">– ' + esc(profile.role) + '</span></h3></header>' +
      '<div class="profile-intro prose">' + A.md(intro.md) + '</div>' +
      '<section class="profile-metis"><h4>' + esc(profile.metis_titre) + '</h4>' +
      profile.metis.map(function (line) { return '<p>' + A.inline(line) + '</p>'; }).join('') +
      '<blockquote><p>« ' + A.inline(quote.texte) + ' »</p><footer><cite>' + esc(quote.auteur) +
      '</cite><span>' + esc(quote.source) + '</span></footer></blockquote></section>' +
      '<h4 class="pf-h">' + esc(profile.parcours_titre) + '</h4>' + A.renderBlocks([frise]) +
      '<h4 class="pf-h">' + esc(profile.diplomes_titre) + '</h4><ul class="pf-arrows">' + (profile.diplomes || []).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') +
      (profile.formation || []).map(function (s) { return '<li class="gold">' + esc(s) + '</li>'; }).join('') + '</ul></section>' +
      '<section class="pf-chap pf-chap-2"><header class="profile-header"><h3 class="pf-pill">' + esc(profile.mobilisation_titre) + '</h3></header>' +
      '<h4 class="pf-sub">' + esc(profile.mobilisation_sous_titre) + '</h4><ol class="pf-mob">' + (profile.mobilisation || []).map(function (m) {
        return '<li><span class="pf-mt">' + esc(m.texte) + '</span>' + (m.detail ? '<span class="pf-md">' + esc(m.detail) + '</span>' : '') + '</li>'; }).join('') + '</ol></section>';
    return { title: def.titre, kicker: def.kicker, html: html };
  };

  /* --------------------------- Temps de travail -------------------------- */
  function plU(u, q) {
    if (!(q > 1)) return u;
    if (/(s|x)$/.test(u)) return u;
    if (u === 'mise en relation') return 'mises en relation';
    if (u === 'compte rendu') return 'comptes rendus';
    return u + 's';
  }
  Pn.custom['temps'] = function (def) {
    var T = window.TEMPS || { blocs: [] }, c = A.chap('calendrier');
    var fm = function (n) { return A.fmtNum(n, n % 1 ? 1 : 0); };
    var h = def.noCal ? '' : chapo(c);
    /* aucun détail de sous-tâche, aucun tarif : un bloc = une ligne de description grise et ses jours */
    h += '<ul class="tps-list">' + T.blocs.map(function (b) {
      return '<li><span class="tps-t"><i class="cd">' + esc(b.code) + '</i>' + esc(b.titre) + '<small>' + esc(b.description || '') + '</small></span>' +
        '<em class="tps-d">' + fm(b.jours) + ' j</em></li>';
    }).join('') + '</ul>' +
      '<dl class="tps-total"><div class="tot"><dt>Total des jours</dt><dd>' + fm(T.total) + ' j</dd></div></dl>' +
      '<p class="tps-junior">dont jours de mobilisation du junior estimés : ' + fm(T.junior) + '</p>';
    var eq = (A.chap('equipe').special || {}), note = T.note || eq.note_mission;
    if (note) h += '<p class="note tps-note"><b>Note.</b> ' + esc(note) + '</p>';
    if (!def.noCal) h += sectionTitle('Calendrier') + A.renderBlocks(c.blocs);
    return { title: 'Estimation des temps passés', kicker: def.kicker, html: h, wide: true };
  };
})();
