import { describe, expect, it } from 'vitest';
import {
  buildTeamsMap,
  scenarios,
  scenariosMap,
  tutorialScenario,
} from '../../data/scenarios';
import {
  countTierRecipe,
  difficultyConfigMap,
  difficultyOrder,
} from '../../config/difficultyConfig';
import { calculateStarRewardCoins } from '../../config/economyConfig';
import { useGameStore } from '../../store/gameStore';
import { calculateAllGroupStandings } from '../standingsCalculator';
import { resolveKnockoutBracket } from '../knockoutEngine';
import { calculateScenarioCost } from '../realityCostCalculator';
import { evaluateScenario } from '../objectiveEngine';
import { resolveScenarioScores } from '../scenarioResolver';
import type { MatchScore } from '../../types';

describe('integrasi 6 tingkat kesulitan, konsistensi pool constraint, & Auto-Resolver', () => {
  it('seluruh 6 tingkat kesulitan memiliki jumlah skenario sesuai target (total 16 skenario)', () => {
    expect(scenarios).toHaveLength(16);
    const expectedCounts: Record<string, number> = {
      BEGINNER: 4,
      ROOKIE: 4,
      SKILLED: 3,
      PRO: 2,
      EXPERT: 2,
      REALITY_CHANGER: 1,
    };
    for (const difficulty of difficultyOrder) {
      const count = scenarios.filter(item => item.difficulty === difficulty).length;
      expect(count, `Kesulitan ${difficulty}`).toBe(expectedCounts[difficulty]);
    }
  });

  it('seluruh skenario dimulai dari skor asli real-life yang belum otomatis terselesaikan', () => {
    for (const scenario of scenarios) {
      const teamsMap = buildTeamsMap(scenario);
      const initialScores: Record<string, MatchScore> = {};
      for (const group of scenario.groups) {
        for (const match of group.matches) {
          initialScores[match.id] = {
            homeScore: match.homeScore,
            awayScore: match.awayScore,
          };
        }
      }

      const standings = calculateAllGroupStandings(scenario.groups, initialScores);
      const knockout = resolveKnockoutBracket(scenario.knockoutTemplate, standings, initialScores);
      const cost = calculateScenarioCost(scenario, initialScores, knockout, teamsMap);
      const evaluation = evaluateScenario(scenario, initialScores, standings, knockout, cost, teamsMap);

      expect(evaluation.allObjectivesPassed, `Skenario ${scenario.id} tidak boleh langsung lolos di awal`).toBe(false);
      if (!scenario.knockoutTemplate) {
        expect(cost.totalCost, `Skenario ${scenario.id} harus mulai di 0 Cost`).toBe(0);
      }
    }
  });

  it('setiap grup playable dalam satu skenario memiliki tingkatan constraint (B/I/A) yang konsisten dan sesuai pool kesulitannya', () => {
    for (const scenario of scenarios) {
      const diffConfig = difficultyConfigMap[scenario.difficulty];
      const playableGroups = scenario.groups.filter(group => !group.isLocked);
      const lockedGroups = scenario.groups.filter(group => group.isLocked);

      // Pastikan grup locked hanya ada di mode yang mengizinkan (Pro)
      if (!diffConfig.allowLockedGroups) {
        expect(lockedGroups.length, `${scenario.id} tidak boleh punya grup locked`).toBe(0);
      }

      // Semua grup playable harus memiliki resep (B, I, A) yang sama persis
      const firstRecipe = countTierRecipe(playableGroups[0].objectives);
      for (const group of playableGroups) {
        const recipe = countTierRecipe(group.objectives);
        expect(recipe, `${scenario.id} Grup ${group.groupId} tidak konsisten dengan Grup ${playableGroups[0].groupId}`).toEqual(firstRecipe);
      }

      // Resep grup harus masuk dalam groupPools milik tingkat kesulitannya
      const matchesGroupPool = diffConfig.groupPools.some(
        pool =>
          pool.playableGroups === playableGroups.length &&
          pool.basic === firstRecipe.basic &&
          pool.intermediate === firstRecipe.intermediate &&
          pool.advanced === firstRecipe.advanced,
      );
      expect(
        matchesGroupPool,
        `${scenario.id} (${playableGroups.length}G + ${firstRecipe.basic}B+${firstRecipe.intermediate}I+${firstRecipe.advanced}A) tidak ada di pool ${scenario.difficulty}`,
      ).toBe(true);

      // Jika punya Knockout, resep KO harus masuk knockoutPools
      if (diffConfig.hasKnockout) {
        const koRecipe = countTierRecipe(scenario.globalObjectives ?? []);
        const matchesKoPool = diffConfig.knockoutPools.some(
          pool =>
            pool.basic === koRecipe.basic &&
            pool.intermediate === koRecipe.intermediate &&
            pool.advanced === koRecipe.advanced,
        );
        expect(
          matchesKoPool,
          `${scenario.id} KO (${koRecipe.basic}B+${koRecipe.intermediate}I+${koRecipe.advanced}A) tidak ada di pool KO ${scenario.difficulty}`,
        ).toBe(true);
      }
    }
  });

  it('skenario Keajaiban Grup C (Beginner) memiliki 6 tim (30 laga) dengan klasemen asli resmi', () => {
    const scenario = scenariosMap['beginner-01-garuda-group-c'];
    expect(scenario.groups[0].teams).toHaveLength(6);
    expect(scenario.groups[0].matches).toHaveLength(30);

    const initialScores: Record<string, MatchScore> = {};
    for (const match of scenario.groups[0].matches) {
      initialScores[match.id] = { homeScore: match.homeScore, awayScore: match.awayScore };
    }

    const standings = calculateAllGroupStandings(scenario.groups, initialScores)[0].standings;
    expect(standings.map(row => [row.teamId, row.points])).toEqual([
      ['JPN', 23],
      ['AUS', 19],
      ['KSA', 13],
      ['IDN', 12],
      ['CHN', 9],
      ['BHR', 6],
    ]);
  });

  it('Auto-Resolver menyelesaikan seluruh 16 skenario (termasuk 54 syarat Reality-Changer) dengan valid dan meraih 3 bintang', () => {
    for (const scenario of scenarios) {
      const teamsMap = buildTeamsMap(scenario);
      const resolvedScores = resolveScenarioScores(scenario);
      expect(resolvedScores, `Resolver tidak ditemukan untuk ${scenario.id}`).not.toBeNull();

      const scores = resolvedScores!;
      const standings = calculateAllGroupStandings(scenario.groups, scores);
      const knockout = resolveKnockoutBracket(scenario.knockoutTemplate, standings, scores);
      const cost = calculateScenarioCost(scenario, scores, knockout, teamsMap);
      const evaluation = evaluateScenario(scenario, scores, standings, knockout, cost, teamsMap);

      const failedObjectives = evaluation.objectiveResults
        .filter(item => !item.passed)
        .map(item => `${item.objectiveId}: ${item.label} (${item.detail})`);

      expect(failedObjectives, `Objective gagal untuk ${scenario.id}`).toEqual([]);
      expect(evaluation.withinBudget, `Over budget untuk ${scenario.id}: ${cost.totalCost}/${cost.maxBudget}`).toBe(true);
      expect(evaluation.canSimulate, `Tidak bisa simulasi untuk ${scenario.id}`).toBe(true);
      expect(cost.projectedStars, `Harus meraih 3 bintang untuk ${scenario.id} (cost ${cost.totalCost} vs 3★ ${scenario.starThresholds.threeStars})`).toBe(3);
    }
  });

  it('Tutorial Level terselesaikan dengan 3 bintang lewat 1 perubahan skor (JPN 1-1 ESP)', () => {
    const teamsMap = buildTeamsMap(tutorialScenario);
    const resolved = resolveScenarioScores(tutorialScenario);
    expect(resolved).not.toBeNull();

    const standings = calculateAllGroupStandings(tutorialScenario.groups, resolved!);
    const cost = calculateScenarioCost(tutorialScenario, resolved!, null, teamsMap);
    const evaluation = evaluateScenario(
      tutorialScenario,
      resolved!,
      standings,
      null,
      cost,
      teamsMap,
    );

    expect(evaluation.canSimulate).toBe(true);
    expect(cost.projectedStars).toBe(3);
  });

  it('sistem hadiah koin progres dan tombol Surrender bekerja adil (Surrender = 0 koin & tanpa bintang)', () => {
    expect(calculateStarRewardCoins('BEGINNER', false, 0, 3)).toBe(35);
    expect(calculateStarRewardCoins('BEGINNER', false, 2, 3)).toBe(15);
    expect(calculateStarRewardCoins('BEGINNER', false, 3, 3)).toBe(0);
    expect(calculateStarRewardCoins('BEGINNER', true, 0, 3)).toBe(15);

    const store = useGameStore.getState();
    const initialCoins = store.rescoreCoins;

    store.selectScenario('beginner-04-euro2024-albania-shock');
    const didSurrender = useGameStore.getState().surrenderScenario();
    expect(didSurrender).toBe(true);

    const afterSurrender = useGameStore.getState();
    expect(afterSurrender.hasSurrendered).toBe(true);
    expect(afterSurrender.rescoreCoins).toBe(initialCoins);
    expect(afterSurrender.lastResult?.surrendered).toBe(true);
    expect(afterSurrender.lastResult?.coinsEarned).toBe(0);
    expect(afterSurrender.progressByScenarioId['beginner-04-euro2024-albania-shock']).toBeUndefined();

    // Reset mengembalikan status normal sehingga pemain bisa mencoba sendiri dan meraih koin
    afterSurrender.resetScenario();
    expect(useGameStore.getState().hasSurrendered).toBe(false);

    // Setelah Auto-Resolve, tombol reset skenario & reset match harus terkunci
    const didAutoResolve = useGameStore.getState().autoResolveScenario();
    expect(didAutoResolve).toBe(true);
    expect(useGameStore.getState().hasAutoResolved).toBe(true);

    const scoreBeforeReset = { ...useGameStore.getState().scoresByMatchId.eu2 };
    useGameStore.getState().resetMatch('eu2');
    useGameStore.getState().resetScenario();
    expect(useGameStore.getState().scoresByMatchId.eu2).toEqual(scoreBeforeReset);

    useGameStore.getState().exitScenario();
  });

  it('auto-save draft mempertahankan skor editan saat keluar lalu membuka ulang skenario, dan bersih saat Reset', () => {
    const scenarioId = 'beginner-02-cameroon-fortress';
    useGameStore.getState().selectScenario(scenarioId);
    const originalScore = { ...useGameStore.getState().scoresByMatchId.bg4 };

    useGameStore.getState().adjustScore('bg4', 'home', 2);
    const editedScore = { ...useGameStore.getState().scoresByMatchId.bg4 };
    expect(editedScore.homeScore).toBe(originalScore.homeScore + 2);
    expect(useGameStore.getState().draftsByScenarioId[scenarioId]).toBeDefined();

    // Keluar lalu masuk lagi -> skor editan harus tetap tersimpan
    useGameStore.getState().exitScenario();
    useGameStore.getState().selectScenario(scenarioId);
    expect(useGameStore.getState().scoresByMatchId.bg4).toEqual(editedScore);

    // Reset menghapus draft dan mengembalikan skor asli
    useGameStore.getState().resetScenario();
    expect(useGameStore.getState().scoresByMatchId.bg4).toEqual(originalScore);
    expect(useGameStore.getState().draftsByScenarioId[scenarioId]).toBeUndefined();
    useGameStore.getState().exitScenario();
  });
});
