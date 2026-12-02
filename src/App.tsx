import { useEffect, useMemo, useRef } from 'react';
import {
  Check,
  Flag,
  GitBranch,
  GraduationCap,
  Lock,
  Sparkles,
} from 'lucide-react';
import { useGameStore } from './store/gameStore';
import {
  buildTeamsMap,
  scenariosMap,
  tutorialScenarioId,
} from './data/scenarios';
import {
  getGroupLocalizedLabel,
  getTranslations,
} from './i18n/translations';
import ScenarioSelectScreen from './components/ScenarioSelectScreen';
import TopBar from './components/TopBar';
import LiveStandings from './components/LiveStandings';
import MatchList from './components/MatchList';
import KnockoutView from './components/KnockoutView';
import ResultModal from './components/ResultModal';
import HowToPlayModal from './components/HowToPlayModal';
import SurrenderModal from './components/SurrenderModal';

function App() {
  const activeScenarioId = useGameStore(state => state.activeScenarioId);
  const activeGroupTab = useGameStore(state => state.activeGroupTab);
  const scoresByMatchId = useGameStore(state => state.scoresByMatchId);
  const groupStandings = useGameStore(state => state.groupStandings);
  const knockoutState = useGameStore(state => state.knockoutState);
  const realityCost = useGameStore(state => state.realityCost);
  const evaluation = useGameStore(state => state.evaluation);
  const language = useGameStore(state => state.language);
  const theme = useGameStore(state => state.theme);
  const hasSurrendered = useGameStore(state => state.hasSurrendered);
  const selectScenario = useGameStore(state => state.selectScenario);
  const exitScenario = useGameStore(state => state.exitScenario);
  const setActiveGroupTab = useGameStore(state => state.setActiveGroupTab);
  const adjustScore = useGameStore(state => state.adjustScore);
  const resetMatch = useGameStore(state => state.resetMatch);
  const setPenaltyWinner = useGameStore(state => state.setPenaltyWinner);
  const rewriteScript = useGameStore(state => state.rewriteScript);
  const undo = useGameStore(state => state.undo);
  const redo = useGameStore(state => state.redo);

  // Sinkronkan Dark/Light Mode dan atribut bahasa pada elemen <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute(
        'content',
        theme === 'dark' ? '#101615' : '#f3f7f5',
      );
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const prevScenarioIdRef = useRef<string | null>(null);
  const isFromPopStateRef = useRef(false);
  const ignoreNextPopStateRef = useRef(false);

  // Baca deep-link skenario (?s=<scenarioId>) saat pertama kali dibuka
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const linkedScenarioId = params.get('s');
    if (linkedScenarioId && scenariosMap[linkedScenarioId]) {
      // Letakkan entri Main Menu di bawah stack agar tombol Back HP kembali ke daftar skenario
      const homeUrl = new URL(window.location.href);
      homeUrl.searchParams.delete('s');
      window.history.replaceState(
        null,
        '',
        `${homeUrl.pathname}${homeUrl.search}${homeUrl.hash}`,
      );
      selectScenario(linkedScenarioId);
    }
  }, [selectScenario]);

  // Tangani tombol Back / Forward fisik browser & gesture back di HP
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handlePopState = () => {
      if (ignoreNextPopStateRef.current) {
        ignoreNextPopStateRef.current = false;
        return;
      }
      const params = new URLSearchParams(window.location.search);
      const targetScenarioId = params.get('s');
      const currentActiveId = useGameStore.getState().activeScenarioId;

      if (targetScenarioId && scenariosMap[targetScenarioId]) {
        if (currentActiveId !== targetScenarioId) {
          isFromPopStateRef.current = true;
          selectScenario(targetScenarioId);
        }
      } else if (currentActiveId !== null) {
        isFromPopStateRef.current = true;
        exitScenario();
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [selectScenario, exitScenario]);

  // Sinkronkan history browser & query param ?s=<scenarioId> dengan skenario aktif
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prevScenarioId = prevScenarioIdRef.current;
    prevScenarioIdRef.current = activeScenarioId;

    if (activeScenarioId) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    if (isFromPopStateRef.current) {
      isFromPopStateRef.current = false;
      return;
    }

    const url = new URL(window.location.href);

    if (activeScenarioId) {
      url.searchParams.set('s', activeScenarioId);
      const nextUrl = `${url.pathname}${url.search}${url.hash}`;
      const historyState = { rescoreInLevel: true, scenarioId: activeScenarioId };

      if (prevScenarioId === null) {
        // Masuk dari Main Menu ke level -> pushState agar tombol Back HP kembali ke Main Menu
        window.history.pushState(historyState, '', nextUrl);
      } else {
        // Pindah langsung antar level (Next Scenario) -> replaceState agar Back tetap ke Main Menu
        window.history.replaceState(historyState, '', nextUrl);
      }
    } else if (prevScenarioId !== null) {
      // Keluar dari level lewat tombol UI Back
      const currentHistoryState = window.history.state as {
        rescoreInLevel?: boolean;
      } | null;
      if (currentHistoryState?.rescoreInLevel) {
        ignoreNextPopStateRef.current = true;
        window.history.back();
      } else {
        url.searchParams.delete('s');
        window.history.replaceState(
          null,
          '',
          `${url.pathname}${url.search}${url.hash}`,
        );
      }
    }
  }, [activeScenarioId]);

  // Keyboard shortcuts Ctrl+Z / Ctrl+Y untuk Undo/Redo
  useEffect(() => {
    if (!activeScenarioId) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      const isModifier = event.ctrlKey || event.metaKey;
      if (!isModifier) return;
      if (event.key.toLowerCase() === 'z' && !event.shiftKey) {
        event.preventDefault();
        undo();
      } else if (
        event.key.toLowerCase() === 'y' ||
        (event.key.toLowerCase() === 'z' && event.shiftKey)
      ) {
        event.preventDefault();
        redo();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeScenarioId, undo, redo]);

  const scenario = activeScenarioId ? scenariosMap[activeScenarioId] : null;
  const teamsMap = useMemo(
    () => (scenario ? buildTeamsMap(scenario) : {}),
    [scenario],
  );
  const t = getTranslations(language);

  if (!scenario || !realityCost || !evaluation) {
    return (
      <>
        <ScenarioSelectScreen />
        <HowToPlayModal />
      </>
    );
  }

  const isTutorial = scenario.id === tutorialScenarioId;
  const tutorialScore = scoresByMatchId.tut_e5;
  const tutorialEdited =
    tutorialScore != null &&
    (tutorialScore.homeScore !== 2 || tutorialScore.awayScore !== 1);

  const tutorialGuideText = !tutorialEdited
    ? t.tutorialStep1
    : evaluation.canSimulate && realityCost.projectedStars === 3
      ? t.tutorialStep3
      : evaluation.canSimulate
        ? t.tutorialStepDone
        : t.tutorialStep2;

  const showSwitcher =
    scenario.groups.length > 1 || Boolean(scenario.knockoutTemplate);
  const isKnockoutTab = activeGroupTab === 'KNOCKOUT' && knockoutState !== null;
  const currentGroup =
    scenario.groups.find(item => item.groupId === activeGroupTab) ??
    scenario.groups[0];
  const currentStandings =
    groupStandings.find(item => item.groupId === currentGroup?.groupId) ??
    groupStandings[0];

  const ctaHelperText = hasSurrendered
    ? t.ctaSurrenderedBanner
    : evaluation.canSimulate
      ? t.ctaReady(realityCost.projectedStars)
      : !evaluation.allObjectivesPassed
        ? t.ctaObjectivesProgress(evaluation.passedCount, evaluation.totalCount)
        : t.ctaOverBudget(Math.abs(realityCost.remainingBudget));

  return (
    <div className="pitch-backdrop min-h-screen overflow-x-clip bg-pitch-50 pb-24 text-pitch-950 dark:bg-pitch-950 dark:text-zinc-100">
      <TopBar />

      <main className="mx-auto max-w-6xl px-3 pt-4 sm:px-6">
        {/* Banner Panduan Interaktif khusus Tutorial Level */}
        {isTutorial && (
          <div className="mb-4 flex items-center gap-2.5 rounded-2xl border border-lime-ink/25 bg-lime-electric/20 px-3.5 py-2.5 text-xs text-pitch-950 dark:border-lime-electric/35 dark:bg-lime-electric/10 dark:text-lime-electric">
            <GraduationCap className="h-4 w-4 shrink-0 text-lime-ink dark:text-lime-electric" />
            <span className="font-medium leading-relaxed">{tutorialGuideText}</span>
          </div>
        )}

        {/* Banner Mode Surrender aktif */}
        {hasSurrendered && (
          <div className="mb-4 flex items-center gap-2.5 rounded-2xl border border-danger-ink/30 bg-danger-red/20 px-3.5 py-2.5 text-xs text-danger-ink dark:border-danger-red/35 dark:bg-danger-red/12 dark:text-danger-red">
            <Flag className="h-4 w-4 shrink-0" />
            <span className="font-medium">{t.ctaSurrenderedBanner}</span>
          </div>
        )}

        {/* Tab Switcher untuk Multi-Grup & Knockout */}
        {showSwitcher && (
          <div className="mb-4 flex items-center gap-1.5 overflow-x-auto pb-1">
            {scenario.groups.map(group => {
              const active = activeGroupTab === group.groupId;
              const groupObjectives = evaluation.objectiveResults.filter(
                obj => obj.groupId === group.groupId,
              );
              const allGroupPassed =
                groupObjectives.length > 0 &&
                groupObjectives.every(obj => obj.passed);
              const groupTitle = getGroupLocalizedLabel(
                scenario,
                group.groupId,
                group.label,
                language,
              );

              return (
                <button
                  key={group.groupId}
                  type="button"
                  onClick={() => setActiveGroupTab(group.groupId)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                    active
                      ? 'border-pitch-950 bg-pitch-950 text-lime-electric dark:border-lime-electric dark:bg-lime-electric dark:text-pitch-950'
                      : 'border-pitch-200 bg-white text-zinc-600 hover:border-pitch-700/40 hover:text-pitch-950 dark:border-pitch-800 dark:bg-pitch-900/75 dark:text-zinc-400 dark:hover:border-pitch-700 dark:hover:text-zinc-200'
                  }`}
                >
                  <span>{groupTitle}</span>
                  {group.isLocked && (
                    <Lock
                      className={`h-3 w-3 ${
                        active
                          ? 'text-lime-electric/80 dark:text-pitch-950/75'
                          : 'text-zinc-400 dark:text-zinc-500'
                      }`}
                    />
                  )}
                  {!group.isLocked && allGroupPassed && (
                    <Check
                      className={`h-3.5 w-3.5 ${
                        active
                          ? 'text-lime-electric dark:text-pitch-950'
                          : 'text-lime-ink dark:text-lime-electric'
                      }`}
                    />
                  )}
                </button>
              );
            })}

            {knockoutState && (
              <button
                type="button"
                onClick={() => setActiveGroupTab('KNOCKOUT')}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                  isKnockoutTab
                    ? 'border-pitch-950 bg-pitch-950 text-lime-electric dark:border-lime-electric dark:bg-lime-electric dark:text-pitch-950'
                    : 'border-pitch-200 bg-white text-zinc-600 hover:border-pitch-700/40 hover:text-pitch-950 dark:border-pitch-800 dark:bg-pitch-900/75 dark:text-zinc-400 dark:hover:border-pitch-700 dark:hover:text-zinc-200'
                }`}
              >
                <GitBranch className="h-3.5 w-3.5" />
                <span>{t.knockoutTab}</span>
              </button>
            )}
          </div>
        )}

        {/* Konten Utama */}
        {isKnockoutTab && knockoutState ? (
          <KnockoutView
            knockoutState={knockoutState}
            teamsMap={teamsMap}
            matchCosts={realityCost.matchCosts}
            onAdjustScore={adjustScore}
            onSelectPenaltyWinner={setPenaltyWinner}
          />
        ) : (
          currentGroup &&
          currentStandings && (
            <div className="grid gap-4 lg:grid-cols-12 lg:items-start">
              {/* Mobile: Live Standings di atas | Desktop: di kolom kanan (sticky) */}
              <div className="order-1 min-w-0 lg:sticky lg:top-44 lg:order-2 lg:col-span-4">
                <LiveStandings
                  groupStandings={currentStandings}
                  teamsMap={teamsMap}
                  groupLabel={getGroupLocalizedLabel(
                    scenario,
                    currentGroup.groupId,
                    currentGroup.label,
                    language,
                  )}
                  isLocked={Boolean(currentGroup.isLocked)}
                />
              </div>

              {/* Mobile: Match Cards di bawah | Desktop: di kolom kiri */}
              <div className="order-2 min-w-0 lg:order-1 lg:col-span-8">
                <MatchList
                  group={currentGroup}
                  teamsMap={teamsMap}
                  scoresByMatchId={scoresByMatchId}
                  matchCosts={realityCost.matchCosts}
                  onAdjustScore={adjustScore}
                  onResetMatch={resetMatch}
                />
              </div>
            </div>
          )
        )}
      </main>

      {/* Sticky Bottom CTA */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-pitch-200 bg-white/92 backdrop-blur-md dark:border-pitch-800 dark:bg-pitch-950/92">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <div className="truncate text-xs font-medium text-pitch-950 dark:text-zinc-200">
              {ctaHelperText}
            </div>
            <div className="hidden text-[11px] text-zinc-500 sm:block">
              {t.ctaHintDesktop}
            </div>
          </div>

          <button
            type="button"
            disabled={!evaluation.canSimulate}
            onClick={rewriteScript}
            className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition ${
              evaluation.canSimulate
                ? hasSurrendered
                  ? 'bg-pitch-950 text-white hover:bg-pitch-850 dark:bg-zinc-100 dark:text-pitch-950 dark:hover:bg-zinc-200'
                  : 'bg-lime-electric text-pitch-950 shadow-sm hover:bg-lime-hover active:scale-[0.98]'
                : 'cursor-not-allowed border border-pitch-200 bg-pitch-100 text-zinc-400 dark:border-pitch-800 dark:bg-pitch-900 dark:text-zinc-500'
            }`}
          >
            <Sparkles className="h-4 w-4" />
            <span>{hasSurrendered ? t.viewSolutionButton : t.rewriteButton}</span>
          </button>
        </div>
      </div>

      <ResultModal />
      <HowToPlayModal />
      <SurrenderModal />
    </div>
  );
}

export default App;
