import type { KnockoutRound, Objective, Team } from '../types';
import type { Language } from './translations';

const roundNamesEn: Record<KnockoutRound, string> = {
  R16: 'Round of 16',
  QF: 'Quarter-Finals',
  SF: 'Semi-Finals',
  FINAL: 'Final',
};

function teamCode(id: string | undefined, teamsMap: Record<string, Team>): string {
  if (!id) return '?';
  return teamsMap[id]?.id ?? id;
}

function ordinalEn(n: number | undefined): string {
  if (!n) return '?';
  if (n === 1) return '1st';
  if (n === 2) return '2nd';
  if (n === 3) return '3rd';
  return `${n}th`;
}

/**
 * Menghasilkan label objektif sesuai bahasa aktif.
 * Untuk 'id' memakai label kurasi asli; untuk 'en' menghasilkan label Inggris yang presisi dari parameter Objective.
 */
export function formatObjectiveLabel(
  objective: Objective | undefined,
  fallbackLabel: string,
  teamsMap: Record<string, Team>,
  lang: Language,
): string {
  if (lang === 'id' || !objective) return fallbackLabel;

  const t = teamCode(objective.teamId, teamsMap);
  const opp = teamCode(objective.opponentId, teamsMap);
  const a = teamCode(objective.teamA, teamsMap);
  const b = teamCode(objective.teamB, teamsMap);
  const h = teamCode(objective.homeId, teamsMap);
  const aw = teamCode(objective.awayId, teamsMap);

  switch (objective.type) {
    case 'TEAM_RANK_AT_LEAST':
      return `${t} finishes Top ${objective.targetRank ?? 2}`;
    case 'TEAM_EXACT_RANK':
      return `${t} finishes exact ${ordinalEn(objective.targetRank)}`;
    case 'TEAM_EXACT_POINTS':
      return `${t} has exact ${objective.targetPoints ?? 0} pts`;
    case 'TEAM_MIN_POINTS':
      return `${t} earns ≥ ${objective.targetPoints ?? 0} pts`;
    case 'TEAM_MAX_GOALS_FOR':
      return `${t} scores ≤ ${objective.maxGoals ?? 0} goals`;
    case 'TEAM_MIN_GOALS_FOR':
      return `${t} scores ≥ ${objective.minGoals ?? 0} goals`;
    case 'TEAM_MAX_GOALS_AGAINST':
      return `${t} concedes ≤ ${objective.maxGoals ?? 0} goals`;
    case 'TEAM_CLEAN_SHEET_ALL':
      return `${t} keeps all clean sheets`;
    case 'TEAMS_EQUAL_GOALS_AGAINST':
      return `${a} & ${b} concede equal goals${
        objective.targetGoals !== undefined ? ` (${objective.targetGoals})` : ''
      }`;
    case 'TEAM_MIN_WINS':
      return `${t} wins ≥ ${objective.minWins ?? 1} match${(objective.minWins ?? 1) > 1 ? 'es' : ''}`;
    case 'TEAM_MIN_DRAWS':
      return `${t} draws ≥ ${objective.minDraws ?? 1} match${(objective.minDraws ?? 1) > 1 ? 'es' : ''}`;
    case 'TEAM_UNBEATEN':
      return `${t} stays unbeaten`;
    case 'TEAM_EXACT_GOAL_DIFF': {
      const gd = objective.targetGoalDiff ?? 0;
      return `${t} exact GD ${gd > 0 ? `+${gd}` : gd}`;
    }
    case 'GROUP_MAX_GOALS':
      return `Group total ≤ ${objective.maxGoals ?? 0} goals`;
    case 'GROUP_MIN_GOALS':
      return `Group total ≥ ${objective.minGoals ?? 0} goals`;
    case 'GROUP_MAX_DRAWS':
      return `Group has ≤ ${objective.maxDraws ?? 0} draws`;
    case 'GROUP_MIN_DRAWS':
      return `Group has ≥ ${objective.minDraws ?? 1} draws`;
    case 'GROUP_NO_ZERO_POINTS':
      return 'No team ends on 0 pts';
    case 'GROUP_ALL_TIED_POINTS':
      return 'All teams finish tied on points';
    case 'KNOCKOUT_TEAM_REACHES':
      return `${t} reaches ${roundNamesEn[objective.round ?? 'QF']}`;
    case 'KNOCKOUT_TEAM_ELIMINATED_IN':
      return `${t} eliminated in ${roundNamesEn[objective.round ?? 'QF']}`;
    case 'KNOCKOUT_CHAMPION':
      return `${t} wins the tournament`;

    // INTERMEDIATE
    case 'MATCH_RESULT_VS_TEAM': {
      const verb =
        objective.expectedResult === 'WIN'
          ? 'beats'
          : objective.expectedResult === 'DRAW'
            ? 'draws with'
            : 'loses to';
      return `${t} ${verb} ${opp}`;
    }
    case 'MATCH_GOAL_DIFFERENCE':
      return `${a} vs ${b} goal margin = ${objective.targetGoalDiff ?? 1}`;
    case 'MATCH_EXACT_SCORE':
      return `${h} vs ${aw} exact score ${objective.homeScore ?? 0}-${objective.awayScore ?? 0}`;
    case 'BOTH_TEAMS_SCORE_IN_MATCH':
      return `${a} vs ${b} both teams score`;
    case 'MATCH_MIN_TOTAL_GOALS':
      return `${a} vs ${b} has ≥ ${objective.minGoals ?? 3} goals`;
    case 'TEAM_POINTS_DIFF_VS_TEAM': {
      const diff = objective.targetPointsDiff ?? 0;
      return diff >= 0
        ? `${t} has +${diff} pts over ${opp}`
        : `${t} has ${diff} pts vs ${opp}`;
    }
    case 'TEAM_UNBEATEN_VS_HIGHER_RANK':
      return `${t} unbeaten vs higher FIFA ranks`;
    case 'TEAM_BEAT_GROUP_WINNER':
      return `${t} beats the group winner`;
    case 'GROUP_TOP_TWO_TIED_POINTS':
      return 'Top 2 finish tied on points';
    case 'NO_GOALLESS_DRAW':
      return 'No 0-0 draws in group';
    case 'KNOCKOUT_MATCHUP':
      return `${a} vs ${b} in ${roundNamesEn[objective.round ?? 'FINAL']}`;
    case 'KNOCKOUT_MATCH_MIN_GOAL_DIFF':
      return `${roundNamesEn[objective.round ?? 'FINAL']} margin ≥ ${objective.minGoalDiff ?? 1}`;
    case 'KNOCKOUT_PENALTY_REQUIRED':
      return `≥ ${objective.minCount ?? 1} penalty shootout${(objective.minCount ?? 1) > 1 ? 's' : ''}`;
    case 'KNOCKOUT_NO_PENALTIES_IN_ROUND':
      return `No penalties in ${roundNamesEn[objective.round ?? 'QF']}`;
    case 'KNOCKOUT_CLEAN_SHEET_WINNER':
      return `${roundNamesEn[objective.round ?? 'FINAL']} winner keeps clean sheet`;
    case 'KNOCKOUT_ROUND_MIN_GOALS':
      return `${roundNamesEn[objective.round ?? 'SF']} has ≥ ${objective.minGoals ?? 4} goals`;

    // ADVANCED
    case 'LOWEST_FIFA_RANK_GROUP_WINNER':
      return 'Lowest FIFA-ranked team wins group';
    case 'LOWEST_FIFA_RANK_NOT_LAST':
      return 'Lowest FIFA-ranked team avoids last';
    case 'HIGHEST_FIFA_RANK_ELIMINATED':
      return 'Highest FIFA-ranked team eliminated';
    case 'GROUP_EXACT_FIFA_ORDER':
      return 'Standings match FIFA rank order';
    case 'GROUP_REVERSE_FIFA_ORDER':
      return 'Standings reverse FIFA rank order';
    case 'ODD_FIFA_RANK_IN_EVEN_POSITION':
      return `≥ ${objective.minCount ?? 1} odd FIFA rank in even position`;
    case 'EVEN_FIFA_RANK_IN_ODD_POSITION':
      return `≥ ${objective.minCount ?? 1} even FIFA rank in odd position`;
    case 'FIFA_RANK_PARITY_MATCHES_POSITION':
      return 'All teams match FIFA rank & position parity';
    case 'FIFA_RANK_PARITY_OPPOSITE_POSITION':
      return 'All teams have opposite rank & position parity';
    case 'TOP_TWO_SAME_RANK_PARITY':
      return 'Top 2 share same FIFA rank parity';
    case 'TOP_TWO_COMBINED_RANK_MIN':
      return `Top 2 combined FIFA rank ≥ ${objective.minCombinedRank ?? 50}`;
    case 'CONFEDERATION_GROUP_QUALIFIES':
      return `${objective.confederation ?? '?'} team qualifies`;
    case 'CONFEDERATION_TOP_GROUP':
      return `${objective.confederation ?? '?'} team tops group`;
    case 'CONFEDERATION_MAX_ROUND':
      return `${objective.confederation ?? '?'} stops by ${roundNamesEn[objective.maxRound ?? 'QF']}`;
    case 'CONFEDERATION_MATCHUP_IN_ROUND':
      return `${objective.confederationA ?? '?'} vs ${objective.confederationB ?? '?'} in ${roundNamesEn[objective.round ?? 'R16']}`;
    case 'KNOCKOUT_FINAL_CONFEDERATION_EXCLUDE':
      return `No ${objective.excludedConfederation ?? 'UEFA'} team in Final`;
    case 'KNOCKOUT_MIN_CONFEDERATION_IN_ROUND':
      return `≥ ${objective.minCount ?? 1} ${objective.confederation ?? '?'} in ${roundNamesEn[objective.round ?? 'QF']}`;
    case 'KNOCKOUT_REMATCH_FROM_GROUP':
      return 'Knockout features a group-stage rematch';
    case 'KNOCKOUT_UNDERDOG_UPSETS_MIN':
      return `≥ ${objective.minCount ?? 1} underdog knockout upsets`;
    case 'KNOCKOUT_RUNNER_UP_CHAMPION':
      return 'A group runner-up wins the title';
    case 'KNOCKOUT_MIN_UNIQUE_CONFEDERATIONS':
      return `≥ ${objective.minCount ?? 3} confederations in ${roundNamesEn[objective.round ?? 'SF']}`;

    default:
      return fallbackLabel;
  }
}

