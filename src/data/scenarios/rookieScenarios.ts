import type { Scenario } from '../../types';
import { pickTeams } from '../teamsCatalog';
import { createWc2022Group } from '../wc2022Data';

// ============================================================
// Mode ROOKIE — Pool: [1G+2B+1I, 1G+3B+1I, 2G+1B+1I, 2G+2B+1I]
// ============================================================

export const rookieScenarios: Scenario[] = [
  // ROOKIE #1 (1G + 2B + 1I) — Keseimbangan Sempurna (Grup D PD 2022)
  {
    id: 'rookie-01-perfect-balance',
    difficulty: 'ROOKIE',
    title: 'Keseimbangan Sempurna',
    description:
      'Semua tim di Grup D harus finis dengan tepat 4 poin, FRA & DEN sama-sama kebobolan 3 gol, dan tidak ada satu pun laga berakhir 0-0.',
    maxRealityBudget: 75,
    starThresholds: {
      threeStars: 26,
      twoStars: 48,
      oneStar: 75,
    },
    groups: [
      createWc2022Group('D', 'rd', [
        {
          id: 'obj-r1-1',
          tier: 'BASIC',
          type: 'GROUP_ALL_TIED_POINTS',
          groupId: 'D',
          targetPoints: 4,
          label: 'Semua 4 tim finis tepat 4 poin',
        },
        {
          id: 'obj-r1-2',
          tier: 'BASIC',
          type: 'TEAMS_EQUAL_GOALS_AGAINST',
          groupId: 'D',
          teamA: 'FRA',
          teamB: 'DEN',
          targetGoals: 3,
          label: 'FRA dan DEN sama-sama kebobolan 3 gol',
        },
        {
          id: 'obj-r1-3',
          tier: 'INTERMEDIATE',
          type: 'NO_GOALLESS_DRAW',
          groupId: 'D',
          label: 'Tidak ada pertandingan berakhir 0-0',
        },
      ]),
    ],
  },

  // ROOKIE #2 (2G + 2B + 1I konsisten di tiap grup) — Dua Front, Satu Budget
  {
    id: 'rookie-02-dual-front',
    difficulty: 'ROOKIE',
    title: 'Dua Front, Satu Budget',
    description:
      'Atur Grup A dan B sekaligus dengan 1 budget global: dorong ECU lolos sambil menahan produktivitas QAT, lalu angkat IRN dengan menahan ketajaman ENG.',
    maxRealityBudget: 120,
    starThresholds: {
      threeStars: 55,
      twoStars: 85,
      oneStar: 120,
    },
    groups: [
      createWc2022Group('A', 'ra', [
        {
          id: 'obj-r2-a1',
          tier: 'BASIC',
          type: 'TEAM_RANK_AT_LEAST',
          groupId: 'A',
          teamId: 'ECU',
          targetRank: 2,
          label: 'Grup A: ECU finis minimal posisi 2',
        },
        {
          id: 'obj-r2-a2',
          tier: 'BASIC',
          type: 'TEAM_MAX_GOALS_FOR',
          groupId: 'A',
          teamId: 'QAT',
          maxGoals: 1,
          label: 'Grup A: QAT mencetak maks 1 gol',
        },
        {
          id: 'obj-r2-a3',
          tier: 'INTERMEDIATE',
          type: 'MATCH_RESULT_VS_TEAM',
          groupId: 'A',
          teamId: 'ECU',
          opponentId: 'SEN',
          expectedResult: 'DRAW',
          label: 'Grup A: ECU wajib seri lawan SEN',
        },
      ]),
      createWc2022Group('B', 'rb', [
        {
          id: 'obj-r2-b1',
          tier: 'BASIC',
          type: 'TEAM_RANK_AT_LEAST',
          groupId: 'B',
          teamId: 'IRN',
          targetRank: 2,
          label: 'Grup B: IRN finis minimal posisi 2',
        },
        {
          id: 'obj-r2-b2',
          tier: 'BASIC',
          type: 'TEAM_MAX_GOALS_FOR',
          groupId: 'B',
          teamId: 'ENG',
          maxGoals: 6,
          label: 'Grup B: ENG mencetak maks 6 gol',
        },
        {
          id: 'obj-r2-b3',
          tier: 'INTERMEDIATE',
          type: 'TEAM_POINTS_DIFF_VS_TEAM',
          groupId: 'B',
          teamId: 'IRN',
          opponentId: 'USA',
          targetPointsDiff: 2,
          label: 'Grup B: IRN unggul ≥ 2 poin atas USA',
        },
      ]),
    ],
  },

  // ROOKIE #3 (1G + 3B + 1I) — Drama Piala Asia 2023 (Grup D: JPN, IRQ, IDN, VIE)
  {
    id: 'rookie-03-afc2023-garuda-rise',
    difficulty: 'ROOKIE',
    title: 'Drama Piala Asia 2023',
    description:
      'Grup D AFC Asian Cup 2023! Bawa IDN lolos otomatis tanpa pernah kalah, maksimal 1 hasil seri di grup, dan pastikan duel VIE vs IDN berakhir tepat 1-2.',
    maxRealityBudget: 250,
    starThresholds: {
      threeStars: 165,
      twoStars: 208,
      oneStar: 250,
    },
    groups: [
      {
        groupId: 'D',
        label: 'Grup D',
        qualifyCount: 2,
        playoffCount: 1,
        teams: pickTeams(['JPN', 'IRQ', 'VIE', 'IDN'], { JPN: 17, IRQ: 63, VIE: 94, IDN: 146 }),
        // Hasil asli AFC Asian Cup 2023 Grup D: JPN 4-2 VIE, IDN 1-3 IRQ, IRQ 2-1 JPN, VIE 0-1 IDN, JPN 3-1 IDN, IRQ 3-2 VIE
        matches: [
          { id: 'afc1', matchday: 1, home: 'JPN', away: 'VIE', homeScore: 4, awayScore: 2 },
          { id: 'afc2', matchday: 1, home: 'IDN', away: 'IRQ', homeScore: 1, awayScore: 3 },
          { id: 'afc3', matchday: 2, home: 'IRQ', away: 'JPN', homeScore: 2, awayScore: 1 },
          { id: 'afc4', matchday: 2, home: 'VIE', away: 'IDN', homeScore: 0, awayScore: 1 },
          { id: 'afc5', matchday: 3, home: 'JPN', away: 'IDN', homeScore: 3, awayScore: 1 },
          { id: 'afc6', matchday: 3, home: 'IRQ', away: 'VIE', homeScore: 3, awayScore: 2 },
        ],
        objectives: [
          {
            id: 'obj-r3-1',
            tier: 'BASIC',
            type: 'TEAM_RANK_AT_LEAST',
            groupId: 'D',
            teamId: 'IDN',
            targetRank: 2,
            label: 'IDN finis minimal posisi 2',
          },
          {
            id: 'obj-r3-2',
            tier: 'BASIC',
            type: 'TEAM_UNBEATEN',
            groupId: 'D',
            teamId: 'IDN',
            label: 'IDN tidak pernah kalah di fase grup',
          },
          {
            id: 'obj-r3-3',
            tier: 'BASIC',
            type: 'GROUP_MAX_DRAWS',
            groupId: 'D',
            maxDraws: 1,
            label: 'Maksimal 1 laga seri di Grup D',
          },
          {
            id: 'obj-r3-4',
            tier: 'INTERMEDIATE',
            type: 'MATCH_EXACT_SCORE',
            groupId: 'D',
            homeId: 'VIE',
            awayId: 'IDN',
            homeScore: 1,
            awayScore: 2,
            label: 'Laga VIE vs IDN berakhir tepat 1-2',
          },
        ],
      },
    ],
  },

  // ROOKIE #4 (2G + 1B + 1I per grup) — Gejolak Copa America 2024 (Grup B & C)
  {
    id: 'rookie-04-copa2024-panama-jamaica',
    difficulty: 'ROOKIE',
    title: 'Gejolak Copa America 2024',
    description:
      'Grup B & C Copa America 2024! Bawa JAM lolos tanpa kalah dari tim unggulan Grup B, dan angkat PAN menjadi Juara Grup C dengan menaklukkan URU.',
    maxRealityBudget: 175,
    starThresholds: {
      threeStars: 105,
      twoStars: 140,
      oneStar: 175,
    },
    groups: [
      {
        groupId: 'B',
        label: 'Grup B',
        qualifyCount: 2,
        teams: pickTeams(['MEX', 'ECU', 'JAM', 'VEN'], { MEX: 15, ECU: 30, JAM: 53, VEN: 54 }),
        // Hasil asli Copa America 2024 Grup B: ECU 1-2 VEN, MEX 1-0 JAM, ECU 3-1 JAM, VEN 1-0 MEX, MEX 0-0 ECU, JAM 0-3 VEN
        matches: [
          { id: 'cpb1', matchday: 1, home: 'ECU', away: 'VEN', homeScore: 1, awayScore: 2 },
          { id: 'cpb2', matchday: 1, home: 'MEX', away: 'JAM', homeScore: 1, awayScore: 0 },
          { id: 'cpb3', matchday: 2, home: 'ECU', away: 'JAM', homeScore: 3, awayScore: 1 },
          { id: 'cpb4', matchday: 2, home: 'VEN', away: 'MEX', homeScore: 1, awayScore: 0 },
          { id: 'cpb5', matchday: 3, home: 'MEX', away: 'ECU', homeScore: 0, awayScore: 0 },
          { id: 'cpb6', matchday: 3, home: 'JAM', away: 'VEN', homeScore: 0, awayScore: 3 },
        ],
        objectives: [
          {
            id: 'obj-r4-b1',
            tier: 'BASIC',
            type: 'TEAM_RANK_AT_LEAST',
            groupId: 'B',
            teamId: 'JAM',
            targetRank: 2,
            label: 'Grup B: JAM finis minimal posisi 2',
          },
          {
            id: 'obj-r4-b2',
            tier: 'INTERMEDIATE',
            type: 'TEAM_UNBEATEN_VS_HIGHER_RANK',
            groupId: 'B',
            teamId: 'JAM',
            label: 'Grup B: JAM tak terkalahkan vs tim rank lebih tinggi',
          },
        ],
      },
      {
        groupId: 'C',
        label: 'Grup C',
        qualifyCount: 2,
        teams: pickTeams(['USA', 'URU', 'PAN', 'BOL'], { USA: 11, URU: 14, PAN: 43, BOL: 84 }),
        // Hasil asli Copa America 2024 Grup C: USA 2-0 BOL, URU 3-1 PAN, PAN 2-1 USA, URU 5-0 BOL, USA 0-1 URU, BOL 1-3 PAN
        matches: [
          { id: 'cpc1', matchday: 1, home: 'USA', away: 'BOL', homeScore: 2, awayScore: 0 },
          { id: 'cpc2', matchday: 1, home: 'URU', away: 'PAN', homeScore: 3, awayScore: 1 },
          { id: 'cpc3', matchday: 2, home: 'PAN', away: 'USA', homeScore: 2, awayScore: 1 },
          { id: 'cpc4', matchday: 2, home: 'URU', away: 'BOL', homeScore: 5, awayScore: 0 },
          { id: 'cpc5', matchday: 3, home: 'USA', away: 'URU', homeScore: 0, awayScore: 1 },
          { id: 'cpc6', matchday: 3, home: 'BOL', away: 'PAN', homeScore: 1, awayScore: 3 },
        ],
        objectives: [
          {
            id: 'obj-r4-c1',
            tier: 'BASIC',
            type: 'TEAM_EXACT_RANK',
            groupId: 'C',
            teamId: 'PAN',
            targetRank: 1,
            label: 'Grup C: PAN menjadi Juara Grup C',
          },
          {
            id: 'obj-r4-c2',
            tier: 'INTERMEDIATE',
            type: 'MATCH_RESULT_VS_TEAM',
            groupId: 'C',
            teamId: 'PAN',
            opponentId: 'URU',
            expectedResult: 'WIN',
            label: 'Grup C: PAN wajib menang lawan URU',
          },
        ],
      },
    ],
  },
];
