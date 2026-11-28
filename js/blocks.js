/* blocks.js — rendu de tous les types de blocs de contenu (spec) + interactions */
(function () {
  var A = window.A, esc = A.esc, md = A.md, t = A.t;
  var R = A.blocks = {};
  var WIDE = { tableau: 1, gantt: 1, jours: 1, convergence: 1, entretiens: 1, bibliotheque: 1, triangle: 1, onglets: 1, etapes: 1, frise_parcours: 0, formulaire: 0 };

  function wrap(type, inner, extra) {
    return '<div class="blk blk-' + type + ' rv' + (WIDE[type] ? ' wide' : '') + (extra ? ' ' + extra : '') + '">' + inner + '</div>';
  }
  A.renderBlocks = function (blocs) {
    return (blocs || []).map(function (b) { var f = R[b.type]; return f ? f(b) : ''; }).join('');
  };

  R.texte = function (b) { return wrap('texte', '<div class="prose">' + md(b.md) + '</div>'); };

  R.citation = function (b) {
    var src = b.source ? esc(b.source) : '';
    if (b.url && A.safeUrl(b.url)) src = '<a href="' + esc(A.safeUrl(b.url)) + '" target="_blank" rel="noopener">' + (src || 'source') + '</a>';
    return wrap('citation', '<blockquote><p>' + A.inline(b.texte) + '</p><footer>' + (b.auteur ? '<cite>' + esc(b.auteur) + '</cite>' : '') + (src ? '<span class="src">' + src + '</span>' : '') + '</footer></blockquote>');
  };

  R.encadre = function (b) {
    var st = /ingenierie|alerte|note/.test(b.style || '') ? b.style : 'note';
    return wrap('encadre', '<aside class="encadre st-' + st + '">' + (b.titre ? '<h4>' + esc(b.titre) + '</h4>' : '') + '<div class="prose">' + md(b.md) + '</div></aside>');
  };

  /* --- chiffres : compteurs animés --- */
  function numParts(v) {
    if (typeof v === 'number') return { n: v, dec: (String(v).split('.')[1] || '').length };
    var s = String(v == null ? '' : v).trim();
    if (/^[\d\s .,]+$/.test(s) && /\d/.test(s)) {
      var clean = s.replace(/[\s ]/g, '').replace(',', '.');
      if (/^\d{1,3}(\.\d{3})+$/.test(clean)) clean = clean.replace(/\./g, '');
      var dec = (clean.split('.')[1] || '').length;
      return { n: parseFloat(clean), dec: dec };
    }
    return null;
  }
  A.figureHTML = function (it) {
    var np = numParts(it.valeur);
    var val = np && isFinite(np.n) ? '<span class="count" data-to="' + np.n + '" data-dec="' + np.dec + '" data-yr="' + (np.n > 1900 && np.n < 2100 && !np.dec ? 1 : 0) + '">0</span>' : '<span>' + esc(it.valeur) + '</span>';
    return '<div class="fig"><div class="fig-v">' + (it.prefixe ? '<span class="pre">' + esc(it.prefixe) + '</span>' : '') + val + (it.suffixe ? '<span class="suf">' + esc(it.suffixe) + '</span>' : '') + '</div><div class="fig-l">' + esc(it.label) + '</div>' + (it.source ? '<div class="fig-s">' + esc(it.source) + '</div>' : '') + '</div>';
  };
  R.chiffres = function (b) { return wrap('chiffres', '<div class="figs n' + (b.items || []).length + '">' + (b.items || []).map(A.figureHTML).join('') + '</div>'); };

  R.cartes = function (b) {
    var cols = b.colonnes || 3;
    return wrap('cartes', '<div class="cards c' + cols + '">' + (b.items || []).map(function (it, i) {
      var ic = it.icone ? A.symbolSVG(A.resolveSymbol(it.icone), 'card-ic') : '';
      return '<article class="card" style="--i:' + i + '">' + ic + (it.tag ? '<span class="tag">' + esc(it.tag) + '</span>' : '') + '<h4>' + esc(it.titre) + '</h4><p>' + A.inline(it.texte) + '</p></article>';
    }).join('') + '</div>');
  };

  R.etapes = function (b) {
    return wrap('etapes', '<ol class="steps">' + (b.items || []).map(function (it, i) {
      return '<li style="--i:' + i + '"><span class="dot"></span>' + (it.date ? '<time>' + esc(it.date) + '</time>' : '') + '<h4>' + esc(it.titre) + '</h4><p>' + A.inline(it.texte) + '</p></li>';
    }).join('') + '</ol>');
  };

  R.tableau = function (b) {
    var id = 'tb' + Math.random().toString(36).slice(2, 7);
    return wrap('tableau', (b.titre ? '<h4 class="blk-title">' + esc(b.titre) + '</h4>' : '') +
      '<div class="tbl-tools"><input type="search" class="tbl-filter" placeholder="' + esc(t('grille_filtre')) + '" aria-label="' + esc(t('grille_filtre')) + '"></div>' +
      '<div class="tbl-scroll"><table class="tbl" id="' + id + '"><thead><tr>' + (b.colonnes || []).map(function (c, i) { return '<th scope="col" data-col="' + i + '" tabindex="0">' + esc(c) + '<i></i></th>'; }).join('') + '</tr></thead><tbody>' +
      (b.lignes || []).map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td data-label="' + esc((b.colonnes || [])[i] || '') + '">' + A.inline(c) + '</td>'; }).join('') + '</tr>'; }).join('') +
      '</tbody></table></div>' + (b.note ? '<p class="note">' + esc(b.note) + '</p>' : ''));
  };

  R.onglets = function (b) {
    var id = 'on' + Math.random().toString(36).slice(2, 7);
    return wrap('onglets', '<div class="tabs" data-tabs><div class="tablist" role="tablist">' + (b.items || []).map(function (it, i) {
      return '<button role="tab" id="' + id + 't' + i + '" aria-controls="' + id + 'p' + i + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + esc(it.titre) + '</button>';
    }).join('') + '</div>' + (b.items || []).map(function (it, i) {
      return '<div class="tabpanel" role="tabpanel" id="' + id + 'p' + i + '" aria-labelledby="' + id + 't' + i + '"' + (i ? ' hidden' : '') + '>' + A.renderBlocks(it.blocs).replace(/\brv\b/g, 'rv in') + '</div>';
    }).join('') + '</div>');
  };

  R.accordeon = function (b) {
    return wrap('accordeon', '<div class="acc">' + (b.items || []).map(function (it, i) {
      return '<div class="acc-i"><button class="acc-h" aria-expanded="false"><span>' + esc(it.titre) + '</span>' + A.icon('plus') + '</button><div class="acc-b"><div><div class="prose">' + md(it.md) + '</div></div></div></div>';
    }).join('') + '</div>');
  };

  R.formulaire = function (b) {
    var n = 0;
    return wrap('formulaire', '<article class="form"><header><span class="form-k">Fiche d\'entretien</span><h4>' + esc(b.titre) + '</h4><dl>' +
      (b.public ? '<div><dt>' + esc(t('public')) + '</dt><dd>' + esc(b.public) + '</dd></div>' : '') + (b.duree ? '<div><dt>' + esc(t('duree')) + '</dt><dd>' + esc(b.duree) + '</dd></div>' : '') + '</dl></header>' +
      (b.sections || []).map(function (s, si) {
        return '<section><h5><span>' + (si + 1) + '</span>' + esc(s.titre) + '</h5><ol>' + (s.questions || []).map(function (q) { n++; return '<li><i>Q' + n + '</i>' + A.inline(q) + '</li>'; }).join('') + '</ol></section>';
      }).join('') + '</article>');
  };

  R.theses = function (b) {
    return wrap('theses', '<div class="theses">' + (b.items || []).map(function (it, i) {
      return '<article class="these" style="--i:' + i + '"><span class="these-n">' + String(i + 1).padStart(2, '0') + '</span><span class="q">“</span><h4>' + esc(it.these) + '</h4><p>' + A.inline(it.argument) + '</p>' +
        (it.question ? '<div class="these-q"><b>' + esc(t('question')) + '</b>' + esc(it.question) + '</div>' : '') + '</article>';
    }).join('') + '</div>');
  };

  /* --- gantt --- */
  function ym(s) { var p = String(s).split('-'); return +p[0] * 12 + (+p[1] - 1); }
  var MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  R.gantt = function (b) {
    var a = ym(b.debut), z = ym(b.fin) + 1, N = z - a, rows = b.lignes || [];
    var head = '', years = '';
    for (var m = a; m < z; m++) { if ((m % 12) % 3 === 0 || (m === a && (3 - (m % 12) % 3) > 1)) head += '<span style="left:' + ((m - a) / N * 100) + '%">' + MOIS[m % 12] + (((m % 12) === 0 || m === a) ? ' ' + Math.floor(m / 12) : '') + '</span>'; }
    var y0 = Math.floor(a / 12), y1 = Math.floor((z - 1) / 12);
    for (var y = y0; y <= y1; y++) { var s = Math.max(a, y * 12), e = Math.min(z, (y + 1) * 12); if ((e - s) / N > .1) years += '<span style="left:' + ((s - a) / N * 100) + '%;width:' + ((e - s) / N * 100) + '%">' + y + '</span>'; }
    var grid = ''; for (var q = a; q < z; q++) if ((q % 12) % 3 === 0) grid += '<i style="left:' + ((q - a) / N * 100) + '%"></i>';
    var groups = [], gi = {}; rows.forEach(function (r) { if (!(r.groupe in gi)) { gi[r.groupe] = groups.length; groups.push(r.groupe); } });
    var html = '<div class="gantt"><div class="g-head"><div class="g-gl"></div><div class="g-lab"></div><div class="g-scale"><div class="g-years">' + years + '</div><div class="g-months">' + head + '</div></div></div>';
    /* une rangée par groupe : le nom (Brique 1, 2, 3) est écrit en vertical dans une colonne à gauche */
    groups.forEach(function (name) {
      var g = gi[name];
      html += '<div class="g-grp g' + (g % 4) + '"><div class="g-gl"><span>' + esc(name) + '</span></div><div class="g-rows">';
      rows.forEach(function (r, i) {
        if (r.groupe !== name) return;
        var s = ym(r.debut), e = ym(r.fin) + 1;
        html += '<div class="g-row" style="--i:' + i + '"><div class="g-lab">' + esc(r.tache) + '</div><div class="g-track">' + grid +
          (r.etoile ? '<b class="g-star" style="left:' + ((s - a + .5) / N * 100) + '%" title="' + esc(r.tache + ' — ' + r.debut) + '" role="img" aria-label="Jalon participatif">★</b>'
            : r.jalon ? '<b class="g-ms" style="left:' + ((s - a + .5) / N * 100) + '%" title="' + esc(r.tache + ' — ' + r.debut) + '"></b>'
            : '<b class="g-bar" style="left:' + ((s - a) / N * 100) + '%;width:' + ((e - s) / N * 100) + '%" title="' + esc(r.tache + ' — ' + r.debut + ' → ' + r.fin) + '"></b>') + '</div></div>';
      });
      html += '</div></div>';
    });
    if (b.legende_etoile) html += '<p class="g-note g-star-leg"><b class="g-star-i">★</b> ' + esc(b.legende_etoile.replace(/^★\s*/, '')) + '</p>';
    if (b.legende) html += '<p class="g-note">' + esc(b.legende) + '</p>';
    return wrap('gantt', html + '</div>');
  };

  R.jours = function (b) {
    var ser = b.series || [], rows = b.lignes || [], tot = 0, max = 0;
    var sums = ser.map(function () { return 0; });
    rows.forEach(function (r) { var s = r.valeurs.reduce(function (x, y) { return x + y; }, 0); max = Math.max(max, s); tot += s; r.valeurs.forEach(function (v, i) { sums[i] += v; }); });
    var unit = b.unite || t('jours');
    var html = '<div class="days"><div class="legend">' + ser.map(function (s, i) { return '<span class="k' + i + '"><i></i>' + esc(s) + '</span>'; }).join('') + '</div>';
    rows.forEach(function (r, ri) {
      var s = r.valeurs.reduce(function (x, y) { return x + y; }, 0);
      html += '<div class="d-row" style="--i:' + ri + '"><div class="d-lab">' + esc(r.action) + '</div><div class="d-bar" style="width:' + (s / max * 100) + '%">' +
        r.valeurs.map(function (v, i) { return v ? '<b class="k' + i + '" style="flex:' + v + '" title="' + esc(ser[i] + ' : ' + v + ' ' + unit) + '"><em>' + v + '</em></b>' : ''; }).join('') + '</div><div class="d-tot">' + s + '</div></div>';
    });
    html += '<div class="d-row d-sum"><div class="d-lab">' + esc(typeof b.total === 'string' ? b.total : t('total')) + '</div><div class="d-sums">' + ser.map(function (s, i) { return '<span class="k' + i + '"><i></i>' + sums[i] + '</span>'; }).join('') + '</div><div class="d-tot">' + tot + ' ' + esc(unit) + '</div></div></div>';
    return wrap('jours', html);
  };

  R.convergence = function (b) {
    return wrap('convergence', '<div class="conv" data-links="' + esc(JSON.stringify(b.liens || [])) + '"><svg class="conv-svg" aria-hidden="true"></svg><ul class="conv-l">' +
      (b.objectifs || []).map(function (o, i) { return '<li data-i="' + i + '">' + esc(o) + '</li>'; }).join('') + '</ul><ul class="conv-r">' +
      (b.briques || []).map(function (o, i) { return '<li data-i="' + i + '">' + esc(o) + '</li>'; }).join('') + '</ul></div>');
  };

  R.triangle = function (b) {
    var s = b.sommaires || b.sommets || [];
    function two(txt) { var w = String(txt).split(' '); if (w.length < 3) return [txt, '']; var h = Math.ceil(w.length / 2); return [w.slice(0, h).join(' '), w.slice(h).join(' ')]; }
    var pts = [[260, 70], [70, 350], [450, 350]], c = [260, 250];
    var edges = [[0, 1], [1, 2], [2, 0]];
    var svg = '<svg class="tri-svg" viewBox="0 0 520 430" role="img" aria-label="' + esc((s || []).join(' · ')) + '">' +
      edges.map(function (e, i) { return '<line class="tri-edge e' + i + '" x1="' + pts[e[0]][0] + '" y1="' + pts[e[0]][1] + '" x2="' + pts[e[1]][0] + '" y2="' + pts[e[1]][1] + '"/>'; }).join('') +
      pts.map(function (p, i) { return '<line class="tri-spoke" x1="' + p[0] + '" y1="' + p[1] + '" x2="' + c[0] + '" y2="' + c[1] + '"/>'; }).join('') +
      '<circle class="tri-ring r1" cx="260" cy="250" r="46"/><circle class="tri-ring r2" cx="260" cy="250" r="46"/>' +
      '<circle class="tri-core" cx="260" cy="250" r="46"/><text class="tri-c" x="260" y="256" text-anchor="middle">' + esc(b.centre || '') + '</text>' +
      pts.map(function (p, i) { var l = two(s[i] || ''); var dy = i === 0 ? -34 : 38; return '<circle class="tri-node" cx="' + p[0] + '" cy="' + p[1] + '" r="9"/><circle class="tri-halo" cx="' + p[0] + '" cy="' + p[1] + '" r="9"/><text class="tri-t" x="' + p[0] + '" y="' + (p[1] + dy) + '" text-anchor="middle">' + esc(l[0]) + '</text>' + (l[1] ? '<text class="tri-t" x="' + p[0] + '" y="' + (p[1] + dy + 20) + '" text-anchor="middle">' + esc(l[1]) + '</text>' : ''); }).join('') +
      '<circle class="tri-dot" r="4"><animateMotion dur="9s" repeatCount="indefinite" path="M260 70L70 350L450 350Z"/></circle>' +
      '<circle class="tri-dot d2" r="3"><animateMotion dur="9s" begin="-4.5s" repeatCount="indefinite" path="M260 70L450 350L70 350Z"/></circle></svg>';
    return wrap('triangle', '<div class="tri" data-phase="0">' + svg + '<ol class="tri-ph">' + (b.phases || []).map(function (p, i) { return '<li><button data-ph="' + i + '"' + (i === 0 ? ' class="on"' : '') + '><i>' + (i + 1) + '</i>' + esc(p) + '</button></li>'; }).join('') + '</ol></div>');
  };

  R.entretiens = function (b) {
    var ser = b.series || [], tot = ser.reduce(function (x, s) { return x + (+s.nb || 0); }, 0);
    return wrap('entretiens', '<div class="itw-viz"><div class="itw-total"><b class="count" data-to="' + tot + '" data-dec="0">0</b><span>entretiens</span></div><div class="itw-line">' + ser.map(function (s, i) {
      var dots = ''; for (var k = 0; k < (+s.nb || 0); k++) dots += '<i style="--k:' + k + '"></i>';
      return '<div class="wave" style="--i:' + i + '"><div class="wave-h"><span class="w-n">' + esc(s.nom) + '</span><time>' + esc(s.periode) + '</time></div><div class="dots">' + dots + '</div><p>' + esc(s.cibles) + '</p></div>';
    }).join('<span class="wave-arrow"></span>') + '</div></div>');
  };

  R.bibliotheque = function (b) {
    var items = b.items || [], types = [];
    items.forEach(function (it) { if (it.type && types.indexOf(it.type) < 0) types.push(it.type); });
    return wrap('bibliotheque', '<div class="lib" data-lib>' + (types.length > 1 ? '<div class="chips"><button class="on" data-f="">' + esc(t('tout')) + '</button>' + types.map(function (x) { return '<button data-f="' + esc(x) + '">' + esc(x) + '</button>'; }).join('') + '</div>' : '') +
      '<div class="lib-grid">' + items.map(function (it, i) {
        var u = A.safeUrl(it.url), local = /^assets\//.test(u);
        return '<article class="doc" data-type="' + esc(it.type || '') + '" style="--i:' + i + '"><div class="doc-top"><span class="tag">' + esc(it.type || '') + '</span><time>' + esc(it.date || '') + '</time></div><h4>' + esc(it.titre) + '</h4><p>' + A.inline(it.description || '') + '</p>' +
          (u ? '<a class="btn-s" href="' + esc(u) + '" target="_blank" rel="noopener">' + (local ? A.icon('doc') + esc(t('ouvrir')) : A.icon('ext') + esc(t('ouvrir'))) + '</a>' : '') + '</article>';
      }).join('') + '</div></div>');
  };

  R.frise_parcours = function (b) {
    /* liens : toujours le même format, un petit lien à droite qui affiche la destination (jamais de lien dans le corps du texte) */
    function dest(url) { return String(url || '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/+$/, ''); }
    function link(url) { var u = A.safeUrl(url); return u ? '<a class="jr-a" href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(dest(url)) + '</a>' : ''; }
    return wrap('frise_parcours', '<ol class="journey tl">' + (b.items || []).map(function (it, i) {
      var role = it.role ? '<p class="jr-r">' + esc(it.role) + '</p>' : '';
      /* un point = l'intitulé, le récit en gris clair, puis (en bas) le lien qui affiche le domaine ; "centre" = lien seul, centré entre deux points */
      var puces = it.puces ? '<ul class="jr-l">' + it.puces.map(function (x) {
        if (x.centre) return '<li class="jr-c">' + link(x.url) + '</li>';
        return '<li><span class="jr-t">' + A.inline(x.texte) + '</span>' + (x.detail ? '<span class="jr-d">' + A.inline(x.detail) + '</span>' : '') + link(x.url) + '</li>';
      }).join('') + '</ul>' : '';
      return '<li style="--i:' + i + '"><span class="yr">' + esc(it.annee) + '</span><i class="tl-dot" aria-hidden="true"></i><div class="tl-b">' + role + '<h4 class="tl-h"><span>' + esc(it.titre) + '</span></h4>' + (it.texte ? '<p>' + A.inline(it.texte) + '</p>' : '') + puces + (it.url ? '<div class="jr-f">' + link(it.url) + '</div>' : '') + '</div></li>';
    }).join('') + '</ol>');
  };

  /* ===================== interactions (délégation) ===================== */
  A.bindBlocks = function (root) {
    root.addEventListener('click', function (e) {
      var tb = e.target.closest('[data-tabs] [role=tab]');
      if (tb) return selectTab(tb);
      var ah = e.target.closest('.acc-h');
      if (ah) { var open = ah.getAttribute('aria-expanded') === 'true'; ah.setAttribute('aria-expanded', !open); ah.parentNode.classList.toggle('open', !open); return; }
      var th = e.target.closest('.tbl th');
      if (th) return sortTable(th);
      var chip = e.target.closest('[data-lib] .chips button');
      if (chip) { var lib = chip.closest('[data-lib]'); A.qa('.chips button', lib).forEach(function (c) { c.classList.toggle('on', c === chip); }); A.qa('.doc', lib).forEach(function (d) { d.hidden = !!chip.dataset.f && d.dataset.type !== chip.dataset.f; }); return; }
      var ph = e.target.closest('.tri-ph button');
      if (ph) { setPhase(ph.closest('.tri'), +ph.dataset.ph, true); }
    });
    root.addEventListener('keydown', function (e) {
      var tb = e.target.closest('[data-tabs] [role=tab]');
      if (tb && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
        var all = A.qa('[role=tab]', tb.parentNode), i = all.indexOf(tb) + (e.key === 'ArrowRight' ? 1 : -1);
        var nx = all[(i + all.length) % all.length]; nx.focus(); selectTab(nx); e.preventDefault();
      }
      var th = e.target.closest('.tbl th');
      if (th && (e.key === 'Enter' || e.key === ' ')) { sortTable(th); e.preventDefault(); }
    });
    root.addEventListener('input', function (e) {
      if (!e.target.classList.contains('tbl-filter')) return;
      var q = e.target.value.toLowerCase(), tbl = e.target.closest('.blk').querySelector('.tbl');
      A.qa('tbody tr', tbl).forEach(function (tr) { tr.hidden = q && tr.textContent.toLowerCase().indexOf(q) < 0; });
    });
    root.addEventListener('mouseover', function (e) {
      var td = e.target.closest('.tbl td');
      A.qa('.tbl .hl').forEach(function (x) { x.classList.remove('hl'); });
      if (td) { td.parentNode.classList.add('hl'); }
    });
  };
  function selectTab(tb) {
    var list = tb.parentNode, box = list.parentNode;
    A.qa('[role=tab]', list).forEach(function (b) { var on = b === tb; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
    A.qa(':scope > .tabpanel', box).forEach(function (p) { p.hidden = p.id !== tb.getAttribute('aria-controls'); });
  }
  function sortTable(th) {
    var tbl = th.closest('table'), i = +th.dataset.col, asc = th.dataset.dir !== 'asc';
    A.qa('th', tbl).forEach(function (x) { delete x.dataset.dir; });
    th.dataset.dir = asc ? 'asc' : 'desc';
    var body = tbl.tBodies[0], rows = A.qa('tr', body);
    rows.sort(function (a, b) { var x = a.cells[i].textContent, y = b.cells[i].textContent, nx = parseFloat(x), ny = parseFloat(y); var c = (!isNaN(nx) && !isNaN(ny)) ? nx - ny : x.localeCompare(y, 'fr'); return asc ? c : -c; });
    rows.forEach(function (r) { body.appendChild(r); });
  }
  function setPhase(tri, i, user) {
    tri.dataset.phase = i;
    A.qa('.tri-ph button', tri).forEach(function (b, k) { b.classList.toggle('on', k === i); });
    if (user) tri._manual = Date.now();
  }

  /* Initialisations par bloc quand il entre à l'écran */
  A.activateBlock = function (el) {
    A.qa('.count', el).forEach(A.runCounter);
    if (el.querySelector('.conv')) A.layoutConv(el.querySelector('.conv'), true);
    var tri = el.querySelector('.tri');
    if (tri && !tri._iv) { var n = A.qa('.tri-ph button', tri).length; tri._iv = setInterval(function () { if (!A.reduced && (!tri._manual || Date.now() - tri._manual > 7000) && document.contains(tri)) setPhase(tri, (+tri.dataset.phase + 1) % n); }, 2800); }
  };
  A.runCounter = function (c) {
    if (c._done) return; c._done = true;
    var to = +c.dataset.to, dec = +c.dataset.dec, yr = c.dataset.yr === '1';
    var fmt = function (v) { return yr ? String(Math.round(v)) : A.fmtNum(v, dec); };
    if (A.reduced) { c.textContent = fmt(to); return; }
    var o = { v: yr ? to - 40 : 0 };
    gsap.to(o, { v: to, duration: 1.8, ease: 'power3.out', onUpdate: function () { c.textContent = fmt(o.v); }, onComplete: function () { c.textContent = fmt(to); } });
  };

  /* Schéma de convergence : calcule les courbes d'après les positions DOM */
  A.layoutConv = function (conv, animate) {
    var svg = conv.querySelector('.conv-svg'), L = A.qa('.conv-l li', conv), Rr = A.qa('.conv-r li', conv), links = JSON.parse(conv.dataset.links || '[]');
    var cb = conv.getBoundingClientRect(); if (!cb.width) return;
    svg.setAttribute('viewBox', '0 0 ' + cb.width + ' ' + cb.height); svg.setAttribute('width', cb.width); svg.setAttribute('height', cb.height);
    var vertical = getComputedStyle(conv).flexDirection === 'column';
    var html = '';
    links.forEach(function (lk, i) {
      var a = L[lk[0]], b = Rr[lk[1]]; if (!a || !b) return;
      var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(), d;
      if (vertical) { var x1 = ra.left - cb.left + ra.width * (.3 + .4 * (i % 3) / 2), y1 = ra.bottom - cb.top, x2 = rb.left - cb.left + rb.width * (.2 + .6 * (lk[0] / Math.max(1, L.length - 1))), y2 = rb.top - cb.top, my = (y1 + y2) / 2; d = 'M' + x1 + ' ' + y1 + 'C' + x1 + ' ' + my + ' ' + x2 + ' ' + my + ' ' + x2 + ' ' + y2; }
      else { var x1 = ra.right - cb.left, y1 = ra.top - cb.top + ra.height / 2, x2 = rb.left - cb.left, y2 = rb.top - cb.top + rb.height / 2, mx = (x1 + x2) / 2; d = 'M' + x1 + ' ' + y1 + 'C' + mx + ' ' + y1 + ' ' + mx + ' ' + y2 + ' ' + x2 + ' ' + y2; }
      html += '<path class="cl cl' + lk[1] + '" pathLength="1" d="' + d + '" style="--d:' + (i * .18) + 's"/>';
      html += '<circle class="cp" r="2.6"><animateMotion dur="' + (4 + i % 3) + 's" begin="' + (i * .4) + 's" repeatCount="indefinite" path="' + d + '"/></circle>';
    });
    svg.innerHTML = html;
    if (animate) { conv.classList.remove('go'); void conv.offsetWidth; requestAnimationFrame(function () { conv.classList.add('go'); }); }
    else conv.classList.add('go');
  };
})();
