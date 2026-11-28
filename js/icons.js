/* icons.js — pictogrammes (trait fin, dessinables), icônes d'interface, siège AFD isométrique */
(function () {
  var A = window.A;

  var SYMBOLS = {
    main: ['M22 58C16 52 12 46 10 38L8 30C7 27 11 25 13 28L18 36L18 14C18 10 23 10 23 14L23 28L23 8C23 4 28 4 28 8L28 28L28 10C28 6 33 6 33 10L33 30L33 16C33 12 38 12 38 16L38 40C38 50 34 54 30 58Z'],
    masque: ['M32 6C46 6 52 18 50 32C48 46 40 58 32 58C24 58 16 46 14 32C12 18 18 6 32 6Z', 'M19 26Q25 21 30 28Q24 32 19 26Z', 'M45 26Q39 21 34 28Q40 32 45 26Z', 'M32 30L32 42', 'M25 48Q32 52 39 48'],
    tambour: ['M12 20A20 7 0 1 0 52 20A20 7 0 1 0 12 20', 'M12 20L12 46C12 50 20 54 32 54C44 54 52 50 52 46L52 20', 'M14 28L22 47L30 29L38 48L46 29L51 40'],
    fil: ['M44 6L44 38', 'M42 9C42 6 46 6 46 9L46 14C46 17 42 17 42 14Z', 'M44 16C28 18 18 26 24 35C30 44 14 47 12 58'],
    cercle: ['M25 56A24 24 0 1 1 39 56'],
    oeil: ['M4 32Q32 8 60 32Q32 56 4 32Z', 'M42 32A10 10 0 1 1 22 32A10 10 0 1 1 42 32', 'M20 17L17 10', 'M32 13L32 5', 'M44 17L47 10'],
    arbre: ['M8 44L56 44', 'M32 44L32 30', 'M32 30L18 12', 'M32 30L32 8', 'M32 30L46 12', 'M32 44L32 58', 'M32 46L20 58', 'M32 46L44 58'],
    vague: ['M4 20Q12 12 20 20T36 20T60 20', 'M4 32Q12 24 20 32T36 32T60 32', 'M4 44Q12 36 20 44T36 44T60 44']
  };
  var KEYS = [['main', /main/], ['masque', /masque/], ['tambour', /tambour|rythme|gwoka|maloya/], ['fil', /fil|aiguille|couture|tissage/], ['cercle', /cercle|rond/], ['oeil', /oeil|œil|regard|yeux/], ['arbre', /arbre|racine/], ['vague', /vague|mer|ocean|océan|onde/]];
  A.symbolSVG = function (id, cls) {
    var p = SYMBOLS[id] || SYMBOLS.cercle;
    return '<svg class="sym ' + (cls || '') + '" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      p.map(function (d) { return '<path class="draw" pathLength="1" d="' + d + '"/>'; }).join('') + '</svg>';
  };
  /* Retrouve le pictogramme à partir de {id|pictogramme|nom} ou d'une chaîne */
  A.resolveSymbol = function (it) {
    var cands = typeof it === 'string' ? [it] : [it.id, it.icone, it.pictogramme, it.nom, it.label];
    for (var i = 0; i < cands.length; i++) {
      var s = String(cands[i] || '').toLowerCase();
      if (SYMBOLS[s]) return s;
      for (var k = 0; k < KEYS.length; k++) if (KEYS[k][1].test(s)) return KEYS[k][0];
    }
    return 'cercle';
  };

  A.icon = function (n) {
    var P = {
      arrow: 'M5 12h14M13 6l6 6-6 6', down: 'M12 4v12M6 11l6 6 6-6M5 20h14', ext: 'M7 17L17 7M9 7h8v8', close: 'M6 6l12 12M18 6L6 18',
      plus: 'M12 5v14M5 12h14', menu: 'M4 8h16M4 16h16', globe: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
      skip: 'M5 5l7 7-7 7M13 5l7 7-7 7', mail: 'M4 6h16v12H4zM4 7l8 6 8-6', pin: 'M12 21s6-5.5 6-10a6 6 0 10-12 0c0 4.5 6 10 6 10zM12 8.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z', doc: 'M7 3h7l4 4v14H7zM14 3v4h4M9 12h6M9 16h6', chev: 'M6 9l6 6 6-6', chart: 'M4 20V10M10 20V4M16 20v-8M22 20H2', full: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', unfull: 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5'
    };
    return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (P[n] || P.arrow) + '"/></svg>';
  };

})();
