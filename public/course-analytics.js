// Shared Google tag for public marketing pages and course navigation.
(() => {
  const { pathname, hostname } = window.location;
  const guidePath = '/detalles-del-curso.html';
  const guide = pathname === guidePath;
  const page = {
    '/': 'home',
    '/index.html': 'home',
    '/curso-portugues-online.html': 'course',
    '/metodologia.html': 'methodology',
    '/sobre-nos.html': 'about',
    [guidePath]: 'guide',
  }[pathname];
  if (!page) return;

  const preview = ['localhost', '127.0.0.1', '[::1]'].includes(hostname);
  const production = ['geniusidiomas.com', 'www.geniusidiomas.com'].includes(hostname)
    && window.location.protocol === 'https:';
  const destination = 'G-5LJF4YYFZB';
  if ((!production && !preview) || navigator.globalPrivacyControl || navigator.doNotTrack === '1'
      || window['ga-disable-' + destination]) return;
  if (window.geniusCourseMeasurement) return;
  window.geniusCourseMeasurement = true;

  const modes = ['regular', 'semi-intensiva', 'intensiva', 'super-intensiva', 'particulares'];
  const screens = ['inicio', 'nivel', 'estudiar', 'incluye', 'opiniones', 'programa', ...modes,
    ...modes.slice(0, 4).map(mode => 'grupos-' + mode)];
  const safePage = 'https://www.geniusidiomas.com' + (page === 'home' ? '/' : pathname);
  let referrer = '';
  try {
    const previous = new URL(document.referrer);
    if (['http:', 'https:'].includes(previous.protocol)) referrer = previous.origin;
  } catch { /* Direct visit. */ }

  // Queue commands immediately, even while the container loads asynchronously.
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
  window.gtag('set', {
    page_location: safePage,
    page_referrer: referrer,
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  window.gtag('js', new Date());
  if (production) {
    window.gtag('config', destination, { send_page_view: false });
    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-5P7FCWLJ';
    document.head.append(script);
  }
  const allowedMode = value => modes.includes(value) ? value : undefined;
  const currentScreen = () => {
    // The router can show the first step even when a later step was requested.
    const rendered = document.querySelector('#view[data-guide-screen]')?.dataset.guideScreen;
    return screens.includes(rendered) ? rendered : undefined;
  };
  function track(event, extra = {}) {
    const screen = guide ? currentScreen() : undefined;
    const params = { page_location: safePage, page_referrer: referrer,
      course_page: page, guide_screen: screen, ...extra };
    for (const key of Object.keys(params)) if (params[key] === undefined) delete params[key];
    if (production) params.send_to = destination;
    window.gtag('event', event, params);
  }

  track('page_view');
  if (guide) {
    let lastScreen;
    const recordScreen = () => {
      const screen = currentScreen();
      if (!screen || screen === lastScreen) return;
      lastScreen = screen;
      track('guide_screen_view');
    };
    recordScreen();
    window.addEventListener('course:screen', recordScreen);
    document.addEventListener('play', event => {
      if (event.target.tagName !== 'VIDEO') return;
      const number = event.target.dataset.testimonial;
      track('guide_video_play', { video_number: /^[1-5]$/.test(number) ? Number(number) : undefined });
    }, true);
  }
  document.addEventListener('click', event => {
    if (guide) {
      const button = event.target.closest?.('button[data-pick-level], button[data-material]');
      if (button) {
        const level = button.dataset.pickLevel;
        if (/^[ABC][12]$/.test(level)) track('guide_level_select', { course_level: level });
        const material = button.dataset.material;
        if (['pe', 'emp', 'pl', 'q10', 'eb', 'bio'].includes(material)
            && button.getAttribute('aria-expanded') === 'false') {
          track('guide_material_open', { material_id: material });
        }
        return;
      }
    }
    const link = event.target.closest?.('a[href]');
    if (!link) return;
    const target = new URL(link.href, window.location.href);
    const mode = allowedMode(link.closest('[data-course-mode]')?.dataset.courseMode)
      || allowedMode(target.hash.slice(1))
      || (guide ? allowedMode(currentScreen()?.replace(/^grupos-/, '')) : undefined);
    const params = { course_mode: mode };
    if (target.hostname === 'wa.me' && target.pathname === '/50671784096') {
      track('whatsapp_click', params);
    } else if (target.origin === window.location.origin) {
      if (!guide && target.pathname === guidePath) track('course_details_click', params);
      if (/^\/matricula(?:\/|$)/.test(target.pathname)) track('enrollment_click', params);
    }
  }, true);

})();
