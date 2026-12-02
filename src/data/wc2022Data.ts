import type { KnockoutMatchTemplate, Objective, ScenarioGroup, ScenarioMatch } from '../types';
import { pickTeams } from './teamsCatalog';

// ============================================================
// Data Modular Piala Dunia 2022 Qatar (8 Grup, 48 Laga + R16-Final)
// ============================================================

type ScoreTuple = [number, number];

interface GroupSeed {
  groupId: string;
  label: string;
  teamIds: [string, string, string, string];
  rankOverrides?: Partial<Record<string, number>>;
  realScores: [ScoreTuple, ScoreTuple, ScoreTuple, ScoreTuple, ScoreTuple, ScoreTuple];
}

function buildGroupMatches(
  prefix: string,
  teamIds: [string, string, string, string],
  realScores: [ScoreTuple, ScoreTuple, ScoreTuple, ScoreTuple, ScoreTuple, ScoreTuple],
): ScenarioMatch[] {
  const [t1, t2, t3, t4] = teamIds;
  return [
    { id: `${prefix}1`, matchday: 1, home: t1, away: t4, homeScore: realScores[0][0], awayScore: realScores[0][1] },
    { id: `${prefix}2`, matchday: 1, home: t2, away: t3, homeScore: realScores[1][0], awayScore: realScores[1][1] },
    { id: `${prefix}3`, matchday: 2, home: t1, away: t2, homeScore: realScores[2][0], awayScore: realScores[2][1] },
    { id: `${prefix}4`, matchday: 2, home: t4, away: t3, homeScore: realScores[3][0], awayScore: realScores[3][1] },
    { id: `${prefix}5`, matchday: 3, home: t1, away: t3, homeScore: realScores[4][0], awayScore: realScores[4][1] },
    { id: `${prefix}6`, matchday: 3, home: t2, away: t4, homeScore: realScores[5][0], awayScore: realScores[5][1] },
  ];
}

export const wc2022GroupSeeds: Record<string, GroupSeed> = {
  A: {
    groupId: 'A',
    label: 'Grup A',
    teamIds: ['NED', 'SEN', 'ECU', 'QAT'],
    // NED 2-0 QAT, SEN 2-1 ECU, NED 2-0 SEN, QAT 0-2 ECU, NED 1-1 ECU, SEN 3-1 QAT
    realScores: [[2, 0], [2, 1], [2, 0], [0, 2], [1, 1], [3, 1]],
  },
  B: {
    groupId: 'B',
    label: 'Grup B',
    teamIds: ['ENG', 'USA', 'WAL', 'IRN'],
    // ENG 6-2 IRN, USA 1-1 WAL, ENG 0-0 USA, IRN 2-0 WAL, ENG 3-0 WAL, USA 1-0 IRN
    realScores: [[6, 2], [1, 1], [0, 0], [2, 0], [3, 0], [1, 0]],
  },
  C: {
    groupId: 'C',
    label: 'Grup C',
    teamIds: ['ARG', 'MEX', 'POL', 'KSA'],
    // ARG 1-2 KSA, MEX 0-0 POL, ARG 2-0 MEX, KSA 0-2 POL, ARG 2-0 POL, MEX 2-1 KSA
    realScores: [[1, 2], [0, 0], [2, 0], [0, 2], [2, 0], [2, 1]],
  },
  D: {
    groupId: 'D',
    label: 'Grup D',
    teamIds: ['FRA', 'DEN', 'TUN', 'AUS'],
    rankOverrides: { AUS: 38 },
    // FRA 4-1 AUS, DEN 0-0 TUN, FRA 2-1 DEN, AUS 1-0 TUN, FRA 0-1 TUN, DEN 0-1 AUS
    realScores: [[4, 1], [0, 0], [2, 1], [1, 0], [0, 1], [0, 1]],
  },
  E: {
    groupId: 'E',
    label: 'Grup E',
    teamIds: ['ESP', 'GER', 'JPN', 'CRC'],
    rankOverrides: { JPN: 24 },
    // ESP 7-0 CRC, GER 1-2 JPN, ESP 1-1 GER, CRC 1-0 JPN, ESP 1-2 JPN, GER 4-2 CRC
    realScores: [[7, 0], [1, 2], [1, 1], [1, 0], [1, 2], [4, 2]],
  },
  F: {
    groupId: 'F',
    label: 'Grup F',
    teamIds: ['BEL', 'CRO', 'MAR', 'CAN'],
    // BEL 1-0 CAN, CRO 0-0 MAR, BEL 0-0 CRO, CAN 1-2 MAR, BEL 0-2 MAR, CRO 4-1 CAN
    realScores: [[1, 0], [0, 0], [0, 0], [1, 2], [0, 2], [4, 1]],
  },
  G: {
    groupId: 'G',
    label: 'Grup G',
    teamIds: ['BRA', 'SUI', 'SRB', 'CMR'],
    // BRA 0-1 CMR, SUI 3-2 SRB, BRA 1-0 SUI, CMR 3-3 SRB, BRA 2-0 SRB, SUI 1-0 CMR
    realScores: [[0, 1], [3, 2], [1, 0], [3, 3], [2, 0], [1, 0]],
  },
  H: {
    groupId: 'H',
    label: 'Grup H',
    teamIds: ['POR', 'URU', 'KOR', 'GHA'],
    // POR 3-2 GHA, URU 0-0 KOR, POR 2-0 URU, GHA 3-2 KOR, POR 1-2 KOR, URU 2-0 GHA
    realScores: [[3, 2], [0, 0], [2, 0], [3, 2], [1, 2], [2, 0]],
  },
};

