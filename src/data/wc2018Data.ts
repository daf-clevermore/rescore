import type { Objective, ScenarioGroup, ScenarioMatch } from '../types';
import { pickTeams } from './teamsCatalog';

// ============================================================
// Data Modular Piala Dunia 2018 Rusia (8 Grup, 48 Laga Asli + FIFA Rank Jun 2018)
// ============================================================

type ScoreTuple = [number, number];

interface Wc2018GroupSeed {
  groupId: string;
  label: string;
  teamIds: [string, string, string, string];
  rankOverrides: Partial<Record<string, number>>;
  matches: Array<{
    matchday: number;
    home: string;
    away: string;
    score: ScoreTuple;
  }>;
}

export const wc2018GroupSeeds: Record<string, Wc2018GroupSeed> = {
  A: {
    groupId: 'A',
    label: 'Grup A',
    teamIds: ['URU', 'RUS', 'KSA', 'EGY'],
    rankOverrides: { URU: 14, RUS: 70, KSA: 67, EGY: 45 },
    matches: [
      { matchday: 1, home: 'RUS', away: 'KSA', score: [5, 0] },
      { matchday: 1, home: 'EGY', away: 'URU', score: [0, 1] },
      { matchday: 2, home: 'RUS', away: 'EGY', score: [3, 1] },
      { matchday: 2, home: 'URU', away: 'KSA', score: [1, 0] },
      { matchday: 3, home: 'URU', away: 'RUS', score: [3, 0] },
      { matchday: 3, home: 'KSA', away: 'EGY', score: [2, 1] },
    ],
  },
  B: {
    groupId: 'B',
    label: 'Grup B',
    teamIds: ['ESP', 'POR', 'IRN', 'MAR'],
    rankOverrides: { POR: 4, ESP: 10, IRN: 37, MAR: 41 },
    matches: [
      { matchday: 1, home: 'MAR', away: 'IRN', score: [0, 1] },
      { matchday: 1, home: 'POR', away: 'ESP', score: [3, 3] },
      { matchday: 2, home: 'POR', away: 'MAR', score: [1, 0] },
      { matchday: 2, home: 'IRN', away: 'ESP', score: [0, 1] },
      { matchday: 3, home: 'IRN', away: 'POR', score: [1, 1] },
      { matchday: 3, home: 'ESP', away: 'MAR', score: [2, 2] },
    ],
  },
  C: {
    groupId: 'C',
    label: 'Grup C',
    teamIds: ['FRA', 'DEN', 'PER', 'AUS'],
    rankOverrides: { FRA: 7, PER: 11, DEN: 12, AUS: 36 },
    matches: [
      { matchday: 1, home: 'FRA', away: 'AUS', score: [2, 1] },
      { matchday: 1, home: 'PER', away: 'DEN', score: [0, 1] },
      { matchday: 2, home: 'DEN', away: 'AUS', score: [1, 1] },
      { matchday: 2, home: 'FRA', away: 'PER', score: [1, 0] },
      { matchday: 3, home: 'DEN', away: 'FRA', score: [0, 0] },
      { matchday: 3, home: 'AUS', away: 'PER', score: [0, 2] },
    ],
  },
  D: {
    groupId: 'D',
    label: 'Grup D',
    teamIds: ['CRO', 'ARG', 'NGA', 'ISL'],
    rankOverrides: { ARG: 5, CRO: 20, ISL: 22, NGA: 48 },
    matches: [
      { matchday: 1, home: 'ARG', away: 'ISL', score: [1, 1] },
      { matchday: 1, home: 'CRO', away: 'NGA', score: [2, 0] },
      { matchday: 2, home: 'ARG', away: 'CRO', score: [0, 3] },
      { matchday: 2, home: 'NGA', away: 'ISL', score: [2, 0] },
      { matchday: 3, home: 'NGA', away: 'ARG', score: [1, 2] },
      { matchday: 3, home: 'ISL', away: 'CRO', score: [1, 2] },
    ],
  },
  E: {
    groupId: 'E',
    label: 'Grup E',
    teamIds: ['BRA', 'SUI', 'SRB', 'CRC'],
    rankOverrides: { BRA: 2, SUI: 6, CRC: 23, SRB: 34 },
    matches: [
      { matchday: 1, home: 'CRC', away: 'SRB', score: [0, 1] },
      { matchday: 1, home: 'BRA', away: 'SUI', score: [1, 1] },
      { matchday: 2, home: 'BRA', away: 'CRC', score: [2, 0] },
      { matchday: 2, home: 'SRB', away: 'SUI', score: [1, 2] },
      { matchday: 3, home: 'SRB', away: 'BRA', score: [0, 2] },
      { matchday: 3, home: 'SUI', away: 'CRC', score: [2, 2] },
    ],
  },
  F: {
    groupId: 'F',
    label: 'Grup F',
    teamIds: ['SWE', 'MEX', 'KOR', 'GER'],
    rankOverrides: { GER: 1, MEX: 15, SWE: 24, KOR: 57 },
    matches: [
      { matchday: 1, home: 'GER', away: 'MEX', score: [0, 1] },
      { matchday: 1, home: 'SWE', away: 'KOR', score: [1, 0] },
      { matchday: 2, home: 'KOR', away: 'MEX', score: [1, 2] },
      { matchday: 2, home: 'GER', away: 'SWE', score: [2, 1] },
      { matchday: 3, home: 'KOR', away: 'GER', score: [2, 0] },
      { matchday: 3, home: 'MEX', away: 'SWE', score: [0, 3] },
    ],
  },
  G: {
    groupId: 'G',
    label: 'Grup G',
    teamIds: ['BEL', 'ENG', 'TUN', 'PAN'],
    rankOverrides: { BEL: 3, ENG: 12, TUN: 21, PAN: 55 },
    matches: [
      { matchday: 1, home: 'BEL', away: 'PAN', score: [3, 0] },
      { matchday: 1, home: 'TUN', away: 'ENG', score: [1, 2] },
      { matchday: 2, home: 'BEL', away: 'TUN', score: [5, 2] },
      { matchday: 2, home: 'ENG', away: 'PAN', score: [6, 1] },
      { matchday: 3, home: 'ENG', away: 'BEL', score: [0, 1] },
      { matchday: 3, home: 'PAN', away: 'TUN', score: [1, 2] },
    ],
  },
  H: {
    groupId: 'H',
    label: 'Grup H',
    teamIds: ['COL', 'JPN', 'SEN', 'POL'],
    rankOverrides: { POL: 8, COL: 16, SEN: 27, JPN: 61 },
    matches: [
      { matchday: 1, home: 'COL', away: 'JPN', score: [1, 2] },
      { matchday: 1, home: 'POL', away: 'SEN', score: [1, 2] },
      { matchday: 2, home: 'JPN', away: 'SEN', score: [2, 2] },
      { matchday: 2, home: 'POL', away: 'COL', score: [0, 3] },
      { matchday: 3, home: 'JPN', away: 'POL', score: [0, 1] },
      { matchday: 3, home: 'SEN', away: 'COL', score: [0, 1] },
    ],
  },
};

export function createWc2018Group(
  groupId: keyof typeof wc2018GroupSeeds,
  matchPrefix: string,
  objectives: Objective[],
  options?: { isLocked?: boolean },
): ScenarioGroup {
  const seed = wc2018GroupSeeds[groupId];
  const matches: ScenarioMatch[] = seed.matches.map((item, idx) => ({
    id: `${matchPrefix}${idx + 1}`,
    matchday: item.matchday,
    home: item.home,
    away: item.away,
    homeScore: item.score[0],
    awayScore: item.score[1],
  }));

  return {
    groupId: seed.groupId,
    label: seed.label,
    qualifyCount: 2,
    isLocked: options?.isLocked ?? false,
    teams: pickTeams(seed.teamIds, seed.rankOverrides),
    matches,
    objectives: options?.isLocked ? [] : objectives,
  };
}
