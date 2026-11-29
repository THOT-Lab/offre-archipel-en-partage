/* util.js — utilitaires, libellés d'interface, mini-markdown. Espace de noms : window.A */
(function () {
  var A = window.A = window.A || {};

  /* Libellés d'interface par défaut ; surchargés par SITE.ui (i18n) */
  var DEFAULT_UI = {
    sommaire: 'Sommaire', langue: 'Langue', bientot: 'bientôt', scroll: 'Défiler',
    fermer: 'Fermer', retour_globe: 'Retour au globe', territoires: 'Territoires',
    explorer: 'Explorer les territoires', explorer_texte: 'Choisissez un territoire dans la liste ou sur le globe.',
    t_dev: 'Développement', t_as: 'Arts & Sociétés', t_ent: 'Entités à convier', t_itw: 'Entretiens & bibliographie',
    enjeux: 'Enjeux clés du développement', odd: 'Objectifs de développement durable prioritaires',
    reference: 'Référence nationale', source: 'Source', ecosysteme: 'Écosystème institutionnel',
    acteurs: 'Acteurs', tous: 'Tous', pratiques: 'Pratiques observées', difficultes: 'Difficultés', conditions: 'Conditions de développement',
    politiques: 'Politiques et financements', precedents: 'Précédents Metis', bibliographie: 'Bibliographie',
    organisateur: 'Organisateur recommandé', alternative: 'Alternative', export_csv: 'Exporter CSV',
    leg_orga: 'Organisateur potentiel', leg_invite: 'Invité', entites_n: 'entités', itw_titre: 'Trois entretiens stratégiques',
    profil: 'Profil', pourquoi: 'Pourquoi', contact: 'Contact', non_trouve: 'non communiqué',
    fiab_verifie: 'vérifié', fiab_probable: 'probable', fiab_a_confirmer: 'à confirmer',
    cat_culture: 'Culture', cat_developpement: 'Développement', cat_hybride: 'Hybride', cat_institution: 'Institution', cat_financeur: 'Financeur', cat_recherche: 'Recherche',
    point_focal: 'Point focal', site: 'Site', chef_lieu: 'Chef-lieu', fuseau: 'Fuseau', verifie_le: 'Vérifié le',
    chapitre: 'Chapitre', prec: 'Précédent', suiv: 'Suivant', ouvrir: 'Ouvrir', telecharger: 'Télécharger',
    these: 'Thèse', question: 'Question à débattre', public: 'Public', duree: 'Durée', total: 'Total',
    phase: 'Phase', defilez: 'Faites défiler', credits: 'Crédits', sources: 'Sources', jours: 'jours',
    filtre: 'Filtrer', tout: 'Tout', menu_territoires: 'Liste des territoires', carte_hint: 'Cliquez sur un territoire du globe',
    organisateurs: 'organisateurs potentiels', grille_filtre: 'Filtrer la grille', lire_plus: 'Lire la suite',
    leg_net: 'Un réseau se dessine', leg_lit: 'Les territoires s\'allument', leg_mat: 'Une matrice vivante'
  };
  A.UI = function () { return Object.assign({}, DEFAULT_UI, (window.SITE && window.SITE.ui) || {}); };
  A.t = function (k) { var u = A._ui || (A._ui = A.UI()); return u[k] != null ? u[k] : k; };

  A.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  };
  A.safeUrl = function (u) {
    u = String(u || '').trim();
    if (!u) return '';
    if (/^(https?:|mailto:|assets\/|\.\/|#)/i.test(u)) return u;
    return '';
  };

  /* Mini-markdown : **gras**, *italique*, [lien](url), listes "- ", titres ###, paragraphes */
  function inline(s) {
    s = A.esc(s);
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, t, u) {
      u = A.safeUrl(u.replace(/&amp;/g, '&'));
      return u ? '<a href="' + A.esc(u) + '" target="' + (/^https?:/.test(u) ? '_blank" rel="noopener' : '_self') + '">' + t + '</a>' : t;
    });
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[\s(])\*([^*\n]+)\*/g, '$1<em>$2</em>');
    return s;
  }
  A.inline = inline;
  A.md = function (src) {
    var lines = String(src == null ? '' : src).replace(/\r/g, '').split('\n'), out = [], para = [], list = null;
    function flushP() { if (para.length) { out.push('<p>' + inline(para.join(' ')) + '</p>'); para = []; } }
    function flushL() { if (list) { out.push('<ul>' + list.map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</ul>'); list = null; } }
    lines.forEach(function (ln) {
      var m;
      if (/^\s*$/.test(ln)) { flushP(); flushL(); }
      else if ((m = ln.match(/^\s*[-•]\s+(.*)/))) { flushP(); (list = list || []).push(m[1]); }
      else if ((m = ln.match(/^(#{1,4})\s+(.*)/))) { flushP(); flushL(); out.push('<h4 class="md-h">' + inline(m[2]) + '</h4>'); }
      else { flushL(); para.push(ln.trim()); }
    });
    flushP(); flushL();
    return out.join('');
  };

  /* P20 : petite machine (≤ 4 cœurs ou ≤ 4 Go annoncés) : les canvas démarrent à une densité de 1,5 au lieu de 2 sur écran Retina
     (différence invisible sur des fonds étoilés et des tracés lumineux, ~45 % de pixels en moins à calculer) */
  A.lowEnd = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
  A.dpr = function () { return Math.min(window.devicePixelRatio || 1, A.lowEnd ? 1.5 : 2); };
  A.clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  A.lerp = function (a, b, t) { return a + (b - a) * t; };
  A.smooth = function (t) { t = A.clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  A.easeIO = function (t) { t = A.clamp(t, 0, 1); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  /* fenêtre : 0 avant a, monte jusqu'à 1 en b, redescend entre c et d */
  A.win = function (p, a, b, c, d) {
    if (p <= a || p >= d) return 0;
    if (p < b) return A.smooth((p - a) / (b - a));
    if (p <= c) return 1;
    return 1 - A.smooth((p - c) / (d - c));
  };
  A.reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  A.isMobile = function () { return window.innerWidth < 760; };
  A.slug = function (s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); };
  A.el = function (html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; };
  A.q = function (s, r) { return (r || document).querySelector(s); };
  A.qa = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  /* Retrouve un champ dans un chapitre ou dans c.special */
  A.sp = function (c, k) { return (c.special && c.special[k] != null) ? c.special[k] : c[k]; };
  A.fmtNum = function (n, dec) { return Number(n).toLocaleString('fr-FR', { maximumFractionDigits: dec || 0, minimumFractionDigits: dec || 0 }); };

  /* Libellés canoniques des indicateurs : les fiches territoires nomment parfois autrement le même indicateur
     (« Taux de chômage (BIT) », « Taux de chômage »...). Table de correspondance utilisée par la fiche et le comparatif. */
  var CANON = [
    [/^Population( \(partie française\))?$/, 'Population'],
    [/^(Évolution|Croissance) démographique( annuelle moyenne)?$/, 'Évolution démographique annuelle'],
    [/^Part des moins de 20 ans$/, 'Part des moins de 20 ans'],
    [/^(Part des 60 ans et plus|Personnes de 60 ans et plus)$/, 'Part des 60 ans et plus'],
    [/^PIB par habitant$/, 'PIB par habitant'],
    [/^(Taux de pauvreté|Habitants sous le seuil de pauvreté)/, 'Taux de pauvreté'],
    [/^Taux de chômage/, 'Taux de chômage'],
    [/^Chômage des (15-24 ans|15-29 ans|jeunes)$/, 'Chômage des jeunes'],
    [/^Jeunes .*(NEET|ni en emploi)/, 'Jeunes ni en emploi, ni en études, ni en formation (NEET)'],
    [/(sans diplôme|peu ou pas diplômés)/i, 'Sans diplôme ou diplôme inférieur au bac (15 ans et plus non scolarisés)'],
    [/^(Jeunes en difficulté de lecture|Difficultés de lecture)/, 'Jeunes en difficulté de lecture (JDC)'],
    [/^Espérance de vie des femmes/, 'Espérance de vie des femmes à la naissance'],
    [/^Espérance de vie des hommes/, 'Espérance de vie des hommes à la naissance'],
    [/^Espérance de vie/, 'Espérance de vie à la naissance'],
    [/^Écart de prix avec/, 'Écart de prix avec l’Hexagone'],
    [/^Indice de développement humain/, 'Indice de développement humain (IDH)'],
    [/^(Densité de médecins|Médecins) généralistes$/, 'Médecins généralistes'],
    [/^Indice de Gini/, 'Indice de Gini des revenus']
  ];
  A.canonLabel = function (label) {
    for (var i = 0; i < CANON.length; i++) if (CANON[i][0].test(label)) return CANON[i][1];
    return label;
  };
})();
