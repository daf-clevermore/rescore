import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Coins,
  Flag,
  RotateCcw,
  Share2,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import {
  buildTeamsMap,
  scenarios,
  scenariosMap,
  tutorialScenarioId,
} from '../data/scenarios';
import {
  brandInfo,
  getGroupLocalizedLabel,
  getScenarioLocalizedText,
  getTranslations,
} from '../i18n/translations';
import TeamFlag from './TeamFlag';

const zoneDotMap = {
  QUALIFIED: 'bg-lime-electric',
  PLAYOFF: 'bg-upset-amber',
  ELIMINATED: 'bg-pitch-200 dark:bg-pitch-700',
};

const confettiPieces = [
  { left: '12%', delay: 0, color: 'bg-lime-electric' },
  { left: '24%', delay: 0.08, color: 'bg-upset-amber' },
  { left: '38%', delay: 0.14, color: 'bg-danger-red' },
  { left: '52%', delay: 0.05, color: 'bg-lime-electric' },
  { left: '66%', delay: 0.12, color: 'bg-upset-amber' },
  { left: '78%', delay: 0.04, color: 'bg-lime-hover' },
  { left: '88%', delay: 0.16, color: 'bg-upset-amber' },
];

type SummaryTab = 'STANDINGS' | 'MATCHDAYS' | 'KNOCKOUT';

