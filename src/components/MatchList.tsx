import React, { useState } from 'react';
import { Lock, Minus, Plus, RotateCcw } from 'lucide-react';
import type {
  MatchRealityCost,
  MatchScore,
  ScenarioGroup,
  ScenarioMatch,
  Team,
} from '../types';
import { useGameStore } from '../store/gameStore';
import { getTranslations, type Translations } from '../i18n/translations';
import TeamFlag from './TeamFlag';

interface MatchListProps {
  group: ScenarioGroup;
  teamsMap: Record<string, Team>;
  scoresByMatchId: Record<string, MatchScore>;
  matchCosts: Record<string, MatchRealityCost>;
  onAdjustScore: (matchId: string, side: 'home' | 'away', delta: number) => void;
  onResetMatch: (matchId: string) => void;
}

function getCostBadge(cost: MatchRealityCost | undefined, t: Translations) {
  if (!cost || cost.tag === 'ORIGINAL' || cost.totalCost === 0) {
    return {
      text: t.costOriginal,
      className:
        'bg-pitch-100 text-zinc-500 border-pitch-200 dark:bg-pitch-950 dark:text-zinc-500 dark:border-pitch-800',
    };
  }
  if (cost.tag === 'UPSET') {
    return {
      text: t.costUpset(cost.totalCost),
      className:
        'bg-danger-red/20 text-danger-ink border-danger-ink/30 dark:bg-danger-red/15 dark:text-danger-red dark:border-danger-red/35',
    };
  }
  if (cost.tag === 'ANOMALY') {
    return {
      text: t.costAnomaly(cost.totalCost),
      className:
        'bg-danger-red/25 text-danger-ink border-danger-ink/35 dark:bg-danger-red/20 dark:text-danger-red dark:border-danger-red/40',
    };
  }
  if (cost.tag === 'DRAW') {
    return {
      text: t.costDraw(cost.totalCost),
      className:
        'bg-upset-amber/25 text-upset-ink border-upset-ink/25 dark:bg-upset-amber/12 dark:text-upset-amber dark:border-upset-amber/35',
    };
  }
  return {
    text: t.costEdit(cost.totalCost),
    className:
      'bg-lime-electric/25 text-lime-ink border-lime-ink/25 dark:bg-lime-electric/12 dark:text-lime-electric dark:border-lime-electric/35',
  };
}

