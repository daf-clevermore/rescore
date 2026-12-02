import type {
  GroupStandings,
  MatchScore,
  QualificationZone,
  ScenarioGroup,
  ScenarioMatch,
  TeamStanding,
} from '../types';

// ============================================================
// Standings Calculator — FIFA Tie-Breaker Rules
// Urutan: Points > GD > GF > H2H (Pts > GD > GF) > FIFA Ranking
// ============================================================

interface HeadToHeadStats {
  points: number;
  goalDifference: number;
  goalsFor: number;
}

function getScoreForMatch(
  match: ScenarioMatch,
  scoresByMatchId: Record<string, MatchScore>,
): MatchScore {
  const override = scoresByMatchId[match.id];
  if (override) return override;
  return { homeScore: match.homeScore, awayScore: match.awayScore };
}

function computeHeadToHeadMap(
  tiedTeamIds: string[],
  matches: ScenarioMatch[],
  scoresByMatchId: Record<string, MatchScore>,
): Record<string, HeadToHeadStats> {
  const tiedSet = new Set(tiedTeamIds);
  const statsMap: Record<string, HeadToHeadStats> = {};

  for (const teamId of tiedTeamIds) {
    statsMap[teamId] = { points: 0, goalDifference: 0, goalsFor: 0 };
  }

  for (const match of matches) {
    if (!tiedSet.has(match.home) || !tiedSet.has(match.away)) continue;
    const { homeScore, awayScore } = getScoreForMatch(match, scoresByMatchId);

    statsMap[match.home].goalsFor += homeScore;
    statsMap[match.away].goalsFor += awayScore;
    statsMap[match.home].goalDifference += homeScore - awayScore;
    statsMap[match.away].goalDifference += awayScore - homeScore;

    if (homeScore > awayScore) {
      statsMap[match.home].points += 3;
    } else if (awayScore > homeScore) {
      statsMap[match.away].points += 3;
    } else {
      statsMap[match.home].points += 1;
      statsMap[match.away].points += 1;
    }
  }

  return statsMap;
}

function resolveTiedCluster(
  cluster: TeamStanding[],
  matches: ScenarioMatch[],
  scoresByMatchId: Record<string, MatchScore>,
): TeamStanding[] {
  if (cluster.length <= 1) return cluster;

  const h2hMap = computeHeadToHeadMap(
    cluster.map(item => item.teamId),
    matches,
    scoresByMatchId,
  );

  // Kelompokkan ulang berdasarkan skor H2H
  const grouped = new Map<string, TeamStanding[]>();
  const sortedKeys = [...cluster].sort((a, b) => {
    const statA = h2hMap[a.teamId];
    const statB = h2hMap[b.teamId];
    if (statB.points !== statA.points) return statB.points - statA.points;
    if (statB.goalDifference !== statA.goalDifference) {
      return statB.goalDifference - statA.goalDifference;
    }
    if (statB.goalsFor !== statA.goalsFor) return statB.goalsFor - statA.goalsFor;
    return a.fifaRank - b.fifaRank;
  });

  for (const team of sortedKeys) {
    const stat = h2hMap[team.teamId];
    const key = `${stat.points}|${stat.goalDifference}|${stat.goalsFor}`;
    const existing = grouped.get(key) ?? [];
    existing.push(team);
    grouped.set(key, existing);
  }

  const resolved: TeamStanding[] = [];
  for (const subCluster of grouped.values()) {
    if (subCluster.length > 1 && subCluster.length < cluster.length) {
      // Sub-kelompok mengecil (misal 3 tim -> 2 tim masih imbang), evaluasi H2H lagi
      resolved.push(...resolveTiedCluster(subCluster, matches, scoresByMatchId));
    } else {
      // Fallback terakhir: FIFA Ranking (angka lebih kecil = lebih kuat)
      const byFifaRank = [...subCluster].sort((a, b) => a.fifaRank - b.fifaRank);
      resolved.push(...byFifaRank);
    }
  }

  return resolved;
}

