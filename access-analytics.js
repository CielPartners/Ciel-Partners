(() => {
  'use strict';
  const key = 'ciel.analytics.v1';
  const id = 'G-V0DGBS5T9J';
  const allowed = new Set(['/', '/index.html', '/retention.html', '/service.html', '/news.html', '/tsunagaru.html']);
  function read() { try { return localStorage.getItem(key); } catch { return null; } }
  function write(value) { try { localStorage.setItem(key, value); } catch {} }
  function start() {
    if (!allowed.has(location.pathname) || window['ga-disable-' + id] === true || window.gtag) return;
    const page = new URL(location.pathname, location.origin);
    for (const [k,v] of Object.entries(window.cielMarketing || {})) page.searchParams.set(k,v);
    let ref = '';
    try {
      const u = new URL(document.referrer);
      if (u.protocol === 'https:' || u.protocol === 'http:') ref = u.origin + '/';
    } catch {}
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('consent', 'default', {analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js', new Date());
    gtag('config', id, {allow_google_signals:false,allow_ad_personalization_signals:false,send_page_view:false,page_location:page.href,page_referrer:ref});
    gtag('event', 'page_view', {page_location:page.href,page_referrer:ref});
    document.addEventListener('click', (event) => {
      if (window['ga-disable-' + id] || read() !== 'yes') return;
      const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!link) return;
      try {
        const target = new URL(link.href, location.href);
        if (target.origin !== location.origin || target.pathname !== '/contact.html') return;
        const topic = target.searchParams.get('topic');
        gtag('event','consultation_cta_click',{consultation_topic:['1on1','tsunagaru'].includes(topic) ? topic : 'general'});
      } catch {}
    });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(tag);
  }
  function stop() {
    if (window.gtag) {
      window['ga-disable-' + id] = true;
      window.gtag('consent', 'update', {analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    }
    for (const name of ['_ga', '_ga_' + id.slice(2)]) {
      for (const domain of ['', '; Domain=' + location.hostname, '; Domain=ciel-p.com']) {
        document.cookie = name + '=; Max-Age=0; Path=/' + domain + '; Secure; SameSite=Lax';
      }
    }
  }
  function button(label, action) {
    const el = document.createElement('button');
    el.type = 'button';
    el.textContent = label;
    el.addEventListener('click', action);
    return el;
  }
  function choose(container, status, close) {
    const yes = button('許可する', () => {
      const wasStopped = window['ga-disable-' + id] === true;
      write('yes');
      if (allowed.has(location.pathname) && wasStopped && read() === 'yes') { location.reload(); return; }
      start();
      if (close) close(); else status.textContent = 'アクセス解析を許可しました。';
    });
    const no = button('許可しない', () => {
      write('no'); stop();
      if (close) close(); else status.textContent = 'アクセス解析を許可しない設定にしました。';
    });
    container.append(yes, no);
  }
  const settings = document.getElementById('ciel-analytics-settings');
  if (settings) {
    const status = document.createElement('p');
    status.setAttribute('role', 'status');
    status.textContent = read() === 'yes' ? '現在：許可' : '現在：計測していません';
    choose(settings, status);
    settings.append(status);
  }
  if (!allowed.has(location.pathname)) return;
  const saved = read();
  if (saved === 'yes') { start(); return; }
  if (saved === 'no') return;
  const bar = document.createElement('aside');
  bar.id = 'ciel-analytics-notice';
  bar.setAttribute('aria-label', 'アクセス解析の設定');
  bar.style.cssText = 'position:fixed;z-index:1100;right:12px;bottom:max(12px,env(safe-area-inset-bottom));width:min(400px,calc(100% - 24px));box-sizing:border-box;background:#fff;color:#17212b;border:1px solid #64748b;border-radius:12px;padding:12px 16px;box-shadow:0 4px 18px #0002;font:14px/1.5 system-ui,sans-serif';
  const msg = document.createElement('p');
  msg.style.margin = '0 0 8px';
  msg.append('サイト改善のため、任意で Google アナリティクスによるアクセス解析を行います。');
  const link = document.createElement('a');
  link.href = 'policy.html#web-analytics';
  link.textContent = '詳細・設定変更';
  link.style.cssText = 'display:inline-block;margin-left:.4em;text-decoration:underline;color:#074f8f';
  msg.append(link);
  bar.append(msg);
  const controls = document.createElement('div');
  controls.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px';
  choose(controls, null, () => bar.remove());
  for (const el of controls.children) {
    el.style.cssText = 'min-height:36px;padding:4px 12px;border:1px solid #35536e;border-radius:6px;background:#f5f8fb;color:#17212b;cursor:pointer;font:inherit';
  }
  bar.append(controls);
  document.body.append(bar);
})();