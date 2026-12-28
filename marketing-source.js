(() => {
  'use strict';
  const raw = new URLSearchParams(location.search);
  const sources = ['youtube', 'facebook', 'instagram', 'linkedin', 'x'];
  const source = sources.includes(raw.get('utm_source')) ? raw.get('utm_source') : '';
  const medium = ['organic_social','social','referral'].includes(raw.get('utm_medium')) ? raw.get('utm_medium') : '';
  const campaign = ['retention','tsunagaru'].includes(raw.get('utm_campaign')) ? raw.get('utm_campaign') : '';
  const content = ['profile','longform','shorts'].includes(raw.get('utm_content')) ? raw.get('utm_content') : '';
  const tags = source ? Object.freeze({utm_source:source,...(medium ? {utm_medium:medium}:{}),...(campaign ? {utm_campaign:campaign}:{}),...(content ? {utm_content:content}:{})}) : Object.freeze({});
  window.cielMarketing = tags;
  // Forward known campaign labels only; never store identifiers or arbitrary query data.
  function forward() {
    if (!source) return;
    const paths = new Set(['/','/index.html','/retention.html','/service.html','/news.html','/tsunagaru.html','/contact.html']);
    for (const link of document.querySelectorAll('a[href]')) {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#')) continue;
      try {
        const target = new URL(href, location.href);
        if (target.origin !== location.origin || !paths.has(target.pathname)) continue;
        for (const [key,value] of Object.entries(tags)) target.searchParams.set(key,value);
        link.href = target.href;
      } catch {}
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',forward,{once:true});
  else forward();
})();
