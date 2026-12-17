import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { AuditData, AuditResult } from '../types';
import { defaultAuditData } from '../types';
import { loadAuditData, saveAuditData, clearAuditData } from '../lib/storage';
import { generateAuditResult } from '../lib/scoring';

interface AuditContextValue {
  data: AuditData;
  result: AuditResult | null;
  setData: React.Dispatch<React.SetStateAction<AuditData>>;
  updateBasics: (patch: Partial<AuditData['basics']>) => void;
  updateProfile: (patch: Partial<AuditData['profile']>) => void;
  updateAppearance: (patch: Partial<AuditData['appearance']>) => void;
  updateLifestyle: (patch: Partial<AuditData['lifestyle']>) => void;
  completeAudit: () => void;
  resetAudit: () => void;
}

const AuditContext = createContext<AuditContextValue | null>(null);

export function AuditProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<AuditData>(() => loadAuditData());

  useEffect(() => {
    saveAuditData(data);
  }, [data]);

  const result = useMemo(() => {
    if (!data.completedAt) return null;
    return generateAuditResult(data);
  }, [data]);

  const updateBasics = (patch: Partial<AuditData['basics']>) =>
    setData((prev) => ({ ...prev, basics: { ...prev.basics, ...patch } }));

  const updateProfile = (patch: Partial<AuditData['profile']>) =>
    setData((prev) => ({ ...prev, profile: { ...prev.profile, ...patch } }));

  const updateAppearance = (patch: Partial<AuditData['appearance']>) =>
    setData((prev) => ({ ...prev, appearance: { ...prev.appearance, ...patch } }));

  const updateLifestyle = (patch: Partial<AuditData['lifestyle']>) =>
    setData((prev) => ({ ...prev, lifestyle: { ...prev.lifestyle, ...patch } }));

  const completeAudit = () =>
    setData((prev) => ({ ...prev, completedAt: new Date().toISOString() }));

  const resetAudit = () => {
    clearAuditData();
    setData(defaultAuditData);
  };

  const value: AuditContextValue = {
    data,
    result,
    setData,
    updateBasics,
    updateProfile,
    updateAppearance,
    updateLifestyle,
    completeAudit,
    resetAudit,
  };

  return <AuditContext.Provider value={value}>{children}</AuditContext.Provider>;
}

export function useAudit() {
  const ctx = useContext(AuditContext);
  if (!ctx) throw new Error('useAudit must be used within AuditProvider');
  return ctx;
}