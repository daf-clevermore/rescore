import type {
  GroupStandings,
  KnockoutMatchTemplate,
  KnockoutSlotRef,
  KnockoutState,
  MatchScore,
  ResolvedKnockoutMatch,
} from '../types';

// ============================================================
// Knockout Engine — Resolusi Bagan Gugur + Adu Penalti
// ============================================================

function resolveSlot(
  slot: KnockoutSlotRef,
  groupStandings: GroupStandings[],
  winnersByMatchId: Record<string, string | null>,
): string | null {
  if (slot.source === 'GROUP') {
    const group = groupStandings.find(item => item.groupId === slot.groupId);
    if (!group) return null;
    const standing = group.standings.find(item => item.rank === slot.rank);
    return standing?.teamId ?? null;
  }

  return winnersByMatchId[slot.matchId] ?? null;
}

export function resolveKnockoutBracket(
  template: KnockoutMatchTemplate[] | undefined,
  groupStandings: GroupStandings[],
  scoresByMatchId: Record<string, MatchScore>,
): KnockoutState | null {
  if (!template || template.length === 0) return null;

  const winnersByMatchId: Record<string, string | null> = {};
  const resolvedMatches: ResolvedKnockoutMatch[] = [];

  for (const matchDef of template) {
    const homeTeamId = resolveSlot(matchDef.slotA, groupStandings, winnersByMatchId);
    const awayTeamId = resolveSlot(matchDef.slotB, groupStandings, winnersByMatchId);

    const score = scoresByMatchId[matchDef.id] ?? {
      homeScore: 0,
      awayScore: 0,
      penaltyWinnerId: null,
    };

    let winnerTeamId: string | null = null;
    let needsPenalty = false;
    let validPenaltyWinnerId: string | null = null;

    if (homeTeamId && awayTeamId) {
      if (score.homeScore > score.awayScore) {
        winnerTeamId = homeTeamId;
      } else if (score.awayScore > score.homeScore) {
        winnerTeamId = awayTeamId;
      } else {
        needsPenalty = true;
        if (
          score.penaltyWinnerId === homeTeamId ||
          score.penaltyWinnerId === awayTeamId
        ) {
          validPenaltyWinnerId = score.penaltyWinnerId;
          winnerTeamId = score.penaltyWinnerId;
        }
      }
    }

    winnersByMatchId[matchDef.id] = winnerTeamId;

    resolvedMatches.push({
      id: matchDef.id,
      round: matchDef.round,
      label: matchDef.label,
      homeTeamId,
      awayTeamId,
      homeLabel: matchDef.slotA.label,
      awayLabel: matchDef.slotB.label,
      homeScore: score.homeScore,
      awayScore: score.awayScore,
      penaltyWinnerId: validPenaltyWinnerId,
      winnerTeamId,
      needsPenalty,
    });
  }

  const finalMatch = resolvedMatches.find(item => item.round === 'FINAL');

  return {
    matches: resolvedMatches,
    championTeamId: finalMatch?.winnerTeamId ?? null,
  };
}
