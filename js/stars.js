/* stars.js — ciel hétérogène + champ d'étoiles 3D (perspective), dessiné dans le canvas de sky.js.
   Les étoiles ont une profondeur z ; la caméra avance (cz) au gré du défilement. Pur : même cz => même image. */
(function () {
  var A = window.A, TAU = Math.PI * 2;
  var S = A.stars = { cz: 0, target: 0, vz: 0, idle: 0, ang: 0 };
  var COLS = [[186, 208, 255], [246, 247, 255], [255, 236, 192], [255, 190, 132]];
  var N = 2000, Z = 1, ZMIN = .016;
  var X, Y, D0, R0, CI, PH, SP, AMP, BR, HERO, MED, built = false, sprites = null, bgCv = null, bgKey = '';
  function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  function build() {
    var r = rng(20261126), i;
    X = new Float32Array(N); Y = new Float32Array(N); D0 = new Float32Array(N); R0 = new Float32Array(N); CI = new Uint8Array(N); PH = new Float32Array(N); SP = new Float32Array(N); AMP = new Float32Array(N); BR = new Float32Array(N); HERO = new Uint8Array(N); MED = new Float32Array(N);
    /* X : cos(angle), Y : sin(angle), D0 : rayon de naissance, MED : phase de vie, HERO : aigrette (1-2 %) */
    for (i = 0; i < N; i++) {
      var ang = r() * TAU; X[i] = Math.cos(ang); Y[i] = Math.sin(ang);
      D0[i] = .04 + 1.06 * Math.sqrt(r());
      MED[i] = r();
      var q = r(), rad = .34 * Math.pow(1 - q, -1 / 1.9); if (rad > 3.0) rad = 3.0;
      R0[i] = rad;
      HERO[i] = (i % 61 === 0) ? 1 : 0; /* ~1,6 % */
      var h = r(); CI[i] = h < .2 ? 0 : h < .56 ? 1 : h < .8 ? 2 : 3;
      PH[i] = r() * TAU; SP[i] = .6 + r() * 3.2; AMP[i] = .12 + r() * .5;
      BR[i] = Math.min(1, .38 + .2 * rad + r() * .4);
    }
    sprites = COLS.map(function (c) {
      var cv = document.createElement('canvas'); cv.width = cv.height = 64; var g = cv.getContext('2d');
      var gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.1, 'rgba(' + c.join(',') + ',.9)'); gr.addColorStop(.3, 'rgba(' + c.join(',') + ',.22)'); gr.addColorStop(1, 'rgba(' + c.join(',') + ',0)');
      g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
      return { soft: cv };
    });
    built = true;
  }

  /* voie lactée + amas : bitmap mis en cache */
  function buildBg(W, H) {
    var key = W + 'x' + H; if (bgCv && key === bgKey) return; bgKey = key;
    var w = Math.ceil(W / 2), h = Math.ceil(H / 2), r = rng(77), cv = document.createElement('canvas'); cv.width = w; cv.height = h; var g = cv.getContext('2d'), i;
    var ang = -.38, ca = Math.cos(ang), sa = Math.sin(ang), diag = Math.hypot(w, h);
    g.save(); g.translate(w * .5, h * .52); g.rotate(ang);
    function band(wd, col, al, len) { var gr = g.createLinearGradient(0, -wd, 0, wd); gr.addColorStop(0, 'rgba(' + col + ',0)'); gr.addColorStop(.5, 'rgba(' + col + ',' + al + ')'); gr.addColorStop(1, 'rgba(' + col + ',0)'); g.fillStyle = gr; g.fillRect(-len, -wd, len * 2, wd * 2); }
    band(h * .34, '40,70,150', .17, diag); band(h * .17, '95,120,190', .15, diag); band(h * .07, '210,200,230', .09, diag);
    /* blobs chauds et froids le long de la bande */
    for (i = 0; i < 9; i++) { var bx = (r() - .5) * diag * .9, by = (r() - .5) * h * .1, br = h * (.1 + r() * .16), col = r() < .55 ? '120,140,230' : r() < .5 ? '210,170,140' : '150,110,200'; var gr = g.createRadialGradient(bx, by, 0, bx, by, br); gr.addColorStop(0, 'rgba(' + col + ',' + (.06 + r() * .06) + ')'); gr.addColorStop(1, 'rgba(' + col + ',0)'); g.fillStyle = gr; g.fillRect(bx - br, by - br, br * 2, br * 2); }
    /* poussière : milliers de points minuscules concentrés vers l'axe */
    for (i = 0; i < 5200; i++) {
      var x = (r() - .5) * diag * 1.05, gz = (r() + r() + r() + r() - 2) * h * .17, a = (.1 + r() * .42) * (.35 + .65 * Math.exp(-Math.abs(gz) / (h * .1)));
      var c = COLS[r() < .6 ? 1 : r() < .5 ? 0 : 2]; g.fillStyle = 'rgba(' + c.join(',') + ',' + a.toFixed(3) + ')'; var s = r() < .04 ? 1.6 : .8; g.fillRect(x, gz, s, s);
    }
    /* amas : concentration d'étoiles + halo */
    var cx = w * .18, cy = -h * .1;
    var cg = g.createRadialGradient(cx, cy, 0, cx, cy, h * .18); cg.addColorStop(0, 'rgba(255,238,205,.22)'); cg.addColorStop(.4, 'rgba(210,200,255,.07)'); cg.addColorStop(1, 'rgba(210,200,255,0)'); g.fillStyle = cg; g.fillRect(cx - h * .2, cy - h * .2, h * .4, h * .4);
    for (i = 0; i < 420; i++) { var rr = Math.pow(r(), 1.7) * h * .16, aa = r() * TAU; g.fillStyle = 'rgba(255,' + (225 + (r() * 30 | 0)) + ',' + (190 + (r() * 50 | 0)) + ',' + (.25 + r() * .6).toFixed(2) + ')'; g.fillRect(cx + Math.cos(aa) * rr, cy + Math.sin(aa) * rr * .8, r() < .1 ? 1.5 : .9, r() < .1 ? 1.5 : .9); }
    /* lanes sombres */
    g.globalCompositeOperation = 'destination-out';
    for (i = 0; i < 7; i++) { var lx = (r() - .5) * diag * .8, ly = (r() - .5) * h * .08, lr = h * (.03 + r() * .05); var lg = g.createRadialGradient(lx, ly, 0, lx, ly, lr * 3); lg.addColorStop(0, 'rgba(0,0,0,.5)'); lg.addColorStop(1, 'rgba(0,0,0,0)'); g.save(); g.translate(lx, ly); g.scale(3, 1); g.translate(-lx, -ly); g.fillStyle = lg; g.fillRect(lx - lr * 3, ly - lr * 3, lr * 6, lr * 6); g.restore(); }
    g.restore();
    bgCv = cv;
  }

  var shoot = null, nextShoot = 3.5;

  /* dessine le ciel ; renvoie true (prend la main sur le fond de sky.js) */
  S.draw = function (ctx, W, H, time, dt, cam) {
    if (!built) build();
    buildBg(W, H);
    var a = cam.stars, i;
    /* avance de la caméra : suit la cible (scrub) + dérive résiduelle */
    var prev = S.cz;
    S.cz += (S.target - S.cz) * (1 - Math.exp(-dt * (A.reduced ? 30 : 5)));
    if (!A.reduced) S.idle += dt * .012, S.ang += dt * .0004;
    var cz = S.cz + S.idle;
    /* fond */
    var bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#03050b'); bg.addColorStop(1, '#0a1020');
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    var zoomBg = 1 + Math.min(S.cz, 3) * .07, bgA = (.95 - Math.min(.55, S.cz * .22)) * (.35 + .65 * a) * cam.neb;
    if (bgA > .01) {
      ctx.globalAlpha = bgA; ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(S.ang * 2); ctx.scale(zoomBg, zoomBg); ctx.drawImage(bgCv, -W / 2, -H / 2, W, H); ctx.restore(); ctx.globalAlpha = 1;
    }
    if (a < .01) return true;
    var cx = W / 2, cy = H / 2, hw = W / 2, hh = H / 2, dpr = Math.min(1.15, Math.max(.8, Math.min(W, H) / 900)), rot = S.ang;
    for (i = 0; i < N; i++) {
      /* vie de l'étoile : naît au loin (t=0), approche en grossissant, sort par les bords */
      var t = (MED[i] + cz) % 1; if (t < 0) t += 1;
      var dmin = D0[i] / 1.18, d = 1 - t * (1 - dmin), R = D0[i] / d;
      if (R > 1.2) continue;
      var ca = Math.cos(rot), sa = Math.sin(rot), ux = X[i] * ca - Y[i] * sa, uy = X[i] * sa + Y[i] * ca;
      var px = cx + ux * R * hw, py = cy + uy * R * hh;
      var g = Math.min(1 / d, 5), rad = Math.min(R0[i] * (.62 + .38 * g) * dpr, 5.2);
      var tw = 1 - AMP[i] * (.5 + .5 * Math.sin(time * SP[i] + PH[i]));
      var life = .16 + .84 * smoothS(t);
      var al = BR[i] * tw * life * Math.min(1, t * 14) * a;
      if (al < .02) continue;
      var c = COLS[CI[i]], col = 'rgb(' + c.join(',') + ')';
      if (rad > 1.5) { var sz = rad * 4.6; ctx.globalAlpha = Math.min(1, al * .7); ctx.drawImage(sprites[CI[i]].soft, px - sz / 2, py - sz / 2, sz, sz); }
      ctx.globalAlpha = al; ctx.fillStyle = col;
      if (rad > .9) { ctx.beginPath(); ctx.arc(px, py, rad * .55, 0, TAU); ctx.fill(); } else ctx.fillRect(px - rad * .5, py - rad * .5, rad + .3, rad + .3);
      if (HERO[i] && al > .25) {
        /* aigrette rare, fine et courte (quelques px, longueur variable) */
        var L = 2.5 + (PH[i] / TAU) * 6 + rad * 1.2, o = PH[i] * .13;
        ctx.globalAlpha = al * .7; ctx.strokeStyle = col; ctx.lineWidth = .6; ctx.beginPath();
        ctx.moveTo(px - Math.cos(o) * L, py - Math.sin(o) * L); ctx.lineTo(px + Math.cos(o) * L, py + Math.sin(o) * L);
        ctx.moveTo(px + Math.sin(o) * L * .8, py - Math.cos(o) * L * .8); ctx.lineTo(px - Math.sin(o) * L * .8, py + Math.cos(o) * L * .8); ctx.stroke();
      }
    }
    /* météores */
    if (!A.reduced) {
      nextShoot -= dt;
      if (nextShoot < 0 && !shoot && a > .5) { shoot = { x: Math.random() * W * .7, y: Math.random() * H * .45, t: 0, v: 760 + Math.random() * 420 }; nextShoot = 7 + Math.random() * 8; }
      if (shoot) {
        shoot.t += dt; var L = 150, mx = shoot.x + shoot.t * shoot.v * .82, my = shoot.y + shoot.t * shoot.v * .46;
        var g = ctx.createLinearGradient(mx, my, mx - L * .82, my - L * .46);
        g.addColorStop(0, 'rgba(255,246,228,' + (.9 * a) + ')'); g.addColorStop(1, 'rgba(255,246,228,0)');
        ctx.globalAlpha = 1; ctx.strokeStyle = g; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(mx - L * .82, my - L * .46); ctx.stroke();
        if (shoot.t > 1.05) shoot = null;
      }
    }
    ctx.globalAlpha = 1;
    return true;
  };
  function smoothS(t) { return t * t * (3 - 2 * t); }
})();
