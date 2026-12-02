import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import type {
  DifficultyMode,
  GroupStandings,
  KnockoutState,
  MatchScore,
  Scenario,
  ScenarioEvaluation,
  ScenarioProgress,
  ScenarioRealityCost,
} from '../types';
import { buildTeamsMap, scenariosMap, tutorialScenarioId } from '../data/scenarios';
import { calculateAllGroupStandings } from '../engine/standingsCalculator';
import { resolveKnockoutBracket } from '../engine/knockoutEngine';
import { calculateScenarioCost } from '../engine/realityCostCalculator';
import { evaluateScenario } from '../engine/objectiveEngine';
import { resolveScenarioScores } from '../engine/scenarioResolver';
import { calculateStarRewardCoins, economyConfig } from '../config/economyConfig';
import type { Language, ThemeMode } from '../i18n/translations';
import { soundManager } from '../utils/soundManager';

const progressStorageKey = 'rescoreProgressV1';
const legacyProgressStorageKey = 'footballWhatIfProgressV1';
const soundStorageKey = 'rescoreSoundV1';
const legacySoundStorageKey = 'footballWhatIfSoundV1';
const currencyStorageKey = 'rescoreCoinsV1';
const legacyCurrencyStorageKey = 'footballWhatIfCoinsV1';
const languageStorageKey = 'rescoreLangV1';
const themeStorageKey = 'rescoreThemeV1';
const draftsStorageKey = 'rescoreDraftsV1';

export interface ScenarioDraft {
  scoresByMatchId: Record<string, MatchScore>;
  activeGroupTab: string;
  hasSurrendered: boolean;
  hasAutoResolved: boolean;
  updatedAt: string;
}

function loadSavedDrafts(): Record<string, ScenarioDraft> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(draftsStorageKey);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, ScenarioDraft>;
  } catch {
    return {};
  }
}

function saveDraftsToStorage(drafts: Record<string, ScenarioDraft>) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(draftsStorageKey, JSON.stringify(drafts));
  } catch {
    // Abaikan jika storage penuh atau private browsing
  }
}

function hasAnyScoreDiff(
  scenario: Scenario,
  scores: Record<string, MatchScore>,
): boolean {
  for (const group of scenario.groups) {
    for (const match of group.matches) {
      const current = scores[match.id];
      if (!current) continue;
      if (
        current.homeScore !== match.homeScore ||
        current.awayScore !== match.awayScore
      ) {
        return true;
      }
    }
  }
  if (scenario.knockoutTemplate) {
    for (const koMatch of scenario.knockoutTemplate) {
      const current = scores[koMatch.id];
      if (!current) continue;
      if (
        current.homeScore !== 0 ||
        current.awayScore !== 0 ||
        Boolean(current.penaltyWinnerId)
      ) {
        return true;
      }
    }
  }
  return false;
}

function syncDraftInState(
  state: {
    draftsByScenarioId: Record<string, ScenarioDraft>;
    activeGroupTab: string;
    hasSurrendered: boolean;
    hasAutoResolved: boolean;
  },
  scenario: Scenario,
  scores: Record<string, MatchScore>,
) {
  const shouldKeepDraft =
    hasAnyScoreDiff(scenario, scores) ||
    state.hasSurrendered ||
    state.hasAutoResolved;

  if (shouldKeepDraft) {
    state.draftsByScenarioId[scenario.id] = {
      scoresByMatchId: cloneScores(scores),
      activeGroupTab: state.activeGroupTab,
      hasSurrendered: state.hasSurrendered,
      hasAutoResolved: state.hasAutoResolved,
      updatedAt: new Date().toISOString(),
    };
  } else {
    delete state.draftsByScenarioId[scenario.id];
  }

  saveDraftsToStorage(state.draftsByScenarioId as Record<string, ScenarioDraft>);
}

function loadSavedProgress(): Record<string, ScenarioProgress> {
  if (typeof window === 'undefined') return {};
  try {
    const raw =
      window.localStorage.getItem(progressStorageKey) ??
      window.localStorage.getItem(legacyProgressStorageKey);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, ScenarioProgress>;
  } catch {
    return {};
  }
}

