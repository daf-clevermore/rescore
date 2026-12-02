import type {
  KnockoutState,
  MatchCostTag,
  MatchRealityCost,
  MatchScore,
  Scenario,
  ScenarioRealityCost,
  StarThresholds,
  Team,
} from '../types';

// ============================================================
// Reality Cost Calculator
// Skor asli real-life = 0 Cost.
// Saat diubah: OutcomeCost (FIFA Rank) + MarginTax + HistoryShiftCost (DeltaGol * 3)
// ============================================================

export interface MatchCostOptions {
  isKnockout?: boolean;
  penaltyWinnerSide?: 'HOME' | 'AWAY' | null;
  originalScore?: {
    homeScore: number;
    awayScore: number;
  };
}

/**
 * Pajak eksponensial untuk gol di atas 3 oleh satu tim:
 * Gol ke-4: +5, Gol ke-5: +12, Gol ke-6: +21, dst. (k * (k + 4))
 */
export function calculateHighGoalTax(goals: number): number {
  if (goals <= 3) return 0;
  let tax = 0;
  for (let extraGoal = 1; extraGoal <= goals - 3; extraGoal += 1) {
    tax += extraGoal * (extraGoal + 4);
  }
  return tax;
}

/**
 * Biaya deviasi dari skor asli real-life:
 * DeltaGol = |H_baru - H_asli| + |A_baru - A_asli|, biaya = DeltaGol * 3
 */
export function calculateHistoryShiftCost(
  homeScore: number,
  awayScore: number,
  originalScore?: { homeScore: number; awayScore: number },
): number {
  if (!originalScore) return 0;
  const deltaGoals =
    Math.abs(homeScore - originalScore.homeScore) +
    Math.abs(awayScore - originalScore.awayScore);
  return deltaGoals * 3;
}

export function calculateMatchCost(
  matchId: string,
  homeRank: number,
  awayRank: number,
  homeScore: number,
  awayScore: number,
  options?: MatchCostOptions,
): MatchRealityCost {
  const originalScore = options?.originalScore;
  const isUnchangedRealScore =
    !options?.isKnockout &&
    originalScore != null &&
    homeScore === originalScore.homeScore &&
    awayScore === originalScore.awayScore;

  // Skor asli real-life yang tidak disentuh selalu 0 Cost
  if (isUnchangedRealScore) {
    return {
      matchId,
      upsetCost: 0,
      marginCost: 0,
      historyShiftCost: 0,
      totalCost: 0,
      isUpset: false,
      isDraw: homeScore === awayScore,
      isEdited: false,
      tag: 'ORIGINAL',
    };
  }

  const deltaRank = awayRank - homeRank;
  const absGap = Math.abs(deltaRank);

  // Angka ranking FIFA lebih kecil = tim lebih kuat
  const strongerSide: 'HOME' | 'AWAY' | 'EQUAL' =
    homeRank < awayRank ? 'HOME' : awayRank < homeRank ? 'AWAY' : 'EQUAL';

  const highGoalTax = calculateHighGoalTax(homeScore) + calculateHighGoalTax(awayScore);
  const historyShiftCost = calculateHistoryShiftCost(
    homeScore,
    awayScore,
    originalScore,
  );
  const isEdited = originalScore != null ? historyShiftCost > 0 : true;

  // Kasus 1: Hasil Imbang (Draw)
  if (homeScore === awayScore) {
    const drawCost = Math.floor(absGap * 0.25);

    // Khusus babak knockout yang ditentukan lewat adu penalti
    if (options?.isKnockout && options.penaltyWinnerSide) {
      const isPenaltyUpset =
        strongerSide !== 'EQUAL' && options.penaltyWinnerSide !== strongerSide;

      if (isPenaltyUpset) {
        const penaltyUpsetBonus = Math.floor(absGap * 0.15) + 5;
        const upsetCost = drawCost + penaltyUpsetBonus;
        return {
          matchId,
          upsetCost,
          marginCost: highGoalTax,
          historyShiftCost,
          totalCost: upsetCost + highGoalTax + historyShiftCost,
          isUpset: true,
          isDraw: true,
          isEdited,
          tag: 'PENALTY_UPSET',
        };
      }
    }

    const tag: MatchCostTag = highGoalTax > 0 ? 'ANOMALY' : 'DRAW';
    return {
      matchId,
      upsetCost: drawCost,
      marginCost: highGoalTax,
      historyShiftCost,
      totalCost: drawCost + highGoalTax + historyShiftCost,
      isUpset: false,
      isDraw: true,
      isEdited,
      tag,
    };
  }

  // Kasus 2: Ada pemenang di waktu normal
  const winnerSide: 'HOME' | 'AWAY' = homeScore > awayScore ? 'HOME' : 'AWAY';
  const goalDiff = Math.abs(homeScore - awayScore);
  const isUpset = strongerSide !== 'EQUAL' && winnerSide !== strongerSide;

  if (!isUpset) {
    // Tim lebih kuat menang (atau ranking setara): upset cost = 0
    return {
      matchId,
      upsetCost: 0,
      marginCost: highGoalTax,
      historyShiftCost,
      totalCost: highGoalTax + historyShiftCost,
      isUpset: false,
      isDraw: false,
      isEdited,
      tag: highGoalTax > 0 ? 'ANOMALY' : 'EXPECTED',
    };
  }

  // Tim lebih lemah menang (Upset)
  const baseUpsetCost = Math.floor(absGap * 0.6) + 10;
  const extraMargin = Math.max(0, goalDiff - 3);
  const multipliedUpsetCost =
    extraMargin > 0
      ? Math.round(baseUpsetCost * Math.pow(1.5, extraMargin))
      : baseUpsetCost;

  const underdogMarginPenalty = multipliedUpsetCost - baseUpsetCost;
  const marginCost = highGoalTax + underdogMarginPenalty;

  return {
    matchId,
    upsetCost: baseUpsetCost,
    marginCost,
    historyShiftCost,
    totalCost: baseUpsetCost + marginCost + historyShiftCost,
    isUpset: true,
    isDraw: false,
    isEdited,
    tag: 'UPSET',
  };
}