const CompactMatchCard: React.FC<{
  match: ScenarioMatch;
  homeTeam: Team | undefined;
  awayTeam: Team | undefined;
  score: MatchScore;
  cost: MatchRealityCost | undefined;
  showMatchdayTag: boolean;
  isLocked: boolean;
  resetDisabled: boolean;
  t: Translations;
  onAdjustScore: (matchId: string, side: 'home' | 'away', delta: number) => void;
  onResetMatch: (matchId: string) => void;
}> = ({
  match,
  homeTeam,
  awayTeam,
  score,
  cost,
  showMatchdayTag,
  isLocked,
  resetDisabled,
  t,
  onAdjustScore,
  onResetMatch,
}) => {
  const badge = getCostBadge(cost, t);
  const isUpset = cost?.isUpset ?? false;
  const isEdited =
    score.homeScore !== match.homeScore || score.awayScore !== match.awayScore;

  return (
    <div
      className={`rounded-xl border px-2.5 py-2 transition-colors ${
        isLocked
          ? 'border-pitch-200/70 bg-pitch-100/60 opacity-75 dark:border-pitch-800/70 dark:bg-pitch-900/35'
          : isUpset
            ? 'border-danger-red/60 bg-white shadow-xs dark:border-danger-red/45 dark:bg-pitch-850 dark:shadow-none'
            : isEdited
              ? 'border-lime-ink/40 bg-white shadow-xs dark:border-lime-electric/40 dark:bg-pitch-900 dark:shadow-none'
              : 'border-pitch-200 bg-white/95 hover:border-pitch-700/40 dark:border-pitch-800 dark:bg-pitch-900/65 dark:hover:border-pitch-700'
      }`}
    >
      {/* Meta baris atas */}
      <div className="mb-1.5 flex items-center justify-between gap-1.5">
        <div className="flex items-center gap-1.5 text-[10px] text-zinc-500">
          {showMatchdayTag && (
            <span className="font-mono-num rounded bg-pitch-100 px-1 py-0.5 text-[9px] font-semibold text-zinc-700 dark:bg-pitch-800 dark:text-zinc-300">
              MD{match.matchday}
            </span>
          )}
          {isLocked && <Lock className="h-2.5 w-2.5 text-zinc-400 dark:text-zinc-500" />}
          <span className="font-mono-num">
            #{homeTeam?.fifaRank} vs #{awayTeam?.fifaRank}
          </span>
          {isEdited && (
            <span className="font-mono-num rounded bg-pitch-100 px-1 py-0.5 text-[9px] text-zinc-600 dark:bg-pitch-800 dark:text-zinc-400">
              {match.homeScore}-{match.awayScore}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1">
          {isEdited && !isLocked && (
            <button
              type="button"
              onClick={() => onResetMatch(match.id)}
              disabled={resetDisabled}
              title={
                resetDisabled ? t.resetDisabledAutoResolveTooltip : t.resetMatchTooltip
              }
              aria-label={`Reset ${match.home} vs ${match.away}`}
              className="flex h-5 w-5 items-center justify-center rounded border border-pitch-200 bg-pitch-50 text-zinc-500 transition hover:border-pitch-700/40 hover:text-pitch-950 disabled:cursor-not-allowed disabled:opacity-30 dark:border-pitch-800 dark:bg-pitch-950 dark:text-zinc-400 dark:hover:border-pitch-700 dark:hover:text-zinc-100"
            >
              <RotateCcw className="h-2.5 w-2.5" />
            </button>
          )}
          <span
            className={`font-mono-num rounded border px-1.5 py-0.5 text-[9px] font-semibold leading-none ${badge.className}`}
          >
            {badge.text}
          </span>
        </div>
      </div>

      {/* Baris tunggal padat */}
      <div className="flex items-center justify-between gap-1 sm:gap-1.5">
        <div
          className="flex min-w-0 items-center gap-1 sm:gap-1.5"
          title={homeTeam?.name ?? match.home}
        >
          <TeamFlag teamId={match.home} size="sm" />
          <span className="font-mono-num text-[11px] font-bold tracking-tight text-pitch-950 dark:text-zinc-100 sm:text-xs">
            {match.home}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
          <button
            type="button"
            onClick={() => onAdjustScore(match.id, 'home', -1)}
            disabled={isLocked || score.homeScore <= 0}
            aria-label={`-1 ${match.home}`}
            className="flex h-6 w-6 items-center justify-center rounded-md border border-pitch-200 bg-pitch-50 text-pitch-950 transition active:scale-95 hover:border-lime-ink/40 hover:bg-lime-electric/20 disabled:opacity-30 dark:border-pitch-800 dark:bg-pitch-950 dark:text-zinc-300 dark:hover:border-lime-electric/40 dark:hover:text-lime-electric sm:h-7 sm:w-7"
          >
            <Minus className="h-3 w-3" />
          </button>
          <span className="font-mono-num w-4 text-center text-xs font-bold text-pitch-950 dark:text-zinc-100 sm:w-5 sm:text-sm">
            {score.homeScore}
          </span>
          <button
            type="button"
            onClick={() => onAdjustScore(match.id, 'home', 1)}
            disabled={isLocked || score.homeScore >= 15}
            aria-label={`+1 ${match.home}`}
            className="flex h-6 w-6 items-center justify-center rounded-md border border-pitch-200 bg-pitch-50 text-pitch-950 transition active:scale-95 hover:border-lime-ink/40 hover:bg-lime-electric/20 disabled:opacity-30 dark:border-pitch-800 dark:bg-pitch-950 dark:text-zinc-300 dark:hover:border-lime-electric/40 dark:hover:text-lime-electric sm:h-7 sm:w-7"
          >
            <Plus className="h-3 w-3" />
          </button>

          <span className="px-0.5 text-xs font-semibold text-zinc-400 dark:text-zinc-600">:</span>

          <button
            type="button"
            onClick={() => onAdjustScore(match.id, 'away', -1)}
            disabled={isLocked || score.awayScore <= 0}
            aria-label={`-1 ${match.away}`}
            className="flex h-6 w-6 items-center justify-center rounded-md border border-pitch-200 bg-pitch-50 text-pitch-950 transition active:scale-95 hover:border-lime-ink/40 hover:bg-lime-electric/20 disabled:opacity-30 dark:border-pitch-800 dark:bg-pitch-950 dark:text-zinc-300 dark:hover:border-lime-electric/40 dark:hover:text-lime-electric sm:h-7 sm:w-7"
          >
            <Minus className="h-3 w-3" />
          </button>
          <span className="font-mono-num w-4 text-center text-xs font-bold text-pitch-950 dark:text-zinc-100 sm:w-5 sm:text-sm">
            {score.awayScore}
          </span>
          <button
            type="button"
            onClick={() => onAdjustScore(match.id, 'away', 1)}
            disabled={isLocked || score.awayScore >= 15}
            aria-label={`+1 ${match.away}`}
            className="flex h-6 w-6 items-center justify-center rounded-md border border-pitch-200 bg-pitch-50 text-pitch-950 transition active:scale-95 hover:border-lime-ink/40 hover:bg-lime-electric/20 disabled:opacity-30 dark:border-pitch-800 dark:bg-pitch-950 dark:text-zinc-300 dark:hover:border-lime-electric/40 dark:hover:text-lime-electric sm:h-7 sm:w-7"
          >
            <Plus className="h-3 w-3" />
          </button>
        </div>

        <div
          className="flex min-w-0 items-center justify-end gap-1 sm:gap-1.5"
          title={awayTeam?.name ?? match.away}
        >
          <span className="font-mono-num text-[11px] font-bold tracking-tight text-pitch-950 dark:text-zinc-100 sm:text-xs">
            {match.away}
          </span>
          <TeamFlag teamId={match.away} size="sm" />
        </div>
      </div>
    </div>
  );
};

const MatchList: React.FC<MatchListProps> = ({
  group,
  teamsMap,
  scoresByMatchId,
  matchCosts,
  onAdjustScore,
  onResetMatch,
}) => {
  const language = useGameStore(state => state.language);
  const hasAutoResolved = useGameStore(state => state.hasAutoResolved);
  const t = getTranslations(language);
  const [teamFilter, setTeamFilter] = useState<string>('ALL');

  const showFilterBar = group.matches.length > 6;
  const activeFilter =
    teamFilter === 'ALL' ||
    teamFilter === 'EDITED' ||
    group.teams.some(team => team.id === teamFilter)
      ? teamFilter
      : 'ALL';

  const editedCount = group.matches.filter(match => {
    const score = scoresByMatchId[match.id];
    return (
      score != null &&
      (score.homeScore !== match.homeScore || score.awayScore !== match.awayScore)
    );
  }).length;

  const visibleMatches = group.matches.filter(match => {
    if (activeFilter === 'ALL') return true;
    if (activeFilter === 'EDITED') {
      const score = scoresByMatchId[match.id];
      return (
        score != null &&
        (score.homeScore !== match.homeScore || score.awayScore !== match.awayScore)
      );
    }
    return match.home === activeFilter || match.away === activeFilter;
  });

  const isFilteredView = activeFilter !== 'ALL';
  const matchdays = Array.from(
    new Set(visibleMatches.map(match => match.matchday)),
  ).sort((a, b) => a - b);

  return (
    <div className="min-w-0 space-y-2.5">
      {group.isLocked && (
        <div className="flex items-center gap-2 rounded-xl border border-pitch-200 bg-pitch-100/80 px-3 py-2 text-xs text-zinc-600 dark:border-pitch-800 dark:bg-pitch-900/70 dark:text-zinc-400">
          <Lock className="h-3.5 w-3.5 shrink-0 text-zinc-400 dark:text-zinc-500" />
          <span>{t.lockedGroupNotice}</span>
        </div>
      )}

      {showFilterBar && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setTeamFilter('ALL')}
            className={`shrink-0 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
              activeFilter === 'ALL'
                ? 'border-pitch-950 bg-pitch-950 text-lime-electric dark:border-lime-electric dark:bg-lime-electric dark:text-pitch-950'
                : 'border-pitch-200 bg-white text-zinc-600 hover:border-pitch-700/40 dark:border-pitch-800 dark:bg-pitch-900/80 dark:text-zinc-400 dark:hover:border-pitch-700 dark:hover:text-zinc-200'
            }`}
          >
            {t.filterAllMatches(group.matches.length)}
          </button>

          {group.teams.map(team => {
            const selected = activeFilter === team.id;
            return (
              <button
                key={team.id}
                type="button"
                onClick={() => setTeamFilter(team.id)}
                title={team.name}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                  selected
                    ? 'border-pitch-950 bg-pitch-950 text-lime-electric dark:border-lime-electric dark:bg-lime-electric dark:text-pitch-950'
                    : 'border-pitch-200 bg-white text-zinc-700 hover:border-pitch-700/40 dark:border-pitch-800 dark:bg-pitch-900/80 dark:text-zinc-300 dark:hover:border-pitch-700'
                }`}
              >
                <TeamFlag teamId={team.id} size="sm" />
                <span className="font-mono-num">{team.id}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setTeamFilter('EDITED')}
            className={`shrink-0 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
              activeFilter === 'EDITED'
                ? 'border-lime-ink/40 bg-lime-electric/25 text-lime-ink dark:border-lime-electric/50 dark:bg-lime-electric/15 dark:text-lime-electric'
                : 'border-pitch-200 bg-white text-zinc-600 hover:border-pitch-700/40 dark:border-pitch-800 dark:bg-pitch-900/80 dark:text-zinc-400 dark:hover:border-pitch-700 dark:hover:text-zinc-200'
            }`}
          >
            {t.filterEditedMatches(editedCount)}
          </button>
        </div>
      )}

      {visibleMatches.length === 0 ? (
        <div className="rounded-xl border border-pitch-200 bg-white/80 px-4 py-6 text-center text-xs text-zinc-500 dark:border-pitch-800 dark:bg-pitch-900/50">
          {t.noMatchesInFilter}
        </div>
      ) : isFilteredView ? (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {visibleMatches.map(match => (
            <CompactMatchCard
              key={match.id}
              match={match}
              homeTeam={teamsMap[match.home]}
              awayTeam={teamsMap[match.away]}
              score={
                scoresByMatchId[match.id] ?? {
                  homeScore: match.homeScore,
                  awayScore: match.awayScore,
                }
              }
              cost={matchCosts[match.id]}
              showMatchdayTag
              isLocked={Boolean(group.isLocked || match.locked)}
              resetDisabled={hasAutoResolved}
              t={t}
              onAdjustScore={onAdjustScore}
              onResetMatch={onResetMatch}
            />
          ))}
        </div>
      ) : (
        matchdays.map(matchday => {
          const dayMatches = visibleMatches.filter(match => match.matchday === matchday);

          return (
            <div key={matchday} className="space-y-1.5">
              <div className="px-0.5 text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                {t.matchdayLabel(matchday)}
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {dayMatches.map(match => (
                  <CompactMatchCard
                    key={match.id}
                    match={match}
                    homeTeam={teamsMap[match.home]}
                    awayTeam={teamsMap[match.away]}
                    score={
                      scoresByMatchId[match.id] ?? {
                        homeScore: match.homeScore,
                        awayScore: match.awayScore,
                      }
                    }
                    cost={matchCosts[match.id]}
                    showMatchdayTag={false}
                    isLocked={Boolean(group.isLocked || match.locked)}
                    resetDisabled={hasAutoResolved}
                    t={t}
                    onAdjustScore={onAdjustScore}
                    onResetMatch={onResetMatch}
                  />
                ))}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default MatchList;
