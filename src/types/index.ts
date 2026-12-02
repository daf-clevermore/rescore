// ============================================================
// Football: What If? — Core Type Definitions (camelCase)
// ============================================================

export type DifficultyMode =
  | 'BEGINNER'
  | 'ROOKIE'
  | 'SKILLED'
  | 'PRO'
  | 'EXPERT'
  | 'REALITY_CHANGER';

export type ConstraintTier = 'BASIC' | 'INTERMEDIATE' | 'ADVANCED' | 'INSANE' | 'EXTREME';

export type Confederation = 'UEFA' | 'CONMEBOL' | 'CAF' | 'AFC' | 'CONCACAF' | 'OFC';
export type KnockoutRound = 'R16' | 'QF' | 'SF' | 'FINAL';

// Metadata non-sepak bola untuk future update (Insane & Extreme constraints)
export interface TeamTrivia {
  populationMillions?: number;
  areaKm2?: number;
  flagColors?: string[];
  gdpBillionsUsd?: number;
  subdivisionCount?: number;
  currencyStrengthRank?: number;
}

export interface Team {
  id: string;
  isoCode?: string;
  name: string;
  fifaRank: number;
  flag: string;
  confederation?: Confederation;
  trivia?: TeamTrivia;
}

export interface MatchScore {
  homeScore: number;
  awayScore: number;
  penaltyWinnerId?: string | null;
}

export interface ScenarioMatch {
  id: string;
  matchday: number;
  home: string;
  away: string;
  homeScore: number;
  awayScore: number;
  locked?: boolean;
}

export type ObjectiveType =
  // ── BASIC (Posisi, poin, gol/kebobolan, W/D/L, kemajuan dasar KO) ──
  | 'TEAM_RANK_AT_LEAST'
  | 'TEAM_EXACT_RANK'
  | 'TEAM_EXACT_POINTS'
  | 'TEAM_MIN_POINTS'
  | 'TEAM_MAX_GOALS_FOR'
  | 'TEAM_MIN_GOALS_FOR'
  | 'TEAM_MAX_GOALS_AGAINST'
  | 'TEAM_CLEAN_SHEET_ALL'
  | 'TEAMS_EQUAL_GOALS_AGAINST'
  | 'TEAM_MIN_WINS'
  | 'TEAM_MIN_DRAWS'
  | 'TEAM_UNBEATEN'
  | 'TEAM_EXACT_GOAL_DIFF'
  | 'GROUP_MAX_GOALS'
  | 'GROUP_MIN_GOALS'
  | 'GROUP_MAX_DRAWS'
  | 'GROUP_MIN_DRAWS'
  | 'GROUP_NO_ZERO_POINTS'
  | 'GROUP_ALL_TIED_POINTS'
  | 'KNOCKOUT_TEAM_REACHES'
  | 'KNOCKOUT_TEAM_ELIMINATED_IN'
  | 'KNOCKOUT_CHAMPION'
  // ── INTERMEDIATE (Hasil vs tim spesifik, selisih gol laga, selisih poin antar tim) ──
  | 'MATCH_RESULT_VS_TEAM'
  | 'MATCH_GOAL_DIFFERENCE'
  | 'MATCH_EXACT_SCORE'
  | 'BOTH_TEAMS_SCORE_IN_MATCH'
  | 'MATCH_MIN_TOTAL_GOALS'
  | 'TEAM_POINTS_DIFF_VS_TEAM'
  | 'TEAM_UNBEATEN_VS_HIGHER_RANK'
  | 'TEAM_BEAT_GROUP_WINNER'
  | 'GROUP_TOP_TWO_TIED_POINTS'
  | 'NO_GOALLESS_DRAW'
  | 'KNOCKOUT_MATCHUP'
  | 'KNOCKOUT_MATCH_MIN_GOAL_DIFF'
  | 'KNOCKOUT_PENALTY_REQUIRED'
  | 'KNOCKOUT_NO_PENALTIES_IN_ROUND'
  | 'KNOCKOUT_CLEAN_SHEET_WINNER'
  | 'KNOCKOUT_ROUND_MIN_GOALS'
  // ── ADVANCED (Rank FIFA, paritas, konfederasi, pengaruh grup & knockout) ──
  | 'LOWEST_FIFA_RANK_GROUP_WINNER'
  | 'LOWEST_FIFA_RANK_NOT_LAST'
  | 'HIGHEST_FIFA_RANK_ELIMINATED'
  | 'GROUP_EXACT_FIFA_ORDER'
  | 'GROUP_REVERSE_FIFA_ORDER'
  | 'ODD_FIFA_RANK_IN_EVEN_POSITION'
  | 'EVEN_FIFA_RANK_IN_ODD_POSITION'
  | 'FIFA_RANK_PARITY_MATCHES_POSITION'
  | 'FIFA_RANK_PARITY_OPPOSITE_POSITION'
  | 'TOP_TWO_SAME_RANK_PARITY'
  | 'TOP_TWO_COMBINED_RANK_MIN'
  | 'CONFEDERATION_GROUP_QUALIFIES'
  | 'CONFEDERATION_TOP_GROUP'
  | 'CONFEDERATION_MAX_ROUND'
  | 'CONFEDERATION_MATCHUP_IN_ROUND'
  | 'KNOCKOUT_FINAL_CONFEDERATION_EXCLUDE'
  | 'KNOCKOUT_MIN_CONFEDERATION_IN_ROUND'
  | 'KNOCKOUT_REMATCH_FROM_GROUP'
  | 'KNOCKOUT_UNDERDOG_UPSETS_MIN'
  | 'KNOCKOUT_RUNNER_UP_CHAMPION'
  | 'KNOCKOUT_MIN_UNIQUE_CONFEDERATIONS'
  // ── INSANE (Future Update: populasi, luas wilayah, warna bendera) ──
  | 'TRIVIA_FLAG_COLOR_QUALIFIES'
  | 'TRIVIA_POPULATION_ORDER'
  | 'TRIVIA_AREA_LARGEST_WINNER'
  // ── EXTREME (Future Update: PDB, kekuatan mata uang, jumlah subdivisi/provinsi) ──
  | 'TRIVIA_GDP_LOWEST_QUALIFIES'
  | 'TRIVIA_CURRENCY_STRONGER_WINS'
  | 'TRIVIA_SUBDIVISION_COUNT_QUALIFIES';