export function calculateStarRating(
  totalCost: number,
  maxBudget: number,
  thresholds: StarThresholds,
): 0 | 1 | 2 | 3 {
  if (totalCost > maxBudget) return 0;
  if (totalCost <= thresholds.threeStars) return 3;
  if (totalCost <= thresholds.twoStars) return 2;
  if (totalCost <= thresholds.oneStar) return 1;
  return 1;
}

export function calculateScenarioCost(
  scenario: Scenario,
  scoresByMatchId: Record<string, MatchScore>,
  knockoutState: KnockoutState | null,
  teamsMap: Record<string, Team>,
): ScenarioRealityCost {
  const matchCosts: Record<string, MatchRealityCost> = {};
  let totalCost = 0;

  // Hitung biaya seluruh pertandingan fase grup (hanya kena cost jika diubah dari skor asli)
  for (const group of scenario.groups) {
    for (const match of group.matches) {
      const homeTeam = teamsMap[match.home];
      const awayTeam = teamsMap[match.away];
      if (!homeTeam || !awayTeam) continue;

      const score = scoresByMatchId[match.id] ?? {
        homeScore: match.homeScore,
        awayScore: match.awayScore,
      };

      const cost = calculateMatchCost(
        match.id,
        homeTeam.fifaRank,
        awayTeam.fifaRank,
        score.homeScore,
        score.awayScore,
        {
          originalScore: {
            homeScore: match.homeScore,
            awayScore: match.awayScore,
          },
        },
      );

      matchCosts[match.id] = cost;
      totalCost += cost.totalCost;
    }
  }

  // Hitung biaya pertandingan babak knockout (jika ada & kedua tim sudah terisi)
  if (knockoutState) {
    for (const match of knockoutState.matches) {
      if (!match.homeTeamId || !match.awayTeamId) continue;
      const homeTeam = teamsMap[match.homeTeamId];
      const awayTeam = teamsMap[match.awayTeamId];
      if (!homeTeam || !awayTeam) continue;

      const penaltyWinnerSide: 'HOME' | 'AWAY' | null =
        match.penaltyWinnerId === match.homeTeamId
          ? 'HOME'
          : match.penaltyWinnerId === match.awayTeamId
            ? 'AWAY'
            : null;

      const cost = calculateMatchCost(
        match.id,
        homeTeam.fifaRank,
        awayTeam.fifaRank,
        match.homeScore,
        match.awayScore,
        {
          isKnockout: true,
          penaltyWinnerSide,
        },
      );

      matchCosts[match.id] = cost;
      totalCost += cost.totalCost;
    }
  }

  const remainingBudget = scenario.maxRealityBudget - totalCost;
  const isOverBudget = totalCost > scenario.maxRealityBudget;
  const projectedStars = calculateStarRating(
    totalCost,
    scenario.maxRealityBudget,
    scenario.starThresholds,
  );

  return {
    totalCost,
    maxBudget: scenario.maxRealityBudget,
    remainingBudget,
    isOverBudget,
    projectedStars,
    matchCosts,
  };
}
