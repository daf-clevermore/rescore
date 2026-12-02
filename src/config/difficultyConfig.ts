import type { ConstraintTier, DifficultyMode, Objective } from '../types';

// ============================================================
// Konfigurasi 6 Tingkat Kesulitan & Pool Constraint (B / I / A)
// ============================================================

export interface TierRecipe {
  basic: number;
  intermediate: number;
  advanced: number;
}

export interface GroupPoolEntry extends TierRecipe {
  playableGroups: number;
}

export interface DifficultyDefinition {
  id: DifficultyMode;
  label: string;
  shortLabel: string;
  summary: string;
  summaryEn: string;
  badgeClassName: string;
  hasKnockout: boolean;
  allowLockedGroups: boolean;
  groupPools: GroupPoolEntry[];
  knockoutPools: TierRecipe[];
}

export const difficultyOrder: DifficultyMode[] = [
  'BEGINNER',
  'ROOKIE',
  'SKILLED',
  'PRO',
  'EXPERT',
  'REALITY_CHANGER',
];

export const difficultyConfigMap: Record<DifficultyMode, DifficultyDefinition> = {
  BEGINNER: {
    id: 'BEGINNER',
    label: 'Beginner',
    shortLabel: 'Beginner',
    summary: '1 Grup · 2–3 Basic',
    summaryEn: '1 Group · 2–3 Basic',
    badgeClassName:
      'border-lime-ink/25 bg-lime-electric/25 text-lime-ink dark:border-lime-electric/35 dark:bg-lime-electric/12 dark:text-lime-electric',
    hasKnockout: false,
    allowLockedGroups: false,
    groupPools: [
      { playableGroups: 1, basic: 2, intermediate: 0, advanced: 0 },
      { playableGroups: 1, basic: 3, intermediate: 0, advanced: 0 },
    ],
    knockoutPools: [],
  },
  ROOKIE: {
    id: 'ROOKIE',
    label: 'Rookie',
    shortLabel: 'Rookie',
    summary: '1–2 Grup · Basic + Intermediate',
    summaryEn: '1–2 Groups · Basic + Intermediate',
    badgeClassName:
      'border-sky-600/25 bg-sky-500/10 text-sky-700 dark:border-sky-500/25 dark:text-sky-400',
    hasKnockout: false,
    allowLockedGroups: false,
    groupPools: [
      { playableGroups: 1, basic: 2, intermediate: 1, advanced: 0 },
      { playableGroups: 1, basic: 3, intermediate: 1, advanced: 0 },
      { playableGroups: 2, basic: 1, intermediate: 1, advanced: 0 },
      { playableGroups: 2, basic: 2, intermediate: 1, advanced: 0 },
    ],
    knockoutPools: [],
  },
  SKILLED: {
    id: 'SKILLED',
    label: 'Skilled',
    shortLabel: 'Skilled',
    summary: '2–4 Grup · Multi Basic + Intermediate',
    summaryEn: '2–4 Groups · Multi Basic + Intermediate',
    badgeClassName:
      'border-upset-ink/25 bg-upset-amber/25 text-upset-ink dark:border-upset-amber/35 dark:bg-upset-amber/12 dark:text-upset-amber',
    hasKnockout: false,
    allowLockedGroups: false,
    groupPools: [
      { playableGroups: 2, basic: 2, intermediate: 2, advanced: 0 },
      { playableGroups: 2, basic: 3, intermediate: 2, advanced: 0 },
      { playableGroups: 3, basic: 2, intermediate: 1, advanced: 0 },
      { playableGroups: 3, basic: 2, intermediate: 2, advanced: 0 },
      { playableGroups: 4, basic: 2, intermediate: 1, advanced: 0 },
    ],
    knockoutPools: [],
  },
  PRO: {
    id: 'PRO',
    label: 'Pro',
    shortLabel: 'Pro',
    summary: 'Full Turnamen (3–5 Grup Aktif + Locked) + KO',
    summaryEn: 'Full Tournament (3–5 Playable Groups + Locked) + KO',
    badgeClassName:
      'border-orange-600/25 bg-orange-500/10 text-orange-700 dark:border-orange-500/25 dark:text-orange-400',
    hasKnockout: true,
    allowLockedGroups: true,
    groupPools: [
      { playableGroups: 3, basic: 2, intermediate: 2, advanced: 1 },
      { playableGroups: 3, basic: 3, intermediate: 2, advanced: 0 },
      { playableGroups: 4, basic: 2, intermediate: 2, advanced: 0 },
      { playableGroups: 4, basic: 3, intermediate: 2, advanced: 0 },
      { playableGroups: 4, basic: 2, intermediate: 1, advanced: 1 },
      { playableGroups: 5, basic: 2, intermediate: 2, advanced: 0 },
      { playableGroups: 5, basic: 2, intermediate: 1, advanced: 1 },
    ],
    knockoutPools: [
      { basic: 3, intermediate: 1, advanced: 0 },
      { basic: 2, intermediate: 2, advanced: 0 },
      { basic: 2, intermediate: 1, advanced: 1 },
    ],
  },
  EXPERT: {
    id: 'EXPERT',
    label: 'Expert',
    shortLabel: 'Expert',
    summary: 'Full Turnamen (8 Grup Aktif) + KO',
    summaryEn: 'Full Tournament (All 8 Groups Playable) + KO',
    badgeClassName:
      'border-danger-ink/25 bg-danger-red/20 text-danger-ink dark:border-danger-red/35 dark:bg-danger-red/12 dark:text-danger-red',
    hasKnockout: true,
    allowLockedGroups: false,
    groupPools: [
      { playableGroups: 8, basic: 2, intermediate: 1, advanced: 1 },
      { playableGroups: 8, basic: 1, intermediate: 2, advanced: 1 },
      { playableGroups: 8, basic: 2, intermediate: 2, advanced: 1 },
      { playableGroups: 8, basic: 3, intermediate: 2, advanced: 1 },
      { playableGroups: 8, basic: 1, intermediate: 3, advanced: 1 },
    ],
    knockoutPools: [
      { basic: 3, intermediate: 1, advanced: 0 },
      { basic: 2, intermediate: 1, advanced: 1 },
      { basic: 2, intermediate: 2, advanced: 1 },
    ],
  },
  REALITY_CHANGER: {
    id: 'REALITY_CHANGER',
    label: 'Reality-Changer',
    shortLabel: 'Reality',
    summary: 'Full Turnamen · 1B+3I+2A / Grup & KO',
    summaryEn: 'Full Tournament · 1B+3I+2A per Group & KO',
    badgeClassName:
      'border-fuchsia-600/30 bg-fuchsia-500/10 text-fuchsia-700 dark:border-fuchsia-500/30 dark:text-fuchsia-300',
    hasKnockout: true,
    allowLockedGroups: false,
    groupPools: [
      { playableGroups: 8, basic: 1, intermediate: 3, advanced: 2 },
    ],
    knockoutPools: [
      { basic: 1, intermediate: 3, advanced: 2 },
    ],
  },
};

