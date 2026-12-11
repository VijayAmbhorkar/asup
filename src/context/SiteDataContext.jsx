import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { siteContent } from '../data/asupData.js';

const SiteDataContext = createContext(null);

function mergeSiteData(currentData, updates) {
  return {
    ...currentData,
    ...updates,
    settings: { ...currentData.settings, ...updates.settings },
    heroImages: { ...currentData.heroImages, ...updates.heroImages },
    pageCopy: {
      ...currentData.pageCopy,
      ...updates.pageCopy,
      home: { ...currentData.pageCopy.home, ...updates.pageCopy?.home },
      about: { ...currentData.pageCopy.about, ...updates.pageCopy?.about },
      contact: { ...currentData.pageCopy.contact, ...updates.pageCopy?.contact },
      products: { ...currentData.pageCopy.products, ...updates.pageCopy?.products },
    },
  };
}

export function SiteDataProvider({ children, initialData = siteContent }) {
  const [siteData, setSiteData] = useState(initialData);

  useEffect(() => {
    // Set VITE_SITE_CONTENT_API to an admin-managed endpoint (for example /api/site-content)
    // to hydrate this context; page components continue consuming the same data contract.
    const endpoint = import.meta.env.VITE_SITE_CONTENT_API;
    if (!endpoint) return undefined;

    const controller = new AbortController();
    fetch(endpoint, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Site content request failed (${response.status}).`);
        return response.json();
      })
      .then((updates) => {
        if (!updates || typeof updates !== 'object' || Array.isArray(updates)) {
          throw new Error('The site content endpoint must return a JSON object.');
        }
        setSiteData((currentData) => mergeSiteData(currentData, updates));
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          console.error('Unable to load remote site content.', error);
        }
      });

    return () => controller.abort();
  }, []);

  const contextValue = useMemo(() => ({
    siteData,
    updateSiteData: (updates) => setSiteData((currentData) => mergeSiteData(currentData, updates)),
  }), [siteData]);

  return <SiteDataContext.Provider value={contextValue}>{children}</SiteDataContext.Provider>;
}

export function useSiteData() {
  const context = useContext(SiteDataContext);
  if (!context) throw new Error('useSiteData must be used within a SiteDataProvider.');
  return context;
}