function saveProgressToStorage(progress: Record<string, ScenarioProgress>) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(progressStorageKey, JSON.stringify(progress));
  } catch {
    // Abaikan jika storage penuh atau private browsing
  }
}

function loadSavedSoundPreference(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const raw =
      window.localStorage.getItem(soundStorageKey) ??
      window.localStorage.getItem(legacySoundStorageKey);
    if (raw === null) return true;
    return raw === 'true';
  } catch {
    return true;
  }
}

function loadSavedCoins(): number {
  if (typeof window === 'undefined') return economyConfig.initialBalance;
  try {
    const raw =
      window.localStorage.getItem(currencyStorageKey) ??
      window.localStorage.getItem(legacyCurrencyStorageKey);
    if (raw === null) return economyConfig.initialBalance;
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed >= 0
      ? parsed
      : economyConfig.initialBalance;
  } catch {
    return economyConfig.initialBalance;
  }
}

function saveCoinsToStorage(coins: number) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(currencyStorageKey, String(coins));
  } catch {
    // Abaikan error storage
  }
}

function loadSavedLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const raw = window.localStorage.getItem(languageStorageKey);
    if (raw === 'en' || raw === 'id') return raw;
    return 'en';
  } catch {
    return 'en';
  }
}

function loadSavedTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    const raw = window.localStorage.getItem(themeStorageKey);
    if (raw === 'light' || raw === 'dark') return raw;
    return 'dark';
  } catch {
    return 'dark';
  }
}

function isMatchLockedInScenario(scenario: Scenario, matchId: string): boolean {
  for (const group of scenario.groups) {
    const found = group.matches.find(item => item.id === matchId);
    if (found) {
      return Boolean(group.isLocked || found.locked);
    }
  }
  return false;
}

function createInitialScores(scenario: Scenario): Record<string, MatchScore> {
  const scores: Record<string, MatchScore> = {};
  for (const group of scenario.groups) {
    for (const match of group.matches) {
      scores[match.id] = {
        homeScore: match.homeScore,
        awayScore: match.awayScore,
      };
    }
  }
  if (scenario.knockoutTemplate) {
    for (const koMatch of scenario.knockoutTemplate) {
      scores[koMatch.id] = {
        homeScore: 0,
        awayScore: 0,
        penaltyWinnerId: null,
      };
    }
  }
  return scores;
}

function cloneScores(scores: Record<string, MatchScore>): Record<string, MatchScore> {
  const copy: Record<string, MatchScore> = {};
  for (const [matchId, score] of Object.entries(scores)) {
    copy[matchId] = { ...score };
  }
  return copy;
}

function computeDerivedState(
  scenario: Scenario,
  scoresByMatchId: Record<string, MatchScore>,
) {
  const teamsMap = buildTeamsMap(scenario);
  const groupStandings = calculateAllGroupStandings(scenario.groups, scoresByMatchId);
  const knockoutState = resolveKnockoutBracket(
    scenario.knockoutTemplate,
    groupStandings,
    scoresByMatchId,
  );
  const realityCost = calculateScenarioCost(
    scenario,
    scoresByMatchId,
    knockoutState,
    teamsMap,
  );
  const evaluation = evaluateScenario(
    scenario,
    scoresByMatchId,
    groupStandings,
    knockoutState,
    realityCost,
    teamsMap,
  );

  return { groupStandings, knockoutState, realityCost, evaluation };
}

export interface SimulationResult {
  stars: 0 | 1 | 2 | 3;
  totalCost: number;
  maxBudget: number;
  isNewBest: boolean;
  coinsEarned: number;
  surrendered: boolean;
}

