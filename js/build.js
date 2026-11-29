/* build.js — construit le DOM : séquence d'ouverture (intro), tableau de bord, conclusion, pied de page. */
(function () {
  var A = window.A, esc = A.esc, t = A.t;
  var UNIT = 78;
  A.INTRO_VH = 4000;

  function words(txt) {
    return String(txt || '').split(/\s+/).filter(Boolean).map(function (w, i) { return '<span class="w" style="--k:' + i + '"><span>' + esc(w) + '</span></span>'; }).join(' ');
  }
  A.words = words;
  /* lettres une à une (titre poétique) */
  function letters(txt) {
    var n = String(txt || '').replace(/\s+/g, '').length, k = 0;
    return String(txt || '').trim().split(/\s+/).map(function (w) {
      return '<span class="lw">' + w.split('').map(function (c) { return '<span class="lt" style="--k:' + (k++) + ';--n:' + n + '">' + esc(c) + '</span>'; }).join('') + '</span>';
    }).join(' ');
  }
  function W(s, e, first, last, f) {
    f = f == null ? .22 : f; var L = e - s, a = s, b = s + L * f, c = e - L * f, d = e;
    if (first) { a = -1; b = -.5; }
    if (last) { c = 9; d = 10; }
    return [a, b, c, d].map(function (n) { return n.toFixed(4); }).join(' ');
  }
  function sc(w, inner, cls, extra) { return '<div class="sc ' + (cls || '') + '" data-w="' + w + '" ' + (extra || '') + '>' + inner + '</div>'; }
  A.sc = sc;
  function chap(id) { return (window.SITE.chapitres || []).filter(function (c) { return c.id === id; })[0] || {}; }
  A.chap = chap;

  /* ----------------------- séquence d'ouverture ------------------------ */
  function intro() {
    var as = chap('art-societe'), pro = chap('prologue');
    var title = 'Les arts et les sociétés d’Outre-mer', quote = 'Loin des lieux, loin du chœur ? L’archipel planétaire des outre-mer compose un paysage paradoxal. Insulaire et exigu, ses volcans et ses lagons constituent des paysages de démesure. Flottant dans les eaux comme dans l’histoire, il est lointain toujours, mais partout tout le temps. Ses mosaïques culturelles sont les berceaux de créations singulières, empreintes de récits universels et d’histoires intimes, diverses parfois, communes souvent. Outre-mer, témoins et acteurs de l’effroi et de la beauté,\nquels sont vos arts, qu’est notre société ?', author = 'L. Pacoud', offer = 'Une offre…';
    var all = window.OEUVRES || [], oe = all.filter(function (o) { return o.sequence !== false; }), n = oe.length;
    var T = A.INTRO_TL = { once: [-1, -.5, .052, .074], offer: [.004, .033], title: [.075, .098, .162, .185], q0: .155, w0: .228, D: .125, arrive: .78, outT: [.775, .795, .835, .855], enter: [.985, .993] };
    T.stride = Math.min(.066, (.55 - T.w0) / Math.max(1, n - 1));
    var h = '';
    h += sc(T.once.join(' '), '<h1 class="once" id="i-once" aria-label="Il était une fois… ' + esc(offer) +
      '"><span class="once-line" aria-hidden="true">' + letters('Il était une fois…') + '</span><span class="once-offer" aria-hidden="true">' +
      letters(offer) + '</span></h1>', 'center once-sc');
    h += sc(T.title.map(function (x) { return x.toFixed(4); }).join(' '), '<div class="beat-title"><h2 class="big-title poe" aria-label="' +
      esc(title) + '"><span aria-hidden="true">' + letters(title) + '</span></h2><p class="sub-q">' + esc(quote).replace(/\n/g, '<br>') + '</p><p class="by">' + esc(author) + '</p></div>', 'beat');
    var planes = '', allq = A.sp(as, 'citations') || [], camus = allq.filter(function (c) { return /Camus/.test(c.auteur || ''); })[0];
    if (camus) planes += A.quotePlane(camus);
    oe.forEach(function (o) { planes += A.workPlane(o, all.indexOf(o)); });
    h += '<div class="i-works" aria-label="Œuvres qui font société">' + planes + '</div>';
    h += A.sats.html();
    h += '<div class="scroll-hint" aria-hidden="true"><span>' + esc(t('defilez')) + '</span><i></i></div>';
    return '<section class="chap stage-chap" id="ch-intro" data-id="intro"><h2 class="sr">' + esc(pro.titre || 'Ouverture') + '</h2><div class="stage-track intro" style="height:' + (A.INTRO_VH + 100) + 'vh"><div class="stage-sticky">' + h + '</div></div></section>';
  }

  /* ------------------------- conclusion (épilogue) ------------------------ */
  function epilogue(c) {
    var lines = A.sp(c, 'lignes') || [], cit = A.sp(c, 'citation'), ct = A.sp(c, 'contact') || {};
    var total = 11, h = '';   /* P19 : planète qui s'éloigne plus lentement */
    /* P17-V6 : la Terre s'éloigne lentement ; la photo de Glissant (à gauche de la planète, placée par story.js) précède la citation et s'estompe
       quand la planète s'en va ; puis le nom de l'auteur de l'offre, puis « Pour échanger » + adresse, et la mention de confidentialité (bas droite). Rien après. */
    /* P18-V2 : planète seule ; puis photo + citation ensemble (fixes, fondu lent) ; puis nom (fondu long), contact, mention */
    h += sc('.36 .56 .66 .75', '<div class="epi-glis"><figure class="epi-photo"><img src="assets/img/glissant.webp" alt="Édouard Glissant" width="413" height="415" decoding="async"></figure><div class="epi-maxim"><p class="pl">' + A.inline(lines.join(' ')).replace(/, /, ',<br>') + '</p>' + (cit ? '<p class="epi-by">' + esc(cit.auteur || '') + '</p>' : '') + '</div></div>', 'center epi-glsc');
    h += sc('.76 .88 9 10', '<h3 class="epi-name"><span>' + esc(String(ct.nom || 'Laurent Pacoud').replace(/\s*[–-]\s*Thot\s*$/, '')) + '</span><img class="epi-logo" src="assets/img/thot-logo.png" alt="Thot" width="1506" height="376" decoding="async"></h3>', 'center epi-namesc');
    h += sc('.86 .92 9 10', '<div class="epi-contact"><p>' + A.inline(ct.texte || '') + '</p><div class="epi-btns">' +
      (ct.email ? '<button type="button" class="epi-mail" data-copy="' + esc(ct.email) + '" data-tip="Cliquez pour copier" aria-label="Copier l’adresse ' + esc(ct.email) + '">' + A.icon('mail') + '<span>' + esc(ct.email) + '</span></button>' : '') +
      '</div></div>', 'center epi-ctsc');
    h += sc('.89 .95 9 10', '<p class="epi-conf">Offre confidentielle<br>Soumis le 28 novembre 2026</p>', 'epi-confsc');
    return '<section class="chap stage-chap" id="ch-epilogue" data-id="epilogue"><div class="stage-track epi" data-stage="epilogue" style="height:' + (total * UNIT + 100) + 'vh"><div class="stage-sticky">' + h + '</div></div></section>';
  }

  /* ----------------- parcours : Outre-mer, mission, vision pro ----------------- */
  function PC() { return (window.SITE.dashboard || {}).parcours || {}; }
  function track(id, vh, inner, cls) {
    return '<section class="chap stage-chap" id="ch-' + id + '" data-id="' + id + '"><div class="stage-track ' + (cls || '') + '" data-stage="' + id + '" style="height:' + vh + 'vh"><div class="stage-sticky">' + inner + '</div></div></section>';
  }
  function outre() {
    var c = PC().outre || {}, ter = window.TERRITOIRES || [];
    var h = sc('.0500 .1600 .9550 .9950',
      '<div class="ou-head"><h2 class="ou-t">9 territoires, 3 océans</h2><p class="ou-sub">Les indicateurs socio-économiques</p>' + /* P17-V4 : le titre du chapitre est supprimé ; cette ligne devient le titre visuel */
      '' +
      '<ul class="ou-list" aria-label="' + esc(c.liste) + '">' + ter.map(function (x, i) {
        return '<li><button type="button" data-terr="' + i + '" aria-controls="tpanel" aria-pressed="false">' + esc(x.nom) + '</button></li>';
      }).join('') + '</ul><button class="btn ou-compare" data-compare>' + A.icon('chart') + esc(c.comparer) + '</button></div>', 'ou-sc');
    return track('outre', 470, h, 'outre');
  }
  function mission() {
    var c = PC().mission, D = window.SITE.dashboard;
    /* citation en haut à gauche (le titre vit dans le plan de droite), puis trois lunes qui sortent de derrière la planète et restent */
    var h = sc('.1500 .2300 1 1.02', '<blockquote class="mi-q"><p>' + esc(D.enjeu_contrat || '') + '</p></blockquote>', 'mi-sc');
    c.lunes.forEach(function (m, i) {
      h += sc('.2400 .2600 1 1.02', '<button type="button" tabindex="-1" class="moon m' + (i + 1) + '" data-open="' + esc(m.id) + '" data-i="' + i +
        '" aria-label="' + esc(m.kicker + ' — ' + m.titre) + '"><i class="mo-s" aria-hidden="true"></i>' +
        '<span class="mo-k">' + esc(m.kicker) + '</span><b class="mo-t">' + esc(m.titre) + '</b></button>', 'moon-sc');
    });
    return track('mission', 760, h, 'mission');
  }
  /* P17-V5 : Organisation ne s'ouvre plus d'elle-même. À la fin du mouvement de la planète, une petite bulle flottante (qui émerge des étoiles
     comme les œuvres de l'ouverture) invite à ouvrir la fenêtre (onglets d'Organisation, dans pro.js), placée hors du récit (body). */
  function organisation() {
    var h = sc('-1 -.5 9 10', '<button type="button" class="org-bub" data-org-open aria-haspopup="dialog" tabindex="-1" aria-label="Ouvrir Organisation de la mission"><i class="pt" aria-hidden="true"></i><span class="org-bub-in">Organisation de la mission</span></button>', 'org-sc') +
      sc('-1 -.5 9 10', '<div class="scroll-hint org-hint" aria-hidden="true"><span>Conclure</span><i></i></div>', 'org-hintsc');
    return track('team', 480, h, 'team');   /* P21 : 390 -> 480 vh, palier de la bulle allongé */
  }
  A.orgModal = function () {
    var c = PC().team;
    return '<div class="org-modal" id="orgwin" aria-hidden="true"><section class="team-card" role="dialog" aria-modal="true" aria-labelledby="team-title"><header><h2 id="team-title">' +
      esc(c.titre) + '</h2><button type="button" class="org-x" data-org-close aria-label="Fermer">' + A.icon('close') + '</button></header>' + A.pro.html('team') + '</section></div>';
  };

  A.build = function () {
    var S = window.SITE, M = S.meta || {};
    document.documentElement.lang = S.lang || 'fr';
    document.title = M.titre || document.title;
    A.q('#story').innerHTML = intro() + outre() + mission() + organisation() + epilogue(chap('epilogue'));
    document.body.insertAdjacentHTML('beforeend', A.orgModal());
    var P = S.pied || {};
    A.q('#foot').innerHTML = '<div class="foot-in"><div><h5>' + esc(t('credits')) + '</h5><ul>' + (P.credits || []).map(function (x) { return '<li>' + A.inline(x) + '</li>'; }).join('') + '</ul></div>' +
      ((P.sources && P.sources.length) ? '<div><h5>' + esc(t('sources')) + '</h5><ul>' + P.sources.map(function (x) { return '<li>' + A.inline(x) + '</li>'; }).join('') + '</ul></div>' : '') +
      '<div class="foot-m"><p class="conf">' + esc(P.mention || '') + '</p><p>' + esc(P.rgpd || '') + '</p><p class="ver">' + esc([M.version, M.date].filter(Boolean).join(' · ')) + '</p></div></div>';
    A.dash.build(); A.pro.bind();
  };
})();

