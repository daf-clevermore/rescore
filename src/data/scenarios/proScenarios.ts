import type { Scenario } from '../../types';
import { createWc2022Group, wc2022KnockoutTemplate } from '../wc2022Data';
import { createWc2018Group } from '../wc2018Data';

// ============================================================
// Mode PRO — Full Turnamen WC 2022 (4 Grup Locked, 4 Grup Playable)
// Pool: G = 4G x (2B + 1I + 1A) | KO = 2B + 1I + 1A (Nol overlap!)
// ============================================================

export const proScenarios: Scenario[] = [
  {
    id: 'pro-01-wc2022-four-unlocked',
    difficulty: 'PRO',
    title: 'Piala Dunia 2022: Empat Grup Terbuka',
    description:
      'Grup A, B, D, dan F terkunci pada hasil asli turnamen. Kendalikan Grup C, E, G, dan H (masing-masing 2B+1I+1A) lalu atur babak gugur hingga Final!',
    maxRealityBudget: 240,
    starThresholds: {
      threeStars: 120,
      twoStars: 180,
      oneStar: 240,
    },
    groups: [
      createWc2022Group('A', 'pa', [], { isLocked: true }),
      createWc2022Group('B', 'pb', [], { isLocked: true }),

      // Grup Playable #1: Grup C (2B + 1I + 1A)
      createWc2022Group('C', 'pc', [
        {
          id: 'obj-p1-c1',
          tier: 'BASIC',
          type: 'TEAM_RANK_AT_LEAST',
          groupId: 'C',
          teamId: 'KSA',
          targetRank: 2,
          label: 'Grup C: KSA lolos ke 16 Besar',
        },
        {
          id: 'obj-p1-c2',
          tier: 'BASIC',
          type: 'TEAM_MAX_GOALS_FOR',
          groupId: 'C',
          teamId: 'MEX',
          maxGoals: 2,
          label: 'Grup C: MEX mencetak maks 2 gol',
        },
        {
          id: 'obj-p1-c3',
          tier: 'INTERMEDIATE',
          type: 'MATCH_RESULT_VS_TEAM',
          groupId: 'C',
          teamId: 'KSA',
          opponentId: 'POL',
          expectedResult: 'WIN',
          label: 'Grup C: KSA wajib menang lawan POL',
        },
        {
          id: 'obj-p1-c4',
          tier: 'ADVANCED',
          type: 'CONFEDERATION_TOP_GROUP',
          groupId: 'C',
          confederation: 'CONMEBOL',
          label: 'Grup C: Tim CONMEBOL menjuarai grup',
        },
      ]),

      createWc2022Group('D', 'pd', [], { isLocked: true }),

      // Grup Playable #2: Grup E (2B + 1I + 1A)
      createWc2022Group('E', 'pe', [
        {
          id: 'obj-p1-e1',
          tier: 'BASIC',
          type: 'TEAM_EXACT_POINTS',
          groupId: 'E',
          teamId: 'ESP',
          targetPoints: 3,
          label: 'Grup E: ESP memiliki tepat 3 poin',
        },
        {
          id: 'obj-p1-e2',
          tier: 'BASIC',
          type: 'TEAM_MIN_WINS',
          groupId: 'E',
          teamId: 'GER',
          minWins: 2,
          label: 'Grup E: GER meraih minimal 2 kemenangan',
        },
        {
          id: 'obj-p1-e3',
          tier: 'INTERMEDIATE',
          type: 'MATCH_RESULT_VS_TEAM',
          groupId: 'E',
          teamId: 'GER',
          opponentId: 'ESP',
          expectedResult: 'WIN',
          label: 'Grup E: GER wajib menang lawan ESP',
        },
        {
          id: 'obj-p1-e4',
          tier: 'ADVANCED',
          type: 'CONFEDERATION_TOP_GROUP',
          groupId: 'E',
          confederation: 'AFC',
          label: 'Grup E: Tim AFC menjuarai grup',
        },
      ]),

      createWc2022Group('F', 'pf', [], { isLocked: true }),

      // Grup Playable #3: Grup G (2B + 1I + 1A)
      createWc2022Group('G', 'pg', [
        {
          id: 'obj-p1-g1',
          tier: 'BASIC',
          type: 'TEAM_EXACT_RANK',
          groupId: 'G',
          teamId: 'SUI',
          targetRank: 3,
          label: 'Grup G: SUI finis tepat posisi 3',
        },
        {
          id: 'obj-p1-g2',
          tier: 'BASIC',
          type: 'TEAM_MAX_GOALS_AGAINST',
          groupId: 'G',
          teamId: 'BRA',
          maxGoals: 1,
          label: 'Grup G: BRA kebobolan maks 1 gol',
        },
        {
          id: 'obj-p1-g3',
          tier: 'INTERMEDIATE',
          type: 'MATCH_RESULT_VS_TEAM',
          groupId: 'G',
          teamId: 'CMR',
          opponentId: 'SUI',
          expectedResult: 'DRAW',
          label: 'Grup G: CMR wajib seri lawan SUI',
        },
        {
          id: 'obj-p1-g4',
          tier: 'ADVANCED',
          type: 'ODD_FIFA_RANK_IN_EVEN_POSITION',
          groupId: 'G',
          label: 'Grup G: Min 1 tim rank FIFA ganjil di posisi genap',
        },
      ]),

      // Grup Playable #4: Grup H (2B + 1I + 1A)
      createWc2022Group('H', 'ph', [
        {
          id: 'obj-p1-h1',
          tier: 'BASIC',
          type: 'TEAM_EXACT_POINTS',
          groupId: 'H',
          teamId: 'POR',
          targetPoints: 9,
          label: 'Grup H: POR meraih tepat 9 poin',
        },
        {
          id: 'obj-p1-h2',
          tier: 'BASIC',
          type: 'TEAM_EXACT_RANK',
          groupId: 'H',
          teamId: 'KOR',
          targetRank: 4,
          label: 'Grup H: KOR finis tepat posisi 4',
        },
        {
          id: 'obj-p1-h3',
          tier: 'INTERMEDIATE',
          type: 'MATCH_RESULT_VS_TEAM',
          groupId: 'H',
          teamId: 'POR',
          opponentId: 'KOR',
          expectedResult: 'WIN',
          label: 'Grup H: POR wajib menang lawan KOR',
        },
        {
          id: 'obj-p1-h4',
          tier: 'ADVANCED',
          type: 'CONFEDERATION_GROUP_QUALIFIES',
          groupId: 'H',
          confederation: 'CAF',
          label: 'Grup H: Min 1 tim CAF lolos ke 16 Besar',
        },
      ]),
    ],
    knockoutTemplate: wc2022KnockoutTemplate,
    // KO Pool: 2B + 1I + 1A (independen, tidak ada constraint mubazir)
    globalObjectives: [
      {
        id: 'obj-p1-ko1',
        tier: 'BASIC',
        type: 'KNOCKOUT_TEAM_REACHES',
        round: 'SF',
        teamId: 'MAR',
        label: 'KO: MAR menembus Semi Final',
      },
      {
        id: 'obj-p1-ko2',
        tier: 'BASIC',
        type: 'KNOCKOUT_CHAMPION',
        teamId: 'BRA',
        label: 'KO: BRA menjadi Juara Piala Dunia',
      },
      {
        id: 'obj-p1-ko3',
        tier: 'INTERMEDIATE',
        type: 'KNOCKOUT_MATCHUP',
        round: 'SF',
        teamA: 'ARG',
        teamB: 'BRA',
        label: 'KO: Semi Final mempertemukan ARG vs BRA',
      },
      {
        id: 'obj-p1-ko4',
        tier: 'ADVANCED',
        type: 'CONFEDERATION_MATCHUP_IN_ROUND',
        round: 'R16',
        confederationA: 'UEFA',
        confederationB: 'CAF',
        label: 'KO: Min 1 tim UEFA bertemu CAF di 16 Besar',
      },
    ],
  },

  // PRO #2 — Piala Dunia 2018: Melawan Kutukan Juara (3G Aktif: D, F, H + 5G Locked + KO)
  // Pool: G = 3G x (2B + 2I + 1A) | KO = 2B + 2I
  {
    id: 'pro-02-wc2018-russia-rewrite',
    difficulty: 'PRO',
    title: 'Piala Dunia 2018: Melawan Kutukan Juara',
    description:
      'Grup A, B, C, E, dan G terkunci pada hasil asli PD 2018. Kendalikan Grup D, F, dan H (2B+2I+1A) untuk mematahkan kutukan juara bertahan GER dan antarkan CRO juara!',
    maxRealityBudget: 310,
    starThresholds: {
      threeStars: 195,
      twoStars: 250,
      oneStar: 310,
    },
    groups: [
      createWc2018Group('A', 'p2a', [], { isLocked: true }),
      createWc2018Group('B', 'p2b', [], { isLocked: true }),
      createWc2018Group('C', 'p2c', [], { isLocked: true }),

      // Grup D Playable (2B + 2I + 1A)
      createWc2018Group('D', 'p2d', [
        {
          id: 'obj-p2-d1',
          tier: 'BASIC',
          type: 'TEAM_RANK_AT_LEAST',
          groupId: 'D',
          teamId: 'NGA',
          targetRank: 2,
          label: 'Grup D: NGA finis minimal posisi 2',
        },
        {
          id: 'obj-p2-d2',
          tier: 'BASIC',
          type: 'TEAM_EXACT_RANK',
          groupId: 'D',
          teamId: 'ARG',
          targetRank: 3,
          label: 'Grup D: ARG finis tepat posisi 3',
        },
        {
          id: 'obj-p2-d3',
          tier: 'INTERMEDIATE',
          type: 'MATCH_RESULT_VS_TEAM',
          groupId: 'D',
          teamId: 'NGA',
          opponentId: 'ARG',
          expectedResult: 'WIN',
          label: 'Grup D: NGA wajib menang lawan ARG',
        },
        {
          id: 'obj-p2-d4',
          tier: 'INTERMEDIATE',
          type: 'NO_GOALLESS_DRAW',
          groupId: 'D',
          label: 'Grup D: Tidak ada laga berakhir 0-0',
        },
        {
          id: 'obj-p2-d5',
          tier: 'ADVANCED',
          type: 'TOP_TWO_COMBINED_RANK_MIN',
          groupId: 'D',
          minCombinedRank: 50,
          label: 'Grup D: Total rank FIFA posisi 1 & 2 minimal 50',
        },
      ]),

      createWc2018Group('E', 'p2e', [], { isLocked: true }),

      // Grup F Playable (2B + 2I + 1A)
      createWc2018Group('F', 'p2f', [
        {
          id: 'obj-p2-f1',
          tier: 'BASIC',
          type: 'TEAM_EXACT_RANK',
          groupId: 'F',
          teamId: 'GER',
          targetRank: 1,
          label: 'Grup F: GER menjadi Juara Grup F',
        },
        {
          id: 'obj-p2-f2',
          tier: 'BASIC',
          type: 'TEAM_EXACT_RANK',
          groupId: 'F',
          teamId: 'KOR',
          targetRank: 4,
          label: 'Grup F: KOR finis tepat posisi 4',
        },
        {
          id: 'obj-p2-f3',
          tier: 'INTERMEDIATE',
          type: 'MATCH_RESULT_VS_TEAM',
          groupId: 'F',
          teamId: 'GER',
          opponentId: 'KOR',
          expectedResult: 'WIN',
          label: 'Grup F: GER wajib menang lawan KOR',
        },
        {
          id: 'obj-p2-f4',
          tier: 'INTERMEDIATE',
          type: 'MATCH_GOAL_DIFFERENCE',
          groupId: 'F',
          teamA: 'GER',
          teamB: 'MEX',
          targetGoalDiff: 1,
          label: 'Grup F: Selisih gol laga GER vs MEX tepat 1',
        },
        {
          id: 'obj-p2-f5',
          tier: 'ADVANCED',
          type: 'GROUP_EXACT_FIFA_ORDER',
          groupId: 'F',
          label: 'Grup F: Urutan klasemen persis sesuai FIFA Rank',
        },
      ]),

      createWc2018Group('G', 'p2g', [], { isLocked: true }),

      // Grup H Playable (2B + 2I + 1A)
      createWc2018Group('H', 'p2h', [
        {
          id: 'obj-p2-h1',
          tier: 'BASIC',
          type: 'TEAM_EXACT_RANK',
          groupId: 'H',
          teamId: 'POL',
          targetRank: 4,
          label: 'Grup H: POL finis tepat posisi 4',
        },
        {
          id: 'obj-p2-h2',
          tier: 'BASIC',
          type: 'TEAM_MIN_POINTS',
          groupId: 'H',
          teamId: 'SEN',
          targetPoints: 7,
          label: 'Grup H: SEN meraih minimal 7 poin',
        },
        {
          id: 'obj-p2-h3',
          tier: 'INTERMEDIATE',
          type: 'BOTH_TEAMS_SCORE_IN_MATCH',
          groupId: 'H',
          teamA: 'JPN',
          teamB: 'SEN',
          label: 'Grup H: JPN vs SEN sama-sama mencetak gol',
        },
        {
          id: 'obj-p2-h4',
          tier: 'INTERMEDIATE',
          type: 'TEAM_POINTS_DIFF_VS_TEAM',
          groupId: 'H',
          teamId: 'SEN',
          opponentId: 'JPN',
          targetPointsDiff: 2,
          label: 'Grup H: SEN unggul ≥ 2 poin atas JPN',
        },
        {
          id: 'obj-p2-h5',
          tier: 'ADVANCED',
          type: 'CONFEDERATION_TOP_GROUP',
          groupId: 'H',
          confederation: 'CAF',
          label: 'Grup H: Tim CAF menjuarai grup',
        },
      ]),
    ],
    knockoutTemplate: wc2022KnockoutTemplate,
    // KO Pool: 2B + 2I
    globalObjectives: [
      {
        id: 'obj-p2-ko1',
        tier: 'BASIC',
        type: 'KNOCKOUT_TEAM_REACHES',
        round: 'SF',
        teamId: 'GER',
        label: 'KO: GER menembus Semi Final',
      },
      {
        id: 'obj-p2-ko2',
        tier: 'BASIC',
        type: 'KNOCKOUT_CHAMPION',
        teamId: 'CRO',
        label: 'KO: CRO menjadi Juara Piala Dunia 2018',
      },
      {
        id: 'obj-p2-ko3',
        tier: 'INTERMEDIATE',
        type: 'KNOCKOUT_PENALTY_REQUIRED',
        round: 'QF',
        label: 'KO: Min 1 laga Perempat Final ditentukan adu penalti',
      },
      {
        id: 'obj-p2-ko4',
        tier: 'INTERMEDIATE',
        type: 'KNOCKOUT_CLEAN_SHEET_WINNER',
        round: 'FINAL',
        label: 'KO: Juara Final menang tanpa kebobolan',
      },
    ],
  },
];
