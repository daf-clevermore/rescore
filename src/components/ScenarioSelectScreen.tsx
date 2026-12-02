import React, { useLayoutEffect } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Coins,
  GitBranch,
  GraduationCap,
  HelpCircle,
  Layers,
  Lock,
  Moon,
  Star,
  Sun,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { scenarios, tutorialScenarioId } from '../data/scenarios';
import { difficultyConfigMap, difficultyOrder } from '../config/difficultyConfig';
import { useGameStore } from '../store/gameStore';
import {
  brandInfo,
  getScenarioLocalizedText,
  getTranslations,
} from '../i18n/translations';
import Tooltip from './Tooltip';

const ScenarioSelectScreen: React.FC = () => {
  const selectScenario = useGameStore(state => state.selectScenario);
  const progressByScenarioId = useGameStore(state => state.progressByScenarioId);
  const draftsByScenarioId = useGameStore(state => state.draftsByScenarioId);
  const rescoreCoins = useGameStore(state => state.rescoreCoins);
  const soundEnabled = useGameStore(state => state.soundEnabled);
  const language = useGameStore(state => state.language);
  const theme = useGameStore(state => state.theme);
  const filter = useGameStore(state => state.scenarioListFilter);
  const scenarioListScrollY = useGameStore(state => state.scenarioListScrollY);
  const setFilter = useGameStore(state => state.setScenarioListFilter);
  const toggleSound = useGameStore(state => state.toggleSound);
  const toggleLanguage = useGameStore(state => state.toggleLanguage);
  const toggleTheme = useGameStore(state => state.toggleTheme);
  const openHowToPlayModal = useGameStore(state => state.openHowToPlayModal);

  const t = getTranslations(language);

  // Kembalikan posisi scroll terakhir saat kembali dari halaman skenario
  useLayoutEffect(() => {
    if (typeof window === 'undefined' || scenarioListScrollY <= 0) return;
    window.scrollTo({ top: scenarioListScrollY, behavior: 'instant' });
    const frameId = window.requestAnimationFrame(() => {
      window.scrollTo({ top: scenarioListScrollY, behavior: 'instant' });
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [scenarioListScrollY]);

  const filteredScenarios =
    filter === 'ALL'
      ? scenarios
      : scenarios.filter(item => item.difficulty === filter);

  const totalStarsEarned = scenarios.reduce(
    (sum, item) => sum + (progressByScenarioId[item.id]?.bestStars ?? 0),
    0,
  );
  const maxStarsTotal = scenarios.length * 3;
  const tutorialDone = Boolean(progressByScenarioId[tutorialScenarioId]?.completed);

  return (
    <div className="pitch-backdrop min-h-screen overflow-x-clip bg-pitch-50 text-pitch-950 dark:bg-pitch-950 dark:text-zinc-100">
      <div className="mx-auto max-w-4xl px-3.5 py-6 sm:px-6 sm:py-12">
        {/* Header */}
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-lime-ink/20 bg-lime-electric/25 px-3 py-1 text-[11px] font-semibold text-lime-ink dark:border-lime-electric/30 dark:bg-lime-electric/10 dark:text-lime-electric">
              <Trophy className="h-3 w-3" />
              {t.genreBadge}
            </div>
            <h1 className="mt-3 flex items-center gap-2 text-3xl font-bold tracking-tight text-pitch-950 dark:text-white sm:text-4xl">
              <span>{brandInfo.name}</span>
              <span className="h-2.5 w-2.5 rounded-full bg-lime-electric ring-2 ring-lime-ink/20 dark:ring-lime-electric/30" />
            </h1>
            <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {t.heroSubtitlePrefix}{' '}
              <span className="font-semibold text-upset-ink dark:text-upset-amber">
                {t.realityCostLabel}
              </span>{' '}
              {t.heroSubtitleSuffix}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:shrink-0">
            {/* Bintang */}
            <div className="flex h-9 items-center gap-1.5 rounded-xl border border-pitch-200 bg-white px-2.5 text-xs shadow-2xs dark:border-pitch-800 dark:bg-pitch-900/90">
              <Star className="h-3.5 w-3.5 fill-upset-amber text-upset-amber" />
              <span className="font-mono-num font-semibold text-pitch-950 dark:text-zinc-100">
                {totalStarsEarned}
              </span>
              <span className="font-mono-num text-zinc-400 dark:text-zinc-500">
                / {maxStarsTotal}
              </span>
            </div>

            {/* Saldo Koin */}
            <div
              title={t.coinLabel}
              className="flex h-9 items-center gap-1.5 rounded-xl border border-upset-ink/25 bg-upset-amber/25 px-2.5 text-xs dark:border-upset-amber/35 dark:bg-upset-amber/12"
            >
              <Coins className="h-3.5 w-3.5 text-upset-ink dark:text-upset-amber" />
              <span className="font-mono-num font-semibold text-upset-ink dark:text-upset-amber">
                {rescoreCoins}
              </span>
            </div>

            {/* Cara Main */}
            <button
              type="button"
              onClick={openHowToPlayModal}
              title={t.howToPlay}
              aria-label={t.howToPlay}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-pitch-200 bg-white px-2.5 text-xs font-medium text-pitch-950 transition hover:border-lime-ink/40 dark:border-pitch-800 dark:bg-pitch-900/90 dark:text-zinc-200 dark:hover:border-lime-electric/40"
            >
              <HelpCircle className="h-3.5 w-3.5 text-lime-ink dark:text-lime-electric" />
              <span className="hidden sm:inline">{t.howToPlay}</span>
            </button>

            {/* Bahasa EN / ID */}
            <button
              type="button"
              onClick={toggleLanguage}
              title={t.switchLanguageLabel}
              aria-label={t.switchLanguageLabel}
              className="font-mono-num flex h-9 items-center justify-center rounded-xl border border-pitch-200 bg-white px-2.5 text-xs font-bold text-pitch-950 transition hover:border-lime-ink/40 dark:border-pitch-800 dark:bg-pitch-900/90 dark:text-zinc-200 dark:hover:border-lime-electric/40"
            >
              {language.toUpperCase()}
            </button>

            {/* Dark / Light Mode */}
            <button
              type="button"
              onClick={toggleTheme}
              title={theme === 'dark' ? t.toggleLightMode : t.toggleDarkMode}
              aria-label={theme === 'dark' ? t.toggleLightMode : t.toggleDarkMode}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-pitch-200 bg-white text-pitch-950 transition hover:border-lime-ink/40 dark:border-pitch-800 dark:bg-pitch-900/90 dark:text-zinc-200 dark:hover:border-lime-electric/40"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-upset-amber" />
              ) : (
                <Moon className="h-4 w-4 text-pitch-950" />
              )}
            </button>

            {/* Suara */}
            <button
              type="button"
              onClick={toggleSound}
              title={soundEnabled ? t.toggleSoundOff : t.toggleSoundOn}
              aria-label={soundEnabled ? t.toggleSoundOff : t.toggleSoundOn}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-pitch-200 bg-white text-pitch-950 transition hover:border-lime-ink/40 dark:border-pitch-800 dark:bg-pitch-900/90 dark:text-zinc-200 dark:hover:border-lime-electric/40"
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4 text-zinc-400 dark:text-zinc-500" />
              )}
            </button>
          </div>
        </header>

        {/* Banner Tutorial Interaktif 1 Menit */}
        <section className="mt-6 flex flex-col justify-between gap-3 rounded-2xl border border-lime-ink/25 bg-lime-electric/18 p-4 dark:border-lime-electric/30 dark:bg-lime-electric/8 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-lime-ink/25 bg-lime-electric/35 text-lime-ink dark:border-lime-electric/35 dark:bg-lime-electric/15 dark:text-lime-electric">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-sm font-semibold text-pitch-950 dark:text-zinc-100">
                  {t.tutorialTitle}
                </h2>
                {tutorialDone && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-lime-ink/25 bg-lime-electric/35 px-2 py-0.5 text-[10px] font-semibold text-lime-ink dark:border-lime-electric/35 dark:bg-lime-electric/15 dark:text-lime-electric">
                    <CheckCircle2 className="h-3 w-3" />
                    {t.tutorialCompletedBadge}
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                {t.tutorialSubtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => selectScenario(tutorialScenarioId)}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-lime-electric px-4 py-2 text-xs font-bold text-pitch-950 shadow-sm transition hover:bg-lime-hover active:scale-[0.98]"
          >
            <span>{tutorialDone ? t.tutorialReplay : t.tutorialPlayNow}</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </section>

        {/* Filter 6 Tingkat Kesulitan */}
        <div className="mt-6 flex items-center gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setFilter('ALL')}
            className={`shrink-0 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
              filter === 'ALL'
                ? 'border-pitch-950 bg-pitch-950 text-lime-electric dark:border-lime-electric dark:bg-lime-electric dark:text-pitch-950'
                : 'border-pitch-200 bg-white text-zinc-600 hover:border-pitch-700/40 hover:text-pitch-950 dark:border-pitch-800 dark:bg-pitch-900/75 dark:text-zinc-400 dark:hover:border-pitch-700 dark:hover:text-zinc-200'
            }`}
          >
            {t.filterAll}
          </button>

          {difficultyOrder.map(modeId => {
            const meta = difficultyConfigMap[modeId];
            const active = filter === modeId;
            return (
              <button
                key={modeId}
                type="button"
                onClick={() => setFilter(modeId)}
                title={t.difficultySummaries[modeId]}
                className={`shrink-0 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'border-pitch-950 bg-pitch-950 text-lime-electric dark:border-lime-electric dark:bg-lime-electric dark:text-pitch-950'
                    : 'border-pitch-200 bg-white text-zinc-600 hover:border-pitch-700/40 hover:text-pitch-950 dark:border-pitch-800 dark:bg-pitch-900/75 dark:text-zinc-400 dark:hover:border-pitch-700 dark:hover:text-zinc-200'
                }`}
              >
                {meta.label}
              </button>
            );
          })}
        </div>

        {/* Grid Skenario */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {filteredScenarios.map(scenario => {
            const progress = progressByScenarioId[scenario.id];
            const hasDraft = Boolean(draftsByScenarioId[scenario.id]) && !progress?.completed;
            const bestStars = progress?.bestStars ?? 0;
            const diffMeta = difficultyConfigMap[scenario.difficulty];
            const localized = getScenarioLocalizedText(scenario, language);
            const playableGroupsCount = scenario.groups.filter(g => !g.isLocked).length;
            const lockedGroupsCount = scenario.groups.length - playableGroupsCount;
            const totalObjectives =
              scenario.groups.reduce((sum, g) => sum + g.objectives.length, 0) +
              (scenario.globalObjectives?.length ?? 0);

            return (
              <button
                key={scenario.id}
                type="button"
                onClick={() => selectScenario(scenario.id)}
                className="group flex flex-col justify-between rounded-2xl border border-pitch-200 bg-white p-4 text-left shadow-2xs transition hover:border-lime-ink/40 hover:shadow-md dark:border-pitch-800 dark:bg-pitch-900/75 dark:shadow-none dark:hover:border-lime-electric/45 dark:hover:bg-pitch-850"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${diffMeta.badgeClassName}`}
                      >
                        {diffMeta.label}
                      </span>
                      {hasDraft && (
                        <span className="rounded-full border border-upset-ink/25 bg-upset-amber/20 px-2 py-0.5 text-[10px] font-semibold text-upset-ink dark:border-upset-amber/35 dark:bg-upset-amber/12 dark:text-upset-amber">
                          {t.draftBadge}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3].map(starIndex => (
                        <Star
                          key={starIndex}
                          className={`h-3.5 w-3.5 ${
                            bestStars >= starIndex
                              ? 'fill-upset-amber text-upset-amber'
                              : 'text-pitch-200 dark:text-pitch-800'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <h2 className="mt-3 text-base font-semibold tracking-tight text-pitch-950 transition group-hover:text-lime-ink dark:text-zinc-100 dark:group-hover:text-lime-electric">
                    {localized.title}
                  </h2>
                  <div className="mt-1">
                    <Tooltip content={localized.description} align="left">
                      <p className="line-clamp-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {localized.description}
                      </p>
                    </Tooltip>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-pitch-100 pt-3 text-[11px] text-zinc-500 dark:border-pitch-800">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1">
                      {scenario.knockoutTemplate ? (
                        <GitBranch className="h-3 w-3 text-lime-ink dark:text-lime-electric/80" />
                      ) : (
                        <Layers className="h-3 w-3 text-lime-ink dark:text-lime-electric/80" />
                      )}
                      {playableGroupsCount}G
                      {lockedGroupsCount > 0 && (
                        <span className="inline-flex items-center gap-0.5 text-zinc-500">
                          (+{lockedGroupsCount}
                          <Lock className="h-2.5 w-2.5" />)
                        </span>
                      )}
                      {scenario.knockoutTemplate ? ' + KO' : ''}
                    </span>
                    <span>
                      {totalObjectives} {t.objectivesUnit}
                    </span>
                    <span className="font-mono-num font-medium text-upset-ink dark:text-upset-amber/90">
                      {t.maxCostLabel(scenario.maxRealityBudget)}
                    </span>
                  </div>

                  <ChevronRight className="h-4 w-4 shrink-0 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:text-lime-ink dark:text-zinc-600 dark:group-hover:text-lime-electric" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer ringkas */}
        <footer className="mt-10 border-t border-pitch-200 pt-5 text-center text-[11px] text-zinc-500 dark:border-pitch-800/80 dark:text-zinc-500">
          <div className="font-semibold text-pitch-950/75 dark:text-zinc-400">
            {brandInfo.name} · {brandInfo.tagline}
          </div>
          <div className="mt-1">{t.footerTieBreaker}</div>
        </footer>
      </div>
    </div>
  );
};

export default ScenarioSelectScreen;
