import type { AuditData } from '../types';
import { defaultAuditData } from '../types';

const STORAGE_KEY = 'improve-it-audit-v1';

export function loadAuditData(): AuditData {
  if (typeof window === 'undefined') return defaultAuditData;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultAuditData;
    const parsed = JSON.parse(raw) as Partial<AuditData>;
    return {
      ...defaultAuditData,
      ...parsed,
      basics: { ...defaultAuditData.basics, ...(parsed.basics || {}) },
      profile: { ...defaultAuditData.profile, ...(parsed.profile || {}) },
      appearance: { ...defaultAuditData.appearance, ...(parsed.appearance || {}) },
      lifestyle: { ...defaultAuditData.lifestyle, ...(parsed.lifestyle || {}) },
    };
  } catch {
    return defaultAuditData;
  }
}

export function saveAuditData(data: AuditData): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function clearAuditData(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(STORAGE_KEY);
}

export function hasCompletedAudit(data: AuditData): boolean {
  return Boolean(data.completedAt);
}