(() => {
  const id = 'G-1MDLBGRJ4C';
  const path = '/iac-archive/';
  const live = location.origin === 'https://hms-iac.github.io' && location.pathname.startsWith(path);
  const key = 'iac-archive-analytics-disabled';
  const disable = 'ga-disable-' + id;
  const url = new URL(location.href);
  const requestedOff = url.searchParams.get('analytics') === 'off';
  let off = true;
  let available = false;
  try {
    if (requestedOff) localStorage.setItem(key, 'true');
    off = localStorage.getItem(key) === 'true';
    available = true;
  } catch {
    // Skip analytics when the browser cannot store the preference.
  }
  window[disable] = off || !live;
  if (requestedOff && available) {
    url.searchParams.delete('analytics');
    history.replaceState(history.state, '', url.href);
  }

  function stop() {
    window[disable] = true;
    if (!live) return;
    for (const pair of document.cookie.split(';')) {
      const name = pair.split('=')[0].trim();
      if (/^iacarchive_+ga(?:_1MDLBGRJ4C)?$/.test(name)) {
        document.cookie = name + '=; Max-Age=0; Path=' + path + '; Secure';
      }
    }
  }
  if (off) stop();
  window.addEventListener('storage', event => {
    if ((event.key === key || event.key === null) && available) location.reload();
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) location.reload();
  });
  document.addEventListener('DOMContentLoaded', () => {
    for (const link of document.querySelectorAll('span[data-iac-off], p > a[data-iac-off]')) {
      if (off) {
        link.hidden = true;
      } else {
        link.addEventListener('click', stop);
      }
    }
    const status = document.getElementById('iac-status');
    if (!status) return;
    status.textContent = available
      ? 'Analytics preference for this browser: ' + (off ? 'off.' : 'on.')
      : 'Analytics is off because this browser could not save your preference.';
    if (!live) status.textContent += ' Local preview only. No data is sent to Google Analytics.';
    const enable = document.getElementById('iac-enable');
    enable.hidden = !off || !available;
    enable.addEventListener('click', () => {
      try {
        localStorage.removeItem(key);
        location.reload();
      } catch {
        status.textContent = 'Could not save your preference. Analytics remains off.';
      }
    });
  });
  if (!live || off || document.getElementById('iac-google-tag')) return;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', id, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_prefix: 'iacarchive',
    cookie_path: path,
    page_location: location.origin + location.pathname,
    page_referrer: document.referrer.split(/[?#]/)[0]
  });
  const script = document.createElement('script');
  script.id = 'iac-google-tag';
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.appendChild(script);
})();