const ResultModal: React.FC = () => {
  const showResultModal = useGameStore(state => state.showResultModal);
  const lastResult = useGameStore(state => state.lastResult);
  const activeScenarioId = useGameStore(state => state.activeScenarioId);
  const groupStandings = useGameStore(state => state.groupStandings);
  const scoresByMatchId = useGameStore(state => state.scoresByMatchId);
  const knockoutState = useGameStore(state => state.knockoutState);
  const evaluation = useGameStore(state => state.evaluation);
  const language = useGameStore(state => state.language);
  const closeResultModal = useGameStore(state => state.closeResultModal);
  const resetScenario = useGameStore(state => state.resetScenario);
  const selectScenario = useGameStore(state => state.selectScenario);
  const exitScenario = useGameStore(state => state.exitScenario);

  const [summaryTab, setSummaryTab] = useState<SummaryTab>('STANDINGS');
  const [copied, setCopied] = useState(false);

  const scenario = activeScenarioId ? scenariosMap[activeScenarioId] : null;
  const teamsMap = useMemo(
    () => (scenario ? buildTeamsMap(scenario) : {}),
    [scenario],
  );

  if (!showResultModal || !lastResult || !activeScenarioId || !scenario) return null;

  const t = getTranslations(language);
  const localized = getScenarioLocalizedText(scenario, language);
  const isTutorial = activeScenarioId === tutorialScenarioId;
  const isSurrendered = lastResult.surrendered;

  const currentIndex = scenarios.findIndex(item => item.id === activeScenarioId);
  const nextScenario = isTutorial
    ? scenarios[0]
    : currentIndex >= 0 && currentIndex < scenarios.length - 1
      ? scenarios[currentIndex + 1]
      : null;
  const nextLocalized = nextScenario
    ? getScenarioLocalizedText(nextScenario, language)
    : null;

  const champion = knockoutState?.championTeamId
    ? teamsMap[knockoutState.championTeamId]
    : null;

  const activeSummaryTab: SummaryTab =
    summaryTab === 'KNOCKOUT' && !knockoutState ? 'STANDINGS' : summaryTab;

  const buildShareText = () => {
    const starsText = '⭐'.repeat(lastResult.stars) + '☆'.repeat(3 - lastResult.stars);
    const totalCount = evaluation?.totalCount ?? 0;
    const passedCount = evaluation?.passedCount ?? totalCount;
    const squareCount = Math.min(10, Math.max(1, totalCount));
    const squares = '🟩'.repeat(squareCount);
    const shareUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}?s=${encodeURIComponent(activeScenarioId)}`
        : '';

    return [
      `⚽ ${brandInfo.name} — ${localized.title}`,
      `${starsText} · ${t.realityCostLabel}: ${lastResult.totalCost}/${lastResult.maxBudget}`,
      `${squares} (${passedCount}/${totalCount})`,
      t.shareFooterText,
      `${brandInfo.tagline}${shareUrl ? `\n${shareUrl}` : ''}`,
    ].join('\n');
  };

  const handleShare = async () => {
    const text = buildShareText();
    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({
          title: `${brandInfo.name} — ${localized.title}`,
          text,
        });
        return;
      }
    } catch {
      // Lanjut fallback copy jika user batal share sheet
    }

    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      // Abaikan jika clipboard tidak tersedia
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="relative flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-pitch-200 bg-white text-pitch-950 shadow-2xl dark:border-pitch-800 dark:bg-pitch-950 dark:text-zinc-100"
      >
        {/* Konfeti halus hanya saat menang normal */}
        {!isSurrendered && (
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 overflow-hidden">
            {confettiPieces.map((piece, index) => (
              <motion.span
                key={index}
                initial={{ y: -12, opacity: 0, rotate: 0 }}
                animate={{ y: 85, opacity: [0, 1, 0], rotate: 220 }}
                transition={{ duration: 1.2, delay: piece.delay, ease: 'easeOut' }}
                style={{ left: piece.left }}
                className={`absolute h-2 w-2 rounded-sm ${piece.color}`}
              />
            ))}
          </div>
        )}

        {/* Bagian Atas: Ringkasan Bintang, Koin & Biaya */}
        <div className="shrink-0 border-b border-pitch-200 px-5 pt-5 pb-4 text-center dark:border-pitch-800 sm:px-6">
          <div
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
              isSurrendered
                ? 'border-danger-ink/30 bg-danger-red/20 text-danger-ink dark:border-danger-red/35 dark:bg-danger-red/12 dark:text-danger-red'
                : 'border-lime-ink/25 bg-lime-electric/25 text-lime-ink dark:border-lime-electric/35 dark:bg-lime-electric/12 dark:text-lime-electric'
            }`}
          >
            {isSurrendered ? (
              <Flag className="h-3.5 w-3.5" />
            ) : (
              <Sparkles className="h-3.5 w-3.5" />
            )}
            {isSurrendered ? t.resultBannerSurrendered : t.resultBannerSuccess}
          </div>

          <h2 className="mt-2.5 text-lg font-bold tracking-tight text-pitch-950 dark:text-zinc-100 sm:text-xl">
            {localized.title}
          </h2>
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
            {isSurrendered ? t.surrenderedSubtitle : t.ratingLabels[lastResult.stars]}
          </p>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-4">
            {/* Bintang */}
            <div className="flex items-center gap-1.5">
              {[1, 2, 3].map(starIndex => {
                const earned = !isSurrendered && lastResult.stars >= starIndex;
                return (
                  <motion.div
                    key={starIndex}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      delay: 0.1 * starIndex,
                      type: 'spring',
                      stiffness: 360,
                      damping: 20,
                    }}
                  >
                    <Star
                      className={`h-7 w-7 ${
                        earned
                          ? 'fill-upset-amber text-upset-amber'
                          : 'text-pitch-200 dark:text-pitch-800'
                      }`}
                    />
                  </motion.div>
                );
              })}
            </div>

            <div className="h-6 w-px bg-pitch-200 dark:bg-pitch-800" />

            {/* Cost & Hadiah Koin */}
            <div className="text-left">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono-num text-lg font-bold text-pitch-950 dark:text-zinc-100">
                  {lastResult.totalCost}
                </span>
                <span className="font-mono-num text-xs text-zinc-500">
                  / {lastResult.maxBudget} Cost
                </span>
                {lastResult.isNewBest && !isSurrendered && (
                  <span className="rounded bg-lime-electric/30 px-1.5 py-0.5 text-[9px] font-bold text-lime-ink dark:bg-lime-electric/15 dark:text-lime-electric">
                    {t.newRecordBadge}
                  </span>
                )}
              </div>

              <div className="mt-0.5 flex items-center gap-2">
                {lastResult.coinsEarned > 0 ? (
                  <span className="inline-flex items-center gap-1 rounded-md border border-upset-ink/25 bg-upset-amber/25 px-1.5 py-0.5 text-[10px] font-bold text-upset-ink dark:border-upset-amber/35 dark:bg-upset-amber/12 dark:text-upset-amber">
                    <Coins className="h-3 w-3" />
                    {t.coinsEarnedBadge(lastResult.coinsEarned)}
                  </span>
                ) : isSurrendered ? (
                  <span className="text-[10px] font-semibold text-danger-ink dark:text-danger-red">
                    {t.noCoinsSurrendered}
                  </span>
                ) : (
                  lastResult.stars < 3 && (
                    <span className="text-[10px] text-zinc-500">
                      {t.threeStarHint(scenario.starThresholds.threeStars)}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {champion && (
            <div className="mt-3 inline-flex items-center gap-2 rounded-xl border border-upset-ink/25 bg-upset-amber/20 px-3 py-1.5 text-xs dark:border-upset-amber/35 dark:bg-upset-amber/12">
              <Trophy className="h-3.5 w-3.5 text-upset-ink dark:text-upset-amber" />
              <span className="text-zinc-600 dark:text-zinc-300">{t.championLabel}</span>
              <TeamFlag teamId={champion.id} size="sm" />
              <span className="font-semibold text-pitch-950 dark:text-zinc-100">
                {champion.name}
              </span>
            </div>
          )}

          {/* Switcher Tab Rangkuman */}
          <div className="mt-4 inline-flex rounded-xl border border-pitch-200 bg-pitch-100 p-1 text-xs dark:border-pitch-800 dark:bg-pitch-900">
            <button
              type="button"
              onClick={() => setSummaryTab('STANDINGS')}
              className={`rounded-lg px-3 py-1.5 font-semibold transition ${
                activeSummaryTab === 'STANDINGS'
                  ? 'bg-pitch-950 text-lime-electric dark:bg-lime-electric dark:text-pitch-950'
                  : 'text-zinc-600 hover:text-pitch-950 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              {t.tabFinalStandings}
            </button>
            <button
              type="button"
              onClick={() => setSummaryTab('MATCHDAYS')}
              className={`rounded-lg px-3 py-1.5 font-semibold transition ${
                activeSummaryTab === 'MATCHDAYS'
                  ? 'bg-pitch-950 text-lime-electric dark:bg-lime-electric dark:text-pitch-950'
                  : 'text-zinc-600 hover:text-pitch-950 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              {t.tabMatchdayResults}
            </button>
            {knockoutState && (
              <button
                type="button"
                onClick={() => setSummaryTab('KNOCKOUT')}
                className={`rounded-lg px-3 py-1.5 font-semibold transition ${
                  activeSummaryTab === 'KNOCKOUT'
                    ? 'bg-pitch-950 text-lime-electric dark:bg-lime-electric dark:text-pitch-950'
                    : 'text-zinc-600 hover:text-pitch-950 dark:text-zinc-400 dark:hover:text-zinc-200'
                }`}
              >
                {t.tabKnockout}
              </button>
            )}
          </div>
        </div>

        {/* Bagian Tengah (Scrollable) */}
        <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-6">
          {activeSummaryTab === 'STANDINGS' && (
            <div className="space-y-4">
              {groupStandings.map(groupStanding => {
                const groupMeta = scenario.groups.find(
                  item => item.groupId === groupStanding.groupId,
                );
                const groupTitle = getGroupLocalizedLabel(
                  scenario,
                  groupStanding.groupId,
                  groupMeta?.label,
                  language,
                );

                return (
                  <div
                    key={groupStanding.groupId}
                    className="rounded-2xl border border-pitch-200 bg-pitch-50/75 p-3 dark:border-pitch-800 dark:bg-pitch-900/70"
                  >
                    <div className="mb-2 flex items-center justify-between text-[11px] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                      <span>{groupTitle}</span>
                      <span className="font-mono-num text-zinc-500">
                        {t.goalsCount(groupStanding.totalGoals)}
                      </span>
                    </div>
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-pitch-200 text-[10px] text-zinc-500 dark:border-pitch-800">
                          <th className="py-1.5 pr-2 font-medium">#</th>
                          <th className="py-1.5 font-medium">{t.colTeam}</th>
                          <th className="py-1.5 text-center font-medium">{t.colWdlCompact}</th>
                          <th className="py-1.5 text-center font-medium">{t.colGd}</th>
                          <th className="py-1.5 text-right font-medium">{t.colPts}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-pitch-200/70 dark:divide-pitch-800/70">
                        {groupStanding.standings.map(row => {
                          const team = teamsMap[row.teamId];
                          return (
                            <tr key={row.teamId}>
                              <td className="py-2 pr-2">
                                <div className="flex items-center gap-1.5">
                                  <span
                                    className={`h-2 w-2 rounded-full ${zoneDotMap[row.zone]}`}
                                  />
                                  <span className="font-mono-num text-zinc-500 dark:text-zinc-400">
                                    {row.rank}
                                  </span>
                                </div>
                              </td>
                              <td className="py-2" title={team?.name ?? row.teamId}>
                                <div className="flex items-center gap-2">
                                  <TeamFlag teamId={row.teamId} size="sm" />
                                  <span className="font-mono-num font-bold text-pitch-950 dark:text-zinc-100">
                                    {row.teamId}
                                  </span>
                                </div>
                              </td>
                              <td className="font-mono-num py-2 text-center text-[11px] text-zinc-500 dark:text-zinc-400">
                                {row.won}-{row.drawn}-{row.lost}
                              </td>
                              <td
                                className={`font-mono-num py-2 text-center text-[11px] font-semibold ${
                                  row.goalDifference > 0
                                    ? 'text-lime-ink dark:text-lime-electric'
                                    : row.goalDifference < 0
                                      ? 'text-danger-ink dark:text-danger-red'
                                      : 'text-zinc-500 dark:text-zinc-400'
                                }`}
                              >
                                {row.goalDifference > 0
                                  ? `+${row.goalDifference}`
                                  : row.goalDifference}
                              </td>
                              <td className="font-mono-num py-2 text-right font-bold text-pitch-950 dark:text-zinc-100">
                                {row.points}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                );
              })}
            </div>
          )}

          {activeSummaryTab === 'MATCHDAYS' && (
            <div className="space-y-4">
              {scenario.groups.map(group => {
                const matchdays = Array.from(
                  new Set(group.matches.map(item => item.matchday)),
                ).sort((a, b) => a - b);
                const groupTitle = getGroupLocalizedLabel(
                  scenario,
                  group.groupId,
                  group.label,
                  language,
                );

                return (
                  <div
                    key={group.groupId}
                    className="rounded-2xl border border-pitch-200 bg-pitch-50/75 p-3 dark:border-pitch-800 dark:bg-pitch-900/70"
                  >
                    <div className="mb-2.5 text-[11px] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                      {groupTitle}
                    </div>

                    <div className="space-y-3">
                      {matchdays.map(md => {
                        const dayMatches = group.matches.filter(
                          item => item.matchday === md,
                        );
                        return (
                          <div key={md} className="space-y-1.5">
                            <div className="text-[10px] font-medium text-zinc-500">
                              {t.matchdayLabel(md)}
                            </div>
                            {dayMatches.map(match => {
                              const current = scoresByMatchId[match.id] ?? {
                                homeScore: match.homeScore,
                                awayScore: match.awayScore,
                              };
                              const isEdited =
                                current.homeScore !== match.homeScore ||
                                current.awayScore !== match.awayScore;
                              const homeTeam = teamsMap[match.home];
                              const awayTeam = teamsMap[match.away];

                              return (
                                <div
                                  key={match.id}
                                  className={`flex items-center justify-between gap-2 rounded-xl border px-2.5 py-2 text-xs ${
                                    isEdited
                                      ? 'border-lime-ink/35 bg-lime-electric/15 dark:border-lime-electric/40 dark:bg-lime-electric/8'
                                      : 'border-pitch-200 bg-white dark:border-pitch-800 dark:bg-pitch-950/75'
                                  }`}
                                >
                                  <div
                                    className="flex min-w-0 flex-1 items-center justify-end gap-1.5"
                                    title={homeTeam?.name ?? match.home}
                                  >
                                    <span className="font-mono-num font-bold text-pitch-950 dark:text-zinc-200">
                                      {match.home}
                                    </span>
                                    <TeamFlag teamId={match.home} size="sm" />
                                  </div>

                                  <div className="flex shrink-0 flex-col items-center px-2">
                                    <span className="font-mono-num text-sm font-bold text-pitch-950 dark:text-zinc-100">
                                      {current.homeScore} - {current.awayScore}
                                    </span>
                                    {isEdited && (
                                      <span className="font-mono-num text-[9px] font-semibold text-lime-ink dark:text-lime-electric">
                                        {t.originalScoreTag(match.homeScore, match.awayScore)}
                                      </span>
                                    )}
                                  </div>

                                  <div
                                    className="flex min-w-0 flex-1 items-center gap-1.5"
                                    title={awayTeam?.name ?? match.away}
                                  >
                                    <TeamFlag teamId={match.away} size="sm" />
                                    <span className="font-mono-num font-bold text-pitch-950 dark:text-zinc-200">
                                      {match.away}
                                    </span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activeSummaryTab === 'KNOCKOUT' && knockoutState && (
            <div className="space-y-2">
              {knockoutState.matches.map(match => {
                const homeTeam = match.homeTeamId ? teamsMap[match.homeTeamId] : null;
                const awayTeam = match.awayTeamId ? teamsMap[match.awayTeamId] : null;
                return (
                  <div
                    key={match.id}
                    className="rounded-xl border border-pitch-200 bg-pitch-50/75 px-3 py-2.5 text-xs dark:border-pitch-800 dark:bg-pitch-900/70"
                  >
                    <div className="mb-1.5 text-[10px] font-medium text-zinc-500">
                      {match.label}
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 flex-1 items-center justify-end gap-1.5">
                        <span
                          className={`truncate font-medium ${
                            match.winnerTeamId === homeTeam?.id
                              ? 'font-semibold text-lime-ink dark:text-lime-electric'
                              : 'text-zinc-700 dark:text-zinc-300'
                          }`}
                        >
                          {homeTeam?.name ?? match.homeLabel}
                        </span>
                        {homeTeam && <TeamFlag teamId={homeTeam.id} size="sm" />}
                      </div>

                      <div className="shrink-0 px-2 text-center">
                        <div className="font-mono-num text-sm font-bold text-pitch-950 dark:text-zinc-100">
                          {match.homeScore} - {match.awayScore}
                        </div>
                        {match.penaltyWinnerId && (
                          <div className="text-[9px] font-semibold text-upset-ink dark:text-upset-amber">
                            Pen: {teamsMap[match.penaltyWinnerId]?.id}
                          </div>
                        )}
                      </div>

                      <div className="flex min-w-0 flex-1 items-center gap-1.5">
                        {awayTeam && <TeamFlag teamId={awayTeam.id} size="sm" />}
                        <span
                          className={`truncate font-medium ${
                            match.winnerTeamId === awayTeam?.id
                              ? 'font-semibold text-lime-ink dark:text-lime-electric'
                              : 'text-zinc-700 dark:text-zinc-300'
                          }`}
                        >
                          {awayTeam?.name ?? match.awayLabel}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Aksi */}
        <div className="shrink-0 border-t border-pitch-200 bg-pitch-50/85 px-5 py-4 dark:border-pitch-800 dark:bg-pitch-950 sm:px-6">
          <div className="flex flex-col gap-2">
            <div className={`grid gap-2 ${!isSurrendered && nextScenario ? 'sm:grid-cols-2' : 'grid-cols-1'}`}>
              {!isSurrendered && (
                <button
                  type="button"
                  onClick={handleShare}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-lime-ink/35 bg-lime-electric/25 px-4 py-2.5 text-xs font-bold text-lime-ink transition hover:bg-lime-electric/40 dark:border-lime-electric/40 dark:bg-lime-electric/15 dark:text-lime-electric dark:hover:bg-lime-electric/25"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>{t.copiedButton}</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-4 w-4" />
                      <span>{t.shareButton}</span>
                    </>
                  )}
                </button>
              )}

              {nextScenario && nextLocalized && (
                <button
                  type="button"
                  onClick={() => selectScenario(nextScenario.id)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-lime-electric px-4 py-2.5 text-xs font-bold text-pitch-950 shadow-sm transition hover:bg-lime-hover"
                >
                  <span className="truncate">
                    {t.nextScenarioPrefix} {nextLocalized.title}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={isSurrendered ? resetScenario : closeResultModal}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-pitch-200 bg-white px-3 py-2 text-xs font-medium text-pitch-950 transition hover:bg-pitch-100 dark:border-pitch-800 dark:bg-pitch-900 dark:text-zinc-200 dark:hover:border-pitch-700"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{isSurrendered ? t.tryWithoutSurrender : t.optimizeAgain}</span>
              </button>
              <button
                type="button"
                onClick={exitScenario}
                className="rounded-xl border border-pitch-200 bg-white px-3 py-2 text-xs font-medium text-pitch-950 transition hover:bg-pitch-100 dark:border-pitch-800 dark:bg-pitch-900 dark:text-zinc-200 dark:hover:border-pitch-700"
              >
                {t.scenarioListButton}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ResultModal;
