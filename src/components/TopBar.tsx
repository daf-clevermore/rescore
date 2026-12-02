import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Coins,
  Flag,
  HelpCircle,
  Info,
  Moon,
  Redo2,
  RotateCcw,
  Star,
  Sun,
  Undo2,
  Volume2,
  VolumeX,
  Wand2,
} from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { buildTeamsMap, scenariosMap, tutorialScenarioId } from '../data/scenarios';
import { economyConfig } from '../config/economyConfig';
import { constraintTierMeta, difficultyConfigMap } from '../config/difficultyConfig';
import { getScenarioLocalizedText, getTranslations } from '../i18n/translations';
import {
  formatObjectiveLabel,
  translateObjectiveDetail,
} from '../i18n/objectiveFormatter';
import type { Objective } from '../types';
import Tooltip from './Tooltip';

const TopBar: React.FC = () => {
  const activeScenarioId = useGameStore(state => state.activeScenarioId);
  const activeGroupTab = useGameStore(state => state.activeGroupTab);
  const realityCost = useGameStore(state => state.realityCost);
  const evaluation = useGameStore(state => state.evaluation);
  const historyIndex = useGameStore(state => state.historyIndex);
  const historyLength = useGameStore(state => state.history.length);
  const soundEnabled = useGameStore(state => state.soundEnabled);
  const rescoreCoins = useGameStore(state => state.rescoreCoins);
  const language = useGameStore(state => state.language);
  const theme = useGameStore(state => state.theme);
  const hasSurrendered = useGameStore(state => state.hasSurrendered);
  const hasAutoResolved = useGameStore(state => state.hasAutoResolved);
  const exitScenario = useGameStore(state => state.exitScenario);
  const undo = useGameStore(state => state.undo);
  const redo = useGameStore(state => state.redo);
  const autoResolveScenario = useGameStore(state => state.autoResolveScenario);
  const resetScenario = useGameStore(state => state.resetScenario);
  const toggleSound = useGameStore(state => state.toggleSound);
  const toggleLanguage = useGameStore(state => state.toggleLanguage);
  const toggleTheme = useGameStore(state => state.toggleTheme);
  const openHowToPlayModal = useGameStore(state => state.openHowToPlayModal);
  const openSurrenderModal = useGameStore(state => state.openSurrenderModal);

  const [showAllObjectives, setShowAllObjectives] = useState(false);

  const scenario = activeScenarioId ? scenariosMap[activeScenarioId] : null;
  const teamsMap = useMemo(
    () => (scenario ? buildTeamsMap(scenario) : {}),
    [scenario],
  );
  const objectivesById = useMemo(() => {
    const map: Record<string, Objective> = {};
    if (!scenario) return map;
    for (const group of scenario.groups) {
      for (const obj of group.objectives) {
        map[obj.id] = obj;
      }
    }
    for (const obj of scenario.globalObjectives ?? []) {
      map[obj.id] = obj;
    }
    return map;
  }, [scenario]);

  if (!activeScenarioId || !scenario || !realityCost || !evaluation) return null;

  const t = getTranslations(language);
  const localized = getScenarioLocalizedText(scenario, language);
  const isTutorial = scenario.id === tutorialScenarioId;

  const usageRatio =
    realityCost.maxBudget > 0 ? realityCost.totalCost / realityCost.maxBudget : 0;
  const clampedPercent = Math.min(100, Math.max(0, usageRatio * 100));

  const barColorClass = realityCost.isOverBudget
    ? 'bg-danger-red'
    : usageRatio > 0.78
      ? 'bg-upset-amber'
      : 'bg-lime-electric';

  const costTextColor = realityCost.isOverBudget
    ? 'text-danger-ink dark:text-danger-red'
    : usageRatio > 0.78
      ? 'text-upset-ink dark:text-upset-amber'
      : 'text-lime-ink dark:text-lime-electric';

  const hasManyObjectives = evaluation.totalCount > 5;
  const visibleObjectives = hasManyObjectives
    ? evaluation.objectiveResults.filter(obj =>
        activeGroupTab === 'KNOCKOUT'
          ? obj.groupId == null
          : obj.groupId === activeGroupTab,
      )
    : evaluation.objectiveResults;

  const canAffordResolve =
    !hasAutoResolved &&
    (economyConfig.isDevFreeMode || rescoreCoins >= economyConfig.autoResolvePrice);

  return (
    <header className="sticky top-0 z-30 border-b border-pitch-200 bg-white/92 backdrop-blur-md dark:border-pitch-800 dark:bg-pitch-950/92">
      <div className="mx-auto max-w-6xl px-3 py-2.5 sm:px-6">
        {/* Baris 1: Back + Judul Level sejajar dengan Saldo Koin di kanan */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <button
              type="button"
              onClick={exitScenario}
              aria-label={t.backToScenarios}
              title={t.backToScenarios}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-pitch-200 bg-pitch-50 text-pitch-950 transition hover:border-lime-ink/40 dark:border-pitch-800 dark:bg-pitch-900 dark:text-zinc-200 dark:hover:border-lime-electric/40"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <h1 className="truncate text-sm font-semibold tracking-tight text-pitch-950 dark:text-zinc-100 sm:text-base">
                  {localized.title}
                </h1>
                <span
                  className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${difficultyConfigMap[scenario.difficulty].badgeClassName}`}
                >
                  {isTutorial ? t.tutorialCta : difficultyConfigMap[scenario.difficulty].label}
                </span>
                <Tooltip content={localized.description} align="left">
                  <button
                    type="button"
                    aria-label={t.viewFullDescription}
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-zinc-400 transition hover:bg-pitch-100 hover:text-pitch-950 dark:text-zinc-500 dark:hover:bg-pitch-800 dark:hover:text-zinc-200 sm:hidden"
                  >
                    <Info className="h-3.5 w-3.5" />
                  </button>
                </Tooltip>
              </div>

              <div className="hidden sm:block">
                <Tooltip content={localized.description} align="left">
                  <p className="cursor-help truncate text-xs text-zinc-500 underline decoration-pitch-200 decoration-dotted underline-offset-2 dark:text-zinc-400 dark:decoration-pitch-700">
                    {localized.description}
                  </p>
                </Tooltip>
              </div>
            </div>
          </div>

          {/* Saldo Koin sejajar dengan judul level */}
          <div
            title={t.coinLabel}
            className="flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-upset-ink/25 bg-upset-amber/25 px-2.5 text-xs dark:border-upset-amber/35 dark:bg-upset-amber/12"
          >
            <Coins className="h-3.5 w-3.5 text-upset-ink dark:text-upset-amber" />
            <span className="font-mono-num font-bold text-upset-ink dark:text-upset-amber">
              {rescoreCoins}
            </span>
          </div>
        </div>

        {/* Baris 2: Kiri = Preferensi (Bahasa, Suara, Tema, Bantuan) | Kanan = Aksi Gameplay (Resolve, Surrender, Undo, Redo, Reset) */}
        <div className="mt-2 flex items-center justify-between gap-2">
          {/* Kiri: Bahasa, Suara, Tema, Cara Main */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
            <button
              type="button"
              onClick={toggleLanguage}
              title={t.switchLanguageLabel}
              aria-label={t.switchLanguageLabel}
              className="font-mono-num flex h-7 items-center justify-center rounded-lg border border-pitch-200 bg-pitch-50 px-1.5 text-[10px] font-bold text-pitch-950 transition hover:border-lime-ink/40 dark:border-pitch-800 dark:bg-pitch-900 dark:text-zinc-200 dark:hover:border-lime-electric/40 sm:h-8 sm:px-2 sm:text-[11px]"
            >
              {language.toUpperCase()}
            </button>

            <button
              type="button"
              onClick={toggleSound}
              title={soundEnabled ? t.toggleSoundOff : t.toggleSoundOn}
              aria-label={soundEnabled ? t.toggleSoundOff : t.toggleSoundOn}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-pitch-200 bg-pitch-50 text-pitch-950 transition hover:border-lime-ink/40 dark:border-pitch-800 dark:bg-pitch-900 dark:text-zinc-200 dark:hover:border-lime-electric/40 sm:h-8 sm:w-8"
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500" />
              )}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              title={theme === 'dark' ? t.toggleLightMode : t.toggleDarkMode}
              aria-label={theme === 'dark' ? t.toggleLightMode : t.toggleDarkMode}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-pitch-200 bg-pitch-50 text-pitch-950 transition hover:border-lime-ink/40 dark:border-pitch-800 dark:bg-pitch-900 dark:text-zinc-200 dark:hover:border-lime-electric/40 sm:h-8 sm:w-8"
            >
              {theme === 'dark' ? (
                <Sun className="h-3.5 w-3.5 text-upset-amber" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={openHowToPlayModal}
              title={t.howToPlay}
              aria-label={t.howToPlay}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-pitch-200 bg-pitch-50 text-pitch-950 transition hover:border-lime-ink/40 dark:border-pitch-800 dark:bg-pitch-900 dark:text-zinc-200 dark:hover:border-lime-electric/40 sm:h-8 sm:w-8"
            >
              <HelpCircle className="h-3.5 w-3.5 text-lime-ink dark:text-lime-electric" />
            </button>
          </div>

          {/* Kanan: Resolve, Surrender, Undo, Redo, Reset */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
            {!isTutorial && (
              <button
                type="button"
                onClick={() => autoResolveScenario()}
                disabled={!canAffordResolve}
                title={
                  canAffordResolve
                    ? t.resolveTooltip(economyConfig.autoResolvePrice, t.coinLabel)
                    : t.resolveInsufficientCoins(economyConfig.autoResolvePrice, t.coinLabel)
                }
                className="inline-flex h-7 items-center gap-1 rounded-lg border border-lime-ink/30 bg-lime-electric/25 px-1.5 text-[11px] font-semibold text-lime-ink transition hover:bg-lime-electric/40 disabled:cursor-not-allowed disabled:opacity-40 dark:border-lime-electric/40 dark:bg-lime-electric/12 dark:text-lime-electric dark:hover:bg-lime-electric/20 sm:h-8 sm:px-2 sm:text-xs"
              >
                <Wand2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t.resolveButton}</span>
                <span className="font-mono-num text-[10px] font-bold text-upset-ink dark:text-upset-amber">
                  {economyConfig.autoResolvePrice}
                </span>
              </button>
            )}

            {!isTutorial && !hasSurrendered && !hasAutoResolved && (
              <button
                type="button"
                onClick={openSurrenderModal}
                title={t.surrenderTooltip}
                aria-label={t.surrenderButton}
                className="inline-flex h-7 items-center gap-1 rounded-lg border border-danger-ink/30 bg-danger-red/20 px-1.5 text-[11px] font-semibold text-danger-ink transition hover:bg-danger-red/30 dark:border-danger-red/35 dark:bg-danger-red/12 dark:text-danger-red dark:hover:bg-danger-red/20 sm:h-8 sm:px-2 sm:text-xs"
              >
                <Flag className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t.surrenderButton}</span>
              </button>
            )}

            <button
              type="button"
              onClick={undo}
              disabled={historyIndex <= 0}
              title={t.undoTooltip}
              aria-label={t.undoTooltip}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-pitch-200 bg-pitch-50 text-pitch-950 transition hover:border-lime-ink/40 disabled:cursor-not-allowed disabled:opacity-35 dark:border-pitch-800 dark:bg-pitch-900 dark:text-zinc-200 dark:hover:border-lime-electric/40 sm:h-8 sm:w-8"
            >
              <Undo2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={redo}
              disabled={historyIndex >= historyLength - 1}
              title={t.redoTooltip}
              aria-label={t.redoTooltip}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-pitch-200 bg-pitch-50 text-pitch-950 transition hover:border-lime-ink/40 disabled:cursor-not-allowed disabled:opacity-35 dark:border-pitch-800 dark:bg-pitch-900 dark:text-zinc-200 dark:hover:border-lime-electric/40 sm:h-8 sm:w-8"
            >
              <Redo2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={resetScenario}
              disabled={hasAutoResolved}
              title={
                hasAutoResolved ? t.resetDisabledAutoResolveTooltip : t.resetTooltip
              }
              aria-label={
                hasAutoResolved ? t.resetDisabledAutoResolveTooltip : t.resetTooltip
              }
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-pitch-200 bg-pitch-50 text-pitch-950 transition hover:border-lime-ink/40 disabled:cursor-not-allowed disabled:opacity-35 dark:border-pitch-800 dark:bg-pitch-900 dark:text-zinc-200 dark:hover:border-lime-electric/40 sm:h-8 sm:w-8"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Baris 3: Reality Cost Bar + Indikator Bintang */}
        <motion.div
          key={realityCost.isOverBudget ? `over-${realityCost.totalCost}` : 'ok'}
          animate={
            realityCost.isOverBudget ? { x: [0, -4, 4, -3, 3, 0] } : { x: 0 }
          }
          transition={{ duration: 0.3 }}
          className="mt-2 rounded-xl border border-pitch-200 bg-pitch-50/90 px-3 py-2 dark:border-pitch-800 dark:bg-pitch-900/85"
        >
          <div className="flex items-center justify-between gap-2 text-xs">
            <div className="flex min-w-0 items-center gap-1.5">
              <span className="font-medium text-zinc-600 dark:text-zinc-400">
                {t.realityCostLabel}
              </span>
              {realityCost.isOverBudget && (
                <span className="truncate rounded bg-danger-red/25 px-1.5 py-0.5 text-[10px] font-bold text-danger-ink dark:bg-danger-red/18 dark:text-danger-red">
                  {t.overBudgetLabel(Math.abs(realityCost.remainingBudget))}
                </span>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <Tooltip
                align="right"
                content={t.starThresholdsTooltip(
                  scenario.starThresholds.threeStars,
                  scenario.starThresholds.twoStars,
                  scenario.starThresholds.oneStar,
                )}
              >
                <div className="flex cursor-help items-center gap-0.5">
                  {[1, 2, 3].map(starIndex => {
                    const active = !hasSurrendered && realityCost.projectedStars >= starIndex;
                    return (
                      <Star
                        key={starIndex}
                        className={`h-3.5 w-3.5 transition ${
                          active
                            ? 'fill-upset-amber text-upset-amber'
                            : 'text-pitch-200 dark:text-pitch-700'
                        }`}
                      />
                    );
                  })}
                </div>
              </Tooltip>

              <span className={`font-mono-num text-xs font-bold ${costTextColor}`}>
                {realityCost.totalCost}
                <span className="font-normal text-zinc-400 dark:text-zinc-500">
                  {' '}
                  / {realityCost.maxBudget}
                </span>
              </span>
            </div>
          </div>

          <div className="relative mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-pitch-200 dark:bg-pitch-800">
            <motion.div
              className={`h-full rounded-full ${barColorClass}`}
              initial={false}
              animate={{ width: `${clampedPercent}%` }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            />
          </div>
        </motion.div>

        {/* Baris 4: Objective Tracker Ringkas */}
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          {visibleObjectives.map(obj => {
            const tierMeta = constraintTierMeta[obj.tier];
            const displayLabel = formatObjectiveLabel(
              objectivesById[obj.objectiveId],
              obj.label,
              teamsMap,
              language,
            );
            const displayDetail = translateObjectiveDetail(obj.detail, language);

            return (
              <div
                key={obj.objectiveId}
                className={`flex max-w-full items-center gap-1.5 rounded-lg border px-2 py-1 text-xs transition ${
                  obj.passed
                    ? 'border-lime-ink/30 bg-lime-electric/22 text-pitch-950 dark:border-lime-electric/40 dark:bg-lime-electric/12 dark:text-lime-electric'
                    : 'border-pitch-200 bg-pitch-50 text-zinc-700 dark:border-pitch-800 dark:bg-pitch-900/75 dark:text-zinc-300'
                }`}
              >
                {obj.passed ? (
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-lime-ink dark:text-lime-electric" />
                ) : (
                  <Circle className="h-3.5 w-3.5 shrink-0 text-zinc-400 dark:text-pitch-700" />
                )}
                <span
                  title={t.tierTooltip(tierMeta.label)}
                  className={`font-mono-num shrink-0 rounded border px-1 py-0.5 text-[9px] font-bold leading-none ${tierMeta.badgeClassName}`}
                >
                  {tierMeta.code}
                </span>
                <span className="truncate font-medium">{displayLabel}</span>
                <span
                  className={`hidden shrink-0 text-[11px] sm:inline ${
                    obj.passed
                      ? 'text-lime-ink/85 dark:text-lime-electric/80'
                      : 'text-zinc-500'
                  }`}
                >
                  · {displayDetail}
                </span>
              </div>
            );
          })}

          {hasManyObjectives && (
            <button
              type="button"
              onClick={() => setShowAllObjectives(prev => !prev)}
              className="ml-auto inline-flex items-center gap-1 rounded-lg border border-pitch-200 bg-pitch-50 px-2.5 py-1 text-xs font-medium text-pitch-950 transition hover:border-lime-ink/40 dark:border-pitch-800 dark:bg-pitch-900 dark:text-zinc-200 dark:hover:border-lime-electric/40"
            >
              <span>
                {t.allObjectivesButton(evaluation.passedCount, evaluation.totalCount)}
              </span>
              {showAllObjectives ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          )}
        </div>

        {/* Panel Semua Syarat (collapsible) */}
        {hasManyObjectives && showAllObjectives && (
          <div className="mt-2 max-h-52 overflow-y-auto rounded-xl border border-pitch-200 bg-pitch-50/95 p-2.5 dark:border-pitch-800 dark:bg-pitch-900/95">
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
              {evaluation.objectiveResults.map(obj => {
                const tierMeta = constraintTierMeta[obj.tier];
                const displayLabel = formatObjectiveLabel(
                  objectivesById[obj.objectiveId],
                  obj.label,
                  teamsMap,
                  language,
                );
                return (
                  <div
                    key={obj.objectiveId}
                    className={`flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] ${
                      obj.passed
                        ? 'border-lime-ink/25 bg-lime-electric/20 text-pitch-950 dark:border-lime-electric/35 dark:bg-lime-electric/10 dark:text-lime-electric'
                        : 'border-pitch-200 bg-white text-zinc-600 dark:border-pitch-800 dark:bg-pitch-950/70 dark:text-zinc-400'
                    }`}
                  >
                    {obj.passed ? (
                      <CheckCircle2 className="h-3 w-3 shrink-0 text-lime-ink dark:text-lime-electric" />
                    ) : (
                      <Circle className="h-3 w-3 shrink-0 text-zinc-400 dark:text-pitch-700" />
                    )}
                    <span
                      className={`font-mono-num shrink-0 rounded border px-1 py-0.5 text-[8px] font-bold leading-none ${tierMeta.badgeClassName}`}
                    >
                      {tierMeta.code}
                    </span>
                    <span className="truncate">{displayLabel}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default TopBar;