/* P19-copy : copie de l'adresse de l'épilogue (presse-papier, repli execCommand en file://), bulle « Copié » et petit « clip » visuel */
(function () {
  function fallback(txt) {
    var ta = document.createElement('textarea'); ta.value = txt; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, txt.length); var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} ta.remove(); return ok;
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-copy]'); if (!b) return;
    e.preventDefault(); var txt = b.getAttribute('data-copy');
    function done() {
      b.setAttribute('data-tip', 'Copié'); b.classList.remove('clip'); void b.offsetWidth; b.classList.add('clip', 'copied');
      clearTimeout(b._t); b._t = setTimeout(function () { b.setAttribute('data-tip', 'Cliquez pour copier'); b.classList.remove('copied'); }, 1800);
    }
    var ok = fallback(txt);
    if (ok) return done();
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, function () {});
  });
})();

/* P21 : titre, citation et signature alignés en contre sur une même ligne, à bonne distance du sommaire de droite */
(function () {
  function al() {
    var t = document.querySelector('.beat-title .big-title.poe'); if (!t) return;
    var bt = t.closest('.beat-title'), q = bt.querySelector('.sub-q'), by = bt.querySelector('.by'), els = [t, q, by];
    var on = innerWidth >= 760;
    els.forEach(function (e) { if (e) { e.classList.toggle('p21-r', on); e.style.marginRight = ''; } });
    if (!on) return;
    var br = bt.getBoundingClientRect(), sc = br.width / (bt.offsetWidth || 1) || 1;
    var nav = document.getElementById('chapter-nav'), nl = nav && nav.offsetWidth ? nav.getBoundingClientRect().left : innerWidth * .85;
    var line = Math.min(nl - 48, innerWidth * .84), d = Math.max(0, (br.right - line) / sc);
    els.forEach(function (e) { if (e) e.style.marginRight = d.toFixed(1) + 'px'; });
  }
  var tm; function go() { clearTimeout(tm); tm = setTimeout(al, 60); }
  addEventListener('resize', go); addEventListener('load', go);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(go);
  go();
})();
