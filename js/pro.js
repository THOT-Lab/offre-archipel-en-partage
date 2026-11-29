/* pro.js — onglets d’Organisation (équipe, approches, calendrier, temps, coûts), comparatif des indicateurs. */
(function () {
  var A = window.A, esc = A.esc, Pn = A.panels, Pro = A.pro = {};
  var BRIQUES = [
    { id: 'brique1', label: 'Brique 1 · Diagnostic' },
    { id: 'brique2', label: 'Brique 2 · Retex et reco' },
    { id: 'brique3', label: 'Brique 3 · Restitution' }
  ];
  var CALENDRIER = { id: 'calendrier', label: 'Calendrier', secs: [{ id: 'calendrier', def: { titre: 'Calendrier prévisionnel de décembre 2026 à novembre 2028', src: 'calendrier' } }] };
  var TEMPS = { id: 'temps', label: 'Temps de travail', def: { noCal: true } };
  var EQUIPE = { id: 'equipe', hideHeading: true };
  var AREAS = {
    team: { label: 'Organisation', initial: 'equipe', tabs: [
      { id: 'equipe', label: 'Équipe', secs: [EQUIPE] },
      { id: 'approche', label: 'Approches méthodologiques', secs: [{ id: 'approche' }] },
      CALENDRIER,
      { id: 'temps', label: 'Estimation des temps', secs: [
        { id: 'temps', def: { noCal: true } }
      ] },
      { id: 'couts', label: 'Calcul des coûts', secs: [{ id: 'couts', hideHeading: true }] }
    ] },
    pro: { label: 'Plateforme de l’offre', initial: 'methode', tabs: [
      { id: 'methode', label: 'Méthodologie', secs: BRIQUES.concat([TEMPS]) },
      CALENDRIER,
      { id: 'consultant', label: 'Équipe et partenariat', hot: true, secs: [
        Object.assign({ label: 'Équipe' }, EQUIPE),
        { id: 'partenariat', label: 'Partenariat Villaume / Chiribiquete', hot: true }
      ] },
      { id: 'acteurs', label: 'Acteurs', secs: [{ id: 'acteurs' }] },
      { id: 'lien', label: 'Lien', secs: [{ id: 'lien' }] }
    ] }
  };
  var ROUTES = {
    approche: { area: 'team', tab: 'approche' },
    temps: { area: 'team', tab: 'temps' },
    calendrier: { area: 'team', tab: 'calendrier' },
    equipe: { area: 'team', tab: 'equipe' },
    partenariat: { area: 'pro', tab: 'consultant', section: 'partenariat' },
    acteurs: { area: 'pro', tab: 'acteurs' },
    lien: { area: 'pro', tab: 'lien' },
    couts: { area: 'team', tab: 'couts' }
  };
  var views = {};
  Pro.route = function (id) { return ROUTES[id] || null; };

  function cfg(id) { return window.SITE.dashboard.panneaux[id] || { titre: id }; }
  function tabId(area, id) { return area + '-tab-' + id; }
  function paneId(area, id) { return area + '-pane-' + id; }

  Pro.html = function (name) {
    name = name || 'pro';
    var area = AREAS[name];
    return '<div class="pro-panel" data-pro-area="' + name + '" role="region" aria-label="' + esc(area.label) + '"><div class="pro-tabs" role="tablist" aria-label="Rubriques">' + area.tabs.map(function (tab) {
      return '<button type="button" role="tab" class="pro-tab' + (tab.hot ? ' hot' : '') + '" id="' + tabId(name, tab.id) +
        '" aria-controls="' + paneId(name, tab.id) + '" aria-selected="false" tabindex="-1" data-protab="' + tab.id + '">' + esc(tab.label) + '</button>';
    }).join('') + '</div><div class="pro-body" data-lenis-prevent>' + area.tabs.map(function (tab) {
      return '<div class="pro-pane" role="tabpanel" id="' + paneId(name, tab.id) + '" aria-labelledby="' + tabId(name, tab.id) + '" hidden>' +
        (tab.secs.length > 1 ? '<div class="pro-sub" role="group">' + tab.secs.map(function (section) {
          return '<button type="button" data-prosub="' + section.id + '" class="' + (section.hot ? 'hot' : '') + '">' +
            (section.hot ? '<i></i>' : '') + esc(section.label) + '</button>';
        }).join('') + '</div>' : '') +
        tab.secs.map(function (section) {
          return '<div class="pro-sec" data-sec="' + section.id + '" hidden></div>';
        }).join('') + '</div>';
    }).join('') + '</div></div>';
  };

  function render(el, section) {
    if (el.dataset.done) return;
    var def = Object.assign({}, cfg(section.id), section.def || {}), rendered = Pn.render(section.id, def);
    if (!rendered) return;
    el.dataset.done = 1;
    el.innerHTML = (section.hideHeading ? '' : '<h3 class="pro-h">' + esc(rendered.title || def.titre || section.label || '') + '</h3>') + rendered.html;
    A.qa('.rv', el).forEach(function (x) { x.classList.add('in'); });
    setTimeout(function () {
      A.qa('.blk', el).forEach(A.activateBlock);
      if (rendered.after) rendered.after(el, el);
    }, 60);
  }

  function select(view, id, sectionId) {
    var tab = view.area.tabs.find(function (t) { return t.id === id; });
    if (!tab) return;
    var previous = sectionId || view.sections[id];
    var section = tab.secs.find(function (s) { return s.id === previous; }) || tab.secs[0];
    view.current = id; view.sections[id] = section.id;
    var currentTab = A.q('#' + tabId(view.name, id), view.root);
    var pane = A.q('#' + paneId(view.name, id), view.root);
    A.qa('.pro-tab', view.root).forEach(function (button) {
      var active = button === currentTab;
      button.setAttribute('aria-selected', active);
      button.tabIndex = active ? 0 : -1;
      button.classList.toggle('on', active);
    });
    A.qa('.pro-pane', view.root).forEach(function (entry) { entry.hidden = entry !== pane; });
    A.qa('.pro-sec', pane).forEach(function (entry) { entry.hidden = entry.dataset.sec !== section.id; });
    A.qa('[data-prosub]', pane).forEach(function (button) {
      var active = button.dataset.prosub === section.id;
      button.classList.toggle('on', active);
      button.setAttribute('aria-pressed', active);
    });
    render(A.q('[data-sec="' + section.id + '"]', pane), section);
    view.body.scrollTop = 0;
    return currentTab;
  }

  Pro.open = function (route, hash) {
    var view = views[route.area];
    if (!view) return;
    var button = select(view, route.tab, route.section);
    if (hash) try { history.replaceState(null, '', '#p=' + hash); } catch (e) {}
    return button;
  };

  Pro.bind = function () {
    A.qa('[data-pro-area]').forEach(function (root) {
      var name = root.dataset.proArea, area = AREAS[name];
      var view = views[name] = { root: root, name: name, area: area, sections: {}, body: A.q('.pro-body', root) };
      A.bindBlocks(view.body);
      root.addEventListener('click', function (e) {
        var button = e.target.closest('[data-protab]');
        if (button) return select(view, button.dataset.protab);
        button = e.target.closest('[data-prosub]');
        if (button) select(view, view.current, button.dataset.prosub);
      });
      root.addEventListener('keydown', function (e) {
        var button = e.target.closest('[data-protab]');
        if (!button || !['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
        var tabs = area.tabs, count = tabs.length, index = tabs.findIndex(function (t) { return t.id === button.dataset.protab; });
        var next = e.key === 'Home' ? 0 : e.key === 'End' ? count - 1 : (index + (e.key === 'ArrowRight' ? 1 : count - 1)) % count;
        select(view, tabs[next].id).focus();
        e.preventDefault();
      });
      select(view, area.initial);
    });
  };

  /* approche méthodologique : l'enjeu du contrat, puis trois approches (pont, participative, écoute) */
  Pn.custom['approche'] = function (def) {
    var D = window.SITE.dashboard, a = D.approche || { blocs: [] };
    var html = '<blockquote class="enjeu"><p>' + esc(D.enjeu_contrat || '') + '</p></blockquote><div class="approches">' + a.blocs.map(function (b, i) {
      return '<section class="approche"><span class="ap-n">' + (i + 1) + '</span><div><h4>' + esc(b.titre) + '</h4>' + b.texte.map(function (t) { return '<p>' + A.inline(t) + '</p>'; }).join('') +
        (b.lien && A.safeUrl(b.lien.url) ? (b.lien.prefixe ? '<span class="ap-pre">' + esc(b.lien.prefixe) + '</span>' : '') + '<a class="jr-a ap-lien" href="' + esc(A.safeUrl(b.lien.url)) + '" target="_blank" rel="noopener">goethe.de/prj/hum/de/dos/bau/21394277.html</a>' : '') +
        (b.fuseaux ? '<table class="ap-fz"><thead><tr><th>Bassin</th><th>Fuseau</th><th>Heure de Paris</th></tr></thead><tbody>' + b.fuseaux.map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td></tr>'; }).join('') + '</tbody></table>' : '') +
        (b.strat ? '<p class="ap-btns"><button type="button" class="ed-btn" data-strat>Voir le détail</button></p>' : '') + '</div></section>';
    }).join('') + '</div>';
    return { title: a.titre, html: html };
  };
  /* fenêtre « Stratégie d'entretiens » : effectifs par brique, journées à distance, créneaux de convergence (tableau sans filtre) */
  function fuseaux() {
    var b = ((A.chap('lien') || {}).blocs || []).filter(function (x) { return x.type === 'tableau'; })[0];
    if (!b) return '';
    return '<h4 class="ed-h4">' + esc(b.titre) + '</h4><div class="tbl-scroll"><table class="tbl st-fuseaux"><thead><tr>' + (b.colonnes || []).map(function (c) { return '<th scope="col">' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      (b.lignes || []).map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td data-label="' + esc((b.colonnes || [])[i] || '') + '">' + A.inline(c) + '</td>'; }).join('') + '</tr>'; }).join('') +
      '</tbody></table></div>' + (b.note ? '<p class="note">' + esc(b.note) + '</p>' : '');
  }
  document.addEventListener('click', function (e) {
    if (!e.target.closest('[data-strat]') || !A.popup) return;
    var dist = ((A.chap('brique1') || {}).special || {}).distance || '';
    A.popup.show('Stratégie d\'entretiens', '<div class="ed pp-ed st-strat">' +
      '<p><b>Brique 1, le diagnostic.</b> Deux entretiens stratégiques par territoire, sur huit territoires, soit seize entretiens : un expert local, un acteur de long cours ou un universitaire. Ils nouent les premiers liens et orientent le choix d\'un acteur capable d\'organiser l\'atelier.</p>' +
      '<p><b>Brique 2, le Retex.</b> Vingt-huit entretiens : dix avec les artistes ou les représentants de groupements d\'artistes, huit avec les organisateurs d\'ateliers et dix avec des tiers choisis au cours du projet.</p>' +
      '<p><b>Modalités.</b> ' + esc(dist) + '</p>' +
      fuseaux() + '</div>', { big: true });
  });

  /* --------------------------- calcul des coûts --------------------------- */
  /* Tarifs affichés à la demande expresse de Laurent, pour cet onglet seulement. Jours : window.TEMPS (total, dont junior). */
  var TARIF = { consultant: 750, junior: 250, tva: .2, plafondTtc: 35000 };
  function eur(n) { n = Math.round(n * 100) / 100; return n.toLocaleString('fr-FR', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }).replace(/[  ]/g, ' ') + ' €'; }
  function jours(n) { return n.toLocaleString('fr-FR', { maximumFractionDigits: 1 }) + ' j'; }
  Pn.custom['couts'] = function () {
    var T = window.TEMPS || { total: 61.5, junior: 26 }, jj = T.junior, jl = Math.round((T.total - T.junior) * 10) / 10;
    var mL = jl * TARIF.consultant, mJ = jj * TARIF.junior, ht = mL + mJ, tva = ht * TARIF.tva, ttc = ht + tva;
    var plafHt = TARIF.plafondTtc / (1 + TARIF.tva), remHt = ht - plafHt, remTtc = remHt * (1 + TARIF.tva), pct = remHt / ht * 100;
    var h = '<div class="cst-wrap"><h3 class="pro-h">Calcul des coûts</h3>' +
      '<div class="tbl-scroll"><table class="cst"><thead><tr><th scope="col">Intervenant</th><th scope="col" class="n">Jours</th><th scope="col" class="n">Taux journalier</th><th scope="col" class="n">Montant HT</th></tr></thead><tbody>' +
      '<tr><th scope="row">Laurent Pacoud</th><td class="n">' + jours(jl) + '</td><td class="n">' + eur(TARIF.consultant) + '</td><td class="n">' + eur(mL) + '</td></tr>' +
      '<tr><th scope="row">Appui junior</th><td class="n">' + jours(jj) + '</td><td class="n">' + eur(TARIF.junior) + '</td><td class="n">' + eur(mJ) + '</td></tr>' +
      '<tr class="sum"><th scope="row">Total hors taxes</th><td class="n">' + jours(T.total) + '</td><td class="n"></td><td class="n">' + eur(ht) + '</td></tr>' +
      '<tr><th scope="row">TVA à 20 %</th><td class="n"></td><td class="n"></td><td class="n">' + eur(tva) + '</td></tr>' +
      '<tr class="sum tot"><th scope="row">Total toutes taxes comprises</th><td class="n"></td><td class="n"></td><td class="n">' + eur(ttc) + '</td></tr>' +
      '</tbody></table></div>' +
      '<h4 class="cst-h">Plafond de l\'appel d\'offres</h4>' +
      '<div class="tbl-scroll"><table class="cst"><tbody>' +
      '<tr><th scope="row">Plafond</th><td class="n">' + eur(TARIF.plafondTtc) + ' TTC</td></tr>' +
      '<tr><th scope="row">Équivalent hors taxes</th><td class="n">' + eur(plafHt) + ' HT</td></tr>' +
      '<tr><th scope="row">Remise nécessaire</th><td class="n">' + eur(remHt) + ' HT, soit ' + eur(remTtc) + ' TTC (' + pct.toLocaleString('fr-FR', { maximumFractionDigits: 1 }) + ' %)</td></tr>' +
      '<tr class="sum tot"><th scope="row">Prix remisé</th><td class="n">' + eur(plafHt) + ' HT, ' + eur(TARIF.plafondTtc) + ' TTC</td></tr>' +
      '</tbody></table></div>' +
      '<p class="cst-note">Même avec l\'articulation entre un consultant à ' + eur(TARIF.consultant) + ' et un appui junior à ' + eur(TARIF.junior) + ' par jour, le budget ne tient pas dans l\'enveloppe de l\'appel d\'offres et impose une remise importante.</p></div>';
    return { title: 'Calcul des coûts', html: h };
  };

  /* --------------------- comparatif des indicateurs ---------------------- */
  /* tous les indicateurs des fiches territoires (mêmes libellés), rangés par thème */
  var THEMES = [
    ['Emploi et activité', /chômage|emploi|activité|NEET|ni en emploi/i],
    ['Éducation et formation', /diplôm|lecture|illettrisme|scolar|baccalauréat|écrit/i],
    ['Santé et conditions de vie', /espérance|mortalité|médecin|eau courante|électricité|logement|tôle|chlordécone|IDH|développement humain|équipement|Irma|Pauvreté, NEET/i],
    ['Économie et niveau de vie', /PIB|pauvreté|niveau de vie|Gini|prix|inflation|endettement|administrations|climat des affaires|nickel|touris|hôtelière|pêche|émeutes|CO2/i],
    ['Population et démographie', /population|démograph|moins de 20|60 ans|15-29|jeunes de 15|fécondité|vieillissement|enfants dans|concentration/i]
  ];
  var OTHER = 'Culture et spécificités';
  function theme(label) { for (var i = 0; i < THEMES.length; i++) if (THEMES[i][1].test(label)) return THEMES[i][0]; return OTHER; }
  function num(v) { if (typeof v === 'number') return v; var m = String(v == null ? '' : v).replace(/[  \s]/g, '').replace(',', '.').match(/-?\d+(?:\.\d+)?/); return m ? parseFloat(m[0]) : null; }
  var INDS = null;
  function indicators() {
    if (INDS) return INDS;
    var map = {};
    (window.TERRITOIRES || []).forEach(function (t, i) {
      ((t.fiche_developpement || {}).indicateurs || []).forEach(function (ind) {
        /* seulement les valeurs réellement numériques (pas les textes qualitatifs) */
        var raw = ind.valeur, v = typeof raw === 'number' ? raw : (/^[-+≈~\s\d.,  %]+$/.test(String(raw)) ? num(raw) : null);
        if (v == null || !ind.label) return;
        var name = A.canonLabel(ind.label);
        var e = map[name] || (map[name] = { label: name, theme: theme(name), rows: [], unit: ind.unite || '' });
        if (e.rows.some(function (r) { return r.nom === t.nom; })) return;   /* un seul chiffre par territoire */
        e.rows.push({ nom: t.nom, v: v, shown: ind.valeur_affichee != null ? ind.valeur_affichee : String(ind.valeur), year: (String(ind.annee || '').match(/\d{4}(?:\s?[-–]\s?\d{4})?/) || [''])[0] });
      });
    });
    INDS = Object.keys(map).map(function (k) { return map[k]; }).filter(function (e) { return e.rows.length > 1; });   /* un seul territoire : masqué */
    return INDS;
  }
  function groups() {
    var order = THEMES.map(function (t) { return t[0]; }).concat([OTHER]), list = indicators();
    return order.map(function (th) { return { theme: th, items: list.filter(function (e) { return e.theme === th; }).sort(function (a, b) { return b.rows.length - a.rows.length || a.label.localeCompare(b.label, 'fr'); }) }; })
      .filter(function (g) { return g.items.length; });
  }
  /* Comparer : sommaire à gauche (tous les indicateurs par thème), résultat à droite (barres des neuf territoires, ordre fixe).
     Les lignes sont créées une seule fois ; changer d'indicateur ne fait que déplacer les barres (transition CSS) et fondre les valeurs. */
  function scale(e) {
    var vs = e.rows.map(function (r) { return r.v; }), lo = Math.min.apply(null, vs.concat([0])), hi = Math.max.apply(null, vs.concat([0])), span = (hi - lo) || 1;
    return { lo: lo, span: span, zero: -lo / span * 100 };
  }
  Pn.custom['comparatif'] = function () {
    var gs = groups(), k = 0, terr = window.TERRITOIRES || [];
    var list = gs.map(function (g) {
      return '<p class="g">' + esc(g.theme) + '</p>' + g.items.map(function (e) { e.k = k++; return '<button type="button" class="ci" data-k="' + e.k + '" title="' + esc(e.label) + '"><span>' + esc(e.label) + '</span><small>' + e.rows.length + '</small></button>'; }).join('');
    }).join('');
    var rows = terr.map(function (t) {
      return '<li data-n="' + esc(t.nom) + '"><span class="cn">' + esc(t.nom) + '</span><span class="cb"><i></i></span><b></b><em></em></li>';
    }).join('');
    var h = '<div class="cmp-app"><nav class="cmp-toc" aria-label="Indicateurs" data-lenis-prevent>' + list + '</nav>' +
      '<section class="cmp-out" aria-live="polite"><h3 class="cmp-h"></h3><p class="cmp-u"></p><ol class="cmp-rows">' + rows + '</ol>' +
      '<p class="cmp-note">Valeurs et sources détaillées dans la fiche de chaque territoire.</p></section></div>';
    return { title: 'Comparer les indicateurs', kicker: '', html: h, wide: true, after: function (r) {
      var app = A.q('.cmp-app', r), all = indicators().slice().sort(function (a, b) { return a.k - b.k; }), items = A.qa('.ci', app), cur = -1, timer = 0;
      var rowEls = A.qa('.cmp-rows li', app), head = A.q('.cmp-h', app), unit = A.q('.cmp-u', app);
      function show(n) {
        if (n === cur || !all[n]) return;
        var first = cur < 0; cur = n;
        var e = all[n], sc = scale(e), by = {};
        e.rows.forEach(function (x) { by[x.nom] = x; });
        items.forEach(function (b, i) { b.classList.toggle('on', i === n); if (i === n) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
        head.textContent = e.label; head.title = e.label; unit.textContent = e.unit || '';
        rowEls.forEach(function (li) {
          var x = by[li.dataset.n], bar = A.q('.cb', li), i = A.q('i', li), val = A.q('b', li), yr = A.q('em', li);
          bar.style.setProperty('--zero', sc.zero.toFixed(1) + '%');
          li.classList.toggle('nd', !x);
          if (x) { i.className = x.v < 0 ? 'neg' : ''; i.style.left = (x.v < 0 ? (x.v - sc.lo) / sc.span * 100 : sc.zero).toFixed(1) + '%'; i.style.width = Math.max(Math.abs(x.v) / sc.span * 100, .8).toFixed(1) + '%'; }
          else { i.style.width = '0%'; }
          var txt = x ? x.shown : 'n.d.', yt = x ? x.year : '';
          val.title = txt;
          if (first) { val.textContent = txt; yr.textContent = yt; }
          else { val.classList.add('fade'); yr.classList.add('fade'); setTimeout(function () { val.textContent = txt; yr.textContent = yt; val.classList.remove('fade'); yr.classList.remove('fade'); }, 170); }
        });
      }
      function soon(n) { clearTimeout(timer); timer = setTimeout(function () { show(n); }, 70); }
      items.forEach(function (b) {
        var n = +b.dataset.k;
        b.addEventListener('pointerenter', function (ev) { if (ev.pointerType === 'mouse') soon(n); });
        b.addEventListener('focus', function () { show(n); });
        b.addEventListener('click', function () { show(n); });
      });
      app.addEventListener('keydown', function (ev) {
        if (ev.key !== 'ArrowDown' && ev.key !== 'ArrowUp') return;
        var i = items.indexOf(document.activeElement); if (i < 0) return;
        ev.preventDefault(); var nx = items[Math.max(0, Math.min(items.length - 1, i + (ev.key === 'ArrowDown' ? 1 : -1)))]; nx.focus({ preventScroll: false });
      });
      show(0);
    } };
  };
})();
