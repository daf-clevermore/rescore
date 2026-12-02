import type { Scenario } from '../../types';
import { pickTeams } from '../teamsCatalog';

// ============================================================
// Tutorial Level — 1 Laga Terbuka untuk Memahami Mekanik Rescore
// ============================================================

export const tutorialScenarioId = 'tutorial-00-basics';

export const tutorialScenario: Scenario = {
  id: tutorialScenarioId,
  difficulty: 'BEGINNER',
  title: 'Tutorial: Ubah Skor Pertamamu',
  description:
    'Pelajari dasar Rescore dalam 1 menit! Lima laga Grup E PD 2022 sudah terkunci — ubah 1 laga terakhir (JPN vs ESP) agar Spanyol juara grup dan Jerman lolos ke-2 dengan Reality Cost serendah mungkin.',
  maxRealityBudget: 40,
  starThresholds: {
    threeStars: 12,
    twoStars: 22,
    oneStar: 40,
  },
  groups: [
    {
      groupId: 'E',
      label: 'Grup E (Tutorial)',
      qualifyCount: 2,
      teams: pickTeams(['ESP', 'GER', 'JPN', 'CRC']),
      matches: [
        { id: 'tut_e1', matchday: 1, home: 'GER', away: 'JPN', homeScore: 1, awayScore: 2, locked: true },
        { id: 'tut_e2', matchday: 1, home: 'ESP', away: 'CRC', homeScore: 7, awayScore: 0, locked: true },
        { id: 'tut_e3', matchday: 2, home: 'JPN', away: 'CRC', homeScore: 0, awayScore: 1, locked: true },
        { id: 'tut_e4', matchday: 2, home: 'ESP', away: 'GER', homeScore: 1, awayScore: 1, locked: true },
        { id: 'tut_e5', matchday: 3, home: 'JPN', away: 'ESP', homeScore: 2, awayScore: 1 },
        { id: 'tut_e6', matchday: 3, home: 'CRC', away: 'GER', homeScore: 2, awayScore: 4, locked: true },
      ],
      objectives: [
        {
          id: 'obj-tut-1',
          tier: 'BASIC',
          type: 'TEAM_EXACT_RANK',
          groupId: 'E',
          teamId: 'ESP',
          targetRank: 1,
          label: 'Spanyol juara Grup E',
        },
        {
          id: 'obj-tut-2',
          tier: 'BASIC',
          type: 'TEAM_RANK_AT_LEAST',
          groupId: 'E',
          teamId: 'GER',
          targetRank: 2,
          label: 'Jerman lolos 2 besar',
        },
      ],
    },
  ],
};
