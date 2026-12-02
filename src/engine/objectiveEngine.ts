import type {
  GroupStandings,
  KnockoutRound,
  KnockoutState,
  MatchScore,
  Objective,
  ObjectiveEvaluation,
  Scenario,
  ScenarioEvaluation,
  ScenarioMatch,
  ScenarioRealityCost,
  Team,
} from '../types';

// ============================================================
// Objective Engine — Evaluasi 5-Tier Constraints (B, I, A + Stub IN/EX)
// ============================================================

interface EvaluationContext {
  scenario: Scenario;
  scoresByMatchId: Record<string, MatchScore>;
  groupStandings: GroupStandings[];
  knockoutState: KnockoutState | null;
  teamsMap: Record<string, Team>;
}

const roundOrderRank: Record<KnockoutRound, number> = {
  R16: 1,
  QF: 2,
  SF: 3,
  FINAL: 4,
};

function getEffectiveScore(
  match: ScenarioMatch,
  scoresByMatchId: Record<string, MatchScore>,
): MatchScore {
  return (
    scoresByMatchId[match.id] ?? {
      homeScore: match.homeScore,
      awayScore: match.awayScore,
    }
  );
}

function findTeamStanding(teamId: string, groupStandings: GroupStandings[], groupId?: string) {
  const targetGroups = groupId
    ? groupStandings.filter(group => group.groupId === groupId)
    : groupStandings;

  for (const group of targetGroups) {
    const found = group.standings.find(item => item.teamId === teamId);
    if (found) return found;
  }
  return null;
}

function findTeamGroupId(teamId: string, scenario: Scenario): string | null {
  for (const group of scenario.groups) {
    if (group.teams.some(team => team.id === teamId)) return group.groupId;
  }
  return null;
}

function findMatchesBetween(
  teamA: string,
  teamB: string,
  scenario: Scenario,
  groupId?: string,
): ScenarioMatch[] {
  const targetGroups = groupId
    ? scenario.groups.filter(group => group.groupId === groupId)
    : scenario.groups;

  const found: ScenarioMatch[] = [];
  for (const group of targetGroups) {
    for (const match of group.matches) {
      if (
        (match.home === teamA && match.away === teamB) ||
        (match.home === teamB && match.away === teamA)
      ) {
        found.push(match);
      }
    }
  }
  return found;
}

function countDrawsInGroup(
  groupId: string | undefined,
  scenario: Scenario,
  scoresByMatchId: Record<string, MatchScore>,
): number {
  const group = scenario.groups.find(item => item.groupId === groupId);
  if (!group) return 0;
  let drawCount = 0;
  for (const match of group.matches) {
    const score = getEffectiveScore(match, scoresByMatchId);
    if (score.homeScore === score.awayScore) drawCount += 1;
  }
  return drawCount;
}

