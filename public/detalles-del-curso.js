(() => {
  const CT = [
    ['Argentina', 'America/Argentina/Buenos_Aires'],
    ['Bolivia', 'America/La_Paz'],
    ['Brasil', 'America/Sao_Paulo'],
    ['Chile', 'America/Santiago'],
    ['Colombia', 'America/Bogota'],
    ['Costa Rica', 'America/Costa_Rica'],
    ['Cuba', 'America/Havana'],
    ['Ecuador', 'America/Guayaquil'],
    ['El Salvador', 'America/El_Salvador'],
    ['Estados Unidos (Este)', 'America/New_York'],
    ['Estados Unidos (Centro)', 'America/Chicago'],
    ['Estados Unidos (Montaña)', 'America/Denver'],
    ['Estados Unidos (Pacífico)', 'America/Los_Angeles'],
    ['Guatemala', 'America/Guatemala'],
    ['Haití', 'America/Port-au-Prince'],
    ['Honduras', 'America/Tegucigalpa'],
    ['México', 'America/Mexico_City'],
    ['Nicaragua', 'America/Managua'],
    ['Panamá', 'America/Panama'],
    ['Paraguay', 'America/Asuncion'],
    ['Perú', 'America/Lima'],
    ['Puerto Rico', 'America/Puerto_Rico'],
    ['República Dominicana', 'America/Santo_Domingo'],
    ['Uruguay', 'America/Montevideo'],
    ['Venezuela', 'America/Caracas'],
  ];
  const LV = [
    { k: 'A1', t: 'Empiezo desde cero', s: 'No sé nada de portugués', h: 185 },
    { k: 'A2', t: 'Sé lo básico', s: 'Me presento y entiendo frases simples', h: 205 },
    { k: 'B1', t: 'Intermedio', s: 'Hablo de mi día a día', h: 225 },
    { k: 'B2', t: 'Intermedio alto', s: 'Converso con cierta fluidez', h: 245 },
    { k: 'C1', t: 'Avanzado', s: 'Me expreso bien, también en el trabajo', h: 265 },
    { k: 'C2', t: 'Maestría', s: 'Quiero perfeccionar matices', h: 285 },
  ];
  /* Modalidades. Horarios en hora de Costa Rica (24 h). d: 1=lunes … 5=viernes */
  const MOD = [
    {
      id: 'regular',
      pm: 3,
      n: 'Regular',
      x: 1,
      dur: '3 meses',
      tot: '1 año y medio',
      p: 'Para avanzar con calma, con un solo encuentro por semana.',
      d: [2],
    },
    {
      id: 'semi',
      pm: 2,
      n: 'Semi Intensiva',
      x: 2,
      dur: '2 meses',
      tot: '1 año',
      p: 'El equilibrio entre ritmo y tiempo libre.',
      d: [2, 4],
    },
    {
      id: 'intensiva',
      pm: 1.5,
      n: 'Intensiva',
      x: 3,
      dur: '1 mes y medio',
      tot: '10 meses',
      ex: 'Un mes extra dedicado al portugués para el trabajo: reuniones, entrevistas, e-mails, negociación y contratos.',
      p: 'Para quien tiene una meta cercana: trabajo, viaje o estudios.',
      d: [2, 3, 4],
    },
    {
      id: 'super',
      pm: 1,
      n: 'Súper Intensiva',
      x: 5,
      dur: '1 mes',
      tot: '6 meses',
      p: 'Inmersión total: todos los días de lunes a viernes.',
      d: [1, 2, 3, 4, 5],
    },
  ];
  /* PRÓXIMOS GRUPOS — editar aquí. inicio: 'AAAA-MM-DD' o null (por confirmar). h en hora de Costa Rica */
  const GR = [
    { mod: 'regular', nivel: 'A1', d: [2], h: '08:00', inicio: null },
    { mod: 'regular', nivel: 'A1', d: [2], h: '19:00', inicio: null },
    { mod: 'semi', nivel: 'A1', d: [2, 4], h: '19:00', inicio: null },
    { mod: 'intensiva', nivel: 'A1', d: [2, 3, 4], h: '19:00', inicio: null },
    { mod: 'super', nivel: 'A1', d: [1, 2, 3, 4, 5], h: '19:00', inicio: null },
  ];
  const L = [
    {
      k: 'A1',
      c: [
        'Presentarte y hablar de ti, tu familia y tu trabajo',
        'Pedir comida en un restaurante y preguntar precios',
        'Dar tus datos y llenar un formulario sencillo',
        'Preguntar y entender direcciones simples',
      ],
      nm: 'Principiante',
      mat: 'Libro Básico 1',
      t: [
        'Alfabeto, sonidos y pronunciación',
        'Saludos, presentaciones y cortesía',
        'Números, edad y datos personales',
        'Verbo ser; artículos, género y número; posesivos y demostrativos',
        'Verbos morar, tomar, gostar y trabalhar: hábitos y preferencias',
        'Profesiones; estar y contraste ser/estar',
        'Verbos ir y dar; “a gente” y registro cotidiano',
      ],
      o: 'Te presentas, das tus datos y mantienes una conversación básica.',
    },
    {
      k: 'A2',
      c: [
        'Hacer un viaje a Brasil: hotel, transporte, compras y restaurantes',
        'Contar tu rutina y hablar de tus planes',
        'Hacer llamadas simples, invitar y reservar',
        'Hablar del clima, horarios y fechas',
      ],
      nm: 'Elemental',
      mat: 'Libro A2',
      t: [
        'Horas, rutina diaria, calendario y fechas',
        'Futuro inmediato (ir + infinitivo); clima y temperatura',
        'Ter, vir y expresiones con há; llamadas telefónicas',
        'Transportes, viajes y vacaciones',
        'Compras, ropa, precios y dinero; comparativos',
        'Comidas y hábitos alimentarios; presente regular e irregular',
        'Familia, profesiones y presente continuo',
        'Querer y poder: invitaciones, justificaciones y llamadas',
      ],
      o: 'Hablas de tu día a día, haces compras, viajas y mantienes llamadas simples.',
    },
    {
      k: 'B1',
      c: [
        'Contar experiencias y lo que hiciste el fin de semana',
        'Resolver problemas en el hotel, el restaurante o la oficina',
        'Describir personas, lugares y dar instrucciones',
        'Moverte con independencia en un viaje por Brasil',
      ],
      nm: 'Intermedio',
      mat: 'Libro B1',
      t: [
        'Hotel, restaurante y servicios',
        'Oficina, ubicación, direcciones y transporte',
        'Casa, rutina y fin de semana',
        'Pretérito perfecto: narrar acciones concluidas',
        'Reseñas, recetas e instrucciones',
        'Descripciones físicas y de personalidad; plurales',
        'Gastronomía; pronombres de objeto directo',
        'Adverbios y narración de imprevistos',
      ],
      o: 'Narras experiencias, describes personas y lugares y resuelves situaciones de servicio.',
    },
    {
      k: 'B2',
      c: [
        'Conversar con brasileños con fluidez sobre temas cotidianos y de actualidad',
        'Explicar síntomas en una consulta médica',
        'Escribir correos y cartas formales',
        'Plantear hipótesis y opinar con argumentos',
      ],
      nm: 'Intermedio alto',
      mat: 'Libro B2',
      t: [
        'Salud, cuerpo humano y síntomas',
        'Comparativos y superlativos',
        'Geografía de Brasil e interpretación de datos',
        'Pretérito imperfecto y su contraste con el perfecto',
        'Viajes, aeropuerto y carta comercial',
        'Imperativo; variedades del portugués (Brasil–Portugal)',
        'Tecnología, inmuebles y voz pasiva',
        'Futuro y futuro del pretérito: hipótesis y cortesía',
      ],
      o: 'Comunicas con precisión, escribes formalmente y planteas hipótesis.',
    },
    {
      k: 'C1',
      c: [
        'Participar en reuniones y entrevistas de trabajo en portugués',
        'Escribir e-mails profesionales con lenguaje formal',
        'Entender la cultura brasileña: humor, crónicas, música e historia',
        'Hablar con naturalidad en casi cualquier situación',
      ],
      nm: 'Avanzado',
      mat: 'Libro C1 + Português Empresarial 1',
      t: [
        'Narrativa y pretérito mais-que-perfeito',
        'Cultura brasileña: carnaval, inmigración, bossa nova e historia',
        'Folclore, leyendas y pronombres relativos',
        'Humor, superlativo e infinitivo personal',
        'Ciudades, regiones y regencia verbal',
        'Presente del subjuntivo, fiestas juninas, crónicas y proverbios',
        'Portugués empresarial: reuniones, entrevistas, agenda, e-mails y lenguaje formal',
      ],
      o: 'Te expresas con fluidez en temas culturales y en contextos profesionales.',
    },
    {
      k: 'C2',
      c: [
        'Negociar, presentar y argumentar en el trabajo',
        'Leer literatura y textos complejos',
        'Usar expresiones idiomáticas y cambiar de registro formal a coloquial',
        'Comunicarte con precisión y matices, como un hablante avanzado',
      ],
      nm: 'Maestría',
      mat: 'Libro C2 + Português Empresarial 2',
      t: [
        'Subjuntivo imperfecto, futuro y tiempos compuestos',
        'Literatura, Amazonas, Pantanal e historia económica',
        '“Como se”, hipótesis y condiciones',
        'Discurso directo e indirecto',
        'Cuadros verbales, familias de palabras y derivación',
        'Expresiones idiomáticas y registros formal/coloquial',
        'Portugués empresarial: delegar, negociar, evaluar, contratos y publicidad',
      ],
      o: 'Dominas matices, registros y argumentación con naturalidad.',
    },
  ];
  const T = [
    {
      n: 'Papá de un alumno',
      p: 'Costa Rica',
      m: 'Clases particulares · Enfoque en empleo',
      x: 'Muchas gracias por la confianza. Mi hijo está contento con ustedes.',
    },
    {
      n: 'Mamá de una alumna',
      p: 'Panamá',
      m: 'Clases particulares',
      x: 'Ayer escuché la clase de [mi hija] con la maestra y me gustó mucho que ya dice oraciones cortas y entiende un poco el idioma. Su interacción con la maestra es muy buena, la maestra es muy dulce y eso hace que se sienta a gusto.',
    },
  ];
  const VID = [
    { p: '/assets/guia/poster1.jpg', s: '/assets/guia/testimonio1.mp4', width: 406, height: 718 },
    { p: '/assets/guia/poster2.jpg', s: '/assets/guia/testimonio2.mp4', width: 406, height: 718 },
    { p: '/assets/guia/poster3.jpg', s: '/assets/guia/testimonio3.mp4', width: 406, height: 718 },
    { p: '/assets/guia/poster4.jpg', s: '/assets/guia/testimonio4.mp4', width: 406, height: 722 },
    { p: '/assets/guia/poster5.jpg', s: '/assets/guia/testimonio5.mp4', width: 406, height: 718 },
  ];
  const DN = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'],
    localDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const view = document.getElementById('view');
  const storage = { zone: 'genius.guide.zone', level: 'genius.guide.level' };
  function saved(key, previousKey) {
    try {
      return localStorage.getItem(key) || localStorage.getItem(previousKey);
    } catch {
      return null;
    }
  }
  function remember(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* Se puede consultar la guía sin almacenamiento local. */
    }
  }
  const hasZone = (value) => CT.some(([, zone]) => zone === value);
  const savedZone = saved(storage.zone, 'g_tz');
  const browserZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const savedLevel = saved(storage.level, 'g_lv');
  const S = {
    tz: hasZone(savedZone) ? savedZone : hasZone(browserZone) ? browserZone : 'America/Costa_Rica',
    lv: LV.some((level) => level.k === savedLevel) ? savedLevel : null,
  };
  const WA = '50671784096';
  const wa = (t) => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t);
  const csel = () =>
    '<select class="ctry-s" aria-label="Tu país">' +
    CT.map(
      (c) => '<option value="' + c[1] + '"' + (c[1] == S.tz ? ' selected' : '') + '>' + c[0] + '</option>',
    ).join('') +
    '</select>';
  document.addEventListener('change', (event) => {
    const select = event.target;
    if (!select.matches('.ctry-s') || !hasZone(select.value)) return;
    S.tz = select.value;
    remember(storage.zone, S.tz);
    refresh('.ctry-s');
  });
  const mes = (n) => {
    const w = Math.floor(n),
      h = n % 1 ? ' y medio' : '';
    return w == 0 ? 'Medio mes' : (w == 1 ? '1 mes' : w + ' meses') + h;
  };
  const cname = () => CT.find((c) => c[1] == S.tz)[0];
  const fmt = new Map();
  function parts(ms, tz) {
    let f = fmt.get(tz);
    if (!f) {
      f = new Intl.DateTimeFormat('en-US', {
        timeZone: tz,
        weekday: 'short',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      });
      fmt.set(tz, f);
    }
    const o = {};
    f.formatToParts(new Date(ms)).forEach((p) => (o[p.type] = p.value));
    return { wd: localDays.indexOf(o.weekday), t: o.hour + ':' + o.minute + ' ' + o.dayPeriod };
  }
  /* Costa Rica (UTC−6) is the reference for every published group. For a
   dated group, calculate the first class of each weekday on/after its start. */
  const dayMs = 86400000;
  function groupDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
    const date = new Date(value + 'T00:00:00Z');
    if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) return null;
    return date;
  }
  function slot(day, time, reference) {
    const startDate = groupDate(reference);
    const date = startDate || new Date();
    const midnight = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
    const weekday = date.getUTCDay();
    const offset = startDate ? (7 + day - weekday) % 7 : ((8 - weekday) % 7 || 7) + day - 1;
    const [hour, minute] = time.split(':').map(Number);
    const start = midnight + offset * dayMs + (hour + 6) * 3600000 + minute * 60000;
    const from = parts(start, S.tz),
      to = parts(start + 2 * 3600000, S.tz);
    return { wd: from.wd, t: from.t + ' – ' + to.t + (from.wd === to.wd ? '' : ' (día siguiente)') };
  }

  function list(a) {
    return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1];
  }
  function sched(days, time, reference) {
    const slots = days.map((day) => slot(day, time, reference));
    if (slots.every((entry) => entry.t === slots[0].t)) {
      return cap(list(slots.map((entry) => DN[entry.wd]))) + ' · ' + slots[0].t;
    }
    return slots.map((entry) => cap(DN[entry.wd]) + ' · ' + entry.t).join(' / ');
  }
  const hsOf = (id) => {
    const g = GR.filter((x) => x.mod == id);
    return g.length ? [...new Set(g.map((x) => x.h))] : ['19:00'];
  };
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  function ldays(d, hs) {
    const m = new Map();
    hs.forEach((h) =>
      d.forEach((x) => {
        const s = slot(x, h);
        if (!m.has(s.wd)) m.set(s.wd, []);
        if (!m.get(s.wd).includes(s.t)) m.get(s.wd).push(s.t);
      }),
    );
    return [1, 2, 3, 4, 5, 6, 0].filter((w) => m.has(w)).map((w) => ({ n: cap(DN[w]), t: m.get(w) }));
  }
  function week(d, hs) {
    return (
      '<div class="days">' +
      ldays(d, hs)
        .map(
          (x) =>
            '<div class="day"><b>' +
            x.n +
            '</b>' +
            x.t.map((r) => '<span>' + r + '</span>').join('') +
            '</div>',
        )
        .join('') +
      '</div>'
    );
  }
  function mini(m) {
    const L2 = ldays(m.d, hsOf(m.id));
    const times = [...new Set(L2.flatMap((x) => x.t))];
    return (
      '<div class="dch">' +
      L2.map((x) => '<span>' + x.n + '</span>').join('') +
      '</div><div class="dtime">' +
      times.map((x) => '<span>' + x + '</span>').join('<br>') +
      '</div>'
    );
  }
  const lvObj = () => LV.find((l) => l.k == S.lv);
  const crumbs = (a) =>
    '<nav class="crumbs" aria-label="Ruta del curso">' +
    a
      .map((x, i) =>
        i < a.length - 1
          ? '<a href="#' + (x[1] || 'inicio') + '">' + x[0] + '</a>'
          : '<span aria-current="page">' + x[0] + '</span>',
      )
      .join(' ') +
    '</nav>';
  const BADGES =
    '<div class="badges"><span>Clases 100% online y en vivo</span><span>Profesores brasileños nativos</span><span>Profesores certificados</span><span>Certificado al terminar cada nivel</span></div>';
  const asesor =
    '<div class="note"><b>¿Quieres conocer los valores?</b> Toca el botón dorado y escríbenos por WhatsApp: tu asesor te ayuda con los precios y con la mejor opción para ti.</div>';
  function go(route) {
    const next = '#' + (route || 'inicio');
    if (location.hash === next) render(true);
    else location.hash = next;
  }
  function pickLevel(level) {
    if (!LV.some((entry) => entry.k === level)) return;
    S.lv = level;
    remember(storage.level, level);
    go('estudiar');
  }
  function inicio() {
    const cur = S.lv;
    return (
      '<h1>Encuentra tu curso de portugués</h1><p class="lead">Te mostramos en pocos pasos la modalidad, lo que vas a aprender y los horarios en la hora de tu país.</p>' +
      BADGES +
      '<div class="level-choice"><div class="step1"><span>1</span>Toca el escalón que describe tu nivel de portugués</div>' +
      '<button class="btn alt" data-route="nivel" aria-describedby="level-help">No sé mi nivel</button></div><div class="stair">' +
      LV.map(
        (l) =>
          '<button class="st" style="height:' +
          l.h +
          'px" aria-pressed="' +
          (cur == l.k) +
          '" data-pick-level="' +
          l.k +
          '"><b>' +
          l.k +
          '</b><div><span>' +
          l.t +
          '</span><br><small>' +
          l.s +
          '</small></div><span class="go">' +
          (cur == l.k ? 'Elegido' : 'Elegir') +
          '</span></button>',
      ).join('') +
      '</div><div class="ground"></div>' +
      '<p class="helper" id="level-help">Te mostramos cómo descubrirlo: prueba de nivel, estimación rápida o empezar desde cero. Te ubicamos en el grupo correcto.</p>'
    );
  }
  function levelChip() {
    const l = lvObj();
    return (
      '<div class="chip">Tu nivel: <b>' +
      (l ? l.k + ' · ' + l.t : 'Prueba de nivelación') +
      '</b><button data-route="inicio">Cambiar</button></div>'
    );
  }
  function estudiar() {
    return (
      crumbs([['Inicio', ''], ['¿Cómo quieres estudiar?']]) +
      '<div class="top2"><div><h1>¿Cómo quieres estudiar?</h1>' +
      levelChip() +
      '<p class="lead">Clases en grupo, 100% online y en vivo, con profesores brasileños nativos y certificados. Todas tienen 2 horas por clase; cambia cuántas veces por semana.</p></div>' +
      '<div class="cbox"><h3>Selecciona tu país</h3><p>Así ves las modalidades con los días y horarios en la hora de tu país.</p>' +
      csel() +
      '</div></div>' +
      '<div class="mods">' +
      MOD.map(
        (m) =>
          '<button class="mc" data-course-mode="' +
          modeSlug(m.id) +
          '" data-route="m-' +
          m.id +
          '"><span class="x">' +
          m.x +
          '×</span><span class="xs">' +
          (m.x > 1 ? 'veces' : 'vez') +
          ' por semana · 2 h por clase</span><h3>' +
          m.n +
          '</h3>' +
          mini(m) +
          '</button>',
      ).join('') +
      '</div>' +
      '<button class="pc" data-course-mode="particulares" data-route="particulares"><div><h3>Clases particulares</h3><p>Profesor solo para ti, en tus horarios y con tu objetivo: niveles, conversación, empleo o Celpe-Bras.</p></div><span class="btn alt">Ver cómo funcionan</span></button>'
    );
  }
  function modMsg(m, g) {
    const l = lvObj();
    return (
      'Hola, vi la guía de cursos de Genius. Me gustó la modalidad ' +
      m.n +
      (g ? ' del grupo de ' + sched(g.d, g.h, g.inicio) : '') +
      ' y quiero matricularme. Soy de ' +
      cname() +
      ' y mi nivel es: ' +
      (l ? l.k + ' (' + l.t + ')' : 'necesito prueba de nivelación') +
      '. ¿Cuáles son los precios?'
    );
  }
  const CAN = [
    'Me presento, hablo de mi familia y de mi trabajo, y pido comida en un restaurante.',
    'Hablo de mi rutina y mis planes, hago compras y me muevo solo en un viaje.',
    'Cuento lo que hice el fin de semana y resuelvo problemas en un hotel, restaurante u oficina.',
    'Converso con brasileños sobre temas de actualidad y escribo correos formales.',
    'Participo en reuniones de trabajo y entiendo el humor y la cultura brasileña.',
  ];
  let CK = [];
  function toggleCapability(index) {
    if (!Number.isInteger(index) || index < 0 || index >= CAN.length) return;
    CK[index] = !CK[index];
    refresh('[data-check="' + index + '"]');
  }
  function est() {
    let n = 0;
    while (n < CAN.length && CK[n]) n++;
    return LV[n];
  }
  function nivel() {
    const e = est(),
      any = CK.some(Boolean);
    return (
      crumbs([['Inicio', ''], ['No sé mi nivel']]) +
      '<h1>¿No sabes tu nivel? Tienes 3 opciones</h1><p class="lead">No necesitas empezar obligatoriamente desde cero. Elige cómo quieres descubrir tu punto de partida.</p>' +
      '<div class="opt rec"><span class="badge">Recomendado</span><h2>1. Prueba de nivel con un profesor</h2><p>Es la forma más precisa. Haces una conversación y algunas preguntas con un profesor brasileño nativo; al terminar, te dice en qué nivel estás y te presenta las modalidades y los grupos de ese nivel.</p>' +
      '<div class="facts"><div class="fact"><b>15 a 25 min</b><span>de duración, en vivo</span></div><div class="fact"><b>US$ 20</b><span>costo de la prueba</span></div><div class="fact"><b>Profesor nativo</b><span>de Brasil</span></div></div>' +
      '<a class="btn wa" href="' +
      wa(
        'Hola, vi la guía de cursos de Genius. Soy de ' +
          cname() +
          ' y quiero hacer la prueba de nivel de portugués. ¿Cómo la agendo?',
      ) +
      '" target="_blank" rel="noopener noreferrer">Quiero hacer la prueba de nivel</a></div>' +
      '<div class="opt"><h2>2. Estimación rápida, sin prueba</h2><p>Marca todo lo que ya puedes hacer en portugués y te damos un nivel aproximado.</p><div class="cks">' +
      CAN.map(
        (c, i) =>
          '<button class="ckb" aria-pressed="' +
          !!CK[i] +
          '" data-check="' +
          i +
          '"><span class="box" aria-hidden="true"></span><span>' +
          c +
          '</span></button>',
      ).join('') +
      '</div>' +
      '<div class="estr"><div><span class="helper">' +
      (any
        ? 'Según lo que marcaste, probablemente estás en el nivel'
        : 'Sin marcar nada, tu punto de partida es') +
      '</span><div class="lvbig">' +
      e.k +
      ' · ' +
      e.t +
      '</div></div><button class="btn" data-pick-level="' +
      e.k +
      '">Ver modalidades para ' +
      e.k +
      '</button></div>' +
      '<p class="helper">Es una estimación y puede no ser 100% precisa: tu nivel real puede ser más alto, más bajo o justo este. Por eso recomendamos la prueba, pero no es obligatoria.</p></div>' +
      '<div class="opt"><h2>3. Empezar desde cero</h2><p>Si prefieres repasar todo con calma, empiezas en el A1 con el grupo desde el inicio.</p><button class="btn alt" data-pick-level="A1">Empezar desde el A1</button></div>' +
      '<div class="sec"><h2>¿Y si entro en un nivel que no es el mío?</h2><p class="lead">No te preocupes, lo ajustamos. Si el grupo te parece muy fácil, te ofrecemos los grupos del nivel siguiente; si te parece muy difícil, te ofrecemos los del nivel anterior. Así hasta encontrar tu lugar.</p>' +
      '<div class="adj"><div><b>B1</b><span>“Está muy fácil”</span></div><i aria-hidden="true"></i><div><b>B2</b><span>Subes · “Muy fácil”</span></div><i aria-hidden="true"></i><div><b>C1</b><span>Subes · “Muy difícil”</span></div><i aria-hidden="true"></i><div class="up"><b>B2</b><span>Vuelves: ¡este es tu nivel!</span></div></div></div>'
    );
  }
  function modalidad(id) {
    const m = MOD.find((x) => x.id == id);
    if (!m) return inicio();
    const g = GR.filter((x) => x.mod == id);
    const mine = S.lv && S.lv != 'test' ? L.findIndex((l) => l.k == S.lv) : 0;
    const hs = g.length ? [...new Set(g.map((x) => x.h))] : ['19:00'];
    return (
      crumbs([['Inicio', ''], ['Modalidades', 'estudiar'], [m.n]]) +
      '<div class="hero"><div><span class="x">' +
      m.x +
      '×</span><h1>' +
      m.n +
      '</h1><p>' +
      m.x +
      ' ' +
      (m.x > 1 ? 'veces' : 'vez') +
      ' por semana · 2 horas por clase. ' +
      m.p +
      '</p></div><div>' +
      week(m.d, hs) +
      '<div class="tzn">Días de clase y horario en tu hora local (' +
      cname() +
      '). Las fechas exactas están en los próximos grupos.</div></div></div>' +
      '<div class="facts"><div class="fact"><b>' +
      m.dur +
      '</b><span>por nivel</span></div><div class="fact"><b>' +
      m.tot +
      '</b><span>curso completo, del A1 al C2' +
      (m.ex ? ', con 1 mes extra de Português Empresarial' : '') +
      '</span></div><div class="fact"><b>' +
      m.x * 2 +
      ' h</b><span>de clase por semana</span></div><div class="fact"><b>100% online</b><span>en vivo por Google Meet, con profesores nativos y certificados</span></div></div>' +
      '<div class="crow">Horarios en la hora de: ' +
      csel() +
      '</div>' +
      '<div class="guide-actions"><a class="btn wa" href="' +
      wa(modMsg(m)) +
      '" target="_blank" rel="noopener noreferrer">Quiero esta modalidad · ver precios</a><button class="btn alt" data-route="g-' +
      id +
      '">Ver próximos grupos</button><button class="btn alt" data-route="incluye">Todo lo que incluye</button></div>' +
      '<div class="sec"><h2>¿Cuánto portugués vas a saber?</h2><p class="lead">Con la modalidad ' +
      m.n +
      ' terminas un nivel cada ' +
      m.dur.replace('1 mes y medio', 'mes y medio') +
      '. Esto es lo que, como mínimo, podrás hacer en cada etapa' +
      (mine > 0 ? ', empezando desde tu nivel' : '') +
      ':</p><div class="tl">' +
      L.slice(mine)
        .map(
          (l, i) =>
            '<div class="tr"><span class="m">' +
            mes(m.pm * (i + 1)) +
            '</span><div class="bar"><b>' +
            l.k +
            ' completo:</b> ' +
            l.o +
            '</div></div>',
        )
        .join('') +
      (m.ex
        ? '<div class="tr"><span class="m">' +
          mes(m.pm * (L.length - mine) + 1) +
          '</span><div class="bar"><b>Português Empresarial:</b> ' +
          m.ex +
          '</div></div>'
        : '') +
      '</div>' +
      '<div class="note"><b>Es el mínimo.</b> Muchos alumnos aprenden bastante más: además de las clases tienes la plataforma de estudio personal, e-books, los libros y nuestro método con conversación en todas las clases. Cuanto más practicas, más rápido avanzas.</div></div>' +
      '<div class="sec"><h2 id="plan-de-estudios" tabindex="-1">Malla curricular: lo que vas a aprender</h2><p class="lead">El contenido es el mismo en todas las modalidades; solo cambia el ritmo. Cada nivel tiene dos evaluaciones (oral y escrita), una a la mitad y otra al final. C1 y C2 incluyen Português Empresarial.</p>' +
      L.map(
        (l, i) =>
          '<details data-level="' + l.k + '" class="' +
          (i < mine ? 'past' : '') +
          (i == mine ? ' mine' : '') +
          '"' +
          (i == mine ? ' open' : '') +
          '><summary><span><span class="lvtag">' +
          l.k +
          '</span>' +
          l.nm +
          (i == mine ? ' · tu punto de partida' : '') +
          '</span><span class="curriculum-month">' +
          (i >= mine ? 'Terminas en el mes ' + String(m.pm * (i - mine + 1)).replace('.5', ',5') : '') +
          '</span></summary><div class="in"><p style="margin:0 0 6px">' +
          l.o +
          '</p><div class="can"><b>En este nivel serás capaz de:</b><ul>' +
          l.c.map((x) => '<li>' + x + '</li>').join('') +
          '</ul></div><b>Temas y material (' +
          l.mat +
          '):</b><ul>' +
          l.t.map((x) => '<li>' + x + '</li>').join('') +
          '</ul></div></details>',
      ).join('') +
      '</div>' +
      asesor
    );
  }
  function grupos(id) {
    const m = MOD.find((x) => x.id == id);
    if (!m) return inicio();
    const lv = S.lv && S.lv != 'test' ? S.lv : 'A1';
    const g = GR.filter((x) => x.mod == id && x.nivel == lv);
    const card = (x) => {
      const startDate = groupDate(x.inicio);
      return (
        '<div class="gcard"><div class="lv">' +
        x.nivel +
        '</div><div><div class="when">' +
        sched(x.d, x.h, x.inicio) +
        '</div><div class="meta">' +
        m.n +
        ' · hora de ' +
        cname() +
        ' · ' +
        (startDate
          ? 'Inicia el ' +
            startDate.toLocaleDateString('es', { day: 'numeric', month: 'long', timeZone: 'UTC' })
          : 'Próxima apertura: consulta la fecha con tu asesor') +
        '</div></div><a class="btn wa" href="' +
        wa(modMsg(m, x)) +
        '" target="_blank" rel="noopener noreferrer">Quiero este grupo</a></div>'
      );
    };
    return (
      crumbs([['Inicio', ''], ['Modalidades', 'estudiar'], [m.n, 'm-' + id], ['Próximos grupos']]) +
      '<h1>Próximos grupos · ' +
      m.n +
      '</h1>' +
      levelChip() +
      '<div class="crow">Horarios en la hora de: ' +
      csel() +
      '</div>' +
      (g.length
        ? g.map(card).join('')
        : '<div class="note">Para el nivel <b>' +
          lv +
          '</b> te ubicamos en un grupo en curso de tu nivel o abrimos uno nuevo. Tu asesor te muestra los horarios disponibles.</div>') +
      asesor
    );
  }
  function particulares() {
    const it = [
      [
        'Clases por nivel (A1 a C2)',
        'Aprendes lo mismo que el grupo, siguiendo el marco europeo, pero con atención 100% personalizada y al ritmo que tú defines.',
      ],
      [
        'Solo conversación',
        'Sesiones centradas en hablar: situaciones reales, pronunciación y fluidez, sin trabajo formal de gramática.',
      ],
      [
        'Preparación para encontrar empleo',
        'Presentación profesional, entrevistas, comunicación en el trabajo y vocabulario de tu área.',
      ],
      [
        'Preparación para Celpe-Bras',
        'El examen oficial de proficiencia en portugués brasileño. Preparación específica según tu nivel y tu fecha de examen.',
      ],
    ];
    return (
      crumbs([['Inicio', ''], ['Modalidades', 'estudiar'], ['Clases particulares']]) +
      '<h1>Clases particulares</h1><p class="lead">Todo se adapta a tu nivel, tus objetivos y tu agenda. Eliges el enfoque y la frecuencia; con paquetes más grandes puedes tener más clases por semana.</p>' +
      '<div class="grid2">' +
      it.map((x) => '<div class="card"><h3>' + x[0] + '</h3><p>' + x[1] + '</p></div>').join('') +
      '</div>' +
      '<div class="guide-actions"><a class="btn wa" href="' +
      wa(
        'Hola, vi la guía de cursos de Genius. Me interesan las clases particulares de portugués. Soy de ' +
          cname() +
          '. ¿Cuáles son los precios?',
      ) +
      '" target="_blank" rel="noopener noreferrer">Quiero clases particulares · ver precios</a></div>' +
      '<div class="sec"><h2>¿Qué recibes?</h2><div class="grid2"><div class="card"><ul style="margin:0;padding-left:20px"><li>Profesor brasileño nativo</li><li>Clases 100% personalizadas</li><li>Conversación desde las primeras clases</li><li>Pronunciación, gramática, lectura y escritura</li></ul></div><div class="card"><ul style="margin:0;padding-left:20px"><li>Seguimiento de tu progreso</li><li>Flexibilidad de horarios</li><li>Material de apoyo para practicar</li><li>Certificación por nivel · clases virtuales en vivo</li></ul></div></div></div>' +
      asesor
    );
  }
  /* MATERIALES — media: [{img:'archivo.jpg',cap:'texto'}] o [{video:'archivo.mp4'}]; link: ['URL','texto del botón'] */
  const B = [
    {
      id: 'pe',
      t: 'Português Básico para Estrangeiros',
      s: 'Libro principal en todos los niveles',
      tag: 'A1 – C2',
      c: 'var(--navy)',
      p: 'El libro base del curso, del A1 al C2. Cada nivel está dividido clase por clase, con objetivos claros, ejercicios y tareas para practicar en casa.',
      li: [
        'Se usa en todas las clases y modalidades',
        'Gramática, vocabulario, lectura y conversación',
        'Ejercicios y tareas en cada unidad',
      ],
      media: [
        { img: '/assets/guia/pe.jpg', cap: 'Português Básico para Estrangeiros · Rejane de Oliveira Slade' },
      ],
    },
    {
      id: 'emp',
      t: 'Português Empresarial',
      s: 'Portugués para el trabajo',
      tag: 'C1 – C2',
      c: 'var(--band)',
      p: 'Material para usar el portugués en el entorno laboral. Se trabaja en C1 y C2, y en la Intensiva tiene un mes extra dedicado.',
      li: [
        'Reuniones y entrevistas de trabajo',
        'E-mails, agenda y lenguaje formal',
        'Negociación, contratos y publicidad',
      ],
      media: [
        { img: '/assets/guia/emp1.jpg', cap: 'Português Empresarial 1 · Margarida Neves' },
        { img: '/assets/guia/emp2.jpg', cap: 'Português Empresarial 2 · Margarida Neves' },
      ],
    },
    {
      id: 'pl',
      t: 'Plataforma de estudio personal',
      s: 'Estudia a tu ritmo con textos y ejercicios',
      tag: 'Online',
      c: 'var(--navy)',
      p: 'Una plataforma creada por Genius para estudiar entre clases, organizada por niveles del A1 al C2.',
      li: [
        'Temas por nivel y por categoría',
        'Textos con palabras que tocas para ver su explicación',
        'Ejercicios con corrección automática',
        'Diccionario portugués–español y conjugador de verbos',
        'Prueba de nivel y seguimiento de tu progreso',
      ],
      media: [
        { img: '/assets/guia/pl1.jpg', cap: 'Inicio: niveles, categorías de estudio y herramientas', w: 1 },
        { img: '/assets/guia/pl2.jpg', cap: 'Cada nivel dividido por categorías (146 contenidos en el A1)' },
        { img: '/assets/guia/pl3.jpg', cap: 'Diccionario con falsos amigos y audio' },
        { img: '/assets/guia/pl4.jpg', cap: 'Conjugador: todos los tiempos con su equivalente en español' },
      ],
    },
    {
      id: 'q10',
      t: 'Plataforma del alumno',
      s: 'Notas, tareas y materiales en Q10',
      tag: 'Q10',
      c: 'var(--band)',
      p: 'Tu espacio de alumno en Q10, con toda la información de tu grupo en un solo lugar.',
      li: ['Notas y evaluaciones', 'Tareas y asistencia', 'Materiales de tu grupo, clase por clase'],
      media: [
        {
          img: '/assets/guia/q10.jpg',
          cap: 'Q10: cada clase con las páginas del libro, tareas y evaluaciones',
          w: 1,
        },
      ],
    },
    {
      id: 'eb',
      t: 'E-books',
      s: 'Viajar, trabajo y Celpe-Bras',
      tag: 'PDF',
      c: 'var(--navy)',
      p: 'Packs en PDF creados por Genius para practicar situaciones concretas, con pronunciación, audio y ejercicios.',
      li: [
        'Pack 1 · Portugués para viajar a Brasil (A1): más de 130 frases, audio, mini-diálogos y falsos amigos',
        'Pack 2 · Portugués para el trabajo',
        'Pack 3 · Preparación para el Celpe-Bras',
      ],
      media: [
        { img: '/assets/guia/eb1.jpg', cap: 'Pack 1 · Portugués para viajar a Brasil' },
        { img: '/assets/guia/eb2.jpg', cap: 'Pack 2 · Portugués para el trabajo' },
        { img: '/assets/guia/eb3.jpg', cap: 'Pack 3 · Preparación para el Celpe-Bras' },
      ],
    },
    {
      id: 'bio',
      t: 'Biblioteca digital',
      s: 'Cuentos, cómics, literatura y más en PDF',
      tag: 'PDF',
      c: 'var(--band)',
      p: 'Una biblioteca en PDF para leer portugués real: cuentos, cómics brasileños, revistas, literatura y material de apoyo. Estos son algunos de los archivos que encuentras:',
      li: [],
      media: [],
      lib: [
        [
          'Carpetas',
          1,
          [
            'Livros de ensino',
            'Livros novos e gibis',
            'Livros vários',
            'Materiais',
            'Paulo Coelho',
            'Português para estrangeiros',
            'Série Vagalu',
            'Vídeos de ensino',
          ],
        ],
        [
          'Cuentos',
          '',
          [
            'A casa sonolenta',
            'A menina que esquecia de levar a fala para a escola',
            'A joaninha que perdeu as pintinhas',
            'As cores de Mateus',
            'Era uma vez um gato xadrez',
            'Meu pequeno príncipe',
            'O monstro das cores',
            'O peixinho e o gato',
            'Quando me sinto zangado',
            'Quem gosta de ser diferente',
            'Tenho medo mas dou um jeito',
            'Uma formiga especial',
            'Você troca-livro',
          ],
        ],
        [
          'Cómics y revistas',
          '',
          [
            'Almanaque da Magali',
            'Almanaque da Magali 1',
            'Almanaque do Chico Bento',
            'Cascão',
            'Cebolinha',
            'Chico Bento',
            'Gibizinho do Astronauta',
            'Mônica 1',
            'Mônica 2',
            'Mundo Estranho · DC Grandes Sagas',
            'Mundo Estranho · Edição 204',
          ],
        ],
        [
          'Literatura y material de apoyo',
          '',
          [
            'Livro do Desassossego',
            'Os doze curadores (1941)',
            'Amarelinha 2 · Atividades comunicativas',
            'Amarelinha 3 · Atividades comunicativas',
            'Amarelinha 4 · Atividades comunicativas',
            'Amarelinha 2 · Guia do professor',
            'Amarelinha 3 · Guia do professor',
            'Amarelinha 4 · Guia do professor',
            'Biblioteca virtual',
            'Caderno clicável',
            'Falsos amigos',
            'La memoria, nuestra gran aliada',
          ],
        ],
      ],
    },
  ];
  let OPEN = null;
  function toggleBook(id) {
    if (!B.some((book) => book.id === id)) return;
    OPEN = OPEN === id ? null : id;
    const stacked = window.matchMedia('(max-width: 820px)').matches;
    const focusTarget = stacked && OPEN ? '#material-title' : '[data-material="' + id + '"]';
    refresh(focusTarget);
    if (stacked) {
      view.querySelector(focusTarget)?.scrollIntoView({ behavior: 'instant', block: OPEN ? 'start' : 'nearest' });
    }
  }
  function cover(b, small) {
    const selected = OPEN === b.id;
    return (
      '<button class="bk' +
      (small ? ' sm' : '') +
      (selected ? ' on' : '') +
      '" style="background:' +
      b.c +
      '" aria-expanded="' +
      selected + '"' +
      (selected ? ' aria-controls="material-panel"' : '') +
      ' data-material="' +
      b.id +
      '"><i>' +
      b.tag +
      '</i><div><b>' +
      b.t +
      '</b>' +
      (small ? '' : '<br><span>' + b.s + '</span>') +
      '</div><span class="tap">' +
      (selected ? 'Cerrar' : 'Ver') +
      '</span></button>'
    );
  }
  function media(b) {
    return b.media
      .map((m) =>
        m.video
          ? '<video controls playsinline preload="metadata" src="' + m.video + '"></video>'
          : '<figure' +
            (m.w ? ' class="w"' : '') +
            '><a href="' +
            m.img +
            '" target="_blank" rel="noopener noreferrer"><img src="' +
            m.img +
            '" alt="' +
            (m.cap || b.t) +
            '" loading="lazy"></a>' +
            (m.cap ? '<figcaption>' + m.cap + '</figcaption>' : '') +
            '</figure>',
      )
      .join('');
  }
  function panel(b) {
    return (
      '<div class="bpanel" data-book="' +
      b.id +
      '" id="material-panel" role="region" aria-labelledby="material-title" style="--c:' +
      b.c +
      '"><div class="bph"><div><h2 id="material-title" tabindex="-1">' +
      b.t +
      '</h2><p>' +
      b.p +
      '</p></div><button class="x" data-close-material="' +
      b.id +
      '" aria-label="Cerrar"></button></div>' +
      (b.media.length
        ? '<div class="bmedia">' +
          media(b) +
          '</div><p class="helper">Toca una imagen para verla en tamaño completo.</p>'
        : '') +
      (b.li.length ? '<ul class="bli">' + b.li.map((x) => '<li>' + x + '</li>').join('') + '</ul>' : '') +
      (b.lib
        ? b.lib
            .map(
              (g) =>
                '<h3 class="lg">' +
                g[0] +
                ' <small>' +
                g[2].length +
                '</small></h3><div class="files">' +
                g[2]
                  .map(
                    (n) =>
                      '<div class="file"><span class="fi' +
                      (g[1] ? ' fo' : '') +
                      '">' +
                      (g[1] ? '' : 'PDF') +
                      '</span><span>' +
                      n +
                      '</span></div>',
                  )
                  .join('') +
                '</div>',
            )
            .join('')
        : '') +
      (b.link
        ? '<a class="btn" href="' +
          b.link[0] +
          '" target="_blank" rel="noopener noreferrer">' +
          b.link[1] +
          '</a>'
        : '') +
      '<button class="btn alt shelf-return" data-close-material="' + b.id + '">Volver a los materiales</button></div>'
    );
  }
  function incluye() {
    const o = B.find((b) => b.id == OPEN);
    return (
      crumbs([['Inicio', ''], ['Todo lo que incluye']]) +
      '<h1>Todo lo que incluye tu curso</h1><p class="lead">Además de las clases, tienes material y plataformas para seguir practicando. Toca cada uno para verlo por dentro.</p>' +
      (o
        ? '<div class="bopen"><div class="shelf sm">' +
          B.map((b) => cover(b, true)).join('') +
          '</div>' +
          panel(o) +
          '</div>'
        : '<div class="shelf">' + B.map((b) => cover(b)).join('') + '</div>') +
      '<div class="card live-course"><h3>Clases en vivo</h3><p>Por Google Meet, con profesores brasileños nativos y certificado al terminar cada nivel.</p></div><div class="guide-actions"><button class="btn" data-route="estudiar">Elegir mi modalidad</button></div>'
    );
  }
  function opiniones() {
    return (
      crumbs([['Inicio', ''], ['Opiniones']]) +
      '<h1>Lo que dicen nuestros alumnos</h1>' +
      (VID.length
        ? '<div class="vg">' +
          VID.map(
            (v, i) =>
              '<video data-testimonial="' +
              (i + 1) +
              '" width="' + v.width + '" height="' + v.height +
              '" controls playsinline preload="none" poster="' +
              v.p +
              '" src="' +
              v.s +
              '" aria-label="Testimonio ' +
              (i + 1) +
              '"></video>',
          ).join('') +
          '</div>'
        : '') +
      T.map(
        (t) =>
          '<div class="quote"><p class="quote-text">“' +
          t.x +
          '”</p><p class="quote-source"><b>' +
          t.n +
          '</b> · ' +
          t.m +
          ' · ' +
          t.p +
          '</p></div>',
      ).join('')
    );
  }

  const modeNames = {
    regular: 'regular',
    semi: 'semi-intensiva',
    intensiva: 'intensiva',
    super: 'super-intensiva',
  };
  function modeSlug(id) {
    return modeNames[id];
  }
  const routes = new Map([
    ['', ['inicio', inicio]],
    ['inicio', ['inicio', inicio]],
    ['elige-nivel', ['inicio', inicio]],
    ['nivel', ['nivel', nivel]],
    ['estudiar', ['estudiar', estudiar]],
    ['incluye', ['incluye', incluye]],
    ['opiniones', ['opiniones', opiniones]],
    ['particulares', ['particulares', particulares, 'particulares']],
    ['programa', ['programa', () => modalidad('regular'), 'regular']],
  ]);
  routes.set('plan-de-estudios', routes.get('programa'));
  for (const mode of MOD) {
    const slug = modeSlug(mode.id);
    const course = [slug, () => modalidad(mode.id), slug];
    const groups = ['grupos-' + slug, () => grupos(mode.id), slug];
    routes.set('m-' + mode.id, course);
    routes.set(slug, course);
    routes.set('g-' + mode.id, groups);
    routes.set('grupos-' + slug, groups);
  }

  function render(moveFocus = false) {
    const hash = location.hash.slice(1);
    const route = routes.get(hash);
    const [screen, page, mode] = !route || (hash === 'estudiar' && !S.lv) ? routes.get('inicio') : route;
    view.innerHTML = page();
    view.dataset.guideScreen = screen;
    if (mode) view.dataset.courseMode = mode;
    else delete view.dataset.courseMode;
    if (moveFocus || screen === 'programa') {
      const heading = view.querySelector(screen === 'programa' ? '#plan-de-estudios' : 'h1');
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
      if (screen === 'programa') heading.scrollIntoView({ block: 'start' });
      else window.scrollTo(0, 0);
    }
    window.dispatchEvent(new Event('course:screen'));
  }
  function refresh(selector) {
    const y = window.scrollY;
    const levelSelector = 'details[data-level]';
    const levelStates = new Map(Array.from(view.querySelectorAll(levelSelector), panel => [panel.dataset.level, panel.open]));
    render();
    for (const panel of view.querySelectorAll(levelSelector)) {
      if (levelStates.has(panel.dataset.level)) panel.open = levelStates.get(panel.dataset.level);
    }
    view.querySelector(selector)?.focus({ preventScroll: true });
    window.scrollTo(0, y);
  }
  document.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (event.target.closest('.skip-link[href="#main"]')) {
      event.preventDefault();
      const main = document.getElementById('main');
      main.focus({ preventScroll: true });
      main.scrollIntoView({ block: 'start' });
      return;
    }
    const footerLink = event.target.closest('.genius-footer a[href^="#"]');
    if (footerLink && footerLink.hash === location.hash) {
      // Activating the current screen again at the bottom should return to its title.
      event.preventDefault();
      render(true);
      return;
    }
    const button = event.target.closest('#view button');
    if (!button) return;
    const { route, pickLevel: level, check, material, closeMaterial } = button.dataset;
    if (route && routes.has(route)) go(route);
    else if (level) pickLevel(level);
    else if (check !== undefined) toggleCapability(Number(check));
    else if (material || closeMaterial) toggleBook(material || closeMaterial);
  });
  const contactUrl = wa(
    'Hola, vi la guía de cursos de Genius y quiero información sobre las clases de portugués.',
  );
  for (const id of ['hwa', 'wal']) {
    const link = document.getElementById(id);
    if (link) link.href = contactUrl;
  }
  window.addEventListener('hashchange', () => render(true));
  if (typeof ResizeObserver === 'function') {
    const header = document.querySelector('.guide-header');
    if (header) {
      const updateHeaderHeight = () => {
        const height = Math.ceil(header.getBoundingClientRect().height);
        document.documentElement.style.setProperty('--guide-header-height', height + 'px');
      };
      updateHeaderHeight();
      new ResizeObserver(updateHeaderHeight).observe(header);
    }
  }
  render();
})();
