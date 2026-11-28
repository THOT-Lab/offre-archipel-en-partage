/* prediag.js — mode « pré-diagnostic » (version de l'offre) : fond bleu uni, île en relief (MNT) vue de biais en lente orbite à gauche,
   liste des territoires en haut à gauche, fenêtre à droite (synthèse, trois pastilles, acteurs stratégiques en accordéon).
   Contenus : data/prediag.js (window.PREDIAG). Les références et les entités ne sont pas montrées : seulement leur nombre / leur principe. */
(function () {
  var A = window.A, esc = A.esc, Sky = A.sky, PD = A.pd = {}, on = false, cur = 0, panel, listEl, lastFocus = null, timer = 0;
  var DEFAULT_ID = 'guadeloupe';

  function ters() { return window.TERRITOIRES || []; }
  function clean(v) {
    v = String(v == null ? '' : v).trim();
    return (!v || /^auteur\b/i.test(v) || /^(null|n\/a|inconnu)$/i.test(v)) ? '' : v;
  }
  function link(url, label, cls) {
    return url && /^https?:\/\//.test(url) ? '<a class="' + (cls || 'pd-a') + '" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + label + '</a>' : label;
  }
  /* titre de la fenêtre : « Art et société » + préposition propre à chaque territoire */
  var TITRES = { guadeloupe: 'en Guadeloupe', martinique: 'en Martinique', 'saint-martin': 'à Saint-Martin', guyane: 'en Guyane', 'saint-pierre-et-miquelon': 'à Saint-Pierre-et-Miquelon',
    mayotte: 'à Mayotte', reunion: 'à La Réunion', 'nouvelle-caledonie': 'en Nouvelle-Calédonie', polynesie: 'en Polynésie française', 'polynesie-francaise': 'en Polynésie française' };
  function titre(t) { return 'Art et société ' + (TITRES[t.id] || 'à ' + t.nom); }
  function host(url) { return String(url || '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, ''); }
  function pill(titre, sous, texte) {
    return '<li class="pd-pill"><h4>' + esc(titre) + '</h4>' + (sous ? '<p class="pd-sub">' + esc(sous) + '</p>' : '') + '<p>' + texte + '</p></li>';
  }
  /* acteur : nom, type, rôle clé, site, contact public (champ `contact` facultatif : à défaut, page de contact publique, puis site) */
  function actorMeta(a) {
    var site = a.site && /^https?:\/\//.test(a.site) ? a.site : '', ct = clean(a.contact), page = a.contact_page || a.contact_public || '', parts = [];
    if (site) parts.push('<span>Site : ' + link(site, esc(host(site))) + '</span>');
    var c = [];
    if (ct) c.push(/^https?:\/\//.test(ct) ? link(ct, esc(host(ct))) : esc(ct));
    if (/^https?:\/\//.test(page) && page !== site) c.push(link(page, 'page de contact'));
    if (c.length) parts.push('<span>Contact : ' + c.join(' · ') + '</span>');
    else if (site) parts[0] = '<span>Site et contact : ' + link(site, esc(host(site))) + '</span>';
    return parts.length ? '<p class="pd-meta">' + parts.join('') + '</p>' : '';
  }
  function acteurs(list) {
    return '<div class="pd-act">' + (list || []).slice(0, 3).map(function (a, i) {
      return '<article class="pd-card"><span class="pd-n">' + (i + 1) + '</span><h4>' + esc(a.nom) + '</h4><small>' + esc(a.type || '') + '</small><p>' + esc(a.role_cle || '') + '</p>' + actorMeta(a) + '</article>';
    }).join('') + '</div>';
  }

  function build() {
    panel = document.createElement('aside'); panel.id = 'pdpanel'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'false'); panel.setAttribute('aria-label', 'Pré-diagnostic'); panel.hidden = true; panel.tabIndex = -1;
    /* fenêtre à droite : titre « Art et société … », sans surtitre ni flèches ni menu du bas ; la liste des territoires est en haut à gauche */
    panel.innerHTML = '<div class="pd-in"><header class="pd-head"><h2 class="pd-t"></h2><button type="button" class="pd-back" data-pd="stop">' + A.icon('close') + '<span>Retour</span></button></header>' +
      '<div class="pd-body" data-lenis-prevent></div></div>';
    document.body.appendChild(panel);
    listEl = document.createElement('nav'); listEl.id = 'pdlist'; listEl.setAttribute('aria-label', 'Territoires'); listEl.hidden = true;
    listEl.innerHTML = '<ul>' + ters().map(function (t, i) { return '<li><button type="button" data-pd-go="' + i + '">' + esc(t.nom) + '</button></li>'; }).join('') + '</ul>';
    document.body.appendChild(listEl);
    listEl.addEventListener('click', function (e) { var b = e.target.closest('[data-pd-go]'); if (b) go(+b.dataset.pdGo); });
    panel.addEventListener('click', function (e) {
      var acc = e.target.closest('[data-pd-acc]');
      if (acc) { var box = acc.parentNode, o = !box.classList.contains('open'); box.classList.toggle('open', o); acc.setAttribute('aria-expanded', o); return; }
      if (e.target.closest('[data-pd="stop"]')) PD.stop();
    });
  }

  function fill(i, delay) {
    var t = ters()[i], d = (window.PREDIAG || {})[t.id] || {}, body = A.q('.pd-body', panel), credit = Sky.pdCredit(i);
    var nb = (d.bibliographie || []).length, act = (d.acteurs_strategiques || []).slice(0, 3);
    A.q('.pd-t', panel).textContent = titre(t);
    panel.setAttribute('aria-label', titre(t));
    /* version de l'offre : la synthèse, trois pastilles descriptives (rien de la matière), un accordéon sur les trois acteurs, la note */
    body.innerHTML =
      '<p class="pd-syn">' + esc(d.synthese || 'Synthèse en cours de rédaction.') + '</p>' +
      '<ul class="pd-pills">' +
        pill('Développement d\'une bibliographie', '', '<b class="pd-num">' + nb + ' références</b> déjà réunies.') +
        pill('Définition des entités à convier', '', 'Une vingtaine d\'entités à inviter à l\'atelier, dont la liste sera consolidée dans le cadre des entretiens stratégiques.') +
        pill('Identification des acteurs stratégiques', '', 'Identification d\'un acteur stratégique en mesure d\'organiser l\'atelier.') +
      '</ul>' +
      '<div class="pd-acc"><button type="button" class="pd-acc-h" aria-expanded="false" data-pd-acc>Pré-identification de ' + act.length + ' acteurs stratégiques' + A.icon('chev') + '</button>' +
        '<div class="pd-acc-b"><div>' + acteurs(act) + '</div></div></div>' +
      (credit ? '<p class="pd-note">' + esc(String(credit).replace(/^Relief\s*:/, 'Carte :')) + '.</p>' : '');
    body.scrollTop = 0;
    A.qa('[data-pd-go]', listEl).forEach(function (b, k) { b.classList.toggle('on', k === i); if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    panel.style.setProperty('--pd-delay', (delay || 0) + 's');
  }
  /* changement d'île : la fenêtre se retire, l'île voyage sur le même fond bleu (fondu), la fenêtre revient avec le nouveau contenu */
  function go(i) {
    var n = ters().length; i = (i + n) % n; if (i === cur && on) return;
    cur = i; Sky.pdView(i);
    A.qa('[data-pd-go]', listEl).forEach(function (b, k) { b.classList.toggle('on', k === i); });
    panel.classList.remove('open'); clearTimeout(timer);
    timer = setTimeout(function () { if (!on) return; fill(i, 0); panel.classList.add('open'); }, A.reduced ? 0 : 900);
  }

  PD.on = function () { return on; };
  PD.start = function (id) {
    if (on) return;
    if (!panel) build();
    var T = ters(), i = T.findIndex(function (t) { return t.id === (typeof id === 'string' ? id : DEFAULT_ID); }); if (i < 0) i = 0;
    A.dash.close(); A.territory.close(false);
    lastFocus = document.activeElement; on = true; cur = i;
    document.body.classList.add('pd-on'); A.story.lock(true, 'pd');
    Sky.pdView(i);
    panel.hidden = false; panel.inert = false; listEl.hidden = false; void listEl.offsetWidth; listEl.classList.add('on'); fill(i, 0);
    clearTimeout(timer);
    timer = setTimeout(function () { if (!on) return; panel.classList.add('open'); panel.focus({ preventScroll: true }); }, A.reduced ? 0 : 1500);
  };
  PD.stop = function () {
    if (!on) return;
    on = false; clearTimeout(timer);
    panel.classList.remove('open'); panel.inert = true; listEl.classList.remove('on');
    setTimeout(function () { if (!on) { panel.hidden = true; listEl.hidden = true; } }, 700);
    document.body.classList.remove('pd-on'); A.story.lock(false, 'pd');
    Sky.clearTerritoryView();
    if (lastFocus && lastFocus.isConnected) lastFocus.focus({ preventScroll: true });
  };
  document.addEventListener('keydown', function (e) {
    if (!on || (A.popup && A.popup.isOpen())) return;
    if (e.key === 'Escape') { e.stopPropagation(); PD.stop(); }
    else if (e.key === 'ArrowRight' && !/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName || '')) go(cur + 1);
    else if (e.key === 'ArrowLeft' && !/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName || '')) go(cur - 1);
  }, true);
})();