function evaluateSingleObjective(
  objective: Objective,
  ctx: EvaluationContext,
): ObjectiveEvaluation {
  const base = {
    objectiveId: objective.id,
    tier: objective.tier,
    label: objective.label,
    groupId: objective.groupId,
  };

  switch (objective.type) {
    // ────────────────────────────────────────────────────────
    // BASIC CONSTRAINTS
    // ────────────────────────────────────────────────────────
    case 'TEAM_RANK_AT_LEAST': {
      const teamId = objective.teamId ?? '';
      const targetRank = objective.targetRank ?? 2;
      const standing = findTeamStanding(teamId, ctx.groupStandings, objective.groupId);
      if (!standing) return { ...base, passed: false, detail: `Tim ${teamId} tidak ditemukan` };
      const passed = standing.rank <= targetRank;
      return {
        ...base,
        passed,
        detail: passed ? `Posisi #${standing.rank}` : `#${standing.rank} (butuh ≤ #${targetRank})`,
      };
    }

    case 'TEAM_EXACT_RANK': {
      const teamId = objective.teamId ?? '';
      const targetRank = objective.targetRank ?? 1;
      const standing = findTeamStanding(teamId, ctx.groupStandings, objective.groupId);
      if (!standing) return { ...base, passed: false, detail: `Tim ${teamId} tidak ditemukan` };
      const passed = standing.rank === targetRank;
      return {
        ...base,
        passed,
        detail: passed ? `Tepat #${standing.rank}` : `#${standing.rank} (butuh #${targetRank})`,
      };
    }

    case 'TEAM_EXACT_POINTS': {
      const teamId = objective.teamId ?? '';
      const targetPoints = objective.targetPoints ?? 0;
      const standing = findTeamStanding(teamId, ctx.groupStandings, objective.groupId);
      if (!standing) return { ...base, passed: false, detail: 'Tim tidak ditemukan' };
      const passed = standing.points === targetPoints;
      return { ...base, passed, detail: `${standing.points} poin (target ${targetPoints})` };
    }

    case 'TEAM_MIN_POINTS': {
      const teamId = objective.teamId ?? '';
      const targetPoints = objective.targetPoints ?? 0;
      const standing = findTeamStanding(teamId, ctx.groupStandings, objective.groupId);
      if (!standing) return { ...base, passed: false, detail: 'Tim tidak ditemukan' };
      const passed = standing.points >= targetPoints;
      return { ...base, passed, detail: `${standing.points} / min ${targetPoints} poin` };
    }

    case 'TEAM_MAX_GOALS_FOR': {
      const teamId = objective.teamId ?? '';
      const maxGoals = objective.maxGoals ?? 0;
      const standing = findTeamStanding(teamId, ctx.groupStandings, objective.groupId);
      if (!standing) return { ...base, passed: false, detail: 'Tim tidak ditemukan' };
      const passed = standing.goalsFor <= maxGoals;
      return { ...base, passed, detail: `${standing.goalsFor} / maks ${maxGoals} gol` };
    }

    case 'TEAM_MIN_GOALS_FOR': {
      const teamId = objective.teamId ?? '';
      const minGoals = objective.minGoals ?? 0;
      const standing = findTeamStanding(teamId, ctx.groupStandings, objective.groupId);
      if (!standing) return { ...base, passed: false, detail: 'Tim tidak ditemukan' };
      const passed = standing.goalsFor >= minGoals;
      return { ...base, passed, detail: `${standing.goalsFor} / min ${minGoals} gol` };
    }

    case 'TEAM_MAX_GOALS_AGAINST': {
      const teamId = objective.teamId ?? '';
      const maxGoals = objective.maxGoals ?? 0;
      const standing = findTeamStanding(teamId, ctx.groupStandings, objective.groupId);
      if (!standing) return { ...base, passed: false, detail: 'Tim tidak ditemukan' };
      const passed = standing.goalsAgainst <= maxGoals;
      return { ...base, passed, detail: `Kebobolan ${standing.goalsAgainst} (maks ${maxGoals})` };
    }

    case 'TEAM_CLEAN_SHEET_ALL': {
      const teamId = objective.teamId ?? '';
      const standing = findTeamStanding(teamId, ctx.groupStandings, objective.groupId);
      if (!standing) return { ...base, passed: false, detail: 'Tim tidak ditemukan' };
      const passed = standing.goalsAgainst === 0;
      return { ...base, passed, detail: passed ? '0 kebobolan' : `Kebobolan ${standing.goalsAgainst} gol` };
    }

    case 'TEAMS_EQUAL_GOALS_AGAINST': {
      const teamA = objective.teamA ?? '';
      const teamB = objective.teamB ?? '';
      const targetGoals = objective.targetGoals;
      const standingA = findTeamStanding(teamA, ctx.groupStandings, objective.groupId);
      const standingB = findTeamStanding(teamB, ctx.groupStandings, objective.groupId);
      if (!standingA || !standingB) return { ...base, passed: false, detail: 'Tim tidak ditemukan' };
      const equal = standingA.goalsAgainst === standingB.goalsAgainst;
      const matchesTarget = targetGoals == null || standingA.goalsAgainst === targetGoals;
      const passed = equal && matchesTarget;
      return {
        ...base,
        passed,
        detail: `${teamA} (${standingA.goalsAgainst}) vs ${teamB} (${standingB.goalsAgainst})`,
      };
    }

    case 'TEAM_MIN_WINS': {
      const teamId = objective.teamId ?? '';
      const minWins = objective.minWins ?? 1;
      const standing = findTeamStanding(teamId, ctx.groupStandings, objective.groupId);
      if (!standing) return { ...base, passed: false, detail: 'Tim tidak ditemukan' };
      const passed = standing.won >= minWins;
      return { ...base, passed, detail: `${standing.won} menang (min ${minWins})` };
    }

    case 'TEAM_MIN_DRAWS': {
      const teamId = objective.teamId ?? '';
      const minDraws = objective.minDraws ?? 1;
      const standing = findTeamStanding(teamId, ctx.groupStandings, objective.groupId);
      if (!standing) return { ...base, passed: false, detail: 'Tim tidak ditemukan' };
      const passed = standing.drawn >= minDraws;
      return { ...base, passed, detail: `${standing.drawn} seri (min ${minDraws})` };
    }

    case 'TEAM_UNBEATEN': {
      const teamId = objective.teamId ?? '';
      const standing = findTeamStanding(teamId, ctx.groupStandings, objective.groupId);
      if (!standing) return { ...base, passed: false, detail: 'Tim tidak ditemukan' };
      const passed = standing.lost === 0;
      return { ...base, passed, detail: passed ? 'Tak terkalahkan' : `Kalah ${standing.lost}x` };
    }

    case 'TEAM_EXACT_GOAL_DIFF': {
      const teamId = objective.teamId ?? '';
      const targetGd = objective.targetGoalDiff ?? 0;
      const standing = findTeamStanding(teamId, ctx.groupStandings, objective.groupId);
      if (!standing) return { ...base, passed: false, detail: 'Tim tidak ditemukan' };
      const passed = standing.goalDifference === targetGd;
      return {
        ...base,
        passed,
        detail: `GD ${standing.goalDifference > 0 ? `+${standing.goalDifference}` : standing.goalDifference} (target ${targetGd > 0 ? `+${targetGd}` : targetGd})`,
      };
    }

    case 'GROUP_MAX_GOALS': {
      const group = ctx.groupStandings.find(item => item.groupId === objective.groupId);
      const maxGoals = objective.maxGoals ?? 0;
      if (!group) return { ...base, passed: false, detail: 'Grup tidak ditemukan' };
      const passed = group.totalGoals <= maxGoals;
      return { ...base, passed, detail: `${group.totalGoals} / maks ${maxGoals} gol` };
    }

    case 'GROUP_MIN_GOALS': {
      const group = ctx.groupStandings.find(item => item.groupId === objective.groupId);
      const minGoals = objective.minGoals ?? 0;
      if (!group) return { ...base, passed: false, detail: 'Grup tidak ditemukan' };
      const passed = group.totalGoals >= minGoals;
      return { ...base, passed, detail: `${group.totalGoals} / min ${minGoals} gol` };
    }

    case 'GROUP_MAX_DRAWS': {
      const maxDraws = objective.maxDraws ?? 1;
      const draws = countDrawsInGroup(objective.groupId, ctx.scenario, ctx.scoresByMatchId);
      const passed = draws <= maxDraws;
      return { ...base, passed, detail: `${draws} seri (maks ${maxDraws})` };
    }

    case 'GROUP_MIN_DRAWS': {
      const minDraws = objective.minDraws ?? 1;
      const draws = countDrawsInGroup(objective.groupId, ctx.scenario, ctx.scoresByMatchId);
      const passed = draws >= minDraws;
      return { ...base, passed, detail: `${draws} seri (min ${minDraws})` };
    }

    case 'GROUP_NO_ZERO_POINTS': {
      const group = ctx.groupStandings.find(item => item.groupId === objective.groupId);
      if (!group) return { ...base, passed: false, detail: 'Grup tidak ditemukan' };
      const zeroTeam = group.standings.find(row => row.points === 0);
      const passed = !zeroTeam;
      return {
        ...base,
        passed,
        detail: passed ? 'Semua tim ≥ 1 poin' : `${zeroTeam.teamId} masih 0 poin`,
      };
    }

    case 'GROUP_ALL_TIED_POINTS': {
      const group = ctx.groupStandings.find(item => item.groupId === objective.groupId);
      if (!group || group.standings.length === 0) {
        return { ...base, passed: false, detail: 'Grup tidak ditemukan' };
      }
      const targetPoints = objective.targetPoints;
      const firstPoints = group.standings[0].points;
      const allEqual = group.standings.every(item => item.points === firstPoints);
      const matchesTarget = targetPoints == null || firstPoints === targetPoints;
      const passed = allEqual && matchesTarget;
      const pointsList = group.standings.map(item => item.points).join('-');
      return { ...base, passed, detail: passed ? `Semua ${firstPoints} poin` : `Poin: ${pointsList}` };
    }

    case 'KNOCKOUT_TEAM_REACHES': {
      const teamId = objective.teamId ?? '';
      const round = objective.round ?? 'SF';
      const matches = ctx.knockoutState?.matches ?? [];
      const inRound = matches.some(
        match =>
          match.round === round &&
          (match.homeTeamId === teamId || match.awayTeamId === teamId),
      );
      return {
        ...base,
        passed: inRound,
        detail: inRound ? `${teamId} masuk ${round}` : `${teamId} belum di ${round}`,
      };
    }

    case 'KNOCKOUT_TEAM_ELIMINATED_IN': {
      const teamId = objective.teamId ?? '';
      const round = objective.round ?? 'R16';
      const roundMatches = (ctx.knockoutState?.matches ?? []).filter(item => item.round === round);
      const match = roundMatches.find(
        item => item.homeTeamId === teamId || item.awayTeamId === teamId,
      );
      if (!match) return { ...base, passed: false, detail: `${teamId} tidak berada di ${round}` };
      const passed = Boolean(match.winnerTeamId) && match.winnerTeamId !== teamId;
      return {
        ...base,
        passed,
        detail: passed
          ? `${teamId} tersingkir di ${round}`
          : match.winnerTeamId === teamId
            ? `${teamId} justru lolos dari ${round}`
            : `Laga ${round} belum selesai`,
      };
    }

    case 'KNOCKOUT_CHAMPION': {
      const teamId = objective.teamId ?? '';
      const champId = ctx.knockoutState?.championTeamId ?? null;
      const passed = champId === teamId;
      return {
        ...base,
        passed,
        detail: passed
          ? `${teamId} Juara!`
          : champId
            ? `Juara saat ini: ${champId}`
            : 'Final belum selesai',
      };
    }

    // ────────────────────────────────────────────────────────
    // INTERMEDIATE CONSTRAINTS
    // ────────────────────────────────────────────────────────
    case 'MATCH_RESULT_VS_TEAM': {
      const teamId = objective.teamId ?? '';
      const opponentId = objective.opponentId ?? '';
      const expected = objective.expectedResult ?? 'WIN';
      const matches = findMatchesBetween(teamId, opponentId, ctx.scenario, objective.groupId);
      if (matches.length === 0) {
        return { ...base, passed: false, detail: `Laga ${teamId} vs ${opponentId} tidak ditemukan` };
      }

      const matched = matches.some(match => {
        const score = getEffectiveScore(match, ctx.scoresByMatchId);
        const isHome = match.home === teamId;
        const teamGoals = isHome ? score.homeScore : score.awayScore;
        const oppGoals = isHome ? score.awayScore : score.homeScore;
        if (expected === 'WIN') return teamGoals > oppGoals;
        if (expected === 'LOSE') return teamGoals < oppGoals;
        return teamGoals === oppGoals;
      });

      const actionLabel = expected === 'WIN' ? 'menang' : expected === 'DRAW' ? 'seri' : 'kalah';
      return {
        ...base,
        passed: matched,
        detail: matched ? `${teamId} ${actionLabel} vs ${opponentId}` : `Belum ${actionLabel} vs ${opponentId}`,
      };
    }

    case 'MATCH_GOAL_DIFFERENCE': {
      const teamA = objective.teamA ?? '';
      const teamB = objective.teamB ?? '';
      const targetGoalDiff = objective.targetGoalDiff ?? 1;
      const matches = findMatchesBetween(teamA, teamB, ctx.scenario, objective.groupId);
      if (matches.length === 0) {
        return { ...base, passed: false, detail: `Laga ${teamA} vs ${teamB} tidak ditemukan` };
      }

      let latestDiff = 0;
      const passed = matches.some(match => {
        const score = getEffectiveScore(match, ctx.scoresByMatchId);
        latestDiff = Math.abs(score.homeScore - score.awayScore);
        return latestDiff === targetGoalDiff;
      });

      return {
        ...base,
        passed,
        detail: passed ? `Selisih gol ${latestDiff}` : `Selisih ${latestDiff} (butuh ${targetGoalDiff})`,
      };
    }

    case 'MATCH_EXACT_SCORE': {
      const homeId = objective.homeId ?? objective.teamA ?? '';
      const awayId = objective.awayId ?? objective.teamB ?? '';
      const expHome = objective.homeScore ?? 0;
      const expAway = objective.awayScore ?? 0;
      const matches = findMatchesBetween(homeId, awayId, ctx.scenario, objective.groupId);
      if (matches.length === 0) {
        return { ...base, passed: false, detail: `Laga ${homeId} vs ${awayId} tidak ditemukan` };
      }

      let currentDisplay = '';
      const passed = matches.some(match => {
        const score = getEffectiveScore(match, ctx.scoresByMatchId);
        const alignedHome = match.home === homeId ? score.homeScore : score.awayScore;
        const alignedAway = match.home === homeId ? score.awayScore : score.homeScore;
        currentDisplay = `${alignedHome}-${alignedAway}`;
        return alignedHome === expHome && alignedAway === expAway;
      });

      return {
        ...base,
        passed,
        detail: passed ? `Tepat ${expHome}-${expAway}` : `Saat ini ${currentDisplay} (butuh ${expHome}-${expAway})`,
      };
    }

    case 'BOTH_TEAMS_SCORE_IN_MATCH': {
      const teamA = objective.teamA ?? '';
      const teamB = objective.teamB ?? '';
      const matches = findMatchesBetween(teamA, teamB, ctx.scenario, objective.groupId);
      if (matches.length === 0) {
        return { ...base, passed: false, detail: `Laga ${teamA} vs ${teamB} tidak ditemukan` };
      }
      const passed = matches.some(match => {
        const score = getEffectiveScore(match, ctx.scoresByMatchId);
        return score.homeScore > 0 && score.awayScore > 0;
      });
      return {
        ...base,
        passed,
        detail: passed ? 'Kedua tim mencetak gol' : `Salah satu tim belum mencetak gol`,
      };
    }

    case 'MATCH_MIN_TOTAL_GOALS': {
      const teamA = objective.teamA ?? '';
      const teamB = objective.teamB ?? '';
      const minGoals = objective.minGoals ?? 3;
      const matches = findMatchesBetween(teamA, teamB, ctx.scenario, objective.groupId);
      if (matches.length === 0) {
        return { ...base, passed: false, detail: `Laga ${teamA} vs ${teamB} tidak ditemukan` };
      }
      let latestTotal = 0;
      const passed = matches.some(match => {
        const score = getEffectiveScore(match, ctx.scoresByMatchId);
        latestTotal = score.homeScore + score.awayScore;
        return latestTotal >= minGoals;
      });
      return {
        ...base,
        passed,
        detail: `${latestTotal} / min ${minGoals} gol`,
      };
    }

    case 'TEAM_POINTS_DIFF_VS_TEAM': {
      const teamId = objective.teamId ?? '';
      const opponentId = objective.opponentId ?? '';
      const targetDiff = objective.targetPointsDiff ?? 2;
      const standingA = findTeamStanding(teamId, ctx.groupStandings, objective.groupId);
      const standingB = findTeamStanding(opponentId, ctx.groupStandings, objective.groupId);
      if (!standingA || !standingB) return { ...base, passed: false, detail: 'Tim tidak ditemukan' };
      const actualDiff = standingA.points - standingB.points;
      const passed = actualDiff >= targetDiff;
      return {
        ...base,
        passed,
        detail: `${teamId} ${actualDiff >= 0 ? `+${actualDiff}` : actualDiff} poin vs ${opponentId} (min +${targetDiff})`,
      };
    }

    case 'TEAM_UNBEATEN_VS_HIGHER_RANK': {
      const teamId = objective.teamId ?? '';
      const group = ctx.scenario.groups.find(item => item.groupId === objective.groupId);
      const team = ctx.teamsMap[teamId];
      if (!group || !team) return { ...base, passed: false, detail: 'Tim/grup tidak ditemukan' };

      const relevantMatches = group.matches.filter(match => {
        if (match.home !== teamId && match.away !== teamId) return false;
        const oppId = match.home === teamId ? match.away : match.home;
        const opp = ctx.teamsMap[oppId];
        return opp != null && opp.fifaRank < team.fifaRank;
      });

      let losses = 0;
      for (const match of relevantMatches) {
        const score = getEffectiveScore(match, ctx.scoresByMatchId);
        const teamGoals = match.home === teamId ? score.homeScore : score.awayScore;
        const oppGoals = match.home === teamId ? score.awayScore : score.homeScore;
        if (teamGoals < oppGoals) losses += 1;
      }

      const passed = relevantMatches.length > 0 && losses === 0;
      return {
        ...base,
        passed,
        detail: passed
          ? `Tak terkalahkan vs ${relevantMatches.length} tim unggulan`
          : `Kalah ${losses}x lawan tim rank lebih tinggi`,
      };
    }

    case 'TEAM_BEAT_GROUP_WINNER': {
      const teamId = objective.teamId ?? '';
      const groupStanding = ctx.groupStandings.find(item => item.groupId === objective.groupId);
      if (!groupStanding || groupStanding.standings.length === 0) {
        return { ...base, passed: false, detail: 'Grup tidak ditemukan' };
      }
      const winnerId = groupStanding.standings[0].teamId;
      if (winnerId === teamId) {
        return { ...base, passed: false, detail: `${teamId} adalah juara grup itu sendiri` };
      }
      const matches = findMatchesBetween(teamId, winnerId, ctx.scenario, objective.groupId);
      const beatWinner = matches.some(match => {
        const score = getEffectiveScore(match, ctx.scoresByMatchId);
        const teamGoals = match.home === teamId ? score.homeScore : score.awayScore;
        const oppGoals = match.home === teamId ? score.awayScore : score.homeScore;
        return teamGoals > oppGoals;
      });
      return {
        ...base,
        passed: beatWinner,
        detail: beatWinner ? `${teamId} kalahkan juara (${winnerId})` : `Belum kalahkan ${winnerId}`,
      };
    }

    case 'GROUP_TOP_TWO_TIED_POINTS': {
      const group = ctx.groupStandings.find(item => item.groupId === objective.groupId);
      if (!group || group.standings.length < 2) {
        return { ...base, passed: false, detail: 'Grup tidak ditemukan' };
      }
      const first = group.standings[0];
      const second = group.standings[1];
      const passed = first.points === second.points;
      return {
        ...base,
        passed,
        detail: passed
          ? `Pos 1 & 2 imbang ${first.points} poin`
          : `Pos 1 (${first.points}) vs Pos 2 (${second.points})`,
      };
    }

    case 'NO_GOALLESS_DRAW': {
      const targetGroups = objective.groupId
        ? ctx.scenario.groups.filter(item => item.groupId === objective.groupId)
        : ctx.scenario.groups;

      let goallessCount = 0;
      for (const group of targetGroups) {
        for (const match of group.matches) {
          const score = getEffectiveScore(match, ctx.scoresByMatchId);
          if (score.homeScore === 0 && score.awayScore === 0) goallessCount += 1;
        }
      }

      const passed = goallessCount === 0;
      return { ...base, passed, detail: passed ? 'Tanpa skor 0-0' : `Masih ${goallessCount} laga 0-0` };
    }

    case 'KNOCKOUT_MATCHUP': {
      const round = objective.round ?? 'SF';
      const teamA = objective.teamA ?? '';
      const teamB = objective.teamB ?? '';
      const matches = ctx.knockoutState?.matches ?? [];
      const matched = matches.some(
        match =>
          match.round === round &&
          ((match.homeTeamId === teamA && match.awayTeamId === teamB) ||
            (match.homeTeamId === teamB && match.awayTeamId === teamA)),
      );
      return { ...base, passed: matched, detail: matched ? `${teamA} vs ${teamB} di ${round}` : `Belum bertemu di ${round}` };
    }

    case 'KNOCKOUT_MATCH_MIN_GOAL_DIFF': {
      const round = objective.round ?? 'QF';
      const minGoalDiff = objective.minGoalDiff ?? 2;
      const matches = (ctx.knockoutState?.matches ?? []).filter(
        item => item.round === round && item.homeTeamId && item.awayTeamId,
      );
      const matched = matches.some(
        match => Math.abs(match.homeScore - match.awayScore) >= minGoalDiff,
      );
      return {
        ...base,
        passed: matched,
        detail: matched ? `Ada selisih ≥ ${minGoalDiff} gol di ${round}` : `Belum ada selisih ≥ ${minGoalDiff} di ${round}`,
      };
    }

    case 'KNOCKOUT_PENALTY_REQUIRED': {
      const round = objective.round ?? 'R16';
      const matches = (ctx.knockoutState?.matches ?? []).filter(
        item => item.round === round && item.homeTeamId && item.awayTeamId,
      );
      const matched = matches.some(match => match.needsPenalty && Boolean(match.penaltyWinnerId));
      return { ...base, passed: matched, detail: matched ? `Adu penalti di ${round}` : `Belum ada penalti di ${round}` };
    }

    case 'KNOCKOUT_NO_PENALTIES_IN_ROUND': {
      const round = objective.round ?? 'QF';
      const matches = (ctx.knockoutState?.matches ?? []).filter(item => item.round === round);
      const allReady = matches.length > 0 && matches.every(m => Boolean(m.winnerTeamId));
      const noPens = matches.every(m => !m.needsPenalty);
      const passed = allReady && noPens;
      return {
        ...base,
        passed,
        detail: passed
          ? `Semua laga ${round} selesai waktu normal`
          : !allReady
            ? `Selesaikan semua laga ${round}`
            : `Masih ada adu penalti di ${round}`,
      };
    }

    case 'KNOCKOUT_CLEAN_SHEET_WINNER': {
      const round = objective.round ?? 'FINAL';
      const matches = (ctx.knockoutState?.matches ?? []).filter(
        item => item.round === round && item.homeTeamId && item.awayTeamId && item.winnerTeamId,
      );
      const matched = matches.some(match => {
        if (match.needsPenalty) return false;
        const loserGoals =
          match.winnerTeamId === match.homeTeamId ? match.awayScore : match.homeScore;
        return loserGoals === 0;
      });
      return {
        ...base,
        passed: matched,
        detail: matched ? `Pemenang ${round} clean sheet` : `Belum ada kemenangan clean sheet di ${round}`,
      };
    }

    case 'KNOCKOUT_ROUND_MIN_GOALS': {
      const round = objective.round ?? 'SF';
      const minGoals = objective.minGoals ?? 4;
      const matches = (ctx.knockoutState?.matches ?? []).filter(
        item => item.round === round && item.homeTeamId && item.awayTeamId,
      );
      const totalGoals = matches.reduce((sum, m) => sum + m.homeScore + m.awayScore, 0);
      const passed = totalGoals >= minGoals;
      return { ...base, passed, detail: `${totalGoals} / min ${minGoals} gol di ${round}` };
    }

    // ────────────────────────────────────────────────────────
    // ADVANCED CONSTRAINTS (FIFA Rank, Paritas, Konfederasi, Grup -> KO)
    // ────────────────────────────────────────────────────────
    case 'LOWEST_FIFA_RANK_GROUP_WINNER': {
      const group = ctx.groupStandings.find(item => item.groupId === objective.groupId);
      if (!group || group.standings.length === 0) return { ...base, passed: false, detail: 'Grup tidak ditemukan' };
      const lowestFifaTeam = [...group.standings].sort((a, b) => b.fifaRank - a.fifaRank)[0];
      const winner = group.standings[0];
      const passed = winner.teamId === lowestFifaTeam.teamId;
      return {
        ...base,
        passed,
        detail: passed
          ? `${winner.teamId} (#${winner.fifaRank}) juara!`
          : `Juara: ${winner.teamId}, butuh ${lowestFifaTeam.teamId} (#${lowestFifaTeam.fifaRank})`,
      };
    }

    case 'LOWEST_FIFA_RANK_NOT_LAST': {
      const group = ctx.groupStandings.find(item => item.groupId === objective.groupId);
      if (!group || group.standings.length === 0) return { ...base, passed: false, detail: 'Grup tidak ditemukan' };
      const lowestFifaTeam = [...group.standings].sort((a, b) => b.fifaRank - a.fifaRank)[0];
      const lastRank = group.standings.length;
      const passed = lowestFifaTeam.rank < lastRank;
      return {
        ...base,
        passed,
        detail: `${lowestFifaTeam.teamId} (#${lowestFifaTeam.fifaRank}) di pos #${lowestFifaTeam.rank}`,
      };
    }

    case 'HIGHEST_FIFA_RANK_ELIMINATED': {
      const group = ctx.groupStandings.find(item => item.groupId === objective.groupId);
      if (!group || group.standings.length === 0) return { ...base, passed: false, detail: 'Grup tidak ditemukan' };
      const topSeed = [...group.standings].sort((a, b) => a.fifaRank - b.fifaRank)[0];
      const passed = topSeed.zone !== 'QUALIFIED';
      return {
        ...base,
        passed,
        detail: passed
          ? `${topSeed.teamId} (#${topSeed.fifaRank}) tersingkir (#${topSeed.rank})`
          : `${topSeed.teamId} masih lolos (#${topSeed.rank})`,
      };
    }

    case 'GROUP_EXACT_FIFA_ORDER': {
      const group = ctx.groupStandings.find(item => item.groupId === objective.groupId);
      if (!group) return { ...base, passed: false, detail: 'Grup tidak ditemukan' };
      const expectedOrder = [...group.standings].sort((a, b) => a.fifaRank - b.fifaRank).map(i => i.teamId);
      const actualOrder = group.standings.map(i => i.teamId);
      const passed = expectedOrder.every((id, idx) => actualOrder[idx] === id);
      return { ...base, passed, detail: passed ? 'Urut sesuai FIFA Rank' : 'Belum sesuai FIFA Rank' };
    }

    case 'GROUP_REVERSE_FIFA_ORDER': {
      const group = ctx.groupStandings.find(item => item.groupId === objective.groupId);
      if (!group) return { ...base, passed: false, detail: 'Grup tidak ditemukan' };
      const expectedOrder = [...group.standings].sort((a, b) => b.fifaRank - a.fifaRank).map(i => i.teamId);
      const actualOrder = group.standings.map(i => i.teamId);
      const passed = expectedOrder.every((id, idx) => actualOrder[idx] === id);
      return {
        ...base,
        passed,
        detail: passed ? 'Urutan persis terbalik dari FIFA Rank' : `Target: ${expectedOrder.join(' > ')}`,
      };
    }

    case 'ODD_FIFA_RANK_IN_EVEN_POSITION': {
      const group = ctx.groupStandings.find(item => item.groupId === objective.groupId);
      if (!group) return { ...base, passed: false, detail: 'Grup tidak ditemukan' };
      const matched = group.standings.find(row => row.fifaRank % 2 === 1 && row.rank % 2 === 0);
      return {
        ...base,
        passed: Boolean(matched),
        detail: matched ? `${matched.teamId} (#${matched.fifaRank}) di pos ${matched.rank}` : 'Belum ada rank ganjil di posisi genap',
      };
    }

    case 'EVEN_FIFA_RANK_IN_ODD_POSITION': {
      const group = ctx.groupStandings.find(item => item.groupId === objective.groupId);
      if (!group) return { ...base, passed: false, detail: 'Grup tidak ditemukan' };
      const matched = group.standings.find(row => row.fifaRank % 2 === 0 && row.rank % 2 === 1);
      return {
        ...base,
        passed: Boolean(matched),
        detail: matched ? `${matched.teamId} (#${matched.fifaRank}) di pos ${matched.rank}` : 'Belum ada rank genap di posisi ganjil',
      };
    }

    case 'FIFA_RANK_PARITY_MATCHES_POSITION': {
      const group = ctx.groupStandings.find(item => item.groupId === objective.groupId);
      if (!group) return { ...base, passed: false, detail: 'Grup tidak ditemukan' };
      const minCount = objective.minCount ?? group.standings.length;
      const count = group.standings.filter(row => row.fifaRank % 2 === row.rank % 2).length;
      const passed = count >= minCount;
      return { ...base, passed, detail: `${count} / min ${minCount} tim paritas sama` };
    }

    case 'FIFA_RANK_PARITY_OPPOSITE_POSITION': {
      const group = ctx.groupStandings.find(item => item.groupId === objective.groupId);
      if (!group) return { ...base, passed: false, detail: 'Grup tidak ditemukan' };
      const minCount = objective.minCount ?? group.standings.length;
      const count = group.standings.filter(row => row.fifaRank % 2 !== row.rank % 2).length;
      const passed = count >= minCount;
      return { ...base, passed, detail: `${count} / min ${minCount} tim paritas berlawanan` };
    }

    case 'TOP_TWO_SAME_RANK_PARITY': {
      const group = ctx.groupStandings.find(item => item.groupId === objective.groupId);
      if (!group || group.standings.length < 2) return { ...base, passed: false, detail: 'Grup tidak ditemukan' };
      const first = group.standings[0];
      const second = group.standings[1];
      const passed = first.fifaRank % 2 === second.fifaRank % 2;
      return {
        ...base,
        passed,
        detail: `${first.teamId}(#${first.fifaRank}) & ${second.teamId}(#${second.fifaRank})`,
      };
    }

    case 'TOP_TWO_COMBINED_RANK_MIN': {
      const group = ctx.groupStandings.find(item => item.groupId === objective.groupId);
      const minCombined = objective.minCombinedRank ?? 50;
      if (!group || group.standings.length < 2) return { ...base, passed: false, detail: 'Grup tidak ditemukan' };
      const combined = group.standings[0].fifaRank + group.standings[1].fifaRank;
      const passed = combined >= minCombined;
      return { ...base, passed, detail: `Total rank ${combined} (min ${minCombined})` };
    }

    case 'CONFEDERATION_GROUP_QUALIFIES': {
      const group = ctx.groupStandings.find(item => item.groupId === objective.groupId);
      const targetConf = objective.confederation ?? 'CAF';
      const minCount = objective.minCount ?? 1;
      if (!group) return { ...base, passed: false, detail: 'Grup tidak ditemukan' };
      const qualifiedCount = group.standings.filter(
        row => row.zone === 'QUALIFIED' && ctx.teamsMap[row.teamId]?.confederation === targetConf,
      ).length;
      const passed = qualifiedCount >= minCount;
      return {
        ...base,
        passed,
        detail: passed ? `${qualifiedCount} tim ${targetConf} lolos` : `0 tim ${targetConf} lolos (min ${minCount})`,
      };
    }

    case 'CONFEDERATION_TOP_GROUP': {
      const group = ctx.groupStandings.find(item => item.groupId === objective.groupId);
      const targetConf = objective.confederation ?? 'UEFA';
      if (!group || group.standings.length === 0) return { ...base, passed: false, detail: 'Grup tidak ditemukan' };
      const winner = group.standings[0];
      const winnerConf = ctx.teamsMap[winner.teamId]?.confederation;
      const passed = winnerConf === targetConf;
      return {
        ...base,
        passed,
        detail: passed ? `${winner.teamId} (${targetConf}) juara` : `Juara: ${winner.teamId} (${winnerConf ?? '?'})`,
      };
    }

    case 'CONFEDERATION_MAX_ROUND': {
      const targetConf = objective.confederation ?? 'AFC';
      const maxRound = objective.maxRound ?? 'QF';
      const maxAllowed = roundOrderRank[maxRound];
      const matches = ctx.knockoutState?.matches ?? [];

      const violated = matches.some(match => {
        if (roundOrderRank[match.round] <= maxAllowed) return false;
        const homeConf = match.homeTeamId ? ctx.teamsMap[match.homeTeamId]?.confederation : null;
        const awayConf = match.awayTeamId ? ctx.teamsMap[match.awayTeamId]?.confederation : null;
        return homeConf === targetConf || awayConf === targetConf;
      });

      const finalReady = Boolean(ctx.knockoutState?.championTeamId);
      const passed = !violated && finalReady;
      return {
        ...base,
        passed,
        detail: violated
          ? `Tim ${targetConf} melewati ${maxRound}`
          : finalReady
            ? `${targetConf} maks di ${maxRound}`
            : 'Selesaikan babak gugur',
      };
    }

    case 'CONFEDERATION_MATCHUP_IN_ROUND': {
      const round = objective.round ?? 'R16';
      const confA = objective.confederationA ?? 'UEFA';
      const confB = objective.confederationB ?? 'CAF';
      const matches = (ctx.knockoutState?.matches ?? []).filter(item => item.round === round);

      const matched = matches.find(match => {
        if (!match.homeTeamId || !match.awayTeamId) return false;
        const homeConf = ctx.teamsMap[match.homeTeamId]?.confederation;
        const awayConf = ctx.teamsMap[match.awayTeamId]?.confederation;
        return (
          (homeConf === confA && awayConf === confB) ||
          (homeConf === confB && awayConf === confA)
        );
      });

      return {
        ...base,
        passed: Boolean(matched),
        detail: matched ? `${matched.homeTeamId} vs ${matched.awayTeamId} di ${round}` : `Belum ada ${confA} vs ${confB} di ${round}`,
      };
    }

    case 'KNOCKOUT_FINAL_CONFEDERATION_EXCLUDE': {
      const excluded = objective.excludedConfederation ?? 'UEFA';
      const finalMatch = ctx.knockoutState?.matches.find(item => item.round === 'FINAL');
      if (!finalMatch || !finalMatch.homeTeamId || !finalMatch.awayTeamId) {
        return { ...base, passed: false, detail: 'Finalis belum lengkap' };
      }
      const homeTeam = ctx.teamsMap[finalMatch.homeTeamId];
      const awayTeam = ctx.teamsMap[finalMatch.awayTeamId];
      const passed = homeTeam?.confederation !== excluded && awayTeam?.confederation !== excluded;
      return {
        ...base,
        passed,
        detail: passed ? `${homeTeam?.id} vs ${awayTeam?.id}` : `Masih ada tim ${excluded} di Final`,
      };
    }

    case 'KNOCKOUT_MIN_CONFEDERATION_IN_ROUND': {
      const round = objective.round ?? 'QF';
      const targetConf = objective.confederation ?? 'CAF';
      const minCount = objective.minCount ?? 1;
      const matches = (ctx.knockoutState?.matches ?? []).filter(item => item.round === round);
      const uniqueTeams = new Set<string>();
      for (const match of matches) {
        if (match.homeTeamId && ctx.teamsMap[match.homeTeamId]?.confederation === targetConf) {
          uniqueTeams.add(match.homeTeamId);
        }
        if (match.awayTeamId && ctx.teamsMap[match.awayTeamId]?.confederation === targetConf) {
          uniqueTeams.add(match.awayTeamId);
        }
      }
      const passed = uniqueTeams.size >= minCount;
      return { ...base, passed, detail: `${uniqueTeams.size} / min ${minCount} tim ${targetConf} di ${round}` };
    }

    case 'KNOCKOUT_REMATCH_FROM_GROUP': {
      const round = objective.round ?? 'FINAL';
      const matches = (ctx.knockoutState?.matches ?? []).filter(
        item => item.round === round && item.homeTeamId && item.awayTeamId,
      );
      const matched = matches.find(match => {
        const groupA = findTeamGroupId(match.homeTeamId!, ctx.scenario);
        const groupB = findTeamGroupId(match.awayTeamId!, ctx.scenario);
        return groupA != null && groupA === groupB;
      });
      return {
        ...base,
        passed: Boolean(matched),
        detail: matched ? `Rematch ${matched.homeTeamId} vs ${matched.awayTeamId}` : `Belum ada rematch di ${round}`,
      };
    }

    case 'KNOCKOUT_UNDERDOG_UPSETS_MIN': {
      const round = objective.round ?? 'R16';
      const minCount = objective.minCount ?? 2;
      const matches = (ctx.knockoutState?.matches ?? []).filter(
        item => item.round === round && item.homeTeamId && item.awayTeamId && item.winnerTeamId,
      );
      const upsets = matches.filter(match => {
        const homeRank = ctx.teamsMap[match.homeTeamId!]?.fifaRank ?? 999;
        const awayRank = ctx.teamsMap[match.awayTeamId!]?.fifaRank ?? 999;
        const winnerRank = match.winnerTeamId === match.homeTeamId ? homeRank : awayRank;
        const loserRank = match.winnerTeamId === match.homeTeamId ? awayRank : homeRank;
        return winnerRank > loserRank;
      }).length;
      const passed = upsets >= minCount;
      return { ...base, passed, detail: `${upsets} / min ${minCount} upset di ${round}` };
    }

    case 'KNOCKOUT_RUNNER_UP_CHAMPION': {
      const champId = ctx.knockoutState?.championTeamId;
      if (!champId) return { ...base, passed: false, detail: 'Belum ada juara' };
      const standing = findTeamStanding(champId, ctx.groupStandings);
      const passed = standing?.rank === 2;
      return {
        ...base,
        passed,
        detail: passed ? `${champId} (Runner-up) Juara!` : `${champId} lolos sbg posisi #${standing?.rank ?? '?'}`,
      };
    }

    case 'KNOCKOUT_MIN_UNIQUE_CONFEDERATIONS': {
      const round = objective.round ?? 'SF';
      const minCount = objective.minCount ?? 3;
      const matches = (ctx.knockoutState?.matches ?? []).filter(item => item.round === round);
      const confs = new Set<string>();
      for (const match of matches) {
        const homeConf = match.homeTeamId ? ctx.teamsMap[match.homeTeamId]?.confederation : null;
        const awayConf = match.awayTeamId ? ctx.teamsMap[match.awayTeamId]?.confederation : null;
        if (homeConf) confs.add(homeConf);
        if (awayConf) confs.add(awayConf);
      }
      const passed = confs.size >= minCount;
      return { ...base, passed, detail: `${confs.size} / min ${minCount} konfederasi di ${round}` };
    }

    // ────────────────────────────────────────────────────────
    // INSANE & EXTREME STUBS (Future Update — Non-Football Trivia)
    // ────────────────────────────────────────────────────────
    case 'TRIVIA_FLAG_COLOR_QUALIFIES':
    case 'TRIVIA_POPULATION_ORDER':
    case 'TRIVIA_AREA_LARGEST_WINNER':
    case 'TRIVIA_GDP_LOWEST_QUALIFIES':
    case 'TRIVIA_CURRENCY_STRONGER_WINS':
    case 'TRIVIA_SUBDIVISION_COUNT_QUALIFIES': {
      return {
        ...base,
        passed: false,
        detail: 'Constraint Insane/Extreme disiapkan untuk update berikutnya',
      };
    }

    default:
      return { ...base, passed: false, detail: 'Tipe syarat tidak dikenal' };
  }
}

export function evaluateScenario(
  scenario: Scenario,
  scoresByMatchId: Record<string, MatchScore>,
  groupStandings: GroupStandings[],
  knockoutState: KnockoutState | null,
  realityCost: ScenarioRealityCost,
  teamsMap: Record<string, Team>,
): ScenarioEvaluation {
  const ctx: EvaluationContext = {
    scenario,
    scoresByMatchId,
    groupStandings,
    knockoutState,
    teamsMap,
  };

  const allObjectives: Objective[] = [
    ...scenario.groups.flatMap(group => group.objectives),
    ...(scenario.globalObjectives ?? []),
  ];

  const objectiveResults = allObjectives.map(objective =>
    evaluateSingleObjective(objective, ctx),
  );

  const passedCount = objectiveResults.filter(item => item.passed).length;
  const totalCount = objectiveResults.length;
  const allObjectivesPassed = totalCount > 0 && passedCount === totalCount;
  const withinBudget = !realityCost.isOverBudget;
  const canSimulate = allObjectivesPassed && withinBudget;

  return {
    objectiveResults,
    passedCount,
    totalCount,
    allObjectivesPassed,
    withinBudget,
    canSimulate,
  };
}
