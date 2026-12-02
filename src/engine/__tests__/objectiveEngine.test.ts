import { describe, expect, it } from 'vitest';
import { createWc2022Group } from '../../data/wc2022Data';
import { buildTeamsMap } from '../../data/scenarios';
import { calculateAllGroupStandings } from '../standingsCalculator';
import { calculateScenarioCost } from '../realityCostCalculator';
import { evaluateScenario } from '../objectiveEngine';
import type { MatchScore, Scenario } from '../../types';

describe('objectiveEngine — variasi Basic, Intermediate, & Advanced', () => {
  it('mengevaluasi TEAMS_EQUAL_GOALS_AGAINST, TEAM_EXACT_POINTS, TEAM_MAX_GOALS_FOR, dan MATCH_GOAL_DIFFERENCE', () => {
    const scenario: Scenario = {
      id: 'test-eval',
      difficulty: 'ROOKIE',
      title: 'Test',
      description: 'Test',
      maxRealityBudget: 200,
      starThresholds: { threeStars: 50, twoStars: 100, oneStar: 200 },
      groups: [
        createWc2022Group('D', 'td', [
          {
            id: 't1',
            tier: 'BASIC',
            type: 'TEAMS_EQUAL_GOALS_AGAINST',
            groupId: 'D',
            teamA: 'FRA',
            teamB: 'DEN',
            targetGoals: 3,
            label: 'FRA & DEN kebobolan 3',
          },
          {
            id: 't2',
            tier: 'BASIC',
            type: 'TEAM_EXACT_POINTS',
            groupId: 'D',
            teamId: 'TUN',
            targetPoints: 4,
            label: 'TUN tepat 4 poin',
          },
          {
            id: 't3',
            tier: 'BASIC',
            type: 'TEAM_MAX_GOALS_FOR',
            groupId: 'D',
            teamId: 'AUS',
            maxGoals: 3,
            label: 'AUS maks 3 gol',
          },
          {
            id: 't4',
            tier: 'INTERMEDIATE',
            type: 'MATCH_GOAL_DIFFERENCE',
            groupId: 'D',
            teamA: 'FRA',
            teamB: 'AUS',
            targetGoalDiff: 3,
            label: 'Selisih FRA vs AUS = 3',
          },
        ]),
      ],
    };

    const teamsMap = buildTeamsMap(scenario);
    const scores: Record<string, MatchScore> = {
      td1: { homeScore: 4, awayScore: 1 },
      td2: { homeScore: 2, awayScore: 1 },
      td3: { homeScore: 1, awayScore: 1 },
      td4: { homeScore: 1, awayScore: 1 },
      td5: { homeScore: 0, awayScore: 1 },
      td6: { homeScore: 0, awayScore: 1 },
    };

    const standings = calculateAllGroupStandings(scenario.groups, scores);
    const cost = calculateScenarioCost(scenario, scores, null, teamsMap);
    const evaluation = evaluateScenario(scenario, scores, standings, null, cost, teamsMap);

    expect(evaluation.allObjectivesPassed).toBe(true);
  });

  it('mengevaluasi LOWEST_FIFA_RANK_GROUP_WINNER dan GROUP_EXACT_FIFA_ORDER', () => {
    const scenario: Scenario = {
      id: 'test-adv',
      difficulty: 'PRO',
      title: 'Test Adv',
      description: 'Test',
      maxRealityBudget: 200,
      starThresholds: { threeStars: 50, twoStars: 100, oneStar: 200 },
      groups: [
        createWc2022Group('A', 'ta', [
          {
            id: 'a1',
            tier: 'ADVANCED',
            type: 'GROUP_EXACT_FIFA_ORDER',
            groupId: 'A',
            label: 'Grup A urutan persis FIFA Rank',
          },
        ]),
        createWc2022Group('H', 'th', [
          {
            id: 'h1',
            tier: 'ADVANCED',
            type: 'LOWEST_FIFA_RANK_GROUP_WINNER',
            groupId: 'H',
            label: 'Rank FIFA terendah juara Grup H',
          },
        ]),
      ],
    };

    const teamsMap = buildTeamsMap(scenario);
    const scores: Record<string, MatchScore> = {};
    for (const group of scenario.groups) {
      for (const match of group.matches) {
        scores[match.id] = { homeScore: match.homeScore, awayScore: match.awayScore };
      }
    }
    // Grup A real WC 2022 sudah NED (#8) > SEN (#18) > ECU (#44) > QAT (#50)!
    // Grup H: ubah POR 2-2 GHA & URU 0-0 GHA -> GHA (#61) jadi juara Grup H!
    scores.th1 = { homeScore: 2, awayScore: 2 };
    scores.th6 = { homeScore: 0, awayScore: 0 };

    const standings = calculateAllGroupStandings(scenario.groups, scores);
    const cost = calculateScenarioCost(scenario, scores, null, teamsMap);
    const evaluation = evaluateScenario(scenario, scores, standings, null, cost, teamsMap);

    expect(evaluation.allObjectivesPassed).toBe(true);
  });

  it('mengevaluasi constraint baru: paritas FIFA Rank, GROUP_NO_ZERO_POINTS, dan TEAM_EXACT_GOAL_DIFF', () => {
    const scenario: Scenario = {
      id: 'test-new-constraints',
      difficulty: 'BEGINNER',
      title: 'Test New',
      description: 'Test',
      maxRealityBudget: 200,
      starThresholds: { threeStars: 50, twoStars: 100, oneStar: 200 },
      groups: [
        createWc2022Group('D', 'tn', [
          {
            id: 'n1',
            tier: 'BASIC',
            type: 'GROUP_NO_ZERO_POINTS',
            groupId: 'D',
            label: 'Tidak ada tim 0 poin',
          },
          {
            id: 'n2',
            tier: 'ADVANCED',
            type: 'EVEN_FIFA_RANK_IN_ODD_POSITION',
            groupId: 'D',
            label: 'Rank FIFA genap di posisi ganjil',
          },
          {
            id: 'n3',
            tier: 'ADVANCED',
            type: 'TOP_TWO_SAME_RANK_PARITY',
            groupId: 'D',
            label: 'Pos 1 & 2 paritas rank sama',
          },
        ]),
      ],
    };

    // Grup D real WC 2022: FRA (#4 genap, #1 ganjil), AUS (#38 genap, #2), TUN (#30 genap, #3), DEN (#10 genap, #4)
    // Semua tim >= 1 poin (FRA 6, AUS 6, TUN 4, DEN 1) & FRA+AUS sama-sama genap!
    const teamsMap = buildTeamsMap(scenario);
    const scores: Record<string, MatchScore> = {};
    for (const match of scenario.groups[0].matches) {
      scores[match.id] = { homeScore: match.homeScore, awayScore: match.awayScore };
    }

    const standings = calculateAllGroupStandings(scenario.groups, scores);
    const cost = calculateScenarioCost(scenario, scores, null, teamsMap);
    const evaluation = evaluateScenario(scenario, scores, standings, null, cost, teamsMap);

    expect(evaluation.allObjectivesPassed).toBe(true);
  });
});
