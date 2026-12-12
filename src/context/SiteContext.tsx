import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { PublicSiteData } from '../types/site';
import { DEFAULT_PUBLIC_SITE_DATA } from '../data/defaultSiteData';

interface SiteContextValue {
  siteData: PublicSiteData | null;
  loading: boolean;
  error: string | null;
  refreshSite: () => Promise<void>;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [siteData, setSiteData] = useState<PublicSiteData | null>(DEFAULT_PUBLIC_SITE_DATA);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshSite = useCallback(async () => {
    try {
      const res = await fetch('/api/site');
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) {
        throw new Error('Backend API unavailable; using bundled static site data.');
      }
      const json = (await res.json()) as PublicSiteData;
      setSiteData(json);
      setError(null);
    } catch {
      // Static hosts (e.g. Vercel static Vite deployment) do not run Express /api/site;
      // seamlessly keep bundled DEFAULT_PUBLIC_SITE_DATA so all sections and images render.
      setSiteData((prev) => prev || DEFAULT_PUBLIC_SITE_DATA);
      setError(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshSite();
  }, [refreshSite]);

  return (
    <SiteContext.Provider value={{ siteData, loading, error, refreshSite }}>
      {children}
    </SiteContext.Provider>
  );
};

export function useSiteData() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteProvider');
  }
  return ctx;
}
