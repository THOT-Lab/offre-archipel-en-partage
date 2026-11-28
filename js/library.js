/* library.js — bibliothèque unique : documents Metis, littérature Arts & Sociétés, bibliographies des territoires.
   Filtres (type, source, territoire, année), tri, recherche, groupement par rubrique repliable. */
(function () {
  var A = window.A, esc = A.esc, Pn = A.panels;
  var DB = null;
  var TD = { 'Rapports et études': 'Rapport / étude', 'Pages web': 'Page web', 'Plaquettes et brochures': 'Brochure', 'Films et publications': 'Film / publication', 'Documents internes': 'Document interne', 'Retex (internes, sans lien)': 'Document interne' };
  var TT = { web: 'Page web', rapport: 'Rapport / étude', article: 'Article', these: 'Thèse', ouvrage: 'Ouvrage' };
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function year(s) { var m = String(s || '').match(/(?:19|20)\d\d/g); return m ? +m[m.length - 1] : 0; }
  function collect() {
    if (DB) return DB; DB = [];
    var me = A.chap('mediatheque'), bl = (me.blocs || []).filter(function (b) { return b.type === 'bibliotheque'; });
    (bl[0] ? bl[0].items : []).forEach(function (it) { DB.push({ titre: it.titre, desc: it.description || '', rub: it.type || 'Documents', type: TD[it.type] || it.type || 'Document', src: 'Metis', ter: '', y: year(it.date), date: it.date || '', url: it.url || '' }); });
    (bl[1] ? bl[1].items : []).forEach(function (it) { DB.push({ titre: it.titre, desc: it.description || '', rub: it.type || 'Littérature', type: /\(\d{4}\)|J\.|\bet al\b/.test(it.titre) ? 'Article' : 'Article / ouvrage', src: 'Littérature A&S', ter: '', y: year(it.date), date: it.date || '', url: it.url || '' }); });
    (window.TERRITOIRES || []).forEach(function (T) { ((T.fiche_as || {}).bibliographie || []).forEach(function (b) { DB.push({ titre: b.ref, desc: '', rub: 'Bibliographie · ' + T.nom, type: TT[b.type] || b.type || 'Document', src: 'Territoires', ter: T.nom, y: year(b.ref), date: '', url: b.url || '' }); }); });
    DB.forEach(function (o, i) { o.i = i; o.hay = norm([o.titre, o.desc, o.rub, o.type, o.ter].join(' ')); });
    return DB;
  }
  function uniq(key, scope) { var m = {}; collect().forEach(function (o) { if (scope && !scope(o)) return; if (o[key]) m[o[key]] = (m[o[key]] || 0) + 1; }); return Object.keys(m).sort(function (a, b) { return m[b] - m[a] || a.localeCompare(b, 'fr'); }).map(function (k) { return [k, m[k]]; }); }
  function opts(list, all) { return '<option value="">' + esc(all) + '</option>' + list.map(function (x) { return '<option value="' + esc(x[0]) + '">' + esc(x[0]) + ' (' + x[1] + ')</option>'; }).join(''); }
  function match(o, state) {
    if (state.scope && !state.scope(o)) return false;
    if (state.type && o.type !== state.type) return false; if (state.src && o.src !== state.src) return false; if (state.ter && o.ter !== state.ter) return false;
    if (state.year) { var y = o.y, ok = state.year === '2020+' ? y >= 2020 : state.year === '2015' ? (y >= 2015 && y < 2020) : state.year === 'old' ? (y && y < 2015) : !y; if (!ok) return false; }
    if (state.q) { var w = norm(state.q).split(/\s+/); for (var i = 0; i < w.length; i++) if (o.hay.indexOf(w[i]) < 0) return false; }
    return true;
  }
  function row(o) {
    var u = A.safeUrl(o.url), local = /^assets\//.test(u);
    return '<li class="li"><div class="li-m"><span class="tag">' + esc(o.type) + '</span><span class="lsrc s-' + esc(A.slug(o.src)) + '">' + esc(o.src) + '</span>' + (o.ter ? '<span class="lter">' + esc(o.ter) + '</span>' : '') + (o.y ? '<time>' + (o.date && o.date.length < 24 ? esc(o.date) : o.y) + '</time>' : '') + '</div><h4>' + esc(o.titre) + '</h4>' + (o.desc ? '<p>' + A.inline(o.desc) + '</p>' : '') +
      (u ? '<a class="btn-s" href="' + esc(u) + '" target="_blank" rel="noopener">' + (local ? A.icon('doc') : A.icon('ext')) + esc(A.t('ouvrir')) + '</a>' : '<span class="nolink">Document interne, cité sans lien</span>') + '</li>';
  }
  function render(root, state, opened) {
    var res = collect().filter(function (item) { return match(item, state); });
    var cmp = { orig: null, ydesc: function (a, b) { return b.y - a.y; }, yasc: function (a, b) { return (a.y || 9999) - (b.y || 9999); }, az: function (a, b) { return a.titre.localeCompare(b.titre, 'fr'); } }[state.sort];
    if (cmp) res = res.slice().sort(cmp);
    var out = '';
    if (state.group === 'none') out = '<ul class="lg-l flat">' + res.map(row).join('') + '</ul>';
    else {
      var keyf = { rubrique: function (o) { return o.rub; }, source: function (o) { return o.src; }, territoire: function (o) { return o.ter || '(sans territoire)'; }, annee: function (o) { return o.y ? String(o.y) : '(sans année)'; }, type: function (o) { return o.type; } }[state.group], groups = [], gi = {};
      res.forEach(function (o) { var k = keyf(o); if (!(k in gi)) { gi[k] = groups.length; groups.push({ k: k, l: [] }); } groups[gi[k]].l.push(o); });
      if (state.group === 'annee') groups.sort(function (a, b) { return b.k.localeCompare(a.k); });
      out = groups.map(function (g) { var op = opened[state.group + g.k]; return '<section class="lg' + (op ? ' open' : '') + '"><button class="lg-h" aria-expanded="' + !!op + '" data-k="' + esc(state.group + g.k) + '"><span>' + esc(g.k) + '</span><em>' + g.l.length + '</em>' + A.icon('chev') + '</button><ul class="lg-l">' + g.l.map(row).join('') + '</ul></section>'; }).join('');
    }
    A.q('.l-count', root).innerHTML = '<b>' + res.length + '</b> document' + (res.length > 1 ? 's' : '') + ' sur ' + (state.scope ? collect().filter(state.scope).length : collect().length);
    A.q('.l-out', root).innerHTML = out || '<p class="empty">Aucun document ne correspond.</p>';
  }
  /* périmètres des bibliothèques dédiées (fenêtres Metis / Archipels) */
  var OM = /archipel|outre-mer|calédonie|polynésie|guyane|mayotte|réunion|martinique|guadeloupe|saint-martin|saint-pierre/i;
  var SCOPES = {
    metis: function (o) { return o.src === 'Metis'; },
    archipels: function (o) { return o.src === 'Territoires' || (o.src === 'Metis' && OM.test(o.titre + ' ' + o.desc)); }
  };
  Pn.custom['bibliotheque'] = function (def) {
    var scope = SCOPES[def.scope], c = A.chap('mediatheque'), db = collect(), years = {};
    db.forEach(function (o) { if (o.y) years[o.y] = 1; });
    var ysel = '<option value="">Toutes</option><option value="2020+">2020 et après</option><option value="2015">2015 à 2019</option><option value="old">Avant 2015</option><option value="none">Sans année</option>';
    var tools = scope
      ? '<div class="a-tools"><div class="a-row a-sel"><label>Type de document<select data-f="type">' + opts(uniq('type', scope), 'Tous') + '</select></label></div><p class="l-count"></p></div>'
      : '<div class="a-tools"><div class="a-row"><label class="a-search"><span class="sr">Rechercher</span><input type="search" placeholder="Rechercher un titre, un auteur, un thème…" data-f="q" autocomplete="off"></label></div>' +
        '<div class="chips l-src" role="group" aria-label="Source"><button class="on" data-src="">Toutes les sources</button>' + uniq('src').map(function (x) { return '<button data-src="' + esc(x[0]) + '">' + esc(x[0]) + ' <em>' + x[1] + '</em></button>'; }).join('') + '</div>' +
        '<div class="a-row a-sel"><label>Type de document<select data-f="type">' + opts(uniq('type'), 'Tous') + '</select></label><label>Territoire<select data-f="ter">' + opts(uniq('ter'), 'Tous') + '</select></label><label>Année<select data-f="year">' + ysel + '</select></label>' +
        '<label>Trier par<select data-f="sort"><option value="orig">Ordre de la bibliothèque</option><option value="ydesc">Année, récents d\'abord</option><option value="yasc">Année, anciens d\'abord</option><option value="az">Titre A → Z</option></select></label>' +
        '<label>Regrouper par<select data-f="group"><option value="rubrique">Rubrique</option><option value="source">Source</option><option value="territoire">Territoire</option><option value="type">Type de document</option><option value="annee">Année</option><option value="none">Aucun groupe</option></select></label></div>' +
        '<div class="a-bar"><p class="l-count"></p><span><button class="btn-s" data-fold="1">Tout replier</button></span></div></div>';
    var intro = scope ? '' : (function () { var md = (c.blocs || []).filter(function (b) { return b.type === 'texte'; }).map(function (b) { return b.md; }).join('\n\n'); return md ? '<div class="prose l-intro">' + A.md(md) + '</div>' : ''; })();
    var html = '<div class="lib-app' + (scope ? ' scoped' : '') + '">' + intro + tools + '<div class="l-out"></div></div>';
    return { title: def.titre, kicker: def.kicker, html: html, wide: true, after: function (root) {
      var state = { q: '', type: '', src: '', ter: '', year: '', sort: 'orig', group: scope ? 'type' : 'rubrique', scope: scope }, collapsed = {};
      var app = A.q('.lib-app', root); render(app, state, collapsed);
      app.addEventListener('input', function (e) { var f = e.target.dataset.f; if (!f) return; state[f] = e.target.value; clearTimeout(app._t); app._t = setTimeout(function () { render(app, state, collapsed); }, f === 'q' ? 160 : 0); });
      app.addEventListener('click', function (e) {
        var b;
        if ((b = e.target.closest('[data-src]'))) { state.src = b.dataset.src; A.qa('.l-src button', app).forEach(function (x) { x.classList.toggle('on', x === b); }); return render(app, state, collapsed); }
        if ((b = e.target.closest('.lg-h'))) { var k = b.dataset.k; collapsed[k] = !collapsed[k]; b.setAttribute('aria-expanded', !!collapsed[k]); b.parentNode.classList.toggle('open', !!collapsed[k]); return; }
        if ((b = e.target.closest('[data-fold]'))) { A.qa('.lg-h', app).forEach(function (h) { collapsed[h.dataset.k] = false; }); render(app, state, collapsed); }
      });
    } };
  };
})();