export const constraintTierMeta: Record<
  ConstraintTier,
  { code: string; label: string; badgeClassName: string }
> = {
  BASIC: {
    code: 'B',
    label: 'Basic',
    badgeClassName:
      'bg-zinc-200/80 text-zinc-700 border-zinc-300 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700',
  },
  INTERMEDIATE: {
    code: 'I',
    label: 'Intermediate',
    badgeClassName:
      'bg-sky-500/15 text-sky-700 border-sky-500/30 dark:text-sky-300',
  },
  ADVANCED: {
    code: 'A',
    label: 'Advanced',
    badgeClassName:
      'bg-purple-500/15 text-purple-700 border-purple-500/30 dark:text-purple-300',
  },
  INSANE: {
    code: 'IN',
    label: 'Insane',
    badgeClassName:
      'bg-amber-500/15 text-amber-700 border-amber-500/30 dark:text-amber-300',
  },
  EXTREME: {
    code: 'EX',
    label: 'Extreme',
    badgeClassName:
      'bg-rose-500/15 text-rose-700 border-rose-500/30 dark:text-rose-300',
  },
};

export function countTierRecipe(objectives: Objective[]): TierRecipe {
  return objectives.reduce<TierRecipe>(
    (acc, obj) => {
      if (obj.tier === 'BASIC') acc.basic += 1;
      else if (obj.tier === 'INTERMEDIATE') acc.intermediate += 1;
      else if (obj.tier === 'ADVANCED') acc.advanced += 1;
      return acc;
    },
    { basic: 0, intermediate: 0, advanced: 0 },
  );
}
