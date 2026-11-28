/* intro.js — les œuvres traversent le champ d'étoiles comme des étoiles ; carte-œuvre typographique ; profondeur du champ 3D. */
(function () {
  var A = window.A, esc = A.esc, clamp = A.clamp, I = A.intro = {};
  var planes = [], W = 1200, H = 800, onceEl = null, titleEl = null;
  var ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
  var HUES = [38, 176, 12, 262, 38, 196, 150];

  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rnd(seed) { var a = seed; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  /* motifs génératifs (viewBox 400 x 250), un par œuvre */
  function motif(o, i) {
    var id = o.id || '', r = rnd(hash(id + i)), s = '', k;
    var kind = /gauguin|tahiti|polyn/.test(id + o.territoire) ? 'soleil' : /faitiere|kanak|caledonie/.test(id + o.territoire) ? 'faitiere' : /tembe|guyane/.test(id + o.territoire) ? 'tembe' : /gwoka/.test(id) ? 'tambour' : /maloya/.test(id) ? 'vagues' : /memorial|acte/.test(id) ? 'facettes' : ['soleil', 'faitiere', 'tembe', 'tambour', 'vagues', 'facettes'][i % 6];
    var L = 'stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"';
    if (kind === 'soleil') {
      s += '<circle cx="290" cy="120" r="46" fill="currentColor" opacity=".10"/><circle cx="290" cy="120" r="46" ' + L + ' stroke-width="1" opacity=".7"/>';
      for (k = 0; k < 36; k++) { var a = k / 36 * 6.2832, r0 = 56, r1 = 74 + (k % 3) * 22 + r() * 18; s += '<path d="M' + (290 + Math.cos(a) * r0).toFixed(1) + ' ' + (120 + Math.sin(a) * r0).toFixed(1) + 'L' + (290 + Math.cos(a) * r1).toFixed(1) + ' ' + (120 + Math.sin(a) * r1).toFixed(1) + '" ' + L + ' stroke-width=".8" opacity="' + (.25 + r() * .4).toFixed(2) + '"/>'; }
      for (k = 0; k < 9; k++) s += '<path d="M-10 ' + (170 + k * 11) + ' q 30 -' + (8 + k) + ' 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0" ' + L + ' stroke-width=".9" opacity="' + (.18 + k * .06).toFixed(2) + '"/>';
    } else if (kind === 'faitiere') {
      for (k = 0; k < 14; k++) { var y = 235 - k * 15, w = 18 + (k % 2 ? 14 : 4) + (13 - k) * 1.2; s += '<path d="M' + (200 - w) + ' ' + y + 'L200 ' + (y - 11) + 'L' + (200 + w) + ' ' + y + '" ' + L + ' stroke-width="1" opacity="' + (.3 + (k % 3) * .2).toFixed(2) + '"/>'; }
      s += '<path d="M200 14L200 235" ' + L + ' stroke-width="1.3" opacity=".8"/><circle cx="200" cy="14" r="7" ' + L + ' stroke-width="1.2"/><circle cx="200" cy="14" r="2.5" fill="currentColor"/>';
      for (k = 0; k < 6; k++) { var yy = 40 + k * 32; s += '<path d="M168 ' + yy + 'h-34M232 ' + yy + 'h34M134 ' + yy + 'v8M266 ' + yy + 'v8" ' + L + ' stroke-width=".8" opacity=".45"/>'; }
    } else if (kind === 'tembe') {
      for (var row = 0; row < 7; row++) for (var col = 0; col < 12; col++) {
        var x = col * 36 + (row % 2 ? 18 : 0) - 10, y2 = row * 38 - 8, big = (row + col) % 3 === 0;
        s += '<path d="M' + x + ' ' + (y2 + 19) + 'l18 -19l18 19l-18 19z" ' + L + ' stroke-width=".9" opacity="' + (big ? .6 : .22) + '"/>';
        if (big) s += '<path d="M' + (x + 18) + ' ' + y2 + 'v38M' + x + ' ' + (y2 + 19) + 'h36" ' + L + ' stroke-width=".6" opacity=".35"/><circle cx="' + (x + 18) + '" cy="' + (y2 + 19) + '" r="3" fill="currentColor" opacity=".55"/>';
      }
    } else if (kind === 'tambour') {
      for (k = 1; k < 10; k++) s += '<circle cx="200" cy="125" r="' + (k * 13) + '" ' + L + ' stroke-width="' + (k % 3 ? .7 : 1.2) + '" opacity="' + (.65 - k * .045).toFixed(2) + '" stroke-dasharray="' + (k % 2 ? '2 5' : '0') + '"/>';
      for (k = 0; k < 24; k++) { var a2 = k / 24 * 6.2832; s += '<circle cx="' + (200 + Math.cos(a2) * 128).toFixed(1) + '" cy="' + (125 + Math.sin(a2) * 128).toFixed(1) + '" r="2.4" fill="currentColor" opacity=".55"/>'; }
      s += '<circle cx="200" cy="125" r="5" fill="currentColor"/>';
    } else if (kind === 'vagues') {
      for (k = 0; k < 13; k++) { var y3 = 20 + k * 17, am = 7 + (k % 4) * 3; s += '<path d="M-10 ' + y3 + ' q 25 -' + am + ' 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0" ' + L + ' stroke-width="' + (k % 4 ? .8 : 1.3) + '" opacity="' + (.2 + (k % 5) * .1).toFixed(2) + '"/>'; }
      for (k = 0; k < 26; k++) s += '<circle cx="' + (r() * 400).toFixed(0) + '" cy="' + (r() * 250).toFixed(0) + '" r="' + (1 + r() * 2.4).toFixed(1) + '" fill="currentColor" opacity="' + (.2 + r() * .5).toFixed(2) + '"/>';
    } else {
      for (k = 0; k < 11; k++) { var x2 = r() * 340, y4 = r() * 170, w2 = 30 + r() * 70, h2 = 20 + r() * 60, sk = (r() - .5) * 40; s += '<path d="M' + x2 + ' ' + y4 + 'l' + w2 + ' ' + sk + 'l' + (sk * .6) + ' ' + h2 + 'l-' + w2 + ' ' + (-sk) + 'z" ' + L + ' stroke-width=".9" opacity="' + (.2 + r() * .5).toFixed(2) + '"/>'; }
      s += '<path d="M0 232L400 40M0 250L400 80" ' + L + ' stroke-width=".6" opacity=".3"/>';
    }
    return '<svg class="wc-art" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + s + '</svg>';
  }

  /* carte-œuvre typographique (quand il n'y a pas d'image) */
  A.workCard = function (o, i) {
    var hue = HUES[i % HUES.length];
    return '<div class="wc" style="--h:' + hue + '" role="img" aria-label="' + esc(o.titre + ' — ' + o.artiste) + '">' + motif(o, i) +
      '<span class="wc-n" aria-hidden="true">' + ROMAN[i % ROMAN.length] + '</span><span class="wc-c wc-c1"></span><span class="wc-c wc-c2"></span><span class="wc-c wc-c3"></span><span class="wc-c wc-c4"></span>' +
      '<div class="wc-t"><span class="wc-k">' + esc([o.territoire, o.annee && String(o.annee).length < 16 ? o.annee : ''].filter(Boolean).join('  ·  ')) + '</span><h3>' + esc(o.titre) + '</h3><span class="wc-a">' + esc(o.artiste || '') + '</span></div></div>';
  };
  function imgSrc(o) { var s = o.image || ''; return /^(https?:|assets\/)/.test(s) ? s : (s ? 'assets/img/oeuvres/' + s : ''); }
  A.workInner = function (o, i) {
    var src = imgSrc(o);
    if (!src) return A.workCard(o, i);
    return '<img src="' + esc(src) + '" alt="' + esc(o.titre + ', ' + o.artiste + (o.territoire ? ' (' + o.territoire + ')' : '')) + '" draggable="false" onerror="this.outerHTML=A.workCard(window.OEUVRES[' + i + '],' + i + ')">';
  };
  /* une phrase courte : 1re phrase du symbole (sinon du texte), 140 caractères au plus */
  function oneSentence(o) {
    var src = String(o.symbole || o.texte || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    var m = src.match(/^.+?[.!?…](?=\s|$)/), t = m ? m[0] : src;
    if (t.length > 140) { t = t.slice(0, 140); t = t.slice(0, t.lastIndexOf(' ')).replace(/[,;:\s]+$/, '') + '…'; }
    return t;
  }
  /* texte attaché sous l'œuvre : il subit la même transformation */
  A.workText = function (o, hasImg) {
    var meta = [o.artiste !== o.territoire ? o.artiste : '', o.territoire, o.annee].filter(Boolean).map(A.esc).join(' <i>·</i> ');
    var cr = [o.lieu, o.credit, o.licence].filter(function (x, k, a) { return x && a.indexOf(x) === k; }).join(' · ');
    return '<div class="wt" style="visibility:hidden">' + (hasImg ? '<h3>' + A.esc(o.titre) + '</h3>' : '') + '<p class="wcap-m">' + meta + '</p><p class="wcap-t">' + A.esc(oneSentence(o)) + '</p>' + (cr ? '<small>' + A.esc(cr) + '</small>' : '') + '</div>';
  };
  A.workPlane = function (o, i) {
    return '<figure class="iw" data-i="' + i + '" style="visibility:hidden"><div class="iw-in"><div class="iw-clip">' + A.workInner(o, i) + '<i class="iw-sheen"></i></div></div>' + A.workText(o, !!o.image) + '<i class="pt"></i></figure>';
  };
  /* citation qui vient du fond des étoiles comme une œuvre */
  A.quotePlane = function (c) {
    var src = (c.source || '').replace(/«|»/g, '').split(/[,(]/)[0].trim().slice(0, 80);
    return '<figure class="iw iq" style="visibility:hidden"><div class="iw-in"><div class="iw-clip"><blockquote class="iq-b"><p>' + A.inline(c.texte) + '</p><footer><cite>' + esc(c.auteur || '') + '</cite>' + (src ? '<span>' + esc(src) + '</span>' : '') + '</footer></blockquote></div></div><i class="pt"></i></figure>';
  };

  I.collect = function () {
    planes = A.qa('.iw'); W = window.innerWidth; H = window.innerHeight;
    var mob0 = W < 760, wk = 0;
    onceEl = A.q('#i-once'); titleEl = A.q('.poe');
    planes.forEach(function (el, k) {
      var b = A.q('.iw-in', el); el._w = b.offsetWidth || 400; el._h = b.offsetHeight || 260; el._t = A.q('.wt', el); el._q = el.classList.contains('iq'); el._k = el._q ? -1 : wk++;
      if (el._t) { var dd = DIRS[k % DIRS.length][0]; el._t.className = 'wt ' + (mob0 || el._k === 0 ? 'under' : dd > 0 ? 'toL' : 'toR'); }
      el.style.setProperty('--tw', Math.round(clamp(el._w, 280, 430)) + 'px');
    });
  };
  document.addEventListener('load', function (e) { if (e.target && e.target.closest && e.target.closest('.iw')) I.collect(); }, true);

  function depth(p) {
    var T = A.INTRO_TL, e = T.arrive || .78;
    return Math.min(p, e) * 6.2 + A.smooth(clamp((p - e) / .08, 0, 1)) * .1;
  }
  /* sens de chaque élément : apparaît d'un côté et file vers le même côté (la citation d'abord) */
  var DIRS = [[1, -.45], [1, .08], [-1, .9], [-1, -.85], [1, .9], [-1, .05], [1, -.85], [1, -.15]];

  /* courbe d'échelle continue (spline de Hermite sur ln s) : approche rapide, vitesse apparente lente au milieu, jamais d'arrêt */
  var CU = [0, .3, .5, .7, 1], CL = [-3.3, -.45, .05, .5, 1.25], CM = [];
  (function () {
    for (var i = 0; i < CU.length; i++) {
      var a = Math.max(0, i - 1), b = Math.min(CU.length - 1, i + 1);
      CM[i] = (CL[b] - CL[a]) / (CU[b] - CU[a]);
    }
  })();
  function lnS(u) {
    var i = 0; while (i < CU.length - 2 && u > CU[i + 1]) i++;
    var h = CU[i + 1] - CU[i], x = clamp((u - CU[i]) / h, 0, 1), x2 = x * x, x3 = x2 * x;
    return (2 * x3 - 3 * x2 + 1) * CL[i] + (x3 - 2 * x2 + x) * h * CM[i] + (-2 * x3 + 3 * x2) * CL[i + 1] + (x3 - x2) * h * CM[i + 1];
  }

  /* invitation au plein écran : dans le flux, elle revient chaque fois qu'on est (de nouveau) sur « Il était une fois » ;
     la flèche vise le centre du bouton plein écran (position recalculée) */
  var fsEl = null, fsTimer = 0, fsZone = false, fsDead = false;
  function fsPlace() {
    if (!fsEl) return; var fb = A.q('.fs-btn'); if (!fb) return;
    var b = fb.getBoundingClientRect(), r = fsEl.getBoundingClientRect(), tx = b.left + b.width / 2 - 14, ty = b.top - 6;
    fsEl.style.left = (tx + 4 - r.width).toFixed(0) + 'px'; fsEl.style.top = (ty + 2 - r.height).toFixed(0) + 'px';
  }
  function fsHide() { clearTimeout(fsTimer); if (fsEl) fsEl.classList.remove('on'); }
  function fsShow() {
    if (!document.documentElement.requestFullscreen || document.fullscreenElement || fsDead || W < 760) return;
    if (!fsEl) {
      fsEl = document.createElement('div'); fsEl.className = 'fs-hint';
      fsEl.innerHTML = '<span>Cliquez ici pour mettre en plein écran</span><svg viewBox="0 0 40 30" aria-hidden="true"><path d="M3 3C14 3 27 7 34 22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M26 21l8.5 3.5 1-9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      document.body.appendChild(fsEl);
      var fb = A.q('.fs-btn'); if (fb) fb.addEventListener('click', function () { fsHide(); });
      document.addEventListener('fullscreenchange', fsHide);
      window.addEventListener('resize', fsPlace);
    }
    fsPlace(); void fsEl.offsetWidth; fsEl.classList.add('on'); clearTimeout(fsTimer); fsTimer = setTimeout(fsHide, 8000);
  }
  function fsUpdate(p) {
    var z = p > .004 && p < .06;
    if (z && !fsZone) fsShow(); else if (!z && fsZone) fsHide();
    fsZone = z;
  }
  I.update = function (p) {
    var T = A.INTRO_TL;
    A.stars.target = depth(Math.max(0, p));
    if (A.sats) A.sats.update(p);
    fsUpdate(p);
    if (onceEl) {
      var writing = clamp((p - T.offer[0]) / (T.offer[1] - T.offer[0]), 0, 1);
      var exit = A.reduced ? 0 : A.smooth((p - T.once[2]) / (T.once[3] - T.once[2]));
      onceEl.style.setProperty('--offer-progress', writing.toFixed(4));
      onceEl.style.transform = 'translate(-50%,-50%) translate(' + (-.16 * W * exit).toFixed(1) + 'px,' +
        (-.14 * H * exit).toFixed(1) + 'px) scale(' + (1 + 2.2 * exit).toFixed(3) + ')';
    }
    if (!planes.length) return;
    var mob = W < 760, cy = mob ? H * .35 : H * .42, D = T.D;
    for (var k = 0; k < planes.length; k++) {
      var el = planes[k], wt = el._t, a = el._q ? T.q0 : T.w0 + el._k * T.stride, u = (p - a) / D;
      if (u <= 0 || u >= 1) { if (el._v !== 0) { el.style.visibility = 'hidden'; if (wt) wt.style.visibility = 'hidden'; el._v = 0; } continue; }
      var dir = DIRS[k % DIRS.length], dx = dir[0], dy = dir[1], sg = dx > 0 ? 1 : -1;
      var Bx = mob ? dx * W * .07 : dx * W * .205, By = mob ? dy * H * .06 : dy * H * .1;
      if (el._q) { Bx = dx * W * .11; By = -H * .035; }
      var s0 = Math.exp(lnS(u)), s = s0 * (el._q ? .62 : 1);
      var fl = Math.pow(Math.max(0, (u - .52) / .48), 2.2), ap = 1 - A.smooth(clamp(u / .5, 0, 1));
      /* droite unique : la position à l'écran est proportionnelle à l'échelle (projection d'une ligne 3D à vitesse constante) */
      var px = Bx * s0, py = By * s0;
      var ry = -sg * (6 + 10 * ap + 16 * fl), rx = dy * (2 + 6 * ap + 8 * fl);
      var op = A.smooth(clamp(u / .03, 0, 1)) * (1 - A.smooth(clamp((u - .74) / .24, 0, 1)));
      var cr = 128 * A.smooth(clamp((u - (el._q ? .12 : .02)) / .34, 0, 1));
      var star = A.smooth(clamp(u / .04, 0, 1)) * (1 - A.smooth(clamp((u - .07) / .26, 0, 1)));
      el.style.visibility = 'visible'; el._v = 1; el.style.opacity = op.toFixed(3);
      el.style.transform = 'translate3d(-50%,-50%,0) translate3d(' + px.toFixed(1) + 'px,' + (py + cy - H * .5).toFixed(1) + 'px,0) perspective(1300px) rotateY(' + ry.toFixed(2) + 'deg) rotateX(' + rx.toFixed(2) + 'deg) scale(' + s.toFixed(4) + ')';
      el.style.setProperty('--s', s.toFixed(4)); el.style.setProperty('--cr', cr.toFixed(1) + '%'); el.style.setProperty('--pt', star.toFixed(3));
      if (wt) {
        var to = A.smooth(clamp((u - .3) / .1, 0, 1)) * (1 - A.smooth(clamp((u - .58) / .09, 0, 1)));
        if (to < .01) { if (wt._v !== 0) { wt.style.visibility = 'hidden'; wt._v = 0; } }
        else { wt._v = 1; wt.style.visibility = 'visible'; wt.style.opacity = to.toFixed(3); }
      }
    }
  };
  window.addEventListener('resize', function () { W = window.innerWidth; H = window.innerHeight; I.collect(); });
})();