export interface Objective {
  id: string;
  tier: ConstraintTier;
  type: ObjectiveType;
  label: string;
  groupId?: string;
  teamId?: string;
  opponentId?: string;
  teamA?: string;
  teamB?: string;
  homeId?: string;
  awayId?: string;
  homeScore?: number;
  awayScore?: number;
  targetRank?: number;
  targetPoints?: number;
  targetPointsDiff?: number;
  targetGoalDiff?: number;
  minGoalDiff?: number;
  expectedResult?: 'WIN' | 'DRAW' | 'LOSE';
  maxGoals?: number;
  minGoals?: number;
  targetGoals?: number;
  minWins?: number;
  maxDraws?: number;
  minDraws?: number;
  minCombinedRank?: number;
  round?: KnockoutRound;
  maxRound?: KnockoutRound;
  confederation?: Confederation;
  confederationA?: Confederation;
  confederationB?: Confederation;
  excludedConfederation?: Confederation;
  minCount?: number;
  flagColor?: string;
}

export interface ScenarioGroup {
  groupId: string;
  label?: string;
  qualifyCount?: number;
  playoffCount?: number;
  isLocked?: boolean;
  teams: Team[];
  matches: ScenarioMatch[];
  objectives: Objective[];
}

export type KnockoutSlotRef =
  | {
      source: 'GROUP';
      groupId: string;
      rank: number;
      label: string;
    }
  | {
      source: 'WINNER';
      matchId: string;
      label: string;
    };

export interface KnockoutMatchTemplate {
  id: string;
  round: KnockoutRound;
  label: string;
  slotA: KnockoutSlotRef;
  slotB: KnockoutSlotRef;
}

export interface StarThresholds {
  threeStars: number;
  twoStars: number;
  oneStar: number;
}

export interface Scenario {
  id: string;
  difficulty: DifficultyMode;
  title: string;
  description: string;
  maxRealityBudget: number;
  starThresholds: StarThresholds;
  groups: ScenarioGroup[];
  knockoutTemplate?: KnockoutMatchTemplate[];
  globalObjectives?: Objective[];
}

// ============================================================
// Computed Standings
// ============================================================

export type QualificationZone = 'QUALIFIED' | 'PLAYOFF' | 'ELIMINATED';

export interface TeamStanding {
  teamId: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  rank: number;
  fifaRank: number;
  zone: QualificationZone;
}

export interface GroupStandings {
  groupId: string;
  standings: TeamStanding[];
  totalGoals: number;
}

// ============================================================
// Computed Knockout
// ============================================================

export interface ResolvedKnockoutMatch {
  id: string;
  round: KnockoutRound;
  label: string;
  homeTeamId: string | null;
  awayTeamId: string | null;
  homeLabel: string;
  awayLabel: string;
  homeScore: number;
  awayScore: number;
  penaltyWinnerId: string | null;
  winnerTeamId: string | null;
  needsPenalty: boolean;
}

export interface KnockoutState {
  matches: ResolvedKnockoutMatch[];
  championTeamId: string | null;
}

// ============================================================
// Computed Reality Cost
// ============================================================

export type MatchCostTag =
  | 'ORIGINAL'
  | 'EXPECTED'
  | 'DRAW'
  | 'UPSET'
  | 'PENALTY_UPSET'
  | 'ANOMALY';

export interface MatchRealityCost {
  matchId: string;
  upsetCost: number;
  marginCost: number;
  historyShiftCost: number;
  totalCost: number;
  isUpset: boolean;
  isDraw: boolean;
  isEdited: boolean;
  tag: MatchCostTag;
}

export interface ScenarioRealityCost {
  totalCost: number;
  maxBudget: number;
  remainingBudget: number;
  isOverBudget: boolean;
  projectedStars: 0 | 1 | 2 | 3;
  matchCosts: Record<string, MatchRealityCost>;
}

// ============================================================
// Computed Objective Evaluation
// ============================================================

export interface ObjectiveEvaluation {
  objectiveId: string;
  tier: ConstraintTier;
  label: string;
  groupId?: string;
  passed: boolean;
  detail: string;
}

export interface ScenarioEvaluation {
  objectiveResults: ObjectiveEvaluation[];
  passedCount: number;
  totalCount: number;
  allObjectivesPassed: boolean;
  withinBudget: boolean;
  canSimulate: boolean;
}

// ============================================================
// Persistence (localStorage)
// ============================================================

export interface ScenarioProgress {
  scenarioId: string;
  completed: boolean;
  bestStars: 0 | 1 | 2 | 3;
  bestCost: number | null;
  completedAt: string | null;
}