export function createWc2022Group(
  groupId: keyof typeof wc2022GroupSeeds,
  matchPrefix: string,
  objectives: Objective[],
  options?: { isLocked?: boolean },
): ScenarioGroup {
  const seed = wc2022GroupSeeds[groupId];
  return {
    groupId: seed.groupId,
    label: seed.label,
    qualifyCount: 2,
    isLocked: options?.isLocked ?? false,
    teams: pickTeams(seed.teamIds, seed.rankOverrides),
    matches: buildGroupMatches(matchPrefix, seed.teamIds, seed.realScores),
    objectives: options?.isLocked ? [] : objectives,
  };
}

// Bagan Resmi Piala Dunia 2022 (16 Besar -> Perempat Final -> Semi Final -> Final)
export const wc2022KnockoutTemplate: KnockoutMatchTemplate[] = [
  // Round of 16 (Sisi Kiri Bracket)
  {
    id: 'r16_1',
    round: 'R16',
    label: '16 Besar 1',
    slotA: { source: 'GROUP', groupId: 'A', rank: 1, label: 'Juara A' },
    slotB: { source: 'GROUP', groupId: 'B', rank: 2, label: 'Runner-up B' },
  },
  {
    id: 'r16_2',
    round: 'R16',
    label: '16 Besar 2',
    slotA: { source: 'GROUP', groupId: 'C', rank: 1, label: 'Juara C' },
    slotB: { source: 'GROUP', groupId: 'D', rank: 2, label: 'Runner-up D' },
  },
  {
    id: 'r16_3',
    round: 'R16',
    label: '16 Besar 3',
    slotA: { source: 'GROUP', groupId: 'E', rank: 1, label: 'Juara E' },
    slotB: { source: 'GROUP', groupId: 'F', rank: 2, label: 'Runner-up F' },
  },
  {
    id: 'r16_4',
    round: 'R16',
    label: '16 Besar 4',
    slotA: { source: 'GROUP', groupId: 'G', rank: 1, label: 'Juara G' },
    slotB: { source: 'GROUP', groupId: 'H', rank: 2, label: 'Runner-up H' },
  },
  // Round of 16 (Sisi Kanan Bracket)
  {
    id: 'r16_5',
    round: 'R16',
    label: '16 Besar 5',
    slotA: { source: 'GROUP', groupId: 'B', rank: 1, label: 'Juara B' },
    slotB: { source: 'GROUP', groupId: 'A', rank: 2, label: 'Runner-up A' },
  },
  {
    id: 'r16_6',
    round: 'R16',
    label: '16 Besar 6',
    slotA: { source: 'GROUP', groupId: 'D', rank: 1, label: 'Juara D' },
    slotB: { source: 'GROUP', groupId: 'C', rank: 2, label: 'Runner-up C' },
  },
  {
    id: 'r16_7',
    round: 'R16',
    label: '16 Besar 7',
    slotA: { source: 'GROUP', groupId: 'F', rank: 1, label: 'Juara F' },
    slotB: { source: 'GROUP', groupId: 'E', rank: 2, label: 'Runner-up E' },
  },
  {
    id: 'r16_8',
    round: 'R16',
    label: '16 Besar 8',
    slotA: { source: 'GROUP', groupId: 'H', rank: 1, label: 'Juara H' },
    slotB: { source: 'GROUP', groupId: 'G', rank: 2, label: 'Runner-up G' },
  },

  // Quarter-Finals
  {
    id: 'qf1',
    round: 'QF',
    label: 'Perempat Final 1',
    slotA: { source: 'WINNER', matchId: 'r16_1', label: 'Pemenang R16-1' },
    slotB: { source: 'WINNER', matchId: 'r16_2', label: 'Pemenang R16-2' },
  },
  {
    id: 'qf2',
    round: 'QF',
    label: 'Perempat Final 2',
    slotA: { source: 'WINNER', matchId: 'r16_3', label: 'Pemenang R16-3' },
    slotB: { source: 'WINNER', matchId: 'r16_4', label: 'Pemenang R16-4' },
  },
  {
    id: 'qf3',
    round: 'QF',
    label: 'Perempat Final 3',
    slotA: { source: 'WINNER', matchId: 'r16_5', label: 'Pemenang R16-5' },
    slotB: { source: 'WINNER', matchId: 'r16_6', label: 'Pemenang R16-6' },
  },
  {
    id: 'qf4',
    round: 'QF',
    label: 'Perempat Final 4',
    slotA: { source: 'WINNER', matchId: 'r16_7', label: 'Pemenang R16-7' },
    slotB: { source: 'WINNER', matchId: 'r16_8', label: 'Pemenang R16-8' },
  },

  // Semi-Finals
  {
    id: 'sf1',
    round: 'SF',
    label: 'Semi Final 1',
    slotA: { source: 'WINNER', matchId: 'qf1', label: 'Pemenang PF 1' },
    slotB: { source: 'WINNER', matchId: 'qf2', label: 'Pemenang PF 2' },
  },
  {
    id: 'sf2',
    round: 'SF',
    label: 'Semi Final 2',
    slotA: { source: 'WINNER', matchId: 'qf3', label: 'Pemenang PF 3' },
    slotB: { source: 'WINNER', matchId: 'qf4', label: 'Pemenang PF 4' },
  },

  // Final
  {
    id: 'final',
    round: 'FINAL',
    label: 'Final Piala Dunia',
    slotA: { source: 'WINNER', matchId: 'sf1', label: 'Pemenang SF 1' },
    slotB: { source: 'WINNER', matchId: 'sf2', label: 'Pemenang SF 2' },
  },
];