interface GameStore {
  activeScenarioId: string | null;
  activeGroupTab: string;
  scoresByMatchId: Record<string, MatchScore>;
  groupStandings: GroupStandings[];
  knockoutState: KnockoutState | null;
  realityCost: ScenarioRealityCost | null;
  evaluation: ScenarioEvaluation | null;
  history: Array<Record<string, MatchScore>>;
  historyIndex: number;
  progressByScenarioId: Record<string, ScenarioProgress>;
  draftsByScenarioId: Record<string, ScenarioDraft>;
  rescoreCoins: number;
  soundEnabled: boolean;
  language: Language;
  theme: ThemeMode;
  hasSurrendered: boolean;
  hasAutoResolved: boolean;
  showResultModal: boolean;
  showHowToPlayModal: boolean;
  showSurrenderModal: boolean;
  lastResult: SimulationResult | null;
  scenarioListScrollY: number;
  scenarioListFilter: 'ALL' | DifficultyMode;

  selectScenario: (scenarioId: string) => void;
  exitScenario: () => void;
  setActiveGroupTab: (tabId: string) => void;
  setScenarioListScrollY: (scrollY: number) => void;
  setScenarioListFilter: (filter: 'ALL' | DifficultyMode) => void;
  adjustScore: (matchId: string, side: 'home' | 'away', delta: number) => void;
  resetMatch: (matchId: string) => void;
  setPenaltyWinner: (matchId: string, teamId: string) => void;
  autoResolveScenario: () => boolean;
  surrenderScenario: () => boolean;
  resetScenario: () => void;
  undo: () => void;
  redo: () => void;
  rewriteScript: () => void;
  closeResultModal: () => void;
  openHowToPlayModal: () => void;
  closeHowToPlayModal: () => void;
  openSurrenderModal: () => void;
  closeSurrenderModal: () => void;
  toggleSound: () => void;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
  toggleTheme: () => void;
}

const initialSoundEnabled = loadSavedSoundPreference();
soundManager.setEnabled(initialSoundEnabled);

