import { useEffect } from 'react';
import { SITE_URL } from '../data/asupData.js';

function setMetaContent(selector, createAttributes, content) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    Object.entries(createAttributes).forEach(([key, value]) => {
      element.setAttribute(key, value);
    });
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function setCanonicalLink(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

/**
 * Keeps per-route document title, meta description, canonical URL, and Open Graph tags synchronized.
 */
export default function usePageSeo({ title, description, canonicalPath = '/' }) {
  useEffect(() => {
    const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
    const canonicalUrl = `${SITE_URL}${normalizedPath === '/' ? '/' : normalizedPath}`;

    if (title) {
      document.title = title;
      setMetaContent('meta[property="og:title"]', { property: 'og:title' }, title);
    }

    if (description) {
      setMetaContent('meta[name="description"]', { name: 'description' }, description);
      setMetaContent('meta[property="og:description"]', { property: 'og:description' }, description);
    }

    setCanonicalLink(canonicalUrl);
    setMetaContent('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl);
    setMetaContent('meta[property="og:image"]', { property: 'og:image' }, `${SITE_URL}/logo512.png`);
  }, [canonicalPath, description, title]);
}
