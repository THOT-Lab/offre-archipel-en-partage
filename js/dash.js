/* dash.js — barre haute à menus déroulants, fenêtres flottantes de détail (hash), mode carte. */
(function () {
  var A = window.A, esc = A.esc, D = A.dash = {}, cfg, curId = null, drawer, dbody, lastFocus = null, panelFlight = 0, panelRevision = 0;
  function P(id) { return (cfg.panneaux || {})[id] || { titre: id }; }

  /* ------------------------------ barre haute -------------------------- */
  function menuItem(id) {
    var p = P(id), act = id === 'carte' ? 'map' : id === 'intro' ? 'intro' : id === 'epilogue' ? 'epilogue' : '';
    return '<li><button class="mi" ' + (act ? 'data-act="' + act + '"' : 'data-open="' + id + '"') + '><b>' + esc(id === 'carte' ? cfg.ui.deployer : p.titre) + '</b>' + (p.kicker && id !== 'carte' ? '<small>' + esc(p.kicker) + '</small>' : '') + '</button></li>';
  }
  function buildBar() {
    var fullscreen = document.documentElement.requestFullscreen ? '<button class="fs-btn" data-act="fs" aria-label="Plein écran">' + A.icon('full') + '</button>' : '';
    A.q('#topbar').innerHTML = '<div class="tb-r">' + fullscreen + '</div>';
    var pmenu = A.q('#platform-menus');   /* P17-V6 : le chapitre Ressources (qui portait le menu) n'est plus rendu */
    if (pmenu) pmenu.innerHTML =
      '<button class="btn-ghost menu-btn" id="btn-menu" aria-expanded="false" aria-controls="menus">' + A.icon('menu') + '<span>' + esc(cfg.ui.menu) + '</span></button>' +
      '<nav class="menus" id="menus" aria-label="Menus du tableau de bord">' + (cfg.menus || []).map(function (m, i) {
        return '<div class="mn"><button class="mn-b" aria-expanded="false" aria-controls="mn' + i + '">' +
          esc(m.titre) + A.icon('chev') + '</button><ul class="mn-l" id="mn' + i + '" hidden>' +
          m.items.map(menuItem).join('') + '</ul></div>';
      }).join('') + '<button class="mn-x" data-act="close-menu">' + A.icon('close') + '<span class="sr">Fermer le menu</span></button></nav>';
  }

  D.build = function () {
    cfg = window.SITE.dashboard || { ui: {}, panneaux: {}, menus: [] };
    buildBar();
    /* tiroir */
    drawer = A.q('#dpanel');
    drawer.innerHTML = '<div class="dp-in"><header class="dp-head"><div><p class="kicker dp-k"></p><h2 class="dp-t" id="dp-t"></h2></div><button class="dp-x" data-act="close" aria-label="' + esc(cfg.ui.fermer) + '">' + A.icon('close') + '</button></header><div class="dp-body" data-lenis-prevent></div></div>';
    dbody = A.q('.dp-body', drawer);
    A.bindBlocks(dbody);
    A.q('#mapui').innerHTML = '';
    bind();
  };

  /* ------------------------------ interactions -------------------------- */
  function closeMenus(except) { A.qa('.mn-b[aria-expanded=true]').forEach(function (b) { if (b !== except) { b.setAttribute('aria-expanded', 'false'); A.q('#' + b.getAttribute('aria-controls')).hidden = true; } }); }
  function toggleMenu(b, v) {
    var open = v == null ? b.getAttribute('aria-expanded') !== 'true' : v;
    closeMenus(open ? b : null); b.setAttribute('aria-expanded', open); A.q('#' + b.getAttribute('aria-controls')).hidden = !open;
  }
  function toggleFS() {
    var d = document, el = d.documentElement;
    if (!el.requestFullscreen) return;
    try { if (d.fullscreenElement) d.exitFullscreen(); else el.requestFullscreen().catch(function () {}); } catch (e) {}
  }
  document.addEventListener('fullscreenchange', function () {
    var b = A.q('.fs-btn'); if (!b) return; var on = !!document.fullscreenElement;
    b.innerHTML = A.icon(on ? 'unfull' : 'full'); b.setAttribute('aria-label', on ? 'Quitter le plein écran' : 'Plein écran'); b.removeAttribute('data-tip'); b.removeAttribute('title');
  });
  function menuOpen(v) { document.body.classList.toggle('menu-open', v); var bm = A.q('#btn-menu'); if (bm) bm.setAttribute('aria-expanded', v); A.story.lock(v, 'menu'); }

  function bind() {
    document.addEventListener('click', function (e) {
      var mb = e.target.closest('.mn-b');
      if (mb) { toggleMenu(mb); return; }
      if (!e.target.closest('.mn')) closeMenus();
      if (curId && !e.target.closest('#dpanel, [data-open], [data-compare], .moon, dialog, #popup, #pdpanel, #matrix')) D.close();
      var o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); menuOpen(false); closeMenus(); D.open(o.dataset.open, o); return; }
      if (e.target.closest('[data-compare]')) { D.open('comparatif', e.target.closest('[data-compare]')); return; }
      var ti = e.target.closest('[data-terr]'); if (ti) { menuOpen(false); closeMenus(); D.openTerritory(+ti.dataset.terr, ti); return; }
      var a = e.target.closest('[data-act]'); if (!a) return;
      var act = a.dataset.act;
      if (act === 'close') D.close();
      else if (act === 'map') { menuOpen(false); closeMenus(); D.enterMap(); }
      else if (act === 'fs') toggleFS();
      else if (act === 'skip') D.enterMap();
      else if (act === 'intro') { menuOpen(false); closeMenus(); D.close(); A.story.scrollToId('intro'); }
      else if (act === 'epilogue') { menuOpen(false); closeMenus(); D.close(); A.story.scrollToId('epilogue'); }
      else if (act === 'close-menu') menuOpen(false);
    });
    var bm = A.q('#btn-menu'); if (bm) bm.addEventListener('click', function () { menuOpen(!document.body.classList.contains('menu-open')); });
    /* survol (bureau) */
    var hv; A.qa('#menus .mn').forEach(function (m) {
      m.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'mouse' || window.innerWidth < 900) return; clearTimeout(hv); toggleMenu(A.q('.mn-b', m), true); });
      m.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'mouse' || window.innerWidth < 900) return; hv = setTimeout(function () { toggleMenu(A.q('.mn-b', m), false); }, 220); });
    });
    document.addEventListener('keydown', function (e) {
      if ((e.key === 'f' || e.key === 'F') && !e.ctrlKey && !e.metaKey && !e.altKey && !/^(INPUT|SELECT|TEXTAREA)$/.test((e.target.tagName || ''))) { toggleFS(); return; }
      if (e.key === 'Escape') {
        if ((A.popup && A.popup.isOpen()) || (A.pd && A.pd.on()) || (A.matrix && A.matrix.on())) return;
        if (A.sats && A.sats.active()) return A.sats.unfocus();
        if (A.lightbox && A.lightbox.isOpen()) return A.lightbox.close();
        if (A.q('.mn-b[aria-expanded=true]')) { var b = A.q('.mn-b[aria-expanded=true]'); toggleMenu(b, false); b.focus(); return; }
        if (document.body.classList.contains('menu-open')) return menuOpen(false);
        if (A.territory.isOpen()) return A.territory.close();
        if (curId) return D.close();
      }
      var it = e.target.closest && e.target.closest('.mn-l');
      if (it && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { var bs = A.qa('.mi', it), k = bs.indexOf(document.activeElement) + (e.key === 'ArrowDown' ? 1 : -1); (bs[(k + bs.length) % bs.length]).focus(); e.preventDefault(); }
      var mbb = e.target.closest && e.target.closest('.mn-b');
      if (mbb && e.key === 'ArrowDown') { toggleMenu(mbb, true); var f = A.q('.mi', A.q('#' + mbb.getAttribute('aria-controls'))); if (f) f.focus(); e.preventDefault(); }
    });
    window.addEventListener('hashchange', route);
  }

  /* ------------------------------- panneaux ----------------------------- */
  D.open = function (id, from) {
    if (id === 'carte') return D.enterMap();
    if (id === 'epilogue') return A.story.scrollToId('epilogue');
    if (id === 'intro') return A.story.scrollToId('intro');
    var fromTeam = from && from.closest('#ch-team, #orgwin');
    var pr = id === 'partenariat' && fromTeam ? null : A.pro.route(id);
    if (pr && pr.area === 'team') {
      /* P17-V5 : les onglets d'Organisation vivent dans la fenêtre « Organisation » (ouverte depuis la bulle) */
      D.close();
      A.territory.close(false);
      A.story.scrollToId('team', true, .8);
      A.story.orgOpen();
      var button = A.pro.open(pr, id);
      if (button) requestAnimationFrame(function () { button.focus({ preventScroll: true }); });
      return;
    }
    var def = P(id), r = A.panels.render(id, def);
    if (!r) return;
    A.territory.close(false);
    if (!curId) lastFocus = from || document.activeElement;
    var revision = ++panelRevision, missionCard = /^brique[123]$/.test(id) && A.story.isMission();
    curId = id;
    A.q('.dp-k', drawer).textContent = r.kicker != null ? r.kicker : (def.kicker || ''); A.q('.dp-t', drawer).textContent = r.title || def.titre;
    drawer.className = 'dpanel' + (r.wide ? ' xl' : '') + ' p-' + id + (missionCard ? ' mission-card' : '');
    dbody.innerHTML = r.html; dbody.scrollTop = 0;
    A.qa('.rv', dbody).forEach(function (el) { el.classList.add('in'); });
    /* comparatif : la planète se déplace d'abord, la fenêtre apparaît ensuite */
    var late = id === 'comparatif' && !A.reduced;
    drawer.style.setProperty('--dp-delay', late ? '1.5s' : '0s');
    drawer.inert = false; drawer.hidden = false; void drawer.offsetWidth; drawer.classList.add('open');
    document.body.classList.add('dp-open');
    document.body.classList.toggle('mission-open', missionCard);
    A.story.lock(true, 'panel');
    setTimeout(function () {
      if (revision !== panelRevision) return;
      A.qa('.blk', dbody).forEach(A.activateBlock);
      if (r.after) r.after(dbody, drawer);
    }, 120);
    drawer.setAttribute('tabindex', '-1');
    setTimeout(function () { if (revision === panelRevision) drawer.focus({ preventScroll: true }); }, late ? 1600 : 0);
    /* caméra */
    clearTimeout(panelFlight);
    if (!missionCard && id === 'brique2') {
      A.story.cam('paris', { dur: 2600, done: function () {
        if (revision === panelRevision) panelFlight = setTimeout(function () {
          if (revision === panelRevision) A.story.cam('parisHub', { dur: 3200 });
        }, 1400);
      } });
    } else if (!missionCard) {
      /* P17-V3 : comparatif, la planète est centrée dans l'espace libre à gauche de la fenêtre (calculé sur son rect) */
      var over = null;
      if (id === 'comparatif' && window.innerWidth >= 760) {
        var rc = drawer.getBoundingClientRect(), free = Math.max(160, rc.left), vw2 = window.innerWidth, vh2 = window.innerHeight;
        over = { tx: free / 2 / vw2, k: Math.min(.27, free * .43 / Math.min(vw2, vh2)) };
      }
      A.story.cam(id === 'comparatif' ? 'outreLeft' : 'side', { dur: 1800, over: over });
    }
    try { history.replaceState(null, '', '#p=' + id); } catch (e) {}
  };
  D.close = function () {
    if (!curId) return;
    var closed = curId, wasMission = drawer.classList.contains('mission-card'), revision = ++panelRevision; curId = null; clearTimeout(panelFlight);
    drawer.inert = true; drawer.classList.remove('open'); document.body.classList.remove('dp-open', 'mission-open');
    setTimeout(function () { if (revision === panelRevision) drawer.hidden = true; }, 600);
    A.story.lock(false, 'panel');
    if (!wasMission) A.story.camRelease(1000);
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    if (lastFocus && lastFocus.isConnected) lastFocus.focus({ preventScroll: true });
  };
  D.current = function () { return curId; };

  /* -------------------------------- carte ------------------------------- */
  D.enterMap = function (quick) {
    D.close();
    A.territory.close(false);
    A.story.goToMap(!!quick);
  };
  D.openTerritory = function (i, from) {
    D.close();
    if (!A.story.outreHold) A.story.goToMap(true);
    A.sky.ripple(i);
    A.territory.open(i, from);
  };

  /* -------------------------------- routage ----------------------------- */
  function route() {
    var h = location.hash, m = h.match(/^#p=([\w-]+)/);
    if (m) {
      var id = m[1];
      if (id === curId) return;
      if (id === 'comparatif' || id === 'carte') A.story.goToMap(true);
      else if (!A.pro.route(id) && (cfg.panneaux[id] || A.panels.custom[id])) {
        if (/^brique[123]$/.test(id)) A.story.scrollToId('mission', true, [.33, .57, .80][+id.slice(-1) - 1]);
        else A.story.scrollToId('pro', true, .5);
      }
      D.open(id);
      return;
    }
    if (h === '#map') A.story.goToMap(true);
    else if ((m = h.match(/^#t=([\w-]+)/))) {
      var i = (window.TERRITOIRES || []).findIndex(function (territory) { return territory.id === m[1]; });
      if (i >= 0) D.openTerritory(i);
    }
  }
  D.route = route;
})();