/**
 * Menerjemahkan detail pendek hasil evaluasi objektif untuk tampilan EN.
 */
export function translateObjectiveDetail(detail: string, lang: Language): string {
  if (lang === 'id') return detail;

  return detail
    .replace(/\bPosisi\b/g, 'Pos')
    .replace(/\bpoin\b/g, 'pts')
    .replace(/\bPoin\b/g, 'Pts')
    .replace(/\bgol\b/g, 'goals')
    .replace(/\bGol\b/g, 'Goals')
    .replace(/\bmenang\b/g, 'wins')
    .replace(/\bseri\b/g, 'draws')
    .replace(/\bkalah\b/g, 'losses')
    .replace(/\bkebobolan\b/g, 'conceded')
    .replace(/\bselisih\b/g, 'diff')
    .replace(/\bSelisih\b/g, 'Diff')
    .replace(/\bBelum terbentuk\b/g, 'Not set yet')
    .replace(/\bBelum ada juara\b/g, 'No champion yet')
    .replace(/\bBelum terjadi\b/g, 'Not happened')
    .replace(/\bTerpenuhi\b/g, 'Met')
    .replace(/\bBelum terpenuhi\b/g, 'Not met')
    .replace(/\bTercapai\b/g, 'Done')
    .replace(/\bJuara:\b/g, 'Winner:')
    .replace(/\bTersingkir di\b/g, 'Out in')
    .replace(/\bpenalti\b/g, 'penalties')
    .replace(/\blaga\b/g, 'matches');
}
