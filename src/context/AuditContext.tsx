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
  loadSampleAudit: () => void;
}

const sampleAuditData: AuditData = {
  basics: {
    name: 'Alex',
    ageRange: '25-29',
    goal: 'both',
    focusAreas: ['Dating profile', 'Fitness', 'Clothing style', 'Personal growth'],
  },
  profile: {
    datingApps: ['Hinge', 'Tinder'],
    bio: 'I like travel and good food. Looking for someone fun.',
    photoCount: '2-3',
    photoConfidence: 2,
    profileFrustration: 'Not getting many matches and conversations feel dry.',
    hasPhotos: true,
  },
  appearance: {
    bodyGoal: 'recomp',
    fitnessLevel: 'starter',
    styleVibe: 'unsure',
    groomingRoutine: 'minimal',
    hairSituation: 'want-change',
    appearanceFrustration: 'I feel like my style is boring and I do not know what haircut suits me.',
  },
  lifestyle: {
    socialConfidence: 'medium',
    hobbies: ['Gym / fitness', 'Gaming'],
    growthAreas: ['confidence', 'communication'],
    weeklyHours: '4-6',
    biggestBlocker: 'I overthink a lot and I am inconsistent when I do not see quick results.',
  },
  completedAt: new Date().toISOString(),
};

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

  const loadSampleAudit = () => {
    const sample = { ...sampleAuditData, completedAt: new Date().toISOString() };
    setData(sample);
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
    loadSampleAudit,
  };

  return <AuditContext.Provider value={value}>{children}</AuditContext.Provider>;
}

export function useAudit() {
  const ctx = useContext(AuditContext);
  if (!ctx) throw new Error('useAudit must be used within AuditProvider');
  return ctx;
}