/* acteurs.js — annuaire transversal des acteurs des territoires : filtres, recherche, cartes, constellation, export CSV. */
(function () {
  var A = window.A, esc = A.esc, t = A.t, Pn = A.panels;
  var TYPE_COL = { 'institution publique': '#9fb4d6', 'lieu culturel / scène': '#f2c46d', 'collectivité': '#8fe388', festival: '#ff9ec2', 'association / collectif': '#5fe1d9', 'université / recherche': '#c9a2ff', 'artiste indépendant': '#ffb86b', 'média': '#7fc6ff', 'réseau / fédération': '#d6e08a', 'entreprise culturelle': '#e8a0ff', autre: '#a8b0bf' };
  var CLUSTER_L = { guadeloupe: [190, 150], martinique: [330, 290], 'saint-martin': [100, 330], guyane: [250, 480], 'saint-pierre-et-miquelon': [110, 60], mayotte: [560, 120], reunion: [600, 330], 'nouvelle-caledonie': [830, 160], polynesie: [850, 440] };
  var CLUSTER_P = { guadeloupe: [150, 120], martinique: [420, 250], 'saint-martin': [160, 310], guyane: [420, 470], 'saint-pierre-et-miquelon': [430, 80], mayotte: [160, 560], reunion: [440, 650], 'nouvelle-caledonie': [170, 790], polynesie: [430, 810] };
  var DB = null, S = { q: '', ter: '', type: '', disc: '', fiab: '', orga: false, view: 'liste', shown: 60, sel: -1 };

  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\(.*?\)/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
  function fiab(f) { f = String(f || '').replace('verifie', 'verifie'); return /verif/.test(f) ? 'verifie' : /prob/.test(f) ? 'probable' : 'a_confirmer'; }
  function collect() {
    if (DB) return DB;
    DB = [];
    (window.TERRITOIRES || []).forEach(function (T, ti) {
      var f = T.fiche_as || {}, list = [], idx = {};
      var orgReco = norm((T.organisateur_recommande || {}).nom);
      function find(nm) { var k = norm(nm); if (idx[k] != null) return idx[k]; for (var kk in idx) { if (kk.length >= 10 && k.length >= 10 && (kk.indexOf(k) === 0 || k.indexOf(kk) === 0 || kk.indexOf(k.slice(0, 18)) === 0)) return idx[kk]; } return null; }
      function make(a, isEnt) {
        var pf = a.point_focal || {};
        return { nom: a.nom, ti: ti, ter: T.nom, tid: T.id, type: a.type_norm || a.type || 'autre', typeOrig: a.type || '', cat: a.categorie || '', disc: a.disciplines || [], pub: a.publics || [], desc: a.ce_quil_fait || a.description || '', pratiques: a.pratiques_as || '', pert: a.pertinence_etude || '', just: a.justification || '', orga: a.role_atelier === 'organisateur_potentiel', fiab: fiab(a.fiabilite || a.fiabilite_enrichissement), site: a.site || a.url || '', src: a.source_url || (a.sources && a.sources[0]) || '', contact: pf.nom ? pf.nom + (pf.fonction ? ', ' + pf.fonction : '') : (a.contact || ''), email: pf.email || '' };
      }
      (f.acteurs || []).forEach(function (a) { var o = make(a); idx[norm(a.nom)] = list.length; list.push(o); });
      (T.entites_a_convier || []).forEach(function (e) {
        var j = find(e.nom);
        if (j != null) { var o = list[j]; o.orga = o.orga || e.role_atelier === 'organisateur_potentiel'; o.just = o.just || e.justification || ''; if (!o.contact || /^\s*$/.test(o.contact)) o.contact = e.contact || ''; if (!o.disc.length) o.disc = e.disciplines || []; if (!o.pub.length) o.pub = e.publics || []; if (!o.pert) o.pert = e.pertinence_etude || ''; if (!o.site) o.site = e.url || ''; }
        else { idx[norm(e.nom)] = list.length; list.push(make(e, true)); }
      });
      list.forEach(function (o) { if (orgReco && norm(o.nom).indexOf(orgReco.slice(0, 16)) === 0) o.orga = true; o.reco = !!(orgReco && norm(o.nom).indexOf(orgReco.slice(0, 16)) === 0); DB.push(o); });
    });
    DB.forEach(function (o, i) { o.i = i; o.col = TYPE_COL[o.type] || TYPE_COL.autre; o.hay = norm([o.nom, o.ter, o.type, o.disc.join(' '), o.pub.join(' '), o.desc, o.pratiques, o.pert, o.contact].join(' ')); });
    return DB;
  }
  function uniq(key, multi) { var m = {}; collect().forEach(function (o) { (multi ? o[key] : [o[key]]).forEach(function (v) { if (v) m[v] = (m[v] || 0) + 1; }); }); return Object.keys(m).sort(function (a, b) { return m[b] - m[a]; }).map(function (k) { return [k, m[k]]; }); }
  function match(o) {
    if (S.ter !== '' && String(o.ti) !== S.ter) return false;
    if (S.type && o.type !== S.type) return false;
    if (S.disc && o.disc.indexOf(S.disc) < 0) return false;
    if (S.fiab && o.fiab !== S.fiab) return false;
    if (S.orga && !o.orga) return false;
    if (S.q) { var w = norm(S.q).split(' '); for (var i = 0; i < w.length; i++) if (o.hay.indexOf(w[i]) < 0) return false; }
    return true;
  }
  function results() { return collect().filter(match); }

  function card(o) {
    var u = A.safeUrl(o.site), s = A.safeUrl(o.src);
    return '<article class="acard' + (o.orga ? ' orga' : '') + '" style="--c:' + o.col + '" data-i="' + o.i + '"><header><span class="ty"><i></i>' + esc(o.type) + '</span>' + (o.orga ? '<span class="og">' + esc(t('leg_orga')) + (o.reco ? ' · recommandé' : '') + '</span>' : '') + '</header><h4>' + esc(o.nom) + '</h4><p class="at">' + esc(o.ter) + '</p>' +
      (o.disc.length ? '<ul class="dtags">' + o.disc.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul>' : '') +
      '<p class="ad">' + A.inline(o.desc) + '</p>' + (o.pert ? '<p class="ap"><b>Pour l\'étude</b> ' + A.inline(o.pert) + '</p>' : '') +
      (o.pub.length ? '<p class="apu"><b>Publics</b> ' + esc(o.pub.join(', ')) + '</p>' : '') +
      '<footer><span class="fiab f-' + o.fiab + '"><i></i>' + esc(t('fiab_' + o.fiab)) + '</span>' + (o.contact ? '<span class="ac" title="' + esc(o.contact) + '">' + esc(o.contact.split(';')[0].slice(0, 80)) + '</span>' : '') + (u ? '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(t('site')) + '</a>' : '') + (s && s !== u ? '<a href="' + esc(s) + '" target="_blank" rel="noopener">' + esc(t('source')) + '</a>' : '') + '</footer></article>';
  }

  /* ------------------------------ constellation -------------------------- */
  function constellation(res) {
    var mob = window.innerWidth < 760, POS = mob ? CLUSTER_P : CLUSTER_L, VW = mob ? 600 : 1000, VH = mob ? 900 : 620, ok = {};
    res.forEach(function (o) { ok[o.i] = 1; });
    var ter = window.TERRITOIRES || [], svg = '', centers = [];
    ter.forEach(function (T, ti) { var p = POS[T.id] || [100 + (ti % 3) * 300, 100 + Math.floor(ti / 3) * 200]; centers.push(p); });
    centers.forEach(function (c, i) { centers.forEach(function (d, j) { if (j > i && Math.hypot(c[0] - d[0], c[1] - d[1]) < (mob ? 330 : 330)) svg += '<path d="M' + c + 'L' + d + '" class="cs-link"/>'; }); });
    ter.forEach(function (T, ti) {
      var c = centers[ti], list = collect().filter(function (o) { return o.ti === ti; }), anyOk = list.some(function (o) { return ok[o.i]; });
      svg += '<g class="cs-cl' + (S.ter !== '' && S.ter !== String(ti) ? ' off' : '') + '"><circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + (mob ? 78 : 74) + '" class="cs-halo"/>';
      list.forEach(function (o, k) {
        var ang = k * 2.39996 + ti, r = 12 + Math.sqrt(k + 1) * (mob ? 11 : 10.4), x = c[0] + Math.cos(ang) * r, y = c[1] + Math.sin(ang) * r, on = ok[o.i];
        var rad = o.orga ? (mob ? 6.4 : 5.4) : (mob ? 4.2 : 3.2);
        svg += '<g class="cs-s' + (on ? '' : ' dim') + (o.i === S.sel ? ' sel' : '') + '" data-i="' + o.i + '" transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')" style="--d:' + ((k * 37) % 29) / 10 + 's"><circle r="11" class="hit"/>' + (o.orga ? '<circle r="' + (rad + 4.5) + '" class="og-r"/>' : '') + '<circle r="' + rad + '" fill="' + (o.orga ? '#ff7a6b' : o.col) + '" class="st"/></g>';
      });
      svg += '<text x="' + c[0] + '" y="' + (c[1] + (mob ? 110 : 100)) + '" class="cs-n">' + esc(T.nom) + '</text><text x="' + c[0] + '" y="' + (c[1] + (mob ? 126 : 116)) + '" class="cs-c">' + list.filter(function (o) { return ok[o.i]; }).length + ' / ' + list.length + '</text></g>';
    });
    return '<div class="cs-wrap"><svg class="cs" viewBox="0 0 ' + VW + ' ' + VH + '" role="group" aria-label="Constellation des acteurs : un amas par territoire">' + svg + '</svg><div class="cs-tip" hidden></div></div><div class="cs-detail" aria-live="polite">' + (S.sel >= 0 ? card(DB[S.sel]) : '<p class="cs-help">Chaque territoire est un amas, chaque acteur une étoile. En corail : les organisateurs potentiels. Touchez ou cliquez une étoile.</p>') + '</div>' +
      '<ul class="cs-leg">' + Object.keys(TYPE_COL).filter(function (k) { return k !== 'autre'; }).map(function (k) { return '<li><i style="background:' + TYPE_COL[k] + '"></i>' + esc(k) + '</li>'; }).join('') + '<li><i class="o"></i>' + esc(t('leg_orga')) + '</li></ul>';
  }

  /* -------------------------------- panneau ------------------------------ */
  function opts(list, cur, all) { return '<option value="">' + esc(all) + '</option>' + list.map(function (x) { return '<option value="' + esc(x[0]) + '"' + (x[0] === cur ? ' selected' : '') + '>' + esc(x[0]) + ' (' + x[1] + ')</option>'; }).join(''); }
  function render(root) {
    var res = results(), ter = window.TERRITOIRES || [], body;
    if (S.view === 'liste') {
      body = '<div class="agrid">' + res.slice(0, S.shown).map(card).join('') + '</div>' + (res.length > S.shown ? '<p class="more"><button class="btn-s" data-more>Afficher plus (' + (res.length - S.shown) + ')</button></p>' : '') + (!res.length ? '<p class="empty">Aucun acteur ne correspond à ces filtres.</p>' : '');
    } else body = constellation(res);
    A.q('.a-count', root).innerHTML = '<b>' + res.length + '</b> acteur' + (res.length > 1 ? 's' : '') + ' sur ' + collect().length + ' · <b>' + res.filter(function (o) { return o.orga; }).length + '</b> organisateur' + '(s) potentiel(s)';
    A.q('.a-out', root).innerHTML = body;
    A.qa('.a-view button', root).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.view === S.view); b.classList.toggle('on', b.dataset.view === S.view); });
    A.qa('.a-ter button', root).forEach(function (b) { b.classList.toggle('on', b.dataset.ter === S.ter); });
  }
  function csv(res) {
    function q(v) { return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'; }
    var rows = [['territoire', 'nom', 'type', 'disciplines', 'publics', 'organisateur_potentiel', 'fiabilite', 'site', 'contact', 'description']].concat(res.map(function (o) { return [o.ter, o.nom, o.type, o.disc.join(' | '), o.pub.join(' | '), o.orga ? 'oui' : 'non', o.fiab, o.site, o.contact, o.desc]; }));
    var blob = new Blob(['﻿' + rows.map(function (r) { return r.map(q).join(';'); }).join('\r\n')], { type: 'text/csv;charset=utf-8' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'acteurs_archipels.csv'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  Pn.custom['acteurs'] = function (def) {
    collect();
    var ter = window.TERRITOIRES || [];
    var html = '<div class="actors-app"><div class="a-tools">' +
      '<div class="a-row"><label class="a-search"><span class="sr">Rechercher</span><input type="search" placeholder="Rechercher un acteur, une discipline, un public…" data-f="q" autocomplete="off"></label><div class="a-view" role="group" aria-label="Vue"><button data-view="liste" class="on" aria-pressed="true">Annuaire</button><button data-view="constellation" aria-pressed="false">Constellation</button></div></div>' +
      '<div class="a-ter chips" role="group" aria-label="Territoire"><button data-ter="" class="on">Tous les territoires</button>' + ter.map(function (T, i) { return '<button data-ter="' + i + '">' + esc(T.nom) + '</button>'; }).join('') + '</div>' +
      '<div class="a-row a-sel"><label>Type<select data-f="type">' + opts(uniq('type'), '', 'Tous') + '</select></label><label>Discipline<select data-f="disc">' + opts(uniq('disc', true), '', 'Toutes') + '</select></label><label>Fiabilité<select data-f="fiab"><option value="">Toutes</option><option value="verifie">vérifié</option><option value="probable">probable</option><option value="a_confirmer">à confirmer</option></select></label><label class="chk"><input type="checkbox" data-f="orga"><span>Organisateurs potentiels seulement</span></label><button class="btn-s" data-reset>Réinitialiser</button></div>' +
      '<div class="a-bar"><p class="a-count"></p><button class="btn-s" data-csv>' + A.icon('down') + esc(t('export_csv')) + '</button></div></div><div class="a-out"></div></div>';
    return { title: def.titre, kicker: def.kicker, html: html, wide: true, after: function (root) {
      S = { q: '', ter: '', type: '', disc: '', fiab: '', orga: false, view: 'liste', shown: 60, sel: -1 };
      var app = A.q('.actors-app', root); render(app);
      app.addEventListener('input', function (e) { var f = e.target.dataset.f; if (!f) return; S[f] = e.target.type === 'checkbox' ? e.target.checked : e.target.value; S.shown = 60; clearTimeout(app._t); app._t = setTimeout(function () { render(app); }, f === 'q' ? 160 : 0); });
      app.addEventListener('click', function (e) {
        var b;
        if ((b = e.target.closest('[data-ter]'))) { S.ter = b.dataset.ter; S.shown = 60; return render(app); }
        if ((b = e.target.closest('[data-view]'))) { S.view = b.dataset.view; return render(app); }
        if (e.target.closest('[data-more]')) { S.shown += 60; return render(app); }
        if (e.target.closest('[data-csv]')) return csv(results());
        if (e.target.closest('[data-reset]')) { S = { q: '', ter: '', type: '', disc: '', fiab: '', orga: false, view: S.view, shown: 60, sel: -1 }; A.qa('[data-f]', app).forEach(function (x) { if (x.type === 'checkbox') x.checked = false; else x.value = ''; }); return render(app); }
        if ((b = e.target.closest('.cs-s'))) { S.sel = +b.dataset.i; A.qa('.cs-s.sel', app).forEach(function (x) { x.classList.remove('sel'); }); b.classList.add('sel'); A.q('.cs-detail', app).innerHTML = card(DB[S.sel]); return; }
      });
      app.addEventListener('pointermove', function (e) {
        var s = e.target.closest && e.target.closest('.cs-s'), tip = A.q('.cs-tip', app); if (!tip) return;
        if (!s) { tip.hidden = true; return; }
        var o = DB[+s.dataset.i], wr = A.q('.cs-wrap', app).getBoundingClientRect();
        tip.innerHTML = '<b>' + esc(o.nom) + '</b><span>' + esc(o.type + ' · ' + o.ter) + '</span>'; tip.hidden = false;
        tip.style.left = Math.min(wr.width - 220, Math.max(0, e.clientX - wr.left + 12)) + 'px'; tip.style.top = (e.clientY - wr.top + 14) + 'px';
      });
      app.addEventListener('keydown', function (e) { var s = e.target.closest && e.target.closest('.cs-s'); if (s && (e.key === 'Enter' || e.key === ' ')) { s.dispatchEvent(new MouseEvent('click', { bubbles: true })); e.preventDefault(); } });
    } };
  };
})();
