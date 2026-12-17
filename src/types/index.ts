export type Goal = 'dating' | 'confidence' | 'both';
export type BodyGoal = 'lose-fat' | 'build-muscle' | 'recomp' | 'maintain';
export type FitnessLevel = 'starter' | 'consistent' | 'advanced';
export type StyleVibe = 'clean-minimal' | 'smart-casual' | 'streetwear' | 'classic' | 'rugged' | 'unsure';
export type HairSituation = 'happy' | 'want-change' | 'thinning' | 'unsure';
export type SocialConfidence = 'low' | 'medium' | 'high';

export interface BasicsData {
  name: string;
  ageRange: string;
  goal: Goal;
  focusAreas: string[];
}

export interface ProfileData {
  datingApps: string[];
  bio: string;
  photoCount: string;
  photoConfidence: number; // 1-5
  profileFrustration: string;
  hasPhotos: boolean;
}

export interface AppearanceData {
  bodyGoal: BodyGoal;
  fitnessLevel: FitnessLevel;
  styleVibe: StyleVibe;
  groomingRoutine: string;
  hairSituation: HairSituation;
  appearanceFrustration: string;
}

export interface LifestyleData {
  socialConfidence: SocialConfidence;
  hobbies: string[];
  growthAreas: string[];
  weeklyHours: string;
  biggestBlocker: string;
}

export interface AuditData {
  basics: BasicsData;
  profile: ProfileData;
  appearance: AppearanceData;
  lifestyle: LifestyleData;
  completedAt: string | null;
}

export interface BlindSpot {
  id: string;
  area: string;
  title: string;
  detail: string;
  priority: 'high' | 'medium' | 'low';
}

export interface PlanAction {
  title: string;
  detail: string;
}

export interface PlanModule {
  id: string;
  icon: string;
  title: string;
  summary: string;
  score: number;
  priority: 'high' | 'medium' | 'low';
  actions: PlanAction[];
  weeklyFocus: string;
}

export interface AuditResult {
  overallScore: number;
  profileScore: number;
  appearanceScore: number;
  lifestyleScore: number;
  blindSpots: BlindSpot[];
  modules: PlanModule[];
  headline: string;
  summary: string;
}

export const defaultAuditData: AuditData = {
  basics: {
    name: '',
    ageRange: '',
    goal: 'both',
    focusAreas: [],
  },
  profile: {
    datingApps: [],
    bio: '',
    photoCount: '',
    photoConfidence: 3,
    profileFrustration: '',
    hasPhotos: false,
  },
  appearance: {
    bodyGoal: 'recomp',
    fitnessLevel: 'starter',
    styleVibe: 'unsure',
    groomingRoutine: '',
    hairSituation: 'unsure',
    appearanceFrustration: '',
  },
  lifestyle: {
    socialConfidence: 'medium',
    hobbies: [],
    growthAreas: [],
    weeklyHours: '',
    biggestBlocker: '',
  },
  completedAt: null,
};