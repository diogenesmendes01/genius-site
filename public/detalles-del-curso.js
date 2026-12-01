(() => {
  const views = [...document.querySelectorAll('[data-guide-view]')];
  const modes = [...document.querySelectorAll('[data-months]')];
  const pages = new Set(views.map(view => view.id));
  const levelChoices = [...document.querySelectorAll('.level-choice[data-pick-level]')];
  const levels = levelChoices.map(link => link.dataset.pickLevel);
  const zoneInputs = [...document.querySelectorAll('select[name="zona"]')];
  const countries = new Map([...zoneInputs[0].options].map(option => [option.value, option.textContent]));
  const groupRows = [...document.querySelectorAll('[data-days][data-start]')];
  const checks = [...document.querySelectorAll('[data-capability]')];
  const compareLink = document.querySelector('[data-estimate-link]');
  const homeRoute = 'elige-nivel';

  function read(key) {
    try { return localStorage.getItem('genius.guide.' + key); }
    catch { return null; }
  }

  function remember(key, value) {
    try { localStorage.setItem('genius.guide.' + key, value); }
    catch { /* The selection still works for this visit. */ }
  }

  let level = read('level');
  if (!levels.includes(level)) level = null;
  let zone = read('zone') || Intl.DateTimeFormat().resolvedOptions().timeZone;
  if (!countries.has(zone)) zone = 'America/Costa_Rica';

  function levelLabel(key) {
    return key + ' · ' + levelChoices[levels.indexOf(key)].querySelector('strong').textContent;
  }

  // Publish recurring class times in local time using the next teaching week.
  // The source schedule is in Costa Rica, UTC−6 throughout the year.
  function localSchedule(days, start, format) {
    const now = new Date();
    const midnight = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
    const nextMonday = midnight + ((8 - now.getUTCDay()) % 7 || 7) * 86400000;
    const [hour, minute] = start.split(':').map(Number);
    const byTime = new Map();
    for (const day of days.split(',').map(Number)) {
      const stamp = nextMonday + (day - 1) * 86400000 + (hour + 6) * 3600000 + minute * 60000;
      const parts = ms => Object.fromEntries(format.formatToParts(ms).map(part => [part.type, part.value]));
      const from = parts(stamp);
      const to = parts(stamp + 2 * 3600000);
      const range = from.hour + ':' + from.minute + ' – ' + to.hour + ':' + to.minute +
        (from.weekday !== to.weekday ? ' (día siguiente)' : '');
      if (!byTime.has(range)) byTime.set(range, []);
      byTime.get(range).push(from.weekday);
    }
    return [...byTime].map(([time, names]) => {
      const last = names[names.length - 1];
      const text = names.length > 1 ? names.slice(0, -1).join(', ') + ' y ' + last : last;
      return text.charAt(0).toUpperCase() + text.slice(1) + ' · ' + time;
    }).join(' / ');
  }

  function updateTimes() {
    const format = new Intl.DateTimeFormat('es', {
      timeZone: zone, weekday: 'long', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    });
    zoneInputs.forEach(select => { select.value = zone; });
    groupRows.forEach(row => { row.textContent = localSchedule(row.dataset.days, row.dataset.start, format); });
  }

  function updateContacts() {
    const country = countries.get(zone);
    const startingPoint = level ? levelLabel(level) : 'necesito orientación sobre mi nivel';
    document.querySelectorAll('[data-wa-kind]').forEach(link => {
      let intent = 'Me interesa la modalidad ' + link.dataset.waMode + '.';
      switch (link.dataset.waKind) {
        case 'grupo':
          intent += ' Quiero el grupo de ' + link.closest('.guide-group').querySelector('[data-days]').textContent + '.';
          break;
        case 'prueba':
          intent = 'Quiero hacer la prueba de nivel. ¿Cómo la agendo?';
          break;
        case 'particulares':
          intent = 'Me interesan las clases particulares.';
          break;
      }
      const text = 'Hola, vi la guía de cursos de Genius. ' + intent + ' Soy de ' + country +
        ' y mi nivel es: ' + startingPoint + '. ' +
        (link.dataset.waKind === 'prueba' ? '' : '¿Cuáles son los precios?');
      link.href = 'https://wa.me/50671784096?text=' + encodeURIComponent(text.trim());
    });
  }

  function duration(months) {
    return 'Mes ' + months.toLocaleString('es', { maximumFractionDigits: 1 });
  }

  function updateLevel() {
    const start = Math.max(0, levels.indexOf(level));
    levelChoices.forEach(link => {
      if (link.dataset.pickLevel === level) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    document.querySelectorAll('[data-level-label]').forEach(node => {
      node.textContent = level ? 'Tu nivel: ' + levelLabel(level) : 'Tu nivel: por definir';
    });
    modes.forEach(mode => {
      const months = Number(mode.dataset.months);
      mode.querySelectorAll('[data-level]').forEach((entry, index) => {
        entry.hidden = index < start;
        entry.querySelector('[data-timeline-month]').textContent = duration(months * (index - start + 1));
      });
      const extra = mode.querySelector('[data-extra-month] [data-timeline-month]');
      if (extra) extra.textContent = duration(months * (levels.length - start) + 1);
    });
    document.querySelectorAll('[data-beginner-groups]').forEach(node => { node.hidden = start > 0; });
    document.querySelectorAll('[data-other-groups]').forEach(node => {
      node.hidden = start === 0;
      node.querySelector('[data-group-level]').textContent = level || levels[0];
    });
    updateContacts();
  }

  function route() {
    const hash = location.hash.slice(1);
    return pages.has(hash) ? hash : homeRoute;
  }

  function renderRoute(moveFocus) {
    const current = route();
    const mode = modes.find(view => view.id === current);
    const atHome = current === homeRoute;
    views.forEach(view => { view.hidden = view.id !== current && !(view.id === 'programa' && mode); });
    document.body.classList.toggle('is-reading', !atHome);
    const category = atHome || current === 'nivel' ? 'inicio' :
      (mode || current.startsWith('grupos-') ? 'estudiar' : current);
    document.querySelectorAll('.guide-nav a').forEach(link => {
      if (link.hash === '#' + category) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    if (mode) {
      const start = Math.max(0, levels.indexOf(level));
      document.querySelectorAll('[data-syllabus]').forEach((item, index) => {
        item.open = index === start;
        const note = item.querySelector('[data-completion]');
        note.textContent = index < start ? '' : duration(Number(mode.dataset.months) * (index - start + 1));
      });
    }
    // Pausing hidden video avoids background playback after following a guide link.
    document.querySelectorAll('video').forEach(video => { if (!video.paused) video.pause(); });
    if (moveFocus) {
      const heading = document.getElementById('title-' + current);
      heading.focus({ preventScroll: true });
      heading.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
  }

  document.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    // Hashes identify guide screens. Keep the active screen when skipping navigation.
    if (event.target.closest('.skip-link[href="#main"]')) {
      event.preventDefault();
      const main = document.getElementById('main');
      main.focus({ preventScroll: true });
      main.scrollIntoView({ behavior: 'instant', block: 'start' });
      return;
    }
    const pick = event.target.closest('[data-pick-level]');
    if (!pick || !levels.includes(pick.dataset.pickLevel)) return;
    level = pick.dataset.pickLevel;
    remember('level', level);
    updateLevel();
  });

  document.addEventListener('change', event => {
    if (zoneInputs.includes(event.target) && countries.has(event.target.value)) {
      zone = event.target.value;
      remember('zone', zone);
      updateTimes();
      updateContacts();
    }
    if (checks.includes(event.target)) {
      let completed = 0;
      while (checks[completed]?.checked) completed++;
      document.querySelector('.guide-estimate').textContent = levelLabel(levels[completed]);
      compareLink.dataset.pickLevel = levels[completed];
      compareLink.textContent = 'Ver modalidades para ' + levels[completed] + ' →';
    }
  });

  window.addEventListener('hashchange', () => renderRoute(true));
  updateTimes();
  updateLevel();
  document.querySelectorAll('[data-interactive]').forEach(node => { node.hidden = false; });
  renderRoute(false);
})();