export const useGameStore = create<GameStore>()(
  immer(set => ({
    activeScenarioId: null,
    activeGroupTab: '',
    scoresByMatchId: {},
    groupStandings: [],
    knockoutState: null,
    realityCost: null,
    evaluation: null,
    history: [],
    historyIndex: -1,
    progressByScenarioId: loadSavedProgress(),
    draftsByScenarioId: loadSavedDrafts(),
    rescoreCoins: loadSavedCoins(),
    soundEnabled: initialSoundEnabled,
    language: loadSavedLanguage(),
    theme: loadSavedTheme(),
    hasSurrendered: false,
    hasAutoResolved: false,
    showResultModal: false,
    showHowToPlayModal: false,
    showSurrenderModal: false,
    lastResult: null,
    scenarioListScrollY: 0,
    scenarioListFilter: 'ALL',

    selectScenario: scenarioId => {
      const scenario = scenariosMap[scenarioId];
      if (!scenario) return;

      const capturedScrollY =
        typeof window !== 'undefined' ? window.scrollY : 0;

      const baseScores = createInitialScores(scenario);
      const firstPlayableGroup =
        scenario.groups.find(group => !group.isLocked) ?? scenario.groups[0];
      const defaultTab = firstPlayableGroup?.groupId ?? 'KNOCKOUT';

      set(state => {
        if (!state.activeScenarioId) {
          state.scenarioListScrollY = capturedScrollY;
        }

        const savedDraft = state.draftsByScenarioId[scenarioId];
        const mergedScores: Record<string, MatchScore> = cloneScores(baseScores);
        if (savedDraft?.scoresByMatchId) {
          for (const [matchId, savedScore] of Object.entries(savedDraft.scoresByMatchId)) {
            if (mergedScores[matchId] && savedScore) {
              mergedScores[matchId] = {
                homeScore: savedScore.homeScore,
                awayScore: savedScore.awayScore,
                penaltyWinnerId: savedScore.penaltyWinnerId ?? null,
              };
            }
          }
        }

        const hasValidSavedTab =
          savedDraft?.activeGroupTab &&
          ((savedDraft.activeGroupTab === 'KNOCKOUT' && Boolean(scenario.knockoutTemplate)) ||
            scenario.groups.some(group => group.groupId === savedDraft.activeGroupTab));

        const computed = computeDerivedState(scenario, mergedScores);

        state.activeScenarioId = scenarioId;
        state.activeGroupTab = hasValidSavedTab ? savedDraft.activeGroupTab : defaultTab;
        state.scoresByMatchId = mergedScores;
        state.groupStandings = computed.groupStandings;
        state.knockoutState = computed.knockoutState;
        state.realityCost = computed.realityCost;
        state.evaluation = computed.evaluation;
        state.history = [cloneScores(mergedScores)];
        state.historyIndex = 0;
        state.hasSurrendered = Boolean(savedDraft?.hasSurrendered);
        state.hasAutoResolved = Boolean(savedDraft?.hasAutoResolved);
        state.showResultModal = false;
        state.showSurrenderModal = false;
        state.lastResult = null;
      });
    },

    exitScenario: () => {
      set(state => {
        state.activeScenarioId = null;
        state.activeGroupTab = '';
        state.scoresByMatchId = {};
        state.groupStandings = [];
        state.knockoutState = null;
        state.realityCost = null;
        state.evaluation = null;
        state.history = [];
        state.historyIndex = -1;
        state.hasSurrendered = false;
        state.hasAutoResolved = false;
        state.showResultModal = false;
        state.showSurrenderModal = false;
        state.lastResult = null;
      });
    },

    setActiveGroupTab: tabId => {
      set(state => {
        state.activeGroupTab = tabId;
        if (state.activeScenarioId && state.draftsByScenarioId[state.activeScenarioId]) {
          state.draftsByScenarioId[state.activeScenarioId].activeGroupTab = tabId;
          saveDraftsToStorage(state.draftsByScenarioId as Record<string, ScenarioDraft>);
        }
      });
    },

    setScenarioListScrollY: scrollY => {
      set(state => {
        state.scenarioListScrollY = Math.max(0, scrollY);
      });
    },

    setScenarioListFilter: filter => {
      set(state => {
        state.scenarioListFilter = filter;
      });
    },

    adjustScore: (matchId, side, delta) => {
      let triggeredUpset = false;
      let changed = false;

      set(state => {
        if (!state.activeScenarioId) return;
        const scenario = scenariosMap[state.activeScenarioId];
        if (!scenario) return;
        if (isMatchLockedInScenario(scenario, matchId)) return;

        const current = state.scoresByMatchId[matchId] ?? {
          homeScore: 0,
          awayScore: 0,
          penaltyWinnerId: null,
        };

        const nextHome =
          side === 'home'
            ? Math.max(0, Math.min(15, current.homeScore + delta))
            : current.homeScore;
        const nextAway =
          side === 'away'
            ? Math.max(0, Math.min(15, current.awayScore + delta))
            : current.awayScore;

        if (nextHome === current.homeScore && nextAway === current.awayScore) return;
        changed = true;

        const prevWasUpset = state.realityCost?.matchCosts[matchId]?.isUpset ?? false;

        state.scoresByMatchId[matchId] = {
          homeScore: nextHome,
          awayScore: nextAway,
          penaltyWinnerId: nextHome === nextAway ? current.penaltyWinnerId ?? null : null,
        };

        const snapshot = cloneScores(state.scoresByMatchId as Record<string, MatchScore>);
        state.history = state.history.slice(0, state.historyIndex + 1);
        state.history.push(snapshot);
        state.historyIndex = state.history.length - 1;

        const computed = computeDerivedState(scenario, snapshot);
        state.groupStandings = computed.groupStandings;
        state.knockoutState = computed.knockoutState;
        state.realityCost = computed.realityCost;
        state.evaluation = computed.evaluation;
        syncDraftInState(state, scenario, snapshot);

        const nextIsUpset = computed.realityCost.matchCosts[matchId]?.isUpset ?? false;
        if (!prevWasUpset && nextIsUpset) {
          triggeredUpset = true;
        }
      });

      if (changed) {
        if (triggeredUpset) soundManager.playUpset();
        else soundManager.playTick();
      }
    },

    resetMatch: matchId => {
      let changed = false;

      set(state => {
        if (!state.activeScenarioId || state.hasAutoResolved) return;
        const scenario = scenariosMap[state.activeScenarioId];
        if (!scenario) return;
        if (isMatchLockedInScenario(scenario, matchId)) return;

        let originalScore: MatchScore | null = null;
        for (const group of scenario.groups) {
          const found = group.matches.find(item => item.id === matchId);
          if (found) {
            originalScore = {
              homeScore: found.homeScore,
              awayScore: found.awayScore,
              penaltyWinnerId: null,
            };
            break;
          }
        }
        if (!originalScore) return;

        const current = state.scoresByMatchId[matchId];
        if (
          current &&
          current.homeScore === originalScore.homeScore &&
          current.awayScore === originalScore.awayScore
        ) {
          return;
        }

        changed = true;
        state.scoresByMatchId[matchId] = originalScore;

        const snapshot = cloneScores(state.scoresByMatchId as Record<string, MatchScore>);
        state.history = state.history.slice(0, state.historyIndex + 1);
        state.history.push(snapshot);
        state.historyIndex = state.history.length - 1;

        const computed = computeDerivedState(scenario, snapshot);
        state.groupStandings = computed.groupStandings;
        state.knockoutState = computed.knockoutState;
        state.realityCost = computed.realityCost;
        state.evaluation = computed.evaluation;
        syncDraftInState(state, scenario, snapshot);
      });

      if (changed) soundManager.playTick();
    },

    setPenaltyWinner: (matchId, teamId) => {
      let triggeredUpset = false;

      set(state => {
        if (!state.activeScenarioId) return;
        const scenario = scenariosMap[state.activeScenarioId];
        if (!scenario) return;
        if (isMatchLockedInScenario(scenario, matchId)) return;

        const current = state.scoresByMatchId[matchId] ?? {
          homeScore: 0,
          awayScore: 0,
          penaltyWinnerId: null,
        };
        if (current.homeScore !== current.awayScore) return;

        const prevWasUpset = state.realityCost?.matchCosts[matchId]?.isUpset ?? false;

        state.scoresByMatchId[matchId] = {
          ...current,
          penaltyWinnerId: teamId,
        };

        const snapshot = cloneScores(state.scoresByMatchId as Record<string, MatchScore>);
        state.history = state.history.slice(0, state.historyIndex + 1);
        state.history.push(snapshot);
        state.historyIndex = state.history.length - 1;

        const computed = computeDerivedState(scenario, snapshot);
        state.groupStandings = computed.groupStandings;
        state.knockoutState = computed.knockoutState;
        state.realityCost = computed.realityCost;
        state.evaluation = computed.evaluation;
        syncDraftInState(state, scenario, snapshot);

        const nextIsUpset = computed.realityCost.matchCosts[matchId]?.isUpset ?? false;
        if (!prevWasUpset && nextIsUpset) {
          triggeredUpset = true;
        }
      });

      if (triggeredUpset) soundManager.playUpset();
      else soundManager.playTick();
    },

    autoResolveScenario: () => {
      let didResolve = false;

      set(state => {
        if (!state.activeScenarioId || state.hasAutoResolved) return;
        const scenario = scenariosMap[state.activeScenarioId];
        if (!scenario) return;

        if (!economyConfig.isDevFreeMode) {
          if (state.rescoreCoins < economyConfig.autoResolvePrice) return;
        }

        const resolvedScores = resolveScenarioScores(scenario);
        if (!resolvedScores) return;

        if (!economyConfig.isDevFreeMode) {
          state.rescoreCoins -= economyConfig.autoResolvePrice;
          saveCoinsToStorage(state.rescoreCoins);
        }

        const snapshot = cloneScores(resolvedScores);
        state.scoresByMatchId = snapshot;
        state.history = state.history.slice(0, state.historyIndex + 1);
        state.history.push(snapshot);
        state.historyIndex = state.history.length - 1;

        const computed = computeDerivedState(scenario, snapshot);
        state.groupStandings = computed.groupStandings;
        state.knockoutState = computed.knockoutState;
        state.realityCost = computed.realityCost;
        state.evaluation = computed.evaluation;
        state.hasAutoResolved = true;
        syncDraftInState(state, scenario, snapshot);
        didResolve = true;
      });

      if (didResolve) soundManager.playUpset();
      return didResolve;
    },

    surrenderScenario: () => {
      let didSurrender = false;

      set(state => {
        if (!state.activeScenarioId) return;
        const scenario = scenariosMap[state.activeScenarioId];
        if (!scenario) return;

        const resolvedScores = resolveScenarioScores(scenario);
        if (!resolvedScores) return;

        const snapshot = cloneScores(resolvedScores);
        state.scoresByMatchId = snapshot;
        state.history = state.history.slice(0, state.historyIndex + 1);
        state.history.push(snapshot);
        state.historyIndex = state.history.length - 1;

        const computed = computeDerivedState(scenario, snapshot);
        state.groupStandings = computed.groupStandings;
        state.knockoutState = computed.knockoutState;
        state.realityCost = computed.realityCost;
        state.evaluation = computed.evaluation;
        state.hasSurrendered = true;
        state.showSurrenderModal = false;
        syncDraftInState(state, scenario, snapshot);
        state.lastResult = {
          stars: 0,
          totalCost: computed.realityCost.totalCost,
          maxBudget: computed.realityCost.maxBudget,
          isNewBest: false,
          coinsEarned: 0,
          surrendered: true,
        };
        state.showResultModal = true;
        didSurrender = true;
      });

      if (didSurrender) soundManager.playTick();
      return didSurrender;
    },

    resetScenario: () => {
      let didReset = false;
      set(state => {
        if (!state.activeScenarioId || state.hasAutoResolved) return;
        const scenario = scenariosMap[state.activeScenarioId];
        if (!scenario) return;

        const initialScores = createInitialScores(scenario);
        const computed = computeDerivedState(scenario, initialScores);

        state.scoresByMatchId = initialScores;
        state.groupStandings = computed.groupStandings;
        state.knockoutState = computed.knockoutState;
        state.realityCost = computed.realityCost;
        state.evaluation = computed.evaluation;
        state.history = [cloneScores(initialScores)];
        state.historyIndex = 0;
        state.hasSurrendered = false;
        state.showResultModal = false;
        state.showSurrenderModal = false;
        state.lastResult = null;
        syncDraftInState(state, scenario, initialScores);
        didReset = true;
      });
      if (didReset) soundManager.playTick();
    },

    undo: () => {
      set(state => {
        if (!state.activeScenarioId || state.historyIndex <= 0) return;
        const scenario = scenariosMap[state.activeScenarioId];
        if (!scenario) return;

        state.historyIndex -= 1;
        const snapshot = cloneScores(state.history[state.historyIndex]);
        state.scoresByMatchId = snapshot;

        const computed = computeDerivedState(scenario, snapshot);
        state.groupStandings = computed.groupStandings;
        state.knockoutState = computed.knockoutState;
        state.realityCost = computed.realityCost;
        state.evaluation = computed.evaluation;
        syncDraftInState(state, scenario, snapshot);
      });
      soundManager.playTick();
    },

    redo: () => {
      set(state => {
        if (
          !state.activeScenarioId ||
          state.historyIndex >= state.history.length - 1
        ) {
          return;
        }
        const scenario = scenariosMap[state.activeScenarioId];
        if (!scenario) return;

        state.historyIndex += 1;
        const snapshot = cloneScores(state.history[state.historyIndex]);
        state.scoresByMatchId = snapshot;

        const computed = computeDerivedState(scenario, snapshot);
        state.groupStandings = computed.groupStandings;
        state.knockoutState = computed.knockoutState;
        state.realityCost = computed.realityCost;
        state.evaluation = computed.evaluation;
        syncDraftInState(state, scenario, snapshot);
      });
      soundManager.playTick();
    },

    rewriteScript: () => {
      let didComplete = false;
      let wasSurrendered = false;

      set(state => {
        if (
          !state.activeScenarioId ||
          !state.evaluation?.canSimulate ||
          !state.realityCost
        ) {
          return;
        }

        const scenarioId = state.activeScenarioId;
        const scenario = scenariosMap[scenarioId];
        if (!scenario) return;

        const totalCost = state.realityCost.totalCost;

        if (state.hasSurrendered) {
          state.lastResult = {
            stars: 0,
            totalCost,
            maxBudget: state.realityCost.maxBudget,
            isNewBest: false,
            coinsEarned: 0,
            surrendered: true,
          };
          state.showResultModal = true;
          didComplete = true;
          wasSurrendered = true;
          return;
        }

        const stars = state.realityCost.projectedStars;
        const existing = state.progressByScenarioId[scenarioId];
        const previousBestStars: 0 | 1 | 2 | 3 = existing?.bestStars ?? 0;

        const isNewBest =
          !existing ||
          stars > existing.bestStars ||
          existing.bestCost === null ||
          totalCost < existing.bestCost;

        const coinsEarned = calculateStarRewardCoins(
          scenario.difficulty,
          scenarioId === tutorialScenarioId,
          previousBestStars,
          stars,
        );

        if (coinsEarned > 0) {
          state.rescoreCoins += coinsEarned;
          saveCoinsToStorage(state.rescoreCoins);
        }

        state.progressByScenarioId[scenarioId] = {
          scenarioId,
          completed: true,
          bestStars: existing
            ? (Math.max(existing.bestStars, stars) as 0 | 1 | 2 | 3)
            : stars,
          bestCost:
            existing?.bestCost != null
              ? Math.min(existing.bestCost, totalCost)
              : totalCost,
          completedAt: new Date().toISOString(),
        };

        saveProgressToStorage(
          state.progressByScenarioId as Record<string, ScenarioProgress>,
        );

        state.lastResult = {
          stars,
          totalCost,
          maxBudget: state.realityCost.maxBudget,
          isNewBest,
          coinsEarned,
          surrendered: false,
        };
        state.showResultModal = true;
        didComplete = true;
      });

      if (didComplete) {
        if (wasSurrendered) soundManager.playTick();
        else soundManager.playWhistle();
      }
    },

    closeResultModal: () => {
      set(state => {
        state.showResultModal = false;
      });
    },

    openHowToPlayModal: () => {
      set(state => {
        state.showHowToPlayModal = true;
      });
    },

    closeHowToPlayModal: () => {
      set(state => {
        state.showHowToPlayModal = false;
      });
    },

    openSurrenderModal: () => {
      set(state => {
        state.showSurrenderModal = true;
      });
    },

    closeSurrenderModal: () => {
      set(state => {
        state.showSurrenderModal = false;
      });
    },

    toggleSound: () => {
      set(state => {
        state.soundEnabled = !state.soundEnabled;
        soundManager.setEnabled(state.soundEnabled);
        if (typeof window !== 'undefined') {
          try {
            window.localStorage.setItem(soundStorageKey, String(state.soundEnabled));
          } catch {
            // Abaikan error storage
          }
        }
      });
    },

    toggleLanguage: () => {
      set(state => {
        state.language = state.language === 'id' ? 'en' : 'id';
        if (typeof window !== 'undefined') {
          try {
            window.localStorage.setItem(languageStorageKey, state.language);
          } catch {
            // Abaikan error storage
          }
        }
      });
    },

    setLanguage: lang => {
      set(state => {
        state.language = lang;
        if (typeof window !== 'undefined') {
          try {
            window.localStorage.setItem(languageStorageKey, lang);
          } catch {
            // Abaikan error storage
          }
        }
      });
    },

    toggleTheme: () => {
      set(state => {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        if (typeof window !== 'undefined') {
          try {
            window.localStorage.setItem(themeStorageKey, state.theme);
          } catch {
            // Abaikan error storage
          }
        }
      });
    },
  })),
);
