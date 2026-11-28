/* territory.js — fiches de la carte et données de terrain de la Brique 2. */
(function () {
  var A = window.A, Sky = A.sky, esc = A.esc, t = A.t, clamp = A.clamp;
  var T = A.territory = {}, TER = [], panel, curI = -1, lastFocusEl = null, open = false;
  var preview = -1, previewTimer = 0;

  var ODD = [['Pas de pauvreté', '#E5243B'], ['Faim « zéro »', '#DDA63A'], ['Bonne santé et bien-être', '#4C9F38'], ['Éducation de qualité', '#C5192D'], ['Égalité entre les sexes', '#FF3A21'], ['Eau propre et assainissement', '#26BDE2'], ['Énergie propre', '#FCC30B'], ['Travail décent et croissance', '#A21942'], ['Industrie et innovation', '#FD6925'], ['Inégalités réduites', '#DD1367'], ['Villes et communautés durables', '#FD9D24'], ['Consommation responsable', '#BF8B2E'], ['Lutte contre le changement climatique', '#3F7E44'], ['Vie aquatique', '#0A97D9'], ['Vie terrestre', '#56C02B'], ['Paix, justice et institutions', '#00689D'], ['Partenariats', '#19486A']];
  var CAT_COL = { culture: '#f2c46d', developpement: '#5fe1d9', hybride: '#c9a2ff', institution: '#9fb4d6', financeur: '#8fe388', recherche: '#ff9ec2' };

  function num(s) { if (s == null) return null; var m = String(s).replace(/ |\s/g, '').match(/-?\d+(?:[.,]\d+)?/); return m ? parseFloat(m[0].replace(',', '.')) : null; }
  function link(u, label) { u = A.safeUrl(u); return u ? '<a class="lk" href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(label || t('source')) + '</a>' : ''; }
  function fiab(f) { f = f || 'a_confirmer'; return '<span class="fiab f-' + esc(f) + '" title="' + esc(t('fiab_' + f)) + '"><i></i>' + esc(t('fiab_' + f)) + '</span>'; }
  function list(items, cls) { return '<ul class="' + (cls || 'plist') + '">' + (items || []).map(function (x) { return '<li>' + A.inline(typeof x === 'string' ? x : (x.nom || x.ref || '')) + '</li>'; }).join('') + '</ul>'; }

  /* ----------------------------- onglet 1 : dév -------------------------- */
  /* tuile compacte « titre + chiffre » ; le détail (unité, année, référence, source, lecture) s'ouvre dans un petit pop-up posé */
  var curInds = [];
  function indTile(ind, n) {
    var value = ind.valeur_affichee != null ? ind.valeur_affichee : (ind.valeur != null ? ind.valeur : '—');
    var nd = /trouv|n\.d/i.test(String(value)), long = !nd && String(value).length > 14;
    if (nd) value = 'n.d.';
    return '<button type="button" class="ind' + (nd ? ' nd' : '') + '" data-ind="' + n + '" aria-haspopup="dialog" aria-expanded="false"><span class="ind-name">' + esc(A.canonLabel(ind.label)) + '</span>' +
      '<span class="ind-v' + (long ? ' txt' : '') + (nd ? ' nd' : '') + '"><b>' + esc(value) + '</b>' + (long || nd ? '' : '<i>' + esc(ind.unite || '') + '</i>') + '</span></button>';
  }
  function indPopHtml(ind) {
    var value = ind.valeur_affichee != null ? ind.valeur_affichee : (ind.valeur != null ? ind.valeur : '—'), url = A.safeUrl(ind.url);
    var rows = [['Année', ind.annee], ['Référence nationale', ind.reference_france], ['Source', ind.source ? (url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(ind.source) + '</a>' : esc(ind.source)) : '']]
      .filter(function (r) { return r[1]; });
    return '<p class="ip-n">' + esc(A.canonLabel(ind.label)) + '</p><p class="ip-v"><b>' + esc(value) + '</b> <span>' + esc(ind.unite || '') + '</span></p><dl>' +
      rows.map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + (r[0] === 'Source' ? r[1] : esc(r[1])) + '</dd>'; }).join('') + '</dl>' +
      (ind.lecture ? '<p class="ip-l"><b>Lecture</b> ' + A.inline(ind.lecture) + '</p>' : '');
  }
  function ndv(i) { return /trouv|n\.d/i.test(String(i.valeur_affichee != null ? i.valeur_affichee : i.valeur)) ? 1 : 0; }
  function tabDev(tt) {
    var f = tt.fiche_developpement || {};
    function fold(title, html) {
      return '<details class="tp-fold"><summary>' + esc(title) + A.icon('chev') + '</summary><div>' + html + '</div></details>';
    }
    curInds = (f.indicateurs || []).slice().sort(function (a, b) { return ndv(a) - ndv(b); });
    return (f.synthese ? '<div class="prose tp-synth">' + A.md(f.synthese) + '</div>' : '') +
      ((f.enjeux_cles || []).length ? fold(t('enjeux'), '<ol class="stakes">' +
        f.enjeux_cles.map(function (x) { return '<li>' + A.inline(x) + '</li>'; }).join('') + '</ol>') : '') +
      '<div class="inds" aria-label="Indicateurs socio-économiques">' + curInds.map(indTile).join('') + '</div>' +
      ((f.odd_prioritaires || []).length ? fold(t('odd'), '<ul class="odds">' + f.odd_prioritaires.map(function (n) {
        var o = ODD[n - 1] || ['', '#888'];
        return '<li style="--c:' + o[1] + '"><b>' + n + '</b><span>' + esc(o[0]) + '</span></li>';
      }).join('') + '</ul>') : '');
  }
  /* pop-up d'un indicateur : fondu, posé près de la tuile ; un clic à côté (ou Échap) le ferme */
  var pop = null, popBtn = null;
  function closePop() {
    if (!pop) return;
    pop.classList.remove('on'); pop.hidden = true;
    if (popBtn) { popBtn.setAttribute('aria-expanded', 'false'); popBtn.classList.remove('sel'); }
    popBtn = null;
  }
  function openPop(btn) {
    if (popBtn === btn) { closePop(); return; }
    closePop();
    var ind = curInds[+btn.dataset.ind]; if (!ind) return;
    pop.innerHTML = indPopHtml(ind); pop.hidden = false;
    var pr = panel.getBoundingClientRect(), br = btn.getBoundingClientRect(), w = Math.min(320, pr.width - 24), left = clamp(br.left - pr.left + br.width / 2 - w / 2, 12, pr.width - w - 12);
    pop.style.width = w + 'px'; pop.style.left = left.toFixed(0) + 'px';
    var h = pop.offsetHeight, below = br.bottom - pr.top + 8, top = below + h > pr.height - 8 ? br.top - pr.top - h - 8 : below;
    pop.style.top = Math.max(8, top).toFixed(0) + 'px';
    pop.classList.toggle('up', top < br.top - pr.top);
    pop.style.setProperty('--ax', clamp(br.left - pr.left + br.width / 2 - left, 16, w - 16).toFixed(0) + 'px');
    void pop.offsetWidth; pop.classList.add('on');
    popBtn = btn; btn.setAttribute('aria-expanded', 'true'); btn.classList.add('sel');
  }

  /* ----------------------------- onglet 2 : A&S -------------------------- */
  function actorCard(a) {
    var pf = a.point_focal || {}, cat = a.categorie || 'hybride';
    var who = pf.nom ? '<b>' + esc(pf.nom) + '</b>' + (pf.fonction ? ' — ' + esc(pf.fonction) : '') : (pf.fonction ? esc(pf.fonction) : '<i>' + esc(t('non_trouve')) + '</i>');
    var ct = [];
    if (pf.email) ct.push('<a href="mailto:' + esc(pf.email) + '">' + esc(pf.email) + '</a>');
    if (pf.telephone) ct.push('<span>' + esc(pf.telephone) + '</span>');
    return '<article class="actor" data-cat="' + esc(cat) + '" style="--c:' + (CAT_COL[cat] || '#f2c46d') + '"><header><span class="cat"><i></i>' + esc(t('cat_' + cat) || cat) + '</span>' + fiab(a.fiabilite) + '</header><h5>' + esc(a.nom) + '</h5><p class="ty">' + esc(a.type || '') + '</p><p>' + A.inline(a.description || '') + '</p>' +
      (a.pratiques_as ? '<p class="pr"><b>A&amp;S</b> ' + A.inline(a.pratiques_as) + '</p>' : '') +
      '<div class="pf"><small>' + esc(t('point_focal')) + '</small><div>' + who + '</div>' + (ct.length ? '<div class="ct">' + ct.join(' · ') + '</div>' : '') + '</div>' +
      '<footer>' + (a.site ? link(a.site, t('site')) : '') + ((a.sources && a.sources[0]) ? link(a.sources[0], t('source')) : '') + '</footer></article>';
  }
  function fieldActors(tt) {
    var f = tt.fiche_as || {}, ac = f.acteurs || [], cats = [];
    ac.forEach(function (a) { if (a.categorie && cats.indexOf(a.categorie) < 0) cats.push(a.categorie); });
    return (f.ecosysteme_institutionnel ? '<div class="tp-sec"><h4>' + esc(t('ecosysteme')) + '</h4><div class="prose">' + A.md(f.ecosysteme_institutionnel) + '</div></div>' : '') +
      '<div class="tp-sec"><h4>' + esc(t('acteurs')) + ' <em>' + ac.length + '</em></h4><div class="chips" data-actors><button class="on" data-f="">' + esc(t('tous')) + '</button>' + cats.map(function (c) { return '<button data-f="' + esc(c) + '" style="--c:' + (CAT_COL[c] || '#f2c46d') + '"><i></i>' + esc(t('cat_' + c) || c) + '</button>'; }).join('') + '</div><div class="actors">' + ac.map(actorCard).join('') + '</div></div>';
  }

  function artsContext(tt) {
    var f = tt.fiche_as || {};
    return '<div class="tp-sec"><div class="prose lead">' + (tt.accroche ? '<p>' + A.inline(tt.accroche) + '</p>' : '') +
      A.md(f.synthese || '') + '</div></div>' +
      '<div class="tp-sec"><div class="tri-cols"><div><h4>' + esc(t('pratiques')) + '</h4>' + list(f.pratiques) + '</div><div><h4>' + esc(t('difficultes')) + '</h4>' + list(f.difficultes) + '</div><div><h4>' + esc(t('conditions')) + '</h4>' + list(f.conditions_developpement) + '</div></div></div>' +
      ((f.politiques_financements || []).length ? '<div class="tp-sec"><h4>' + esc(t('politiques')) + '</h4><ul class="pol">' + f.politiques_financements.map(function (p) { return '<li><b>' + esc(p.nom) + '</b><span>' + A.inline(p.description || '') + '</span>' + link(p.url, t('ouvrir')) + '</li>'; }).join('') + '</ul></div>' : '') +
      ((f.precedents_metis || []).length ? '<div class="tp-sec"><div class="encadre st-ingenierie"><h4>' + esc(t('precedents')) + '</h4>' + list(f.precedents_metis) + '</div></div>' : '');
  }

  /* ----------------------------- onglet 3 : entités ---------------------- */
  function tabEnt(tt) {
    var es = tt.entites_a_convier || [], org = tt.organisateur_recommande, no = es.filter(function (e) { return e.role_atelier === 'organisateur_potentiel'; }).length;
    return (org ? '<div class="tp-sec"><div class="orga"><span class="orga-k">' + esc(t('organisateur')) + '</span><h4>' + esc(org.nom) + '</h4><p>' + A.inline(org.justification || '') + '</p>' + (org.alternative ? '<p class="alt"><b>' + esc(t('alternative')) + '</b> ' + esc(org.alternative) + '</p>' : '') + '</div></div>' : '') +
      '<div class="tp-sec"><div class="ent-bar"><div class="legend"><span class="o"><i></i>' + esc(t('leg_orga')) + ' <em>' + no + '</em></span><span class="g"><i></i>' + esc(t('leg_invite')) + ' <em>' + (es.length - no) + '</em></span></div><button class="btn-s" data-csv>' + A.icon('down') + esc(t('export_csv')) + '</button></div>' +
      '<ul class="ents">' + es.map(function (e) {
        var o = e.role_atelier === 'organisateur_potentiel';
        return '<li class="ent' + (o ? ' org' : '') + '"><i class="pt"></i><div><b>' + esc(e.nom) + '</b><small>' + esc(e.type || '') + (o ? ' · ' + esc(t('leg_orga')) : '') + '</small><p>' + A.inline(e.justification || '') + '</p><div class="ent-l">' + (e.contact ? '<span>' + esc(e.contact) + '</span>' : '') + link(e.url, t('site')) + '</div></div></li>';
      }).join('') + '</ul></div>';
  }

  /* ----------------------------- onglet 4 : itw + biblio ------------------ */
  function tabItw(tt) {
    var f = tt.fiche_as || {}, it = f.itw_strategiques || [], bib = f.bibliographie || [];
    return '<div class="tp-sec"><h4>' + esc(t('itw_titre')) + '</h4><div class="itws">' + it.map(function (p, i) {
      return '<article class="itw"><span class="itw-n">' + (i + 1) + '</span><span class="tag">' + esc(p.profil || '') + '</span><h5>' + esc(p.nom) + '</h5><p class="fn">' + esc(p.fonction || '') + '</p><p><b>' + esc(t('pourquoi')) + '</b> ' + A.inline(p.pourquoi || '') + '</p><footer>' + (p.contact ? '<span>' + esc(t('contact')) + ' : ' + esc(p.contact) + '</span>' : '<span class="mut">' + esc(t('contact')) + ' : ' + esc(t('non_trouve')) + '</span>') + link(p.source, t('source')) + '</footer></article>';
    }).join('') + '</div></div>' +
      '<div class="tp-sec"><h4>' + esc(t('bibliographie')) + ' <em>' + bib.length + '</em></h4><ol class="biblio">' + bib.map(function (b) { return '<li><span class="tag">' + esc(b.type || '') + '</span><span>' + A.inline(b.ref || '') + '</span>' + link(b.url, '↗') + '</li>'; }).join('') + '</ol></div>';
  }

  T.fieldworkHtml = function () {
    return '<section class="fieldwork" data-fieldwork><h3>Préparer le travail de terrain</h3>' +
      '<label>Territoire<select data-field-territory>' + (window.TERRITOIRES || []).map(function (tt, i) {
        return '<option value="' + i + '">' + esc(tt.nom) + '</option>';
      }).join('') + '</select></label><div data-field-data></div></section>';
  };

  T.bindFieldwork = function (root) {
    var fieldwork = A.q('[data-fieldwork]', root);
    if (!fieldwork) return;
    var select = A.q('[data-field-territory]', fieldwork), body = A.q('[data-field-data]', fieldwork);
    function section(title, html, expanded) {
      return '<details' + (expanded ? ' open' : '') + '><summary>' + esc(title) + A.icon('chev') +
        '</summary><div class="fieldwork-detail">' + html + '</div></details>';
    }
    function render() {
      var tt = TER[+select.value];
      if (!tt) return;
      body.innerHTML = section(t('t_ent'), tabEnt(tt), true) + section('Acteurs et écosystème', fieldActors(tt)) +
        section(t('t_itw'), tabItw(tt)) + section(t('t_as'), artsContext(tt));
    }
    select.addEventListener('change', render);
    fieldwork.addEventListener('click', function (e) {
      var chip = e.target.closest('[data-actors] button');
      if (chip) {
        A.qa('[data-actors] button', body).forEach(function (b) { b.classList.toggle('on', b === chip); });
        A.qa('.actor', body).forEach(function (a) { a.hidden = !!chip.dataset.f && a.dataset.cat !== chip.dataset.f; });
      }
      if (e.target.closest('[data-csv]')) exportCSV(TER[+select.value]);
    });
    render();
  };

  /* ------------------------------ panneau -------------------------------- */
  function buildPanel() {
    panel = A.q('#tpanel');
    panel.innerHTML = '<div class="tp-in"><header class="tp-head"><button type="button" class="tp-x" aria-label="Fermer">' + A.icon('close') + '</button><h3 id="tp-title" class="tp-nom"></h3><p class="tp-bassin"></p>' +
      '<p class="tp-meta"></p></header><div class="tp-body" data-lenis-prevent></div><div class="ind-pop" role="dialog" aria-label="Détail de l\'indicateur" hidden></div></div>';
    pop = A.q('.ind-pop', panel);
    panel.removeAttribute('aria-label');
    panel.setAttribute('aria-labelledby', 'tp-title');
    panel.setAttribute('tabindex', '-1');
    panel.addEventListener('click', function (e) {
      if (e.target.closest('.tp-x')) { T.close(); return; }
      var tile = e.target.closest('.ind[data-ind]');
      if (tile) openPop(tile); else if (!e.target.closest('.ind-pop')) closePop();
    });
    panel.addEventListener('keydown', function (e) { if (e.key === 'Escape' && popBtn) { e.stopPropagation(); popBtn.focus({ preventScroll: true }); closePop(); } });
    A.q('.tp-body', panel).addEventListener('scroll', closePop, { passive: true });
  }
  function fill(i) {
    var tt = TER[i];
    A.q('.tp-bassin', panel).textContent = tt.bassin || '';
    A.q('.tp-nom', panel).textContent = tt.nom;
    var meta = [tt.chef_lieu ? esc(t('chef_lieu')) + ' ' + esc(tt.chef_lieu) : '', tt.statut ? esc(tt.statut) : '', tt.fuseau ? esc(tt.fuseau) : ''].filter(Boolean);
    A.q('.tp-meta', panel).innerHTML = meta.join('<i> · </i>'); A.q('.tp-meta', panel).title = meta.join(' · ').replace(/<[^>]+>/g, '');
    var body = A.q('.tp-body', panel);
    var f = tt.fiche_developpement || {};
    closePop();
    body.innerHTML = (tt.accroche && !f.synthese ? '<p class="tp-acc">' + A.inline(tt.accroche) + '</p>' : '') + tabDev(tt);
    body.scrollTop = 0;
  }

  function selectMapTerritory(i) {
    A.qa('.ou-list [data-terr]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(+b.dataset.terr === i));
    });
    Sky.selectTerritory(i);
  }

  function cancelPreview() {
    clearTimeout(previewTimer);
    preview = -1;
  }

  function allowPreview() {
    return A.story.outreHold && !A.dash.current();
  }

  function previewTerritory(i, button) {
    if (!allowPreview()) return;
    cancelPreview();
    if (open) return;   /* fiche ouverte : le survol ne déplace plus la vue */
    Sky.lookAtTerritory(i, true);
    preview = i;
  }

  function leavePreview(i) {
    if (preview !== i) return;
    cancelPreview();
    if (!open) Sky.clearTerritoryView();
  }

  T.open = function (i, from, fromHover) {
    if (i < 0 || i >= TER.length || !Number.isInteger(i)) return;
    cancelPreview();
    var changed = curI !== i, wasOpen = open;
    curI = i; open = true;
    lastFocusEl = from && from.closest('.ou-list') ? from : A.q('.ou-list [data-terr="' + i + '"]');
    Sky.lookAtTerritory(i);
    if (changed) fill(i);
    selectMapTerritory(i);
    panel.inert = false;
    /* la fenêtre n'apparaît qu'une fois le zoom arrivé (fondu lent) ; un changement de territoire se fond sans délai */
    panel.style.setProperty('--tp-delay', (!wasOpen && !A.reduced) ? (fromHover ? '1.6s' : '2s') : '0s');
    panel.hidden = false; void panel.offsetWidth;
    panel.classList.add('open');
    document.body.classList.add('tp-open');
    if (!fromHover) {
      requestAnimationFrame(function () { if (open && curI === i) panel.focus({ preventScroll: true }); });
      try { history.replaceState(null, '', '#t=' + TER[i].id); } catch (e) {}
    }
  };
  T.close = function (restoreFocus) {
    cancelPreview(); closePop();
    Sky.clearTerritoryView();
    if (!open) return;
    open = false; curI = -1;
    panel.inert = true;
    panel.classList.remove('open'); document.body.classList.remove('tp-open');
    setTimeout(function () { if (!open) panel.hidden = true; }, 420);
    selectMapTerritory(-1);
    if (location.hash.startsWith('#t=')) {
      try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    }
    if (restoreFocus !== false && lastFocusEl && lastFocusEl.isConnected) lastFocusEl.focus({ preventScroll: true });
    lastFocusEl = null;
  };
  T.isOpen = function () { return open; };

  function exportCSV(tt) {
    if (!tt) return;
    function q(v) { return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'; }
    var rows = [['territoire', 'nom', 'type', 'role_atelier', 'justification', 'contact', 'url']].concat((tt.entites_a_convier || []).map(function (e) { return [tt.nom, e.nom, e.type, e.role_atelier, e.justification, e.contact, e.url]; }));
    var csv = '﻿' + rows.map(function (r) { return r.map(q).join(';'); }).join('\r\n');
    var blob = new Blob([csv], { type: 'text/csv;charset=utf-8' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'entites_a_convier_' + tt.id + '.csv'; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  /* ------------------------ interaction avec le globe -------------------- */
  function bindCanvas() {
    var cv = A.q('#sky'), drag = null, suppressClick = false;
    cv.style.pointerEvents = 'auto';
    cv.addEventListener('pointerdown', function (e) {
      suppressClick = false;
      if (e.pointerType === 'touch' || e.button !== 0 || !Sky.canRotate(e.clientX, e.clientY)) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false };
      cv.setPointerCapture(e.pointerId);
    });
    cv.addEventListener('pointermove', function (e) {
      if (drag && drag.id === e.pointerId) {
        var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        if (!drag.moved && Math.hypot(dx, dy) < 4) return;
        if (!drag.moved) T.close(false);
        drag.moved = true;
        drag.x = e.clientX; drag.y = e.clientY;
        Sky.rotate(dx, dy);
        Sky.setHover(-1);
        cv.style.cursor = 'grabbing';
        return;
      }
      var i = Sky.hit(e.clientX, e.clientY);
      Sky.setHover(i);
      cv.style.cursor = i >= 0 ? 'pointer' : (Sky.canRotate(e.clientX, e.clientY) ? 'grab' : '');

    });
    function endDrag(e) {
      if (!drag || e.pointerId !== drag.id) return;
      suppressClick = drag.moved;
      drag = null;
      cv.style.cursor = Sky.canRotate(e.clientX, e.clientY) ? 'grab' : '';
    }
    cv.addEventListener('pointerup', endDrag);
    cv.addEventListener('pointercancel', endDrag);
    cv.addEventListener('lostpointercapture', endDrag);
    cv.addEventListener('pointerleave', function () { Sky.setHover(-1); });
    cv.addEventListener('click', function (e) {
      if (suppressClick) { suppressClick = false; return; }
      var i = Sky.hit(e.clientX, e.clientY);
      if (i >= 0) { Sky.ripple(i); T.open(i); } else if (open) T.close(false);
    });
  }

  T.init = function () {
    TER = window.TERRITOIRES || [];
    buildPanel(); bindCanvas();
    document.addEventListener('click', function (e) {
      if (open && !e.target.closest('#tpanel, .ou-list, [data-compare], #sky')) T.close(false);
    });
    A.qa('.ou-list [data-terr]').forEach(function (button) {
      var i = +button.dataset.terr;
      button.addEventListener('pointerenter', function (e) {
        if (e.pointerType === 'mouse') previewTerritory(i, button);
      });
      button.addEventListener('pointerleave', function () { leavePreview(i); });
    });
  };
})();