function getZoneForRank(rank: number, qualifyCount: number, playoffCount: number): QualificationZone {
  if (rank <= qualifyCount) return 'QUALIFIED';
  if (rank <= qualifyCount + playoffCount) return 'PLAYOFF';
  return 'ELIMINATED';
}

export function calculateGroupStandings(
  group: ScenarioGroup,
  scoresByMatchId: Record<string, MatchScore>,
): GroupStandings {
  const qualifyCount = group.qualifyCount ?? 2;
  const playoffCount = group.playoffCount ?? 0;

  const recordsMap: Record<string, TeamStanding> = {};
  for (const team of group.teams) {
    recordsMap[team.id] = {
      teamId: team.id,
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0,
      goalsFor: 0,
      goalsAgainst: 0,
      goalDifference: 0,
      points: 0,
      rank: 0,
      fifaRank: team.fifaRank,
      zone: 'ELIMINATED',
    };
  }

  let totalGoals = 0;

  for (const match of group.matches) {
    const homeRecord = recordsMap[match.home];
    const awayRecord = recordsMap[match.away];
    if (!homeRecord || !awayRecord) continue;

    const { homeScore, awayScore } = getScoreForMatch(match, scoresByMatchId);
    totalGoals += homeScore + awayScore;

    homeRecord.played += 1;
    awayRecord.played += 1;
    homeRecord.goalsFor += homeScore;
    homeRecord.goalsAgainst += awayScore;
    awayRecord.goalsFor += awayScore;
    awayRecord.goalsAgainst += homeScore;

    if (homeScore > awayScore) {
      homeRecord.won += 1;
      homeRecord.points += 3;
      awayRecord.lost += 1;
    } else if (awayScore > homeScore) {
      awayRecord.won += 1;
      awayRecord.points += 3;
      homeRecord.lost += 1;
    } else {
      homeRecord.drawn += 1;
      homeRecord.points += 1;
      awayRecord.drawn += 1;
      awayRecord.points += 1;
    }
  }

  const allRecords = Object.values(recordsMap).map(record => ({
    ...record,
    goalDifference: record.goalsFor - record.goalsAgainst,
  }));

  // Tahap 1: Urutkan berdasarkan Points > GD > GF
  const primarySorted = [...allRecords].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.goalDifference !== a.goalDifference) return b.goalDifference - a.goalDifference;
    if (b.goalsFor !== a.goalsFor) return b.goalsFor - a.goalsFor;
    return a.fifaRank - b.fifaRank;
  });

  // Tahap 2: Pisahkan kluster yang poin, GD, dan GF-nya sama untuk tie-breaker H2H & FIFA Rank
  const finalOrdered: TeamStanding[] = [];
  let cursor = 0;

  while (cursor < primarySorted.length) {
    const base = primarySorted[cursor];
    const cluster: TeamStanding[] = [base];
    cursor += 1;

    while (
      cursor < primarySorted.length &&
      primarySorted[cursor].points === base.points &&
      primarySorted[cursor].goalDifference === base.goalDifference &&
      primarySorted[cursor].goalsFor === base.goalsFor
    ) {
      cluster.push(primarySorted[cursor]);
      cursor += 1;
    }

    if (cluster.length > 1) {
      finalOrdered.push(...resolveTiedCluster(cluster, group.matches, scoresByMatchId));
    } else {
      finalOrdered.push(base);
    }
  }

  const standings: TeamStanding[] = finalOrdered.map((item, index) => {
    const rank = index + 1;
    return {
      ...item,
      rank,
      zone: getZoneForRank(rank, qualifyCount, playoffCount),
    };
  });

  return {
    groupId: group.groupId,
    standings,
    totalGoals,
  };
}

export function calculateAllGroupStandings(
  groups: ScenarioGroup[],
  scoresByMatchId: Record<string, MatchScore>,
): GroupStandings[] {
  return groups.map(group => calculateGroupStandings(group, scoresByMatchId));
}
