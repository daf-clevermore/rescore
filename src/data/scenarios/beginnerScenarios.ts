import type { Scenario } from '../../types';
import { pickTeams } from '../teamsCatalog';
import { createWc2022Group } from '../wc2022Data';

// ============================================================
// Mode BEGINNER — Pool: [1G+2B, 1G+3B]
// ============================================================

export const beginnerScenarios: Scenario[] = [
  // BEGINNER #1 (1G + 2B) — Kualifikasi PD 2026 Zona Asia Ronde 3 Grup C (6 Tim, 30 Laga)
  {
    id: 'beginner-01-garuda-group-c',
    difficulty: 'BEGINNER',
    title: 'Keajaiban Grup C',
    description:
      'Format asli 6 tim (10 laga per tim, home-away) Kualifikasi PD 2026 Grup C. Bawa IDN dari posisi 4 menembus 2 besar dengan minimal 4 kemenangan.',
    maxRealityBudget: 190,
    starThresholds: {
      threeStars: 105,
      twoStars: 145,
      oneStar: 190,
    },
    groups: [
      {
        groupId: 'C',
        label: 'Grup C',
        qualifyCount: 2,
        playoffCount: 2,
        teams: pickTeams(['JPN', 'AUS', 'KSA', 'BHR', 'CHN', 'IDN'], { KSA: 56 }),
        matches: [
          { id: 'c01', matchday: 1, home: 'AUS', away: 'BHR', homeScore: 0, awayScore: 1 },
          { id: 'c02', matchday: 1, home: 'JPN', away: 'CHN', homeScore: 7, awayScore: 0 },
          { id: 'c03', matchday: 1, home: 'KSA', away: 'IDN', homeScore: 1, awayScore: 1 },
          { id: 'c04', matchday: 2, home: 'IDN', away: 'AUS', homeScore: 0, awayScore: 0 },
          { id: 'c05', matchday: 2, home: 'CHN', away: 'KSA', homeScore: 1, awayScore: 2 },
          { id: 'c06', matchday: 2, home: 'BHR', away: 'JPN', homeScore: 0, awayScore: 5 },
          { id: 'c07', matchday: 3, home: 'AUS', away: 'CHN', homeScore: 3, awayScore: 1 },
          { id: 'c08', matchday: 3, home: 'BHR', away: 'IDN', homeScore: 2, awayScore: 2 },
          { id: 'c09', matchday: 3, home: 'KSA', away: 'JPN', homeScore: 0, awayScore: 2 },
          { id: 'c10', matchday: 4, home: 'JPN', away: 'AUS', homeScore: 1, awayScore: 1 },
          { id: 'c11', matchday: 4, home: 'CHN', away: 'IDN', homeScore: 2, awayScore: 1 },
          { id: 'c12', matchday: 4, home: 'KSA', away: 'BHR', homeScore: 0, awayScore: 0 },
          { id: 'c13', matchday: 5, home: 'AUS', away: 'KSA', homeScore: 0, awayScore: 0 },
          { id: 'c14', matchday: 5, home: 'BHR', away: 'CHN', homeScore: 0, awayScore: 1 },
          { id: 'c15', matchday: 5, home: 'IDN', away: 'JPN', homeScore: 0, awayScore: 4 },
          { id: 'c16', matchday: 6, home: 'IDN', away: 'KSA', homeScore: 2, awayScore: 0 },
          { id: 'c17', matchday: 6, home: 'CHN', away: 'JPN', homeScore: 1, awayScore: 3 },
          { id: 'c18', matchday: 6, home: 'BHR', away: 'AUS', homeScore: 2, awayScore: 2 },
          { id: 'c19', matchday: 7, home: 'AUS', away: 'IDN', homeScore: 5, awayScore: 1 },
          { id: 'c20', matchday: 7, home: 'JPN', away: 'BHR', homeScore: 2, awayScore: 0 },
          { id: 'c21', matchday: 7, home: 'KSA', away: 'CHN', homeScore: 1, awayScore: 0 },
          { id: 'c22', matchday: 8, home: 'JPN', away: 'KSA', homeScore: 0, awayScore: 0 },
          { id: 'c23', matchday: 8, home: 'CHN', away: 'AUS', homeScore: 0, awayScore: 2 },
          { id: 'c24', matchday: 8, home: 'IDN', away: 'BHR', homeScore: 1, awayScore: 0 },
          { id: 'c25', matchday: 9, home: 'AUS', away: 'JPN', homeScore: 1, awayScore: 0 },
          { id: 'c26', matchday: 9, home: 'IDN', away: 'CHN', homeScore: 1, awayScore: 0 },
          { id: 'c27', matchday: 9, home: 'BHR', away: 'KSA', homeScore: 0, awayScore: 2 },
          { id: 'c28', matchday: 10, home: 'JPN', away: 'IDN', homeScore: 6, awayScore: 0 },
          { id: 'c29', matchday: 10, home: 'CHN', away: 'BHR', homeScore: 1, awayScore: 0 },
          { id: 'c30', matchday: 10, home: 'KSA', away: 'AUS', homeScore: 1, awayScore: 2 },
        ],
        objectives: [
          {
            id: 'obj-b1-1',
            tier: 'BASIC',
            type: 'TEAM_RANK_AT_LEAST',
            groupId: 'C',
            teamId: 'IDN',
            targetRank: 2,
            label: 'IDN finis minimal posisi 2',
          },
          {
            id: 'obj-b1-2',
            tier: 'BASIC',
            type: 'TEAM_MIN_WINS',
            groupId: 'C',
            teamId: 'IDN',
            minWins: 4,
            label: 'IDN meraih minimal 4 kemenangan',
          },
        ],
      },
    ],
  },

  // BEGINNER #2 (1G + 2B) — Benteng Tanpa Cela (Grup G PD 2022)
  {
    id: 'beginner-02-cameroon-fortress',
    difficulty: 'BEGINNER',
    title: 'Benteng Tanpa Cela',
    description:
      'Kamerun aslinya gugur dengan 4 kebobolan di Grup G. Ubah sejarah agar CMR lolos minimal posisi 2 tanpa kebobolan satu gol pun.',
    maxRealityBudget: 100,
    starThresholds: {
      threeStars: 48,
      twoStars: 72,
      oneStar: 100,
    },
    groups: [
      createWc2022Group('G', 'bg', [
        {
          id: 'obj-b2-1',
          tier: 'BASIC',
          type: 'TEAM_RANK_AT_LEAST',
          groupId: 'G',
          teamId: 'CMR',
          targetRank: 2,
          label: 'CMR finis minimal posisi 2',
        },
        {
          id: 'obj-b2-2',
          tier: 'BASIC',
          type: 'TEAM_CLEAN_SHEET_ALL',
          groupId: 'G',
          teamId: 'CMR',
          label: 'CMR tidak kebobolan sama sekali',
        },
      ]),
    ],
  },

  // BEGINNER #3 (1G + 3B) — Kebangkitan Grup E (Grup E PD 2022)
  {
    id: 'beginner-03-group-e-redemption',
    difficulty: 'BEGINNER',
    title: 'Kebangkitan Grup E',
    description:
      'Pertahankan JPN di puncak Grup E, turunkan ESP tepat ke posisi 3 dengan 3 poin, dan dorong GER menembus 2 besar.',
    maxRealityBudget: 75,
    starThresholds: {
      threeStars: 28,
      twoStars: 50,
      oneStar: 75,
    },
    groups: [
      createWc2022Group('E', 'be', [
        {
          id: 'obj-b3-1',
          tier: 'BASIC',
          type: 'TEAM_EXACT_RANK',
          groupId: 'E',
          teamId: 'JPN',
          targetRank: 1,
          label: 'JPN menjadi Juara Grup E',
        },
        {
          id: 'obj-b3-2',
          tier: 'BASIC',
          type: 'TEAM_EXACT_RANK',
          groupId: 'E',
          teamId: 'ESP',
          targetRank: 3,
          label: 'ESP finis tepat posisi 3',
        },
        {
          id: 'obj-b3-3',
          tier: 'BASIC',
          type: 'TEAM_EXACT_POINTS',
          groupId: 'E',
          teamId: 'ESP',
          targetPoints: 3,
          label: 'ESP memiliki tepat 3 poin',
        },
      ]),
    ],
  },

  // BEGINNER #4 (1G + 3B) — Neraka Grup B Euro 2024 (ESP, ITA, CRO, ALB)
  {
    id: 'beginner-04-euro2024-albania-shock',
    difficulty: 'BEGINNER',
    title: 'Neraka Grup B Euro 2024',
    description:
      'Grup neraka Euro 2024! Ubah hasil asli agar ALB lolos otomatis minimal posisi 2 dengan selisih gol tepat 0 sambil menahan ketajaman ITA.',
    maxRealityBudget: 110,
    starThresholds: {
      threeStars: 58,
      twoStars: 82,
      oneStar: 110,
    },
    groups: [
      {
        groupId: 'B',
        label: 'Grup B',
        qualifyCount: 2,
        playoffCount: 1,
        teams: pickTeams(['ESP', 'ITA', 'CRO', 'ALB']),
        // Hasil asli Euro 2024 Grup B: ESP 3-0 CRO, ITA 2-1 ALB, CRO 2-2 ALB, ESP 1-0 ITA, ALB 0-1 ESP, CRO 1-1 ITA
        matches: [
          { id: 'eu1', matchday: 1, home: 'ESP', away: 'CRO', homeScore: 3, awayScore: 0 },
          { id: 'eu2', matchday: 1, home: 'ITA', away: 'ALB', homeScore: 2, awayScore: 1 },
          { id: 'eu3', matchday: 2, home: 'CRO', away: 'ALB', homeScore: 2, awayScore: 2 },
          { id: 'eu4', matchday: 2, home: 'ESP', away: 'ITA', homeScore: 1, awayScore: 0 },
          { id: 'eu5', matchday: 3, home: 'ALB', away: 'ESP', homeScore: 0, awayScore: 1 },
          { id: 'eu6', matchday: 3, home: 'CRO', away: 'ITA', homeScore: 1, awayScore: 1 },
        ],
        objectives: [
          {
            id: 'obj-b4-1',
            tier: 'BASIC',
            type: 'TEAM_RANK_AT_LEAST',
            groupId: 'B',
            teamId: 'ALB',
            targetRank: 2,
            label: 'ALB finis minimal posisi 2',
          },
          {
            id: 'obj-b4-2',
            tier: 'BASIC',
            type: 'TEAM_EXACT_GOAL_DIFF',
            groupId: 'B',
            teamId: 'ALB',
            targetGoalDiff: 0,
            label: 'ALB mengakhiri grup dengan GD tepat 0',
          },
          {
            id: 'obj-b4-3',
            tier: 'BASIC',
            type: 'TEAM_MAX_GOALS_FOR',
            groupId: 'B',
            teamId: 'ITA',
            maxGoals: 3,
            label: 'ITA mencetak maksimal 3 gol',
          },
        ],
      },
    ],
  },
];
