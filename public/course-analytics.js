// First-party navigation measurement. Operational forms keep Google in a blank document.
(() => {
  const { pathname, hostname } = window.location;
  const guidePath = '/detalles-del-curso.html';
  const measurementFrame = '/operational-metrics.html';
  const marketing = {
    '/': 'home',
    '/curso-portugues-online.html': 'course',
    '/metodologia.html': 'methodology',
    '/sobre-nos.html': 'about',
    [guidePath]: 'guide',
  };
  const operational = {
    '/matricula/': 'enrollment',
    '/matricula/success.html': 'enrollment_return',
    '/encuesta/': 'survey',
    '/equipe/': 'team',
    '/dashboard/': 'dashboard',
    '/dashboard/informe.html': 'report',
  };
  const canonicalOrigin = 'https://www.geniusidiomas.com';
  const canonicalPath = operational[pathname + '/'] ? pathname + '/' : pathname.replace(/\/index\.html$/, '/');
  const guide = canonicalPath === guidePath;
  const page = marketing[canonicalPath] || operational[canonicalPath];
  if (!page && pathname !== measurementFrame) return;

  const preview = ['localhost', '127.0.0.1', '[::1]'].includes(hostname);
  const production = ['geniusidiomas.com', 'www.geniusidiomas.com'].includes(hostname)
    && window.location.protocol === 'https:';
  const destination = 'G-5LJF4YYFZB';
  if ((!production && !preview) || navigator.globalPrivacyControl || navigator.doNotTrack === '1'
      || window['ga-disable-' + destination]) return;
  if (window.geniusCourseMeasurement) return;
  window.geniusCourseMeasurement = true;

  function originOnly(value) {
    try {
      const url = new URL(value);
      return ['http:', 'https:'].includes(url.protocol) ? url.origin : '';
    } catch { return ''; }
  }
  function startGoogleTag(settings, isolated = false) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
    if (isolated) window.gtag('consent', 'default', {
      analytics_storage: 'denied', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied',
    });
    window.gtag('set', {
      ...settings, send_page_view: false,
      allow_google_signals: false, allow_ad_personalization_signals: false,
    });
    window.gtag('js', new Date());
    if (!production) return;
    const config = { send_page_view: false };
    if (isolated) config.client_id = crypto.randomUUID();
    window.gtag('config', destination, config);
    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.src = isolated ? 'https://www.googletagmanager.com/gtag/js?id=' + destination
      : 'https://www.googletagmanager.com/gtm.js?id=GTM-5P7FCWLJ';
    document.head.append(script);
  }
  function operationalView(path, referrer) {
    const settings = { page_location: canonicalOrigin + path, page_referrer: originOnly(referrer),
      page_title: 'GENIUS', course_page: operational[path] };
    startGoogleTag(settings, true);
    if (production) {
      // Once the tag finishes this event the blank frame is no longer needed.
      window.gtag('event', 'page_view', { ...settings, send_to: destination,
        event_callback: () => window.frameElement?.remove() });
    } else window.gtag('event', 'page_view', settings);
  }
  if (pathname === measurementFrame) {
    // This helper never sends an event when opened as a page on its own.
    if (!production || window === window.parent) return;
    function receive(event) {
      if (event.source !== window.parent || event.origin !== window.location.origin
          || event.data?.type !== 'genius:operational-view'
          || typeof event.data.path !== 'string' || !Object.hasOwn(operational, event.data.path)) return;
      window.removeEventListener('message', receive);
      operationalView(event.data.path, event.data.referrer);
    }
    window.addEventListener('message', receive);
    return;
  }
  const referrer = originOnly(document.referrer);
  if (operational[canonicalPath]) {
    if (preview) {
      operationalView(canonicalPath, referrer);
      return;
    }
    const attachFrame = () => {
      const frame = document.createElement('iframe');
      frame.width = '1';
      frame.height = '1';
      frame.tabIndex = -1;
      frame.setAttribute('aria-hidden', 'true');
      frame.style.cssText = 'position:fixed;inset:0 auto auto 0;border:0;visibility:hidden;pointer-events:none';
      frame.title = 'GENIUS Analytics';
      frame.credentialless = true;
      frame.referrerPolicy = 'no-referrer';
      frame.src = measurementFrame;
      frame.addEventListener('load', () => {
        frame.contentWindow.postMessage({ type: 'genius:operational-view', path: canonicalPath, referrer }, window.location.origin);
      }, { once: true });
      document.body.append(frame);
    };
    if (document.body) attachFrame();
    else document.addEventListener('DOMContentLoaded', attachFrame, { once: true });
    return;
  }

  const modes = ['regular', 'semi-intensiva', 'intensiva', 'super-intensiva', 'particulares'];
  const screens = ['inicio', 'nivel', 'estudiar', 'incluye', 'opiniones', 'programa', ...modes,
    ...modes.slice(0, 4).map(mode => 'grupos-' + mode)];
  const safePage = canonicalOrigin + canonicalPath;
  startGoogleTag({ page_location: safePage, page_referrer: referrer });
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
      || (guide ? allowedMode(document.querySelector('#view')?.dataset.courseMode) : undefined);
    const params = { course_mode: mode };
    if (target.hostname === 'wa.me' && target.pathname === '/50671784096') {
      track('whatsapp_click', params);
    } else if (target.origin === window.location.origin) {
      if (!guide && target.pathname === guidePath) track('course_details_click', params);
      if (/^\/matricula(?:\/|$)/.test(target.pathname)) track('enrollment_click', params);
    }
  }, true);

})();
