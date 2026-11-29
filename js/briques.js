/* briques.js — fenêtres éditoriales des trois briques de la mission (Diagnostic, Retex et reco, Restituer) et pop-ups de détail.
   Les contenus viennent de SITE.chapitres (contenu.fr.js) et de ANNEXES (data/annexes.js, généré par offre/build_annexes.py). */
(function () {
  var A = window.A, esc = A.esc, Pn = A.panels;

  /* ------------------------------- pop-up -------------------------------- */
  var pp = A.popup = { el: null, open: false, last: null };
  function ensure() {
    if (pp.el) return;
    var el = pp.el = document.createElement('div');
    el.id = 'popup'; el.className = 'popup'; el.hidden = true; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    el.innerHTML = '<div class="pp-card"><header class="pp-head"><h3 class="pp-t"></h3><div class="pp-act"></div><button type="button" class="pp-x" aria-label="Fermer">' + A.icon('close') + '</button></header><div class="pp-body" data-lenis-prevent></div></div>';
    document.body.appendChild(el);
    el.addEventListener('click', function (e) { if (e.target === el || e.target.closest('.pp-x')) pp.close(); });
  }
  pp.isOpen = function () { return pp.open; };
  pp.show = function (title, html, o) {
    o = o || {}; ensure();
    pp.last = document.activeElement;
    A.q('.pp-t', pp.el).textContent = title;
    A.q('.pp-act', pp.el).innerHTML = o.actions || '';
    var body = A.q('.pp-body', pp.el); body.innerHTML = html; body.scrollTop = 0;
    /* les blocs sont masqués (.rv) tant qu'on ne leur ajoute pas .in : c'est la cause des pop-ups vides */
    A.qa('.rv', body).forEach(function (x) { x.classList.add('in'); });
    A.qa('.blk', body).forEach(function (x) { if (A.activateBlock) A.activateBlock(x); });
    pp.el.classList.toggle('big', !!o.big);
    pp.el.hidden = false; void pp.el.offsetWidth; pp.el.classList.add('on'); pp.open = true;
    if (o.after) o.after(body);
    A.q('.pp-x', pp.el).focus({ preventScroll: true });
  };
  pp.close = function () {
    if (!pp.open) return;
    pp.open = false; pp.el.classList.remove('on');
    var el = pp.el; setTimeout(function () { if (!pp.open) el.hidden = true; }, 320);
    if (pp.last && pp.last.isConnected) pp.last.focus({ preventScroll: true });
  };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && pp.open) { e.stopPropagation(); pp.close(); } }, true);

  /* ------------------------------ contenus ------------------------------- */
  function bloc(id, i) { return ((A.chap(id) || {}).blocs || [])[i]; }
  function md(txt) { return A.md(txt); }
  function stripHead(m) { return String(m || '').replace(/^###[^\n]*\n+/, ''); }
  function btn(label, attr, cls) { return '<button type="button" class="ed-btn' + (cls ? ' ' + cls : '') + '" ' + attr + '>' + esc(label) + '</button>'; }
  function table(b) { return A.renderBlocks([b]); }
  /* liste simple (sans filtre ni grille) à partir d'un bloc « tableau » : le premier champ en tête, les autres suivent avec leur intitulé */
  function simpleList(b) {
    var cols = b.colonnes || [];
    return '<ul class="ed-bul ed-simple">' + (b.lignes || []).map(function (r) {
      var rest = r.slice(1).map(function (c, i) { return (r.length > 2 ? '<span class="es-k">' + esc(cols[i + 1] || '') + ' :</span> ' : '') + A.inline(c); }).join(' ');
      return '<li><b>' + A.inline(r[0]) + '</b>' + (r.length > 2 ? ' ' : ' : ') + rest + '</li>';
    }).join('') + '</ul>' + (b.note ? '<p class="ed-note">' + esc(b.note) + '</p>' : '');
  }

  /* Brique 1 : très simple, un grand bouton vers le pré-diagnostic */
  Pn.custom['brique1'] = function (def) {
    var c = A.chap('brique1'), sp = c.special || {}, m = String((c.blocs[0] || {}).md || '');
    var en = sp.entretiens || {}, rv = sp.revision || {}, rg = sp.rappels || {};
    return { title: def.titre, kicker: def.kicker, html: '<div class="ed ed-b1"><p class="ed-lead">' + esc(c.chapo || '') + '</p>' +
      '<div class="ed-p">' + md(m) + '</div>' +
      '<div class="b1-prose">' + (rg.titre ? '<h4 class="ed-h4">' + esc(rg.titre) + '</h4><p>' + esc(rg.texte) +
        (A.safeUrl(rg.url) ? ' <a class="jr-a" href="' + esc(A.safeUrl(rg.url)) + '" target="_blank" rel="noopener">' + esc(String(rg.url).replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '')) + '</a>' : '') + '</p>' : '') +
      (rv.titre ? '<h4 class="ed-h4">' + esc(rv.titre) + '</h4>' + (rv.paragraphes || []).map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') : '') +
      '<h4 class="ed-h4">' + esc(en.titre) + '</h4><p>' + esc(en.texte) + '</p>' +
      '</div>' +
      '<p class="ed-cta-row"><button type="button" class="ed-cta" data-prediag>Voir notre prédiagnostic</button></p></div>' };
  };

  /* Brique 2 : Retex et reco */
  function retexHtml() {
    return '<div class="ed pp-ed"><p>Les Retex de Metis (2021, 2022, 2023, puis Diapason Océan 2024-2025) seront parmi la matière de départ : nous gardons leurs trois temps (intentions initiales, mise en œuvre réelle, perspectives).</p></div>';
  }
  Pn.custom['brique2'] = function (def) {
    var c = A.chap('brique2'), B = c.blocs;
    var sp1 = (A.chap('brique1').special || {});
    var intro = md(B[0].md);
    var enq = '<section class="ed-card"><h3 class="ed-h">Construire le Retex</h3><h4 class="ed-h5">Mener l\'enquête</h4><div class="ed-p">' + md(stripHead(B[4].md)) + '</div>' +
      A.renderBlocks([B[5]]) + '<div class="ed-p">' + md(B[6].md) + '</div><div class="ed-btns">' +
      btn('Brouillon de grille d\'analyse', 'data-pop="grille"') + btn('Brouillon de grilles d\'entretien par type d\'acteur', 'data-pop="guides"') + '</div></section>';
    var imp = '<section class="ed-card"><h3 class="ed-h">Évaluation des impacts et recommandations</h3><div class="ed-p">' + md(stripHead(B[7].md)) + '</div>' +
      '<div class="ed-p">' + md(stripHead(B[12].md)) + '</div>' +
      '<div class="ed-btns">' + btn('Différentes approches des impacts', 'data-pop="approches"') + btn('Indicateurs', 'data-pop="indicateurs"') + '</div></section>';
    var lim = '<section class="ed-sec">' + A.renderBlocks([B[11]]) + '</section>';
    var retex = '<section class="ed-card ed-retex"><h3 class="ed-h">Le point sur les Retex passés</h3>' + retexHtml().replace('ed pp-ed', 'ed-in') + '</section>';
    /* à chaque ouverture, la fenêtre démarre en haut (l'activation des blocs ne doit pas la faire défiler) */
    return { title: def.titre, kicker: def.kicker, after: function (body) { body.scrollTop = 0; setTimeout(function () { if (body.isConnected && !body.dataset.touched) body.scrollTop = 0; }, 450); },
      html: '<div class="ed"><div class="ed-p">' + intro + '</div>' + enq + imp + lim + retex + '</div>' };
  };

  /* Brique 3 : quatre cartes horizontales à accordéon */
  Pn.custom['brique3'] = function (def) {
    var c = A.chap('brique3'), cards = c.blocs[0].items;
    var plat = cards.filter(function (x) { return /Plateforme/.test(x.titre); })[0] || {};
    function card(pop, titre) {
      return '<button type="button" class="b3-card b3-rep" data-pop="' + pop + '"><h3>' + esc(titre) + '</h3></button>';
    }
    var coupon = '<article class="b3-coupon" aria-label="Offre supplémentaire"><div class="cp-main"><h3>Plateforme web</h3>' +
      '<p class="cp-s">En complément du PowerPoint, il est proposé le développement d\'une plateforme web, fonctionnelle pendant 1 an dans le cadre de ce contrat, coconstruite avec les acteurs du projet, les artistes et les collaborateurs de Metis. Elle valorise les processus artistiques, leur donne une dimension symbolique transversale, et pourrait être conçue comme un processus participatif. Au-delà, reprise par Metis ou prolongation à convenir.</p></div>' +
      '<div class="cp-stub"><button type="button" class="cp-btn" data-matrix>Enter the Matrix</button></div></article>';
    var html = '<div class="ed ed-b3"><div class="b3-grid">' +
      card('b3rapport', 'Un rapport d\'une centaine de pages') + coupon +
      '</div><p class="b3-line">Disponibilité pour une restitution élargie à Paris et présentation de la plateforme.</p></div>';
    return { title: def.titre, kicker: def.kicker, wide: true, html: html };
  };
  function b3Popup(kind) {
    var c = A.chap('brique3'), cards = c.blocs[0].items, plat = cards.filter(function (x) { return /Plateforme/.test(x.titre); })[0] || {};
    if (kind === 'b3rapport') return pp.show('Un rapport d\'une centaine de pages', '<div class="ed pp-ed"><p>' + esc(cards[0].texte) + '</p><p><b>' + esc(cards[1].titre) + '.</b> ' + esc(cards[1].texte) + '</p>' +
      '<p><b>Langues.</b> ' + esc(cards[4].texte) + '</p></div>');
    return pp.show('Disponibilité pour une restitution élargie à Paris et présentation de la plateforme', '<div class="ed pp-ed"><p><b>Plateforme web.</b> En complément du PowerPoint, il est proposé le développement d\'une plateforme web, fonctionnelle pendant 1 an dans le cadre de ce contrat, coconstruite avec les acteurs du projet, les artistes et les collaborateurs de Metis. Elle valorise les processus artistiques, leur donne une dimension symbolique transversale, et pourrait être conçue comme un processus participatif. Au-delà, reprise par Metis ou prolongation à convenir.</p></div>');
  }

  /* ------------------------------ interactions --------------------------- */
  function annexe(kind) {
    var X = window.ANNEXES || { grille: '', guides: [] };
    if (kind === 'grille') return pp.show('Brouillon de grille d\'analyse', '<div class="annexe">' + X.grille + '</div>', { big: true,
      actions: '<a class="ed-btn ed-btn-dl" href="assets/docs/grille_analyse.docx" download>Télécharger (Word)</a>' });
    var chips = X.guides.map(function (g, i) { return '<button type="button" class="chip' + (i === 0 ? ' on' : '') + '" data-g="' + i + '">' + esc(g.titre.replace(/ \(.*$/, '')) + '</button>'; }).join('');
    pp.show('Brouillon de grilles d\'entretien par type d\'acteur', '<div class="chips guides" role="group" aria-label="Type d\'acteur">' + chips + '</div><div class="annexe g-out"></div>', { big: true,
      actions: '<a class="ed-btn ed-btn-dl" href="assets/docs/grilles_entretien.docx" download>Télécharger (Word)</a>',
      after: function (body) {
        function show(i) { A.qa('.guides .chip', body).forEach(function (b, k) { b.classList.toggle('on', k === i); }); var g = X.guides[i]; A.q('.g-out', body).innerHTML = '<h4 class="ed-h4">' + esc(g.titre) + '</h4>' + g.html; body.scrollTop = 0; }
        A.q('.guides', body).addEventListener('click', function (e) { var b = e.target.closest('[data-g]'); if (b) show(+b.dataset.g); });
        show(0);
      } });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-pop]');
    if (b) {
      e.preventDefault(); var k = b.dataset.pop, c = A.chap('brique2');
      if (k === 'grille' || k === 'guides') return annexe(k);
      if (k === 'retex') return pp.show('Retex passés', retexHtml());
      if (k === 'b3rapport' || k === 'b3paris') return b3Popup(k);
      if (k === 'approches') return pp.show('Différentes approches des impacts', '<div class="ed pp-ed">' + simpleList(c.blocs[8]) + '</div>');
      if (k === 'indicateurs') return pp.show('Indicateurs', '<div class="ed pp-ed">' + simpleList(c.blocs[9]) + '</div>');
    }
    if (e.target.closest('[data-prediag]') && A.pd) { e.preventDefault(); A.pd.start(); return; }
    if (e.target.closest('[data-matrix]') && A.matrix) { e.preventDefault(); A.matrix.start(); }
  });
})();
