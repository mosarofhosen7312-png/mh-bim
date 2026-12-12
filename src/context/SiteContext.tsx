import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { PublicSiteData } from '../types/site';

interface SiteContextValue {
  siteData: PublicSiteData | null;
  loading: boolean;
  error: string | null;
  refreshSite: () => Promise<void>;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [siteData, setSiteData] = useState<PublicSiteData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshSite = useCallback(async () => {
    try {
      const res = await fetch('/api/site');
      if (!res.ok) throw new Error('Unable to load site configuration');
      const json = (await res.json()) as PublicSiteData;
      setSiteData(json);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load site data');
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
