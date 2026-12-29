import { useEffect } from 'react';
import navData from '../api/navigation.json';

export function useSEO(pathname, customMeta = null) {
  useEffect(() => {
    const base = navData.routeSeo[pathname] || navData.routeSeo['/'];
    const title = customMeta?.title || base.title;
    const description = customMeta?.description || base.description;
    const robots = customMeta?.robots || base.robots || 'index, follow';
    const schemaType = customMeta?.schemaType || base.schemaType || 'WebPage';
    const canonicalUrl = `${navData.siteOrigin}${customMeta?.path || pathname}`;

    document.title = title;

    const upsertMeta = (attr, key, content) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:type', 'website');

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': schemaType,
      name: title,
      url: canonicalUrl,
      description,
      provider: {
        '@type': 'Organization',
        name: 'Web Solutions',
        url: navData.siteOrigin,
      },
    };

    let script = document.getElementById('ws-structured-data');
    if (!script) {
      script = document.createElement('script');
      script.id = 'ws-structured-data';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(jsonLd);
  }, [pathname, customMeta]);
}
