/* sky.js — moteur du fond fixe : étoiles, globe interactif, territoires, réseau,
   matrice de Delaunay, voyages caméra. Canvas 2D + d3-geo. Aucun fetch (file://). */
(function () {
  var A = window.A, Sky = A.sky = {};
  var clamp = A.clamp, lerp = A.lerp;
  var TAU = Math.PI * 2, RAD = Math.PI / 180;

  var cv, ctx, W = 0, H = 0, DPR = 1, SX = 1, SY = 1, MIN = 800;
  var TER = [], PARIS = null, N = 0;
  var landClean, landLOD = [], grat, gratD, sphere = { type: 'Sphere' };
  /* P20 : niveaux de détail des terres. Le trait 50m compte ~60 000 sommets, reprojetés à chaque image quand le globe tourne ;
     quand le globe est petit à l'écran, on dessine une version simplifiée (Douglas-Peucker) dont l'écart reste sous ~0,35 pixel
     physique : la silhouette est identique à l'œil, le calcul est 3 à 10 fois plus léger. */
  function dpRing(ring, tol) {
    var n = ring.length; if (n < 5) return ring;
    var lat = 0; for (var i = 0; i < n; i++) lat += ring[i][1]; var kx = Math.cos(lat / n * Math.PI / 180), t2 = tol * tol;
    var keep = new Uint8Array(n); keep[0] = keep[n - 1] = 1; var st = [0, n - 1];
    while (st.length) {
      var b = st.pop(), a = st.pop(), ax = ring[a][0] * kx, ay = ring[a][1], bx = ring[b][0] * kx, by = ring[b][1], dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy, dm = -1, im = -1;
      for (var j = a + 1; j < b; j++) {
        var px = ring[j][0] * kx - ax, py = ring[j][1] - ay, d;
        if (L > 0) { var u = (px * dx + py * dy) / L; u = u < 0 ? 0 : u > 1 ? 1 : u; var qx = px - u * dx, qy = py - u * dy; d = qx * qx + qy * qy; } else d = px * px + py * py;
        if (d > dm) { dm = d; im = j; }
      }
      if (dm > t2) { keep[im] = 1; st.push(a, im, im, b); }
    }
    var out = []; for (var k = 0; k < n; k++) if (keep[k]) out.push(ring[k]); return out;
  }
  function simplifyLand(g, tol) {
    var polys = [];
    g.coordinates.forEach(function (rings) {
      var outer = dpRing(rings[0], tol); if (outer.length < 4) return;
      var r2 = [outer]; for (var i = 1; i < rings.length; i++) { var h = dpRing(rings[i], tol); if (h.length >= 4) r2.push(h); }
      polys.push(r2);
    });
    return { type: 'MultiPolygon', coordinates: polys };
  }
  function landFor(r) {
    var degPx = 57.2958 / Math.max(1, r * SX), best = landClean;
    for (var i = 0; i < landLOD.length; i++) if (landLOD[i].tol <= .5 * degPx) best = landLOD[i].g;
    return best;
  }

  /* ----------------------------- état caméra ----------------------------- */
  var KEYS = ['lon', 'lat', 'k', 'morph', 'stars', 'earth', 'hl', 'net', 'mat', 'hub', 'tx', 'ty', 'paris', 'lbl', 'spin', 'neb', 'link', 'pro', 'bg', 'mnt'];
  var DEF = { lon: 0, lat: 20, k: .4, morph: 0, stars: 1, earth: 1, hl: 0, net: 0, mat: 0, hub: 0, tx: .5, ty: .5, paris: 0, lbl: 1, spin: 0, neb: 1, link: 0, pro: 0, bg: 0, mnt: 0 };
  var cam = Object.assign({}, DEF), target = Object.assign({}, DEF);
  Sky.cam = cam; Sky.DEF = DEF;
  var mode = 'scroll';           /* 'scroll' | 'travel' | 'hold' */
  var travel = null;
  var SPIN_RATE = 5.5; var drift = 0;                 /* dérive de longitude (globe au repos) */
  var spinRamp = 1;                                    /* P2 : reprise de la dérive après un glisser, amortie (~1 s), jamais de délai */
  function spinK() { return clamp(Math.pow(.45 / Math.max(cam.k, .05), .8), .12, 1); }   /* planète rapprochée : même dérive, plus lente à l'écran */
  var focusIdx = -1, focusAmt = 0, hoverIdx = -1, interactive = false;
  var hoverAmt = [], ripples = [], dtDraw = .016, rotationEnabled = false, freeView = null, territoryView = null, springOn = false, pf = null, vel = { lon: 0, lat: 0, k: 0, tx: 0, ty: 0 };
  Sky.scrollY = 0; Sky.fast = false;
  Sky.terrPos = [];

  Sky.setTarget = function (s) { for (var i = 0; i < KEYS.length; i++) { var k = KEYS[i]; target[k] = s[k] != null ? s[k] : DEF[k]; } };
  Sky.mode = function () { return mode; };
  Sky.setInteractive = function (v) { interactive = !!v; };
  Sky.setHover = function (i) { hoverIdx = i; };
  Sky.selectTerritory = function (i) { focusIdx = i; };
  Sky.ripple = function (i) { ripples.push({ i: i, t0: performance.now() }); };
  Sky.focus = function () { return focusIdx; };
  Sky.size = function () { return { W: W, H: H }; };
  Sky.earthRect = function () { return { cx: W * cam.tx, cy: H * cam.ty, r: proj.scale(), amt: cam.earth }; };

  /* zoom (rayon du globe en px pour un écran de 900 px) par territoire */
  var ZOOM = { guyane: 2800, guadeloupe: 10500, martinique: 13000, mayotte: 24000, reunion: 14000, 'la-reunion': 14000, 'nouvelle-caledonie': 5500, 'polynesie-francaise': 14000, 'saint-pierre-et-miquelon': 30000, 'saint-martin': 36000 };
  function kFor(t) { var z = (t.carte && t.carte.zoom) || ZOOM[t.id] || 6000; return z / 900; }

  Sky.setRotation = function (enabled) {
    rotationEnabled = !!enabled;
    if (!enabled) freeView = null;
  };
  Sky.canRotate = function (x, y) {
    if (!rotationEnabled || mode !== 'scroll' || cam.earth < .38 || cam.morph > .01) return false;
    var globe = Sky.earthRect();
    return globe.r > 18 && Math.hypot(x - globe.cx, y - globe.cy) <= globe.r + 8;
  };
  Sky.rotate = function (dx, dy) {
    if (!rotationEnabled || mode !== 'scroll') return;
    /* P21 : chaque nouvelle prise repart de la vue courante et coupe le ressort de retour encore actif (sinon la 2e prise est molle et dérive) */
    if (!freeView || !freeView.held) { freeView = { lon: cam.lon, lat: cam.lat }; springOn = false; pf = null; vel.lon = vel.lat = 0; }
    freeView.t = performance.now(); freeView.held = true; spinRamp = 0;
    var degrees = 1 / (Math.max(64, proj.scale()) * RAD);
    freeView.lon = (freeView.lon - dx * degrees) % 360;
    freeView.lat = clamp(freeView.lat + dy * degrees, -83, 83);
  };
  /* soft = survol : glisse au zénith avec une légère approche ; sinon zoom complet (clic).
     Une seule cible : la boucle (step) la suit par un ressort amorti critique, sans interpolation concurrente. */
  Sky.lookAtTerritory = function (i, soft) {
    var territory = TER[i];
    if (!territory) return;
    if (territoryView && territoryView.pd) return;
    if (territoryView && territoryView.index === i && soft) return;
    territoryView = { index: i, soft: !!soft, zoom: soft ? target.k * 1.3 : kFor(territory) };
    springOn = true;
  };
  /* pré-diagnostic : vue centrée sur l'emprise du relief (MNT) du territoire i */
  function mercY(p) { return Math.log(Math.tan(Math.PI / 4 + p * RAD / 2)); }
  function mercLat(y) { return (2 * Math.atan(Math.exp(y)) - Math.PI / 2) / RAD; }
  function mntFor(i) { var t = TER[i], m = window.MNT && t && window.MNT[t.id]; return m || null; }
  /* P10 : pré-diagnostic. Fond bleu uni ; l'île (relief MNT, image 2D géoréférencée) est vue de biais (~45°), en lente orbite
     (rotation autour de l'axe vertical, perspective, ombre portée, tranche) ; changer d'île = fondu / voyage d'une île à l'autre
     sur le même fond, sans repasser par le globe. */
  var ob = { cur: -1, prev: -1, t0: 0, in0: 0, out0: 0 }, obCache = {}, obCv = null, obX = null;
  Sky.pdView = function (i) {
    var now = performance.now(), first = !(territoryView && territoryView.pd);
    territoryView = { index: i, pd: true }; springOn = true;
    if (first) { ob.cur = i; ob.prev = -1; ob.in0 = now; ob.t0 = now; ob.out0 = 0; }
    else if (i !== ob.cur) { ob.prev = ob.cur; ob.cur = i; ob.t0 = now; }
  };
  Sky.dbg = { cam: function () { return { lon: cam.lon, lat: cam.lat, spring: springOn, free: !!freeView }; } };
  /* diagnostic (QA) : écart écran entre l'extrémité tracée de chaque arc et son nœud */
  Sky.dbg.gaps = function (idx) {
    var out = [], n = nodes.length;
    edges.forEach(function (e) {
      if (e.a !== idx && e.b !== idx) return;
      var loc = clamp((cam.net - e.s) / .28, 0, 1); if (cam.link > .5) loc = Math.min(nodeLit(e.a), nodeLit(e.b));
      var m = e.pts.length, up = Math.floor((m - 1) * loc), end = e.a === idx ? e.pts[m - 1] : e.pts[0], pn = P(nodes[idx][0], nodes[idx][1]);
      var drawnEnd = e.b === idx ? e.pts[up] : e.pts[m - 1 - 0];
      var q = P(drawnEnd[0], drawnEnd[1]);
      out.push({ loc: +loc.toFixed(2), gap: e.b === idx ? +Math.hypot(q[0] - pn[0], q[1] - pn[1]).toFixed(1) : 0 });
    });
    return out;
  };
  Sky.pdProgress = function () { return territoryView && territoryView.pd ? 1 : 0; };
  Sky.pdCredit = function (i) { var m = mntFor(i); return m ? m.credit : ''; };
  Sky.clearTerritoryView = function () {
    if (!territoryView) return;
    if (territoryView.pd && !ob.out0) ob.out0 = performance.now();   /* l'île se retire en fondu pendant que la scène revient */
    territoryView = null; freeView = null; springOn = true;   /* retour amorti vers la rotation de base */
  };

  /* cible d'exploration : position finale de l'île ; le zoom ne s'engage que lorsque l'île est proche du centre (pas de flou d'océan) */
  var LAND = { x: .34, y: .41, mx: .54, my: .27 }, viewS = 0;
  function exploreTarget() {
    if (interactive && territoryView && territoryView.pd) {
      /* pré-diagnostic : la scène (planète, étoiles, réseau) s'efface en fondu sur un fond bleu uni ; l'île est dessinée par drawOblique */
      viewS = 1;
      return Object.assign({}, target, { net: 0, hl: 0, lbl: 0, spin: 0, hub: 0, paris: 0, mat: 0, stars: 0, neb: 0, earth: 0, pro: 0, bg: 1, mnt: 0 });
    }
    if (interactive && territoryView) {
      var view = territoryView, place = TER[view.index].coords, mobile = A.isMobile();
      var dist = d3.geoDistance([cam.lon, cam.lat], [place.lon, place.lat]);
      viewS = 1 - A.smooth(clamp((dist - .02) / .6, 0, 1));
      return Object.assign({}, target, {
        lon: place.lon, lat: place.lat, k: Math.exp(lerp(Math.log(target.k), Math.log(view.zoom), viewS)),
        tx: mobile ? LAND.mx : LAND.x, ty: mobile ? LAND.my : LAND.y,
        net: target.net * (1 - viewS), lbl: target.lbl * (1 - clamp(viewS * 2.5, 0, 1)), spin: 0
      });
    }
    viewS = 0;
    if (rotationEnabled && freeView) {
      /* dès que le bouton est relâché la dérive reprend (amortie par spinRamp) ; sans dérive (carte), retour doux après 3,2 s */
      var idle = performance.now() - freeView.t;
      if (target.spin > .05 ? (!freeView.held || idle > 8000) : idle > 3200) { freeView = null; springOn = true; return target; }
      return Object.assign({}, target, { lon: freeView.lon, lat: freeView.lat, spin: 0 });
    }
    return target;
  }


  /* ----------------------------- projection ------------------------------ */
  var alpha = 0;
  function raw(l, p) {
    var o = d3.geoOrthographicRaw(l, p), e = d3.geoEquirectangularRaw(l, p), a = alpha;
    return [o[0] * (1 - a) + e[0] * a, o[1] * (1 - a) + e[1] * a];
  }
  var projM = d3.geoProjection(raw), projO = d3.geoOrthographic().clipAngle(90), projE = d3.geoEquirectangular(), proj = projO;
  var clipLimit = Math.PI / 2, prec = 1;
  function setupProj(c, a) {
    alpha = a;
    if (a < .0005) { proj = projO; clipLimit = Math.PI / 2; }
    else if (a > .9995) { proj = projE; clipLimit = Math.PI + .01; }
    else {
      proj = projM;
      var lim = a >= .5 ? null : Math.acos(-a / (1 - a)) / RAD;
      projM.clipAngle(lim && lim < 179.5 ? lim : null);
      clipLimit = lim && lim < 179.5 ? lim * RAD : Math.PI + .01;
    }
    proj.precision(prec).scale(c.k * MIN).translate([W * c.tx, H * c.ty]).rotate([-c.lon, -c.lat, 0]).clipExtent([[-30, -30], [W + 30, H + 30]]);
  }
  function center() { return [cam.lon, cam.lat]; }
  /* position écran + facteur de visibilité [0..1] */
  function P(lon, lat) {
    var p = proj([lon, lat]);
    if (!p) return [0, 0, 0];
    var d = d3.geoDistance([lon, lat], [cam.lon, cam.lat]);
    var v = clipLimit > Math.PI ? 1 : clamp((clipLimit - d) / .12, 0, 1);
    return [p[0], p[1], v];
  }


  /* terres : une seule géométrie stable, sans micro-îles (polygones sous le seuil d'aire écartés, sauf autour des territoires de l'étude) */
  function cleanLand(fc) {
    var MIN_AREA = 2.2e-5, keep = [], places = (window.TERRITOIRES || []).map(function (t) { return [t.coords.lon, t.coords.lat]; });
    function polys(g) { return g.type === 'MultiPolygon' ? g.coordinates : g.type === 'Polygon' ? [g.coordinates] : []; }
    (fc.features || [fc]).forEach(function (f) {
      polys(f.geometry || f).forEach(function (rings) {
        var poly = { type: 'Polygon', coordinates: rings }, area = d3.geoArea(poly), c = d3.geoCentroid(poly);
        var near = places.some(function (p) { return d3.geoDistance(p, c) < .035; });
        if (area >= MIN_AREA || near) keep.push(rings);
      });
    });
    return { type: 'MultiPolygon', coordinates: keep };
  }


  /* points lumineux au centre visuel de l'île : centroïde (pondéré par l'aire) des polygones proches des coordonnées de la donnée */
  /* Recale chaque territoire sur le centroïde visuel de son île : île la plus proche du point d'origine
     (les continents sont ignorés), puis îles voisines à moins de ~30 km (Basse-Terre + Grande-Terre, Mayotte + Petite-Terre). */
  function snapTerritories(land) {
    var BIG = 1.5e-3, NEAR = .03;
    var polys = land.coordinates.map(function (rings) {
      var g = { type: 'Polygon', coordinates: rings };
      return { ring: rings[0], rings: rings, c: d3.geoCentroid(g), a: d3.geoArea(g) };
    });
    (window.TERRITOIRES || []).forEach(function (t) {
      if (!t.coords_src) t.coords_src = { lon: t.coords.lon, lat: t.coords.lat };
      var src = [t.coords_src.lon, t.coords_src.lat], best = null, dBest = 1;
      polys.forEach(function (p) {
        if (p.a > BIG) return;
        var dm = 1;
        for (var i = 0; i < p.ring.length; i++) { var d = d3.geoDistance(src, p.ring[i]); if (d < dm) dm = d; }
        if (dm < dBest) { dBest = dm; best = p; }
      });
      if (!best || dBest > NEAR) return;
      /* le nœud se pose sur UNE île (la plus proche de la donnée), jamais entre deux îles :
         centroïde du polygone ; s'il tombe hors de la terre (île en croissant), sommet le plus proche du centroïde */
      var g = { type: 'Polygon', coordinates: best.rings }, c = best.c;
      if (!d3.geoContains(g, c)) {
        var dm2 = 1, v = c;
        best.ring.forEach(function (q) { var dd = d3.geoDistance(c, q); if (dd < dm2) { dm2 = dd; v = q; } });
        c = v;
      }
      t.coords = { lon: c[0], lat: c[1] };
    });
  }

  /* ------------------------ réseau : Delaunay + arêtes ------------------- */
  var nodes = [], edges = [], tris = [], hubArcs = [];
  function sampleArc(a, b, m) {
    var it = d3.geoInterpolate(a, b), out = [];
    for (var i = 0; i <= m; i++) out.push(it(i / m));
    return out;
  }
  function buildNetwork() {
    nodes = TER.map(function (t) { return [t.coords.lon, t.coords.lat]; });
    nodes.push([PARIS.lon, PARIS.lat]);
    var n = nodes.length, pts = [];
    [-360, 0, 360].forEach(function (off) { nodes.forEach(function (p, i) { pts.push([p[0] + off, p[1]]); }); });
    var del = d3.Delaunay.from(pts), tr = del.triangles, seen = {}, es = {};
    edges = []; tris = [];
    for (var i = 0; i < tr.length; i += 3) {
      var ids = [tr[i], tr[i + 1], tr[i + 2]], mod = ids.map(function (x) { return x % n; });
      var inBand = ids.some(function (x) { return x >= n && x < 2 * n; });
      if (!inBand) continue;
      if (mod[0] === mod[1] || mod[1] === mod[2] || mod[0] === mod[2]) continue;
      var key = mod.slice().sort().join('-');
      if (!seen[key]) { seen[key] = 1; tris.push(mod); }
      for (var j = 0; j < 3; j++) {
        var a = mod[j], b = mod[(j + 1) % 3], k = Math.min(a, b) + '_' + Math.max(a, b);
        if (!es[k]) { es[k] = 1; edges.push({ a: Math.min(a, b), b: Math.max(a, b) }); }
      }
    }
    edges.forEach(function (e, i) {
      e.pts = sampleArc(nodes[e.a], nodes[e.b], 44); e.i = i;
      e.len = d3.geoDistance(nodes[e.a], nodes[e.b]);
      e.s = (i / edges.length) * .72;
    });
    hubArcs = TER.map(function (t, i) {
      return { pts: sampleArc(nodes[n - 1], nodes[i], 70), i: i, len: d3.geoDistance(nodes[n - 1], nodes[i]) };
    });
  }

  /* ------------------------------ étoiles -------------------------------- */
  var stars = [], neb = null, shoot = null, nextShoot = 6;
  function seedStars() {
    var rnd = mulberry(7), area = W * H / 1e6, counts = [Math.round(380 * area + 120), Math.round(230 * area + 80), Math.round(120 * area + 40)];
    stars = [];
    counts.forEach(function (c, L) {
      for (var i = 0; i < c; i++) {
        var h = rnd();
        stars.push({ x: rnd(), y: rnd(), r: [.55, .85, 1.3][L] * (.6 + rnd() * .9), L: L, ph: rnd() * TAU, sp: .4 + rnd() * 1.8, a: .35 + rnd() * .65, c: h < .15 ? '186,214,255' : h < .28 ? '255,226,190' : '243,239,230' });
      }
    });
    /* nébuleuse mise en cache */
    neb = document.createElement('canvas'); neb.width = Math.ceil(W * DPR / 2); neb.height = Math.ceil(H * DPR / 2);
    var n = neb.getContext('2d'), w = neb.width, h2 = neb.height;
        var blobs = [[.18, .28, .5, '22,48,110', .42], [.82, .72, .55, '12,92,104', .30], [.62, .18, .4, '70,40,120', .22], [.3, .85, .5, '16,36,86', .35], [.9, .15, .3, '30,60,120', .2]];
    blobs.forEach(function (b) {
      var g = n.createRadialGradient(b[0] * w, b[1] * h2, 0, b[0] * w, b[1] * h2, b[2] * Math.max(w, h2));
      g.addColorStop(0, 'rgba(' + b[3] + ',' + b[4] + ')'); g.addColorStop(1, 'rgba(' + b[3] + ',0)');
      n.fillStyle = g; n.fillRect(0, 0, w, h2);
    });
  }
  function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  function drawStars(time, dt) {
    if (A.stars && A.stars.draw(ctx, W, H, time, dt, cam)) return;
    var a = cam.stars;
    /* fond + nébuleuse */
    var bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#04060d'); bg.addColorStop(1, '#0a1020');
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    if (cam.neb > .01) {
      ctx.globalAlpha = .8 * cam.neb * (.35 + .65 * a);
      ctx.drawImage(neb, 0, 0, W, H);
    }
    if (a < .01) return;
    var par = [.012, .03, .07], sp = [1.2, 2.4, 4.2];
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i], x = (s.x * W + time * sp[s.L]) % W, y = ((s.y * H - Sky.scrollY * par[s.L]) % H + H) % H;
      var tw = .6 + .4 * Math.sin(time * s.sp + s.ph);
      ctx.globalAlpha = clamp(s.a * tw * a, 0, 1);
      ctx.fillStyle = 'rgb(' + s.c + ')';
      if (s.r > 1.35) { ctx.beginPath(); ctx.arc(x, y, s.r, 0, TAU); ctx.fill(); } else ctx.fillRect(x, y, s.r, s.r);
    }
    /* étoile filante rare */
    if (!A.reduced) {
      nextShoot -= dt;
      if (nextShoot < 0 && !shoot && a > .5) { shoot = { x: Math.random() * W * .8, y: Math.random() * H * .4, t: 0, v: 700 + Math.random() * 400 }; nextShoot = 9 + Math.random() * 9; }
      if (shoot) {
        shoot.t += dt; var L = 140, px = shoot.x + shoot.t * shoot.v * .8, py = shoot.y + shoot.t * shoot.v * .45;
        var g = ctx.createLinearGradient(px, py, px - L * .8, py - L * .45);
        g.addColorStop(0, 'rgba(255,245,225,' + (.8 * a) + ')'); g.addColorStop(1, 'rgba(255,245,225,0)');
        ctx.globalAlpha = 1; ctx.strokeStyle = g; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - L * .8, py - L * .45); ctx.stroke();
        if (shoot.t > 1.1) shoot = null;
      }
    }
    ctx.globalAlpha = 1;
  }

  /* ------------------------- Terre (cache bitmap) ------------------------ */
  var slow = 0, DPRcap = A.lowEnd ? 1.5 : 2, ecv, ectx, lastKey = '', lastMoveT = 0, lastCam = '', movingPrev = false, lastDraw = 0, lastScroll = -1;
  function drawEarthCache() {
    var e = ectx, path = d3.geoPath(proj, e), r = proj.scale(), cx = W * cam.tx, cy = H * cam.ty, m = cam.morph;
    e.setTransform(SX, 0, 0, SY, 0, 0); e.clearRect(0, 0, W, H); e.globalCompositeOperation = 'source-over'; e.globalAlpha = 1;
    var globeAmt = 1 - A.smooth(m * 1.6);
    /* halo atmosphérique */
    if (globeAmt > .01 && r < 6e4) {
      var gr = r * 1.22 + 4;
      var g = e.createRadialGradient(cx, cy, r * .96, cx, cy, gr);
      g.addColorStop(0, 'rgba(90,170,255,' + (.38 * globeAmt) + ')'); g.addColorStop(.35, 'rgba(60,130,230,' + (.14 * globeAmt) + ')'); g.addColorStop(1, 'rgba(40,90,200,0)');
      e.fillStyle = g; e.beginPath(); e.arc(cx, cy, gr, 0, TAU); e.fill();
    }
    /* océan */
    var og;
    var mn = clamp(cam.mnt, 0, 1), pdVs = territoryView && territoryView.pd && !Sky.dbg.keepLand ? A.smooth(clamp((viewS - .35) / .5, 0, 1)) : 0;
    function mix(a, b) { var A1 = a.match(/\d+/g).map(Number), B1 = b.match(/\d+/g).map(Number); return 'rgb(' + A1.map(function (v, i) { return Math.round(v + (B1[i] - v) * mn); }).join(',') + ')'; }
    if (globeAmt > .5) { og = e.createRadialGradient(cx - r * .3, cy - r * .35, r * .05, cx, cy, r * 1.05); og.addColorStop(0, mix('rgb(21,64,122)', 'rgb(36,70,110)')); og.addColorStop(.55, mix('rgb(10,33,80)', 'rgb(35,68,107)')); og.addColorStop(1, mix('rgb(4,13,38)', 'rgb(34,66,105)')); }
    else { og = e.createLinearGradient(0, cy - r * 1.6, 0, cy + r * 1.6); og.addColorStop(0, '#0a2250'); og.addColorStop(1, '#051431'); }
    e.fillStyle = og; e.beginPath(); path(sphere); e.fill();
    /* graticule */
    if (r > 30) { e.strokeStyle = 'rgba(130,180,255,' + (.06 + .03 * m) + ')'; e.lineWidth = .5; e.beginPath(); path(grat); e.stroke(); }
    var pr = cam.pro;
    if (pr > .01) {
      e.fillStyle = 'rgba(1,12,22,' + (.62 * pr) + ')'; e.beginPath(); path(sphere); e.fill();
      e.strokeStyle = 'rgba(80,230,225,' + (.36 * pr) + ')'; e.lineWidth = .6; e.beginPath(); path(gratD); e.stroke();
    }
    /* terres */
    var land = landFor(r);
    e.beginPath(); path(land);
    e.fillStyle = pr > .01 ? 'rgba(' + Math.round(33 - 21 * pr) + ',' + Math.round(65 + 15 * pr) + ',' + Math.round(112 - 20 * pr) + ',' + (1 - .55 * pr) + ')' : 'rgb(33,65,112)'; e.fill();
    if (mn > .01) {
      /* rendu « relief » du globe : terres en dégradé de relief (basses terres vertes, hauteurs ocre) */
      var lg = e.createLinearGradient(cx, cy - r, cx, cy + r); lg.addColorStop(0, 'rgb(236,228,196)'); lg.addColorStop(.35, 'rgb(190,200,150)'); lg.addColorStop(.7, 'rgb(150,170,118)'); lg.addColorStop(1, 'rgb(196,178,140)');
      e.save(); e.globalAlpha = Sky.dbg.keepLand ? 1 : mn * .3; e.fillStyle = lg; e.beginPath(); path(land); e.fill(); e.restore();
      /* les terres du globe se fondent dans le bleu (on ne garde qu'une trace discrète pendant le voyage) ; sur le territoire, plus rien : seul le relief MNT reste */
      e.save(); e.globalAlpha = Sky.dbg.keepLand ? 0 : mn * (.84 + .16 * pdVs); e.fillStyle = og; e.beginPath(); path(land); e.fill(); e.restore();
    }
    e.strokeStyle = pr > .01 ? 'rgba(' + Math.round(150 - 60 * pr) + ',' + Math.round(215 + 25 * pr) + ',' + Math.round(255 - 25 * pr) + ',' + (.62 + .3 * pr) + ')' : 'rgba(150,215,255,.62)'; e.lineWidth = r > 3000 ? 1.1 : .7; if (mn > .01) { e.save(); e.globalAlpha = 1 - mn * (.8 + .2 * pdVs); e.stroke(); e.restore(); } else e.stroke();
    if (pr > .01 && globeAmt > .5) {
      /* noeuds du maillage numérique aux intersections */
      e.fillStyle = 'rgba(150,255,245,' + (.85 * pr) + ')';
      for (var la = -75; la <= 75; la += 15) for (var lo = -180; lo < 180; lo += 15) {
        if (d3.geoDistance([lo, la], [cam.lon, cam.lat]) > 1.45) continue;
        var q = proj([lo, la]); if (!q) continue;
        e.beginPath(); e.arc(q[0], q[1], 1.5, 0, TAU); e.fill();
      }
    }
    /* ombrage du limbe + reflet */
    if (globeAmt > .02 && r < 6e4) {
      e.save(); e.beginPath(); e.arc(cx, cy, r, 0, TAU); e.clip();
      var sh = e.createRadialGradient(cx - r * .32, cy - r * .36, r * .1, cx, cy, r * 1.02);
      sh.addColorStop(0, 'rgba(255,255,255,' + (.06 * globeAmt) + ')'); sh.addColorStop(.5, 'rgba(0,0,0,0)'); sh.addColorStop(.86, 'rgba(0,4,14,' + (.35 * globeAmt) + ')'); sh.addColorStop(1, 'rgba(0,3,10,' + (.78 * globeAmt) + ')');
      e.fillStyle = sh; e.fillRect(cx - r, cy - r, 2 * r, 2 * r);
      e.restore();
      e.strokeStyle = 'rgba(150,210,255,' + (.45 * globeAmt) + ')'; e.lineWidth = 1.1; e.beginPath(); e.arc(cx, cy, r, 0, TAU); e.stroke();
    }
    if (m > .5) { e.strokeStyle = 'rgba(150,200,255,' + (.18 * (m - .5) * 2) + ')'; e.lineWidth = 1; e.beginPath(); path(sphere); e.stroke(); }
  }

  /* relief MNT d'une île vu de biais : l'image (géoréférencée, 2D) est posée sur un plan incliné d'~45°, en rotation lente autour de l'axe
     vertical ; perspective réelle (maillage de triangles), tranche sombre, ombre portée, voile atmosphérique côté lointain. */
  function obImage(m) {
    var c = obCache[m.src];
    if (c) return c.ready ? c : null;
    c = obCache[m.src] = { ready: false };
    var img = new Image();
    img.onload = function () {
      var s = Math.min(1, 900 / Math.max(img.naturalWidth, img.naturalHeight)), w = Math.max(2, Math.round(img.naturalWidth * s)), h = Math.max(2, Math.round(img.naturalHeight * s));
      var a = document.createElement('canvas'); a.width = w; a.height = h; a.getContext('2d').drawImage(img, 0, 0, w, h);
      var d = document.createElement('canvas'); d.width = w; d.height = h; var dx = d.getContext('2d'); dx.drawImage(a, 0, 0);
      dx.globalCompositeOperation = 'source-atop'; dx.fillStyle = 'rgba(8,22,44,.72)'; dx.fillRect(0, 0, w, h);   /* même silhouette, assombrie : la tranche de l'île */
      c.img = a; c.dark = d; c.w = w; c.h = h; c.ready = true;
    };
    img.src = m.src;
    return null;
  }
  /* un maillage N x N de l'image, projeté sur le plan incliné ; o = { cx, cy, S, yaw, elev, ox, oy (décalage px), lift (px) } */
  function obMesh(x, tex, N, o) {
    var ce = Math.cos(o.elev), se = Math.sin(o.elev), cyw = Math.cos(o.yaw), syw = Math.sin(o.yaw), m = Math.max(tex.w, tex.h), sx = o.S * tex.w / m, sy = o.S * tex.h / m, pts = [];
    for (var j = 0; j <= N; j++) { pts.push([]); for (var i = 0; i <= N; i++) {
      var X = (i / N - .5) * sx, Y = (j / N - .5) * sy, gx = X * cyw - Y * syw, gy = X * syw + Y * cyw, D = gy * ce, f = 1 / (1 - D * .55 / o.S);
      pts[j].push([o.cx + o.ox + gx * f, o.cy + o.oy + gy * se * f - o.lift * f]);
    } }
    for (var jj = 0; jj < N; jj++) for (var ii = 0; ii < N; ii++) {
      var A0 = pts[jj][ii], B0 = pts[jj][ii + 1], C0 = pts[jj + 1][ii], D0 = pts[jj + 1][ii + 1];
      var ua = ii / N * tex.w, ub = (ii + 1) / N * tex.w, va = jj / N * tex.h, vb = (jj + 1) / N * tex.h;
      obTri(x, tex.src, A0, B0, C0, ua, va, ub, va, ua, vb); obTri(x, tex.src, B0, D0, C0, ub, va, ub, vb, ua, vb);
    }
  }
  function obTri(x, img, p0, p1, p2, u0, v0, u1, v1, u2, v2) {
    var den = (u1 - u0) * (v2 - v0) - (u2 - u0) * (v1 - v0); if (Math.abs(den) < 1e-9) return;
    var mx = (p0[0] + p1[0] + p2[0]) / 3, my = (p0[1] + p1[1] + p2[1]) / 3;
    function out(p) { var dx = p[0] - mx, dy = p[1] - my, l = Math.hypot(dx, dy) || 1; return [p[0] + dx / l * .7, p[1] + dy / l * .7]; }   /* recouvrement : aucune couture */
    var q0 = out(p0), q1 = out(p1), q2 = out(p2);
    var a = ((p1[0] - p0[0]) * (v2 - v0) - (p2[0] - p0[0]) * (v1 - v0)) / den, c = ((p2[0] - p0[0]) * (u1 - u0) - (p1[0] - p0[0]) * (u2 - u0)) / den, e = p0[0] - a * u0 - c * v0;
    var b = ((p1[1] - p0[1]) * (v2 - v0) - (p2[1] - p0[1]) * (v1 - v0)) / den, d = ((p2[1] - p0[1]) * (u1 - u0) - (p1[1] - p0[1]) * (u2 - u0)) / den, f = p0[1] - b * u0 - d * v0;
    x.save(); x.beginPath(); x.moveTo(q0[0], q0[1]); x.lineTo(q1[0], q1[1]); x.lineTo(q2[0], q2[1]); x.closePath(); x.clip();
    /* P20 : on ne dessine que le morceau de texture couvert par le triangle (+ marge), et non l'image entière : rendu identique (le découpage
       est le même), coût de remplissage divisé par ~N² — c'est ce qui rend le prédiagnostic fluide sur une petite machine */
    var mg = 3 + .25 * Math.max(Math.abs(u1 - u0), Math.abs(u2 - u0), Math.abs(v1 - v0), Math.abs(v2 - v0));
    var su = Math.max(0, Math.min(u0, u1, u2) - mg), sv = Math.max(0, Math.min(v0, v1, v2) - mg), W2 = img.width, H2 = img.height;
    var eu = Math.min(W2, Math.max(u0, u1, u2) + mg), ev = Math.min(H2, Math.max(v0, v1, v2) + mg);
    x.transform(a, b, c, d, e, f); if (eu > su && ev > sv) x.drawImage(img, su, sv, eu - su, ev - sv, su, sv, eu - su, ev - sv); x.restore();
  }
  function obIsland(idx, alpha, time, ox, oy, sc) {
    var m = mntFor(idx); if (!m || alpha < .005) return;
    var tex = obImage(m); if (!tex) return;
    var mob = A.isMobile(), S = (mob ? Math.min(W * .74, H * .36) : Math.min(W * .31, H * .6)) * sc, cx = mob ? W * .5 : W * .29, cy = mob ? H * .27 : H * .55;
    if (!obCv) { obCv = document.createElement('canvas'); obX = obCv.getContext('2d'); }
    if (obCv.width !== cv.width || obCv.height !== cv.height) { obCv.width = cv.width; obCv.height = cv.height; }
    /* P20 : on ne travaille que dans le cadre de l'île (±S autour de son centre) au lieu de tout l'écran : même image, beaucoup moins de pixels */
    var bx0 = Math.max(0, Math.floor((cx + ox - S) * SX)), by0 = Math.max(0, Math.floor((cy + oy - S) * SY)), bx1 = Math.min(obCv.width, Math.ceil((cx + ox + S) * SX)), by1 = Math.min(obCv.height, Math.ceil((cy + oy + S) * SY));
    if (bx1 <= bx0 || by1 <= by0) return;
    var x = obX; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(bx0, by0, bx1 - bx0, by1 - by0); x.setTransform(SX, 0, 0, SY, 0, 0); x.imageSmoothingEnabled = true;
    var yaw = A.reduced ? .5 : time * .1 + idx, elev = Math.PI / 4, base = { cx: cx, cy: cy, S: S, yaw: yaw, elev: elev, ox: ox, oy: oy, lift: 0 };
    tex.src = tex.img;
    /* tranche : quelques couches sombres empilées sous le dessus */
    var th = S * .022; tex.src = tex.dark;
    for (var k = 4; k >= 1; k--) obMesh(x, tex, 6, Object.assign({}, base, { lift: -th * k / 4 }));
    tex.src = tex.img; obMesh(x, tex, 14, Object.assign({}, base, { lift: th * .15 }));
    /* ombrage : côté lointain fondu dans le bleu, côté proche très légèrement assombri */
    x.globalCompositeOperation = 'source-atop';
    var top = cy - S * .5, bot = cy + S * .5, g = x.createLinearGradient(0, top, 0, bot);
    g.addColorStop(0, 'rgba(36,70,110,.5)'); g.addColorStop(.45, 'rgba(36,70,110,0)'); g.addColorStop(1, 'rgba(2,10,28,.22)');
    x.fillStyle = g; x.fillRect(bx0 / SX, by0 / SY, (bx1 - bx0) / SX, (by1 - by0) / SY); x.globalCompositeOperation = 'source-over';
    /* ombre portée sous l'île */
    ctx.save(); ctx.globalAlpha = alpha * .55; var sg = ctx.createRadialGradient(cx + ox, cy + oy + S * .06, 0, cx + ox, cy + oy + S * .06, S * .62);
    sg.addColorStop(0, 'rgba(4,12,30,.55)'); sg.addColorStop(1, 'rgba(4,12,30,0)');
    ctx.translate(cx + ox, cy + oy + S * .06); ctx.scale(1, .5); ctx.translate(-(cx + ox), -(cy + oy + S * .06)); ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(cx + ox, cy + oy + S * .06, S * .62, 0, TAU); ctx.fill(); ctx.restore();
    ctx.save(); ctx.globalAlpha = alpha; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(obCv, bx0, by0, bx1 - bx0, by1 - by0, bx0, by0, bx1 - bx0, by1 - by0); ctx.restore();
    ctx.setTransform(SX, 0, 0, SY, 0, 0);
  }
  function drawOblique(time) {
    if (ob.cur < 0 || Sky.dbg.noRelief) return;
    var now = performance.now(), fade = clamp(cam.bg, 0, 1), inA = A.reduced ? 1 : A.smooth(clamp((now - ob.in0) / 1300, 0, 1));
    if (ob.out0) { var o = A.reduced ? 1 : clamp((now - ob.out0) / 700, 0, 1); inA *= 1 - A.smooth(o); if (o >= 1 && !(territoryView && territoryView.pd)) { ob.cur = ob.prev = -1; ob.out0 = 0; return; } }
    var e = A.reduced ? 1 : A.smooth(clamp((now - ob.t0) / 1200, 0, 1)), dx = W * .045;
    if (ob.prev >= 0 && e < 1) obIsland(ob.prev, inA * (1 - e) * fade, time, -dx * e, dx * .35 * e, 1 - .06 * e);          /* l'île quittée glisse et s'estompe */
    else if (ob.prev >= 0) ob.prev = -1;
    obIsland(ob.cur, inA * (ob.prev >= 0 ? e : 1) * fade, time, ob.prev >= 0 ? dx * (1 - e) : 0, ob.prev >= 0 ? -dx * .35 * (1 - e) : 0, ob.prev >= 0 ? .94 + .06 * e : 1);   /* la nouvelle arrive */
  }

  /* ---------------------- surcouches animées (chaque frame) --------------- */
  function drawPointEarth() {
    var r = proj.scale(), cx = W * cam.tx, cy = H * cam.ty;
    if (r > 44) return;
    var fadeP = 1 - A.smooth(clamp((r - 6) / 38, 0, 1));
    var gr = Math.max(r * 4, 10) + 14 * (1 - fadeP);
    var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, gr);
    g.addColorStop(0, 'rgba(150,215,255,' + (.95 * cam.earth * fadeP) + ')'); g.addColorStop(.25, 'rgba(70,150,255,' + (.5 * cam.earth * fadeP) + ')'); g.addColorStop(1, 'rgba(40,90,220,0)');
    ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, gr, 0, TAU); ctx.fill(); ctx.globalCompositeOperation = 'source-over';
  }

  function nodeLit(i) { return i >= TER.length ? clamp(cam.hl, 0, 1) : clamp(cam.hl - i, 0, 1); }
  function drawMatrix(time) {
    if (cam.net < .01 && cam.mat < .01) return;
    var amp = (.8 + cam.mat * 5.5) * (MIN / 900), pr = [], netFade = cam.mat > .01 ? 1 : A.smooth(clamp(cam.net / .22, 0, 1));   /* les arcs s'effacent en fondu (jamais de coupure sèche) */
    for (var i = 0; i < nodes.length; i++) pr.push(P(nodes[i][0], nodes[i][1]));
    ctx.globalCompositeOperation = 'lighter';
    /* arêtes ondulantes */
    for (var ei = 0; ei < edges.length; ei++) {
      var e = edges[ei], loc = clamp((cam.net - e.s) / .28, 0, 1);
      if (cam.link > .5) loc = Math.min(nodeLit(e.a), nodeLit(e.b));
      if (loc <= 0) continue;
      var m = e.pts.length, up = Math.floor((m - 1) * loc), line = [], prev = null;
      for (var j = 0; j <= up; j++) {
        var q = P(e.pts[j][0], e.pts[j][1]);
        /* P1 : les extrémités sont celles des nœuds eux-mêmes (même calcul, même instant) : aucun écart possible */
        if (j === 0) q = pr[e.a]; else if (j === m - 1) q = pr[e.b];
        line.push(q);
      }
      /* tracé par segments continus */
      var xs = [], seg = [], wl = [];
      for (j = 0; j < line.length; j++) {
        var q2 = line[j], env = Math.sin(Math.PI * j / (m - 1));
        var nx = 0, ny = 0;
        if (j > 0 && j < line.length - 1) { var dx = line[j + 1][0] - line[j - 1][0], dy = line[j + 1][1] - line[j - 1][1], l = Math.hypot(dx, dy) || 1; nx = -dy / l; ny = dx / l; }
        var off = amp * env * Math.sin(j * .42 - time * 1.5 + ei * .9);
        var visible = q2[2] > .02 && (!prev || Math.abs(q2[0] - prev[0]) < W * .5);
        if (!visible) { if (seg.length > 1) xs.push(seg); seg = []; prev = q2.slice(); wl[j] = null; continue; }
        wl[j] = [q2[0] + nx * off, q2[1] + ny * off]; seg.push(wl[j]); prev = q2;
      }
      if (seg.length > 1) xs.push(seg);
      var br = .5 + .5 * Math.sin(time * 1.2 + ei * 1.3), vis = 1;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      [[5, .05], [1.3, .3 + .25 * br]].forEach(function (st) {
        ctx.strokeStyle = 'rgba(95,225,217,' + (st[1] * (.55 + .45 * cam.net) * vis * netFade) + ')'; ctx.lineWidth = st[0] * (MIN / 900 > 1 ? 1 : 1);
        ctx.beginPath(); xs.forEach(function (s) { ctx.moveTo(s[0][0], s[0][1]); for (var z = 1; z < s.length; z++) ctx.lineTo(s[z][0], s[z][1]); }); ctx.stroke();
      });
      /* particules */
      var pa = (cam.link > .5 || cam.net > .995) ? 1 : clamp((cam.net - e.s - .28) / .05, 0, 1);
      if (loc >= 1 && pa > 0) {
        for (var pi = 0; pi < 2; pi++) {
          var u = ((time * (.06 + .02 / Math.max(.3, e.len)) + ei * .37 + pi * .5) % 1), idx = u * (m - 1), i0 = Math.floor(idx), f = idx - i0;
          var a0 = wl[i0], a1 = wl[Math.min(i0 + 1, m - 1)];
          if (!a0 || !a1 || Math.abs(a0[0] - a1[0]) > W * .4) continue;
          var px = lerp(a0[0], a1[0], f), py = lerp(a0[1], a1[1], f);
          ctx.fillStyle = 'rgba(190,255,250,' + (.9 * pa) + ')'; ctx.beginPath(); ctx.arc(px, py, 1.6, 0, TAU); ctx.fill();
          ctx.fillStyle = 'rgba(95,225,217,' + (.18 * pa) + ')'; ctx.beginPath(); ctx.arc(px, py, 6, 0, TAU); ctx.fill();
        }
      }
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  function drawHub(time) {
    if (cam.hub < .01) return;
    ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
    for (var i = 0; i < hubArcs.length; i++) {
      var h = hubArcs[i], loc = clamp((cam.hub * 1.7 - i * .09) / .7, 0, 1);
      if (loc <= 0) continue;
      var m = h.pts.length, up = Math.floor((m - 1) * loc), prev = null, segs = [], seg = [], line = [];
      for (var j = 0; j <= up; j++) {
        var q = P(h.pts[j][0], h.pts[j][1]); line.push(q);
        if (q[2] < .02 || (prev && Math.abs(q[0] - prev[0]) > W * .5)) { if (seg.length > 1) segs.push(seg); seg = []; prev = q; continue; }
        /* léger arc vers le haut pour donner de la perspective */
        var lift = Math.sin(Math.PI * j / (m - 1)) * Math.min(60, h.len * 70) * (MIN / 900) * .5;
        seg.push([q[0], q[1] - lift * (1 - cam.morph * .4)]); prev = q;
      }
      if (seg.length > 1) segs.push(seg);
      [[6, .07], [1.5, .55]].forEach(function (st) {
        ctx.strokeStyle = 'rgba(242,196,109,' + (st[1] * cam.hub) + ')'; ctx.lineWidth = st[0];
        ctx.beginPath(); segs.forEach(function (s) { ctx.moveTo(s[0][0], s[0][1]); for (var z = 1; z < s.length; z++) ctx.lineTo(s[z][0], s[z][1]); }); ctx.stroke();
      });
      if (loc >= 1) {
        for (var k = 0; k < 3; k++) {
          var u = (time * .13 + k / 3 + i * .17) % 1, idx = u * (m - 1), i0 = Math.floor(idx), f = idx - i0;
          var s0 = line[i0], s1 = line[Math.min(i0 + 1, m - 1)];
          if (!s0 || !s1 || s0[2] < .02 || s1[2] < .02 || Math.abs(s0[0] - s1[0]) > W * .4) continue;
          var lf = Math.sin(Math.PI * (i0 + f) / (m - 1)) * Math.min(60, h.len * 70) * (MIN / 900) * .5 * (1 - cam.morph * .4);
          var x = lerp(s0[0], s1[0], f), y = lerp(s0[1], s1[1], f) - lf;
          ctx.fillStyle = 'rgba(255,240,200,.95)'; ctx.beginPath(); ctx.arc(x, y, 1.8, 0, TAU); ctx.fill();
          ctx.fillStyle = 'rgba(242,196,109,.2)'; ctx.beginPath(); ctx.arc(x, y, 7, 0, TAU); ctx.fill();
        }
      }
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  function drawParis(time) {
    if (cam.paris < .01 && cam.hub < .01) return;
    var q = P(PARIS.lon, PARIS.lat); if (q[2] < .3) return;
    var b = Math.max(cam.paris, cam.hub), x = q[0], y = q[1];
    ctx.globalCompositeOperation = 'lighter';
    var ph = (time * .5) % 1;
    for (var k = 0; k < 3; k++) {
      var p = (ph + k / 3) % 1;
      ctx.strokeStyle = 'rgba(242,196,109,' + ((1 - p) * .55 * b) + ')'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x, y, 6 + p * 46 * (MIN / 900 > 1 ? 1.2 : 1), 0, TAU); ctx.stroke();
    }
    var g = ctx.createRadialGradient(x, y, 0, x, y, 34); g.addColorStop(0, 'rgba(255,236,190,' + (.9 * b) + ')'); g.addColorStop(1, 'rgba(242,196,109,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 34, 0, TAU); ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = 'rgba(255,248,230,' + b + ')'; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4); ctx.fillRect(-3.2, -3.2, 6.4, 6.4); ctx.restore();
    if (cam.hub > .1 && cam.k < 2) {
      ctx.font = '600 11px Inter, system-ui, sans-serif'; ctx.fillStyle = 'rgba(243,239,230,' + (.9 * cam.hub) + ')'; ctx.textAlign = 'center';
      if (ctx.letterSpacing !== undefined) ctx.letterSpacing = '1.6px';
      ctx.fillText('PARIS', x, y - 16); if (ctx.letterSpacing !== undefined) ctx.letterSpacing = '0px';
    }
  }

  var labelBoxes = [];
  function drawTerritories(time) {
    var pos = Sky.terrPos; pos.length = N;
    var nFocus = focusAmt;
    var lblA = cam.lbl * (1 - nFocus * .95);
    ctx.textBaseline = 'middle';
    labelBoxes.length = 0;
    var order = [];
    for (var i = 0; i < N; i++) {
      var t = TER[i], q = P(t.coords.lon, t.coords.lat), b = clamp(cam.hl - i, 0, 1);
      pos[i] = { x: q[0], y: q[1], v: q[2], b: b };
      if (b <= 0 || q[2] < .02) continue;   /* même seuil de visibilité que les arcs */
      order.push(i);
    }
    ctx.globalCompositeOperation = 'lighter';
    var sc = clamp(MIN / 900, .75, 1.4) * (.45 + .55 * A.smooth(clamp((proj.scale() - 30) / 150, 0, 1)));   /* les points rétrécissent avec la Terre */
    order.forEach(function (i) {
      var p = pos[i], b = p.b * p.v, pulse = .5 + .5 * Math.sin(time * 2.1 + i * 1.3), isF = i === focusIdx, isH = i === hoverIdx;
      var dimF = focusIdx >= 0 && !isF ? 1 - .45 * nFocus : 1;
      var hv = hoverAmt[i] = (hoverAmt[i] || 0) + ((isH ? 1 : 0) - (hoverAmt[i] || 0)) * (1 - Math.exp(-dtDraw * 2.6));
      var R = (20 + 12 * pulse + 3 * hv) * sc * (focusIdx >= 0 && !isF ? .8 : 1);
      var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, R);
      g.addColorStop(0, 'rgba(255,225,150,' + (Math.min(1, .85 + .12 * hv) * b * dimF) + ')'); g.addColorStop(.35, 'rgba(242,196,109,' + ((.32 + .22 * hv) * b * dimF) + ')'); g.addColorStop(1, 'rgba(242,196,109,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, R, 0, TAU); ctx.fill();
      var ph = (time * .6 + i * .21) % 1;
      ctx.strokeStyle = 'rgba(242,196,109,' + ((1 - ph) * .6 * b * dimF) + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(p.x, p.y, (4 + ph * 18) * sc, 0, TAU); ctx.stroke();
      ctx.fillStyle = 'rgba(255,244,214,' + (b * dimF) + ')'; ctx.beginPath(); ctx.arc(p.x, p.y, 2.4 * sc, 0, TAU); ctx.fill();
    });
    /* onde douce au clic */
    ripples = ripples.filter(function (r) { return performance.now() - r.t0 < 1500; });
    ripples.forEach(function (r) {
      var p = pos[r.i]; if (!p) return; var u = (performance.now() - r.t0) / 1500, e = 1 - Math.pow(1 - u, 2);
      ctx.strokeStyle = 'rgba(255,232,170,' + (.55 * (1 - u)) + ')'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(p.x, p.y, (6 + e * 70) * sc, 0, TAU); ctx.stroke();
      ctx.strokeStyle = 'rgba(160,235,235,' + (.35 * (1 - u)) + ')'; ctx.beginPath(); ctx.arc(p.x, p.y, (4 + e * 46) * sc, 0, TAU); ctx.stroke();
    });
    /* cercle de repère du territoire ciblé */
    if (focusIdx >= 0 && nFocus > .01 && pos[focusIdx]) {
      var p = pos[focusIdx], rr = (30 + 3 * Math.sin(time * 2)) * sc;
      ctx.strokeStyle = 'rgba(242,196,109,' + (.85 * nFocus) + ')'; ctx.lineWidth = 1.3; ctx.setLineDash([4, 6]); ctx.lineDashOffset = -time * 10;
      ctx.beginPath(); ctx.arc(p.x, p.y, rr, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = 'rgba(95,225,217,' + (.5 * nFocus) + ')'; ctx.beginPath(); ctx.arc(p.x, p.y, rr + 10, 0, TAU); ctx.stroke();
    }
    ctx.globalCompositeOperation = 'source-over';
    /* étiquettes (anti-chevauchement simple, lignes de rappel) */
    if (lblA > .02) {
      var items = order.map(function (i) { return { i: i, x: pos[i].x, y: pos[i].y, b: pos[i].b * pos[i].v }; }).sort(function (a, b) { return a.y - b.y; });
      var fs = clamp(11 * sc, 10, 13);
      ctx.font = '600 ' + fs + 'px Inter, system-ui, sans-serif';
      if (ctx.letterSpacing !== undefined) ctx.letterSpacing = '1.3px';
      var placed = [], flat = cam.morph > .5;
      items.forEach(function (it) {
        var name = TER[it.i].nom.toUpperCase(), w = ctx.measureText(name).width;
        var left = it.x > W * .72 && flat; var dx = (left ? -1 : 1) * (14 * sc), lx = it.x + dx, ly = it.y - 2;
        var bx0 = left ? lx - w : lx, bx1 = left ? lx : lx + w;
        var moved = true, guard = 0;
        while (moved && guard++ < 12) { moved = false; for (var k = 0; k < placed.length; k++) { var o = placed[k]; if (bx1 > o.x0 - 4 && bx0 < o.x1 + 4 && Math.abs(ly - o.y) < fs + 3) { ly = o.y + fs + 4; moved = true; } } }
        placed.push({ x0: bx0, x1: bx1, y: ly });
        var al = it.b * lblA * (it.i === hoverIdx ? 1 : .88);
        ctx.strokeStyle = 'rgba(242,196,109,' + (.4 * al) + ')'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(it.x + (left ? -4 : 4), it.y); ctx.lineTo(lx - (left ? -2 : 2), ly); ctx.stroke();
        ctx.fillStyle = 'rgba(243,239,230,' + al + ')'; ctx.textAlign = left ? 'right' : 'left'; ctx.fillText(name, lx + (left ? -3 : 3), ly);
      });
      if (ctx.letterSpacing !== undefined) ctx.letterSpacing = '0px';
    }
    /* grande étiquette du territoire ciblé */
    if (!interactive && focusIdx >= 0 && nFocus > .02 && pos[focusIdx]) {
      var p2 = pos[focusIdx], t2 = TER[focusIdx], fs2 = clamp(MIN / 900 * 26, 20, 32);
      var offx = A.isMobile() ? 0 : 46 * sc, offy = A.isMobile() ? 60 : 0;
      ctx.textAlign = A.isMobile() ? 'center' : 'left'; ctx.globalAlpha = nFocus;
      ctx.font = '300 ' + fs2 + 'px Inter, system-ui, sans-serif';
      var lw = Math.max(ctx.measureText(t2.nom).width, 230);
      if (!A.isMobile() && p2.x + offx + lw > W * .56) { offx = -offx; ctx.textAlign = 'right'; }
      ctx.font = '300 ' + fs2 + 'px Inter, system-ui, sans-serif'; ctx.fillStyle = '#f3efe6';
      ctx.fillText(t2.nom, p2.x + offx, p2.y + offy - 6);
      ctx.font = '500 10.5px Inter, system-ui, sans-serif'; if (ctx.letterSpacing !== undefined) ctx.letterSpacing = '1.6px'; ctx.fillStyle = 'rgba(242,196,109,.95)';
      ctx.fillText(String(t2.bassin || '').toUpperCase(), p2.x + offx, p2.y + offy + 16);
      if (ctx.letterSpacing !== undefined) ctx.letterSpacing = '0px'; ctx.globalAlpha = 1;
    }
    /* infobulle de survol (nom) */
    if (hoverIdx >= 0 && hoverIdx !== focusIdx && pos[hoverIdx] && interactive) { /* géré par le DOM (#tip) */ }
  }

  /* ------------------------------- boucle -------------------------------- */
  function wrapDiff(a, b) { var d = (b - a) % 360; if (d > 180) d -= 360; if (d < -180) d += 360; return d; }
  var last = 0, tAcc = 0, frameCount = 0;
  Sky.stats = { ms: 0, cache: 0 };
  Sky.debugNet = function () { return { nodes: nodes, edges: edges, hub: hubArcs }; };

  function step(dt) {
    if (mode === 'travel' && travel) {
      var u = clamp((performance.now() - travel.t0) / travel.dur, 0, 1), e = A.easeIO(u);
      var f = travel.from, to = travel.to;
      var c = travel.interp(e);
      cam.lon = c[0]; cam.lat = c[1];
      var lk = lerp(Math.log(f.k), Math.log(to.k), e) - Math.sin(Math.PI * u) * travel.dip;
      cam.k = Math.exp(lk);
      KEYS.forEach(function (k) { if (k !== 'lon' && k !== 'lat' && k !== 'k') cam[k] = lerp(f[k], to[k], e); });
      if (u >= 1) { mode = travel.after || 'hold'; var cb = travel.done; travel = null; if (cb) cb(); }
      return;
    }
    spinRamp += (1 - spinRamp) * (1 - Math.exp(-dt * 2.6));
    if (mode === 'hold') { if (cam.spin > .01 && !A.reduced) { cam.lon += dt * SPIN_RATE * cam.spin * spinK() * spinRamp; if (cam.lon > 180) cam.lon -= 360; } return; }
    var t2 = exploreTarget();
    if (springOn && !A.reduced && !(freeView && freeView.held)) { springStep(t2, dt); return; }
    var rate = A.reduced ? 20 : (rotationEnabled && freeView && !territoryView ? 12 : 5.5);
    var a = 1 - Math.exp(-dt * rate), spin = A.reduced || t2 !== target ? 0 : cam.spin;
    for (var i = 0; i < KEYS.length; i++) {
      var k = KEYS[i];
      if (k === 'lon') {
        /* quand la dérive s'éteint, la Terre revient vers sa longitude cible en douceur (taux bas, jamais de bascule) */
        var la = cam.spin > .02 && t2 === target ? 1 - Math.exp(-dt * 1.3) : a;
        cam.lon += wrapDiff(cam.lon, t2.lon) * la * (1 - clamp(spin, 0, 1)) + dt * SPIN_RATE * spin * spinK() * spinRamp;
        if (cam.lon > 180) cam.lon -= 360; if (cam.lon < -180) cam.lon += 360;
      }
      else if (k === 'k') cam.k = Math.exp(Math.log(cam.k) + (Math.log(t2.k) - Math.log(cam.k)) * a);
      else cam[k] += (t2[k] - cam[k]) * a;
    }
  }
  /* ressort amorti critique (une boucle, une cible) : position, latitude, zoom (log) et cadrage ; le reste suit en exponentielle.
     Le survol dure ~2 s ; seul le clic accélère. */
  function springStep(t2, dt) {
    var w = territoryView ? (territoryView.soft ? 2.6 : 4.4) : 2.2, a = 1 - Math.exp(-dt * 3), still = true;
    /* la cible est d'abord filtrée (accélération progressive : pas de démarrage sec), puis suivie par le ressort */
    var pa = 1 - Math.exp(-dt * (territoryView && !territoryView.soft ? 4.5 : 2.8));
    if (!pf) pf = { lon: cam.lon, lat: cam.lat, k: Math.log(cam.k), tx: cam.tx, ty: cam.ty };
    pf.lon += wrapDiff(pf.lon, t2.lon) * pa; pf.lat += (t2.lat - pf.lat) * pa; pf.k += (Math.log(t2.k) - pf.k) * pa; pf.tx += (t2.tx - pf.tx) * pa; pf.ty += (t2.ty - pf.ty) * pa;
    t2 = { lon: pf.lon, lat: pf.lat, k: Math.exp(pf.k), tx: pf.tx, ty: pf.ty, spin: t2.spin, _t: t2 };
    var free = t2._t === target && target.spin > .05;
    function go(key, err) {
      vel[key] += (w * w * err - 2 * w * vel[key]) * dt;
      if (Math.abs(err) > 2e-4 || Math.abs(vel[key]) > 2e-4) still = false;
      return vel[key] * dt;
    }
    if (free) { vel.lon *= Math.exp(-dt * 3); cam.lon += (vel.lon + SPIN_RATE * cam.spin * spinK() * spinRamp) * dt; }
    else cam.lon += go('lon', wrapDiff(cam.lon, t2.lon));
    if (cam.lon > 180) cam.lon -= 360; if (cam.lon < -180) cam.lon += 360;
    cam.lat += go('lat', t2.lat - cam.lat);
    cam.k = Math.exp(Math.log(cam.k) + go('k', Math.log(t2.k) - Math.log(cam.k)));
    cam.tx += go('tx', t2.tx - cam.tx); cam.ty += go('ty', t2.ty - cam.ty);
    for (var i = 0; i < KEYS.length; i++) { var k = KEYS[i]; if (k !== 'lon' && k !== 'lat' && k !== 'k' && k !== 'tx' && k !== 'ty') cam[k] += (t2._t[k] - cam[k]) * a; }
    if (still && !territoryView && !freeView && (free || Math.abs(wrapDiff(pf.lon, t2._t.lon)) < .01) && Math.abs(pf.lat - t2._t.lat) < .01 && Math.abs(pf.k - Math.log(t2._t.k)) < 1e-3 && Math.abs(pf.tx - t2._t.tx) < 1e-3 && Math.abs(pf.ty - t2._t.ty) < 1e-3) { springOn = false; pf = null; }
  }

  function render(now) {
    requestAnimationFrame(render);
    var t0 = performance.now();
    var dt = Math.min(.05, (now - last) / 1000 || .016);
    /* image fixe : 30 i/s suffisent (scintillement, particules) ; plein débit dès que quelque chose bouge */
    var active = springOn || Sky.fast || cam.spin > .05 || mode === 'travel' || Math.abs(Sky.scrollY - lastScroll) > .4 || movingPrev || Math.abs(cam.lon - target.lon) > .02 || Math.abs(Math.log(cam.k / target.k)) > .002 || Math.abs(cam.morph - target.morph) > .002 || focusAmt > 0 && focusAmt < .99 || Math.abs(cam.hl - target.hl) > .01 || Math.abs(cam.net - target.net) > .005 || Math.abs(cam.hub - target.hub) > .005;
    if (!active && now - lastDraw < 30) return;
    /* P20 : sous une fenêtre ouverte (globe flouté à l'arrière-plan), la seule rotation lente du globe est rendue à 30 i/s ;
       pendant un voyage de caméra ou un défilement, plein débit. P21 : idem sur machine lente (image > 12 ms) : 30 i/s réguliers plutôt que saccadés */
    if (active && now - lastDraw < 30 && mode !== 'travel' && !springOn && !Sky.fast && (document.body.classList.contains('dp-open') || Sky.stats.ms > 12) && Math.abs(Sky.scrollY - lastScroll) <= .4) return;
    if (active && dt > .0 && !A.reduced) { slow = slow * .96 + ((now - lastDraw) > 34 ? 1 : 0) * .04; if (slow > .55 && DPRcap > 1) { DPRcap = DPRcap > 1.5 ? 1.5 : 1; slow = 0; resize(); } }   /* P20 : palier 2 -> 1,5 -> 1 (au lieu de 2 -> 1) */
    lastDraw = now; lastScroll = Sky.scrollY;
    last = now; tAcc += dt; dtDraw = dt;
    step(dt);
    focusAmt += ((focusIdx >= 0 ? (mode === 'travel' ? .55 : 1) : 0) - focusAmt) * (1 - Math.exp(-dt * 4));
    ctx.setTransform(SX, 0, 0, SY, 0, 0);
    drawStars(tAcc, dt);
    if (cam.bg > .005) {
      var bgG = ctx.createLinearGradient(0, 0, 0, H); bgG.addColorStop(0, '#1d3a5f'); bgG.addColorStop(1, '#2a4f7a');
      ctx.globalAlpha = clamp(cam.bg, 0, 1); ctx.fillStyle = bgG; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
    }
    if (cam.earth > .01) {
      var a = clamp(cam.morph, 0, 1);
      prec = movingPrev ? 2.2 : .9; setupProj(cam, a);
      var key = [cam.lon.toFixed(3), cam.lat.toFixed(3), (cam.k * 1e4 | 0), a.toFixed(4), cam.pro.toFixed(3), cam.mnt.toFixed(3), (territoryView && territoryView.pd ? viewS : 0).toFixed(2), (Sky.dbg.keepLand ? 1 : 0), cam.tx.toFixed(4), cam.ty.toFixed(4), W, H].join();
      var moving = key !== lastCam; lastCam = key; movingPrev = moving || (now - lastMoveT < 200);
      if (moving) lastMoveT = now;
      var full = key;
      if (full !== lastKey) { var tc = performance.now(); drawEarthCache(); lastKey = full; Sky.stats.cache = Sky.stats.cache * .9 + (performance.now() - tc) * .1; }
      ctx.globalAlpha = clamp(cam.earth, 0, 1); ctx.drawImage(ecv, 0, 0, W, H); ctx.globalAlpha = 1;
      var ea = cam.earth; ctx.save(); ctx.globalAlpha = ea; 
      drawPointEarth(); drawMatrix(tAcc); drawHub(tAcc); drawTerritories(tAcc); drawParis(tAcc);
      ctx.restore();
    }
    drawOblique(tAcc);
    Sky.stats.ms = Sky.stats.ms * .95 + (performance.now() - t0) * .05;
  }

  /* ------------------------------- voyages ------------------------------- */
  function snapshot() { var o = {}; KEYS.forEach(function (k) { o[k] = cam[k]; }); return o; }
  function startTravel(to, opts) {
    opts = opts || {};
    to = Object.assign({}, DEF, to);
    var from = snapshot();
    if (A.reduced || opts.instant) {
      KEYS.forEach(function (k) { cam[k] = to[k]; });
      mode = opts.after || 'hold'; travel = null; if (opts.done) setTimeout(opts.done, 0); return;
    }
    var it = d3.geoInterpolate([from.lon, from.lat], [to.lon, to.lat]);
    var dist = d3.geoDistance([from.lon, from.lat], [to.lon, to.lat]);
    var k0 = from.k, k1 = to.k, lm = (Math.log(k0) + Math.log(k1)) / 2;
    var kd = Math.max(.5, Math.min(k0, k1) / (1 + 30 * dist * dist));
    var dip = Math.max(0, lm - Math.log(kd)); if (dist < .02) dip = 0;
    travel = { from: from, to: to, t0: performance.now(), dur: (opts.dur || (1500 + Math.min(900, dist * 700))), interp: function (e) { var p = it(e); return [p[0], p[1]]; }, dip: dip, after: opts.after || 'hold', done: opts.done };
    mode = 'travel';
  }
  Sky.release = function (to, dur) {
    focusIdx = -1;
    if (to) Sky.setTarget(to);
    startTravel(Object.assign({}, target), { after: 'scroll', dur: dur || 1700 });
  };
  /* voyage libre vers un état ; reste en 'hold' (le défilement ne pilote plus la caméra) */
  Sky.goto = function (to, opts) { opts = opts || {}; focusIdx = -1; startTravel(Object.assign({}, DEF, to), { after: 'hold', dur: opts.dur || 2200, done: opts.done, instant: opts.instant }); };

  /* ------------------------------- init ---------------------------------- */
  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, DPRcap);
    W = window.innerWidth; H = window.innerHeight; MIN = Math.min(W, H);
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); cv.style.width = W + 'px'; cv.style.height = H + 'px';
    /* échelle exacte attribut/CSS (zoom navigateur, DPR fractionnaire Retina/Safari) : même transformation pour arcs, nœuds et cache */
    SX = cv.width / W; SY = cv.height / H;
    ecv.width = cv.width; ecv.height = cv.height; lastKey = '';
    seedStars();
  }
  Sky.resize = resize;

  Sky.init = function () {
    cv = document.getElementById('sky'); ctx = cv.getContext('2d', { alpha: false });
    ecv = document.createElement('canvas'); ectx = ecv.getContext('2d');
    TER = window.TERRITOIRES || []; N = TER.length; PARIS = window.PARIS || { nom: 'Paris', lat: 48.84, lon: 2.38 };
    landClean = cleanLand(topojson.feature(window.LAND_50M, window.LAND_50M.objects.land)); snapTerritories(landClean);
    landLOD = [.01, .025, .06, .15].map(function (tol) { return { tol: tol, g: simplifyLand(landClean, tol) }; });
    grat = d3.geoGraticule10(); gratD = d3.geoGraticule().step([7.5, 7.5]).precision(3)();
    buildNetwork(); resize();
    /* fin de glisser : la vue libre est relâchée tout de suite (la dérive reprend, amortie) */
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (ev) { cv.addEventListener(ev, function () { if (freeView) { freeView.held = false; if (target.spin > .05) springOn = true; } }); });
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { resize(); if (Sky.onResize) Sky.onResize(); }, 120); });
    Object.assign(cam, DEF); Object.assign(target, DEF);
    requestAnimationFrame(render);
  };
  Sky.snapCam = function (s) {
    mode = 'scroll'; travel = null; freeView = null; territoryView = null;
    KEYS.forEach(function (k) { cam[k] = s[k] != null ? s[k] : DEF[k]; });
    Sky.setTarget(s);
  };
  Sky.hit = function (x, y) {
    if (!interactive || cam.earth < .38 || cam.morph > .01) return -1;
    var best = -1, bd = 1e9, pos = Sky.terrPos, r = A.isMobile() ? 26 : 20;
    for (var i = 0; i < pos.length; i++) { var p = pos[i]; if (!p || p.b < .5 || p.v < .5 || p.x < 0 || p.x > W || p.y < 0 || p.y > H) continue; var d = Math.hypot(p.x - x, p.y - y); if (d < r && d < bd) { bd = d; best = i; } }
    return best;
  };
})();
