import React, { useState } from 'react';
import { Minus, Plus, Trophy } from 'lucide-react';
import type {
  KnockoutRound,
  KnockoutState,
  MatchRealityCost,
  ResolvedKnockoutMatch,
  Team,
} from '../types';
import { useGameStore } from '../store/gameStore';
import { getTranslations, type Translations } from '../i18n/translations';
import TeamFlag from './TeamFlag';

interface KnockoutViewProps {
  knockoutState: KnockoutState;
  teamsMap: Record<string, Team>;
  matchCosts: Record<string, MatchRealityCost>;
  onAdjustScore: (matchId: string, side: 'home' | 'away', delta: number) => void;
  onSelectPenaltyWinner: (matchId: string, teamId: string) => void;
}

const roundOrder: KnockoutRound[] = ['R16', 'QF', 'SF', 'FINAL'];

const KnockoutMatchCard: React.FC<{
  match: ResolvedKnockoutMatch;
  teamsMap: Record<string, Team>;
  cost: MatchRealityCost | undefined;
  t: Translations;
  onAdjustScore: (matchId: string, side: 'home' | 'away', delta: number) => void;
  onSelectPenaltyWinner: (matchId: string, teamId: string) => void;
}> = ({ match, teamsMap, cost, t, onAdjustScore, onSelectPenaltyWinner }) => {
  const homeTeam = match.homeTeamId ? teamsMap[match.homeTeamId] : null;
  const awayTeam = match.awayTeamId ? teamsMap[match.awayTeamId] : null;
  const isReady = Boolean(homeTeam && awayTeam);
  const totalCost = cost?.totalCost ?? 0;

  return (
    <div
      className={`rounded-xl border p-2.5 transition ${
        cost?.isUpset
          ? 'border-danger-red/55 bg-white shadow-xs dark:border-danger-red/45 dark:bg-pitch-850 dark:shadow-none'
          : 'border-pitch-200 bg-white/95 dark:border-pitch-800 dark:bg-pitch-900/70'
      }`}
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-[10px] font-medium text-zinc-500 dark:text-zinc-400">
          {match.label}
        </span>
        {isReady ? (
          <span
            className={`font-mono-num rounded border px-1.5 py-0.5 text-[9px] font-semibold leading-none ${
              totalCost === 0
                ? 'border-pitch-200 bg-pitch-100 text-zinc-500 dark:border-pitch-800 dark:bg-pitch-950'
                : cost?.tag === 'PENALTY_UPSET'
                  ? 'border-upset-ink/25 bg-upset-amber/25 text-upset-ink dark:border-upset-amber/35 dark:bg-upset-amber/12 dark:text-upset-amber'
                  : cost?.isUpset
                    ? 'border-danger-ink/30 bg-danger-red/20 text-danger-ink dark:border-danger-red/35 dark:bg-danger-red/15 dark:text-danger-red'
                    : 'border-upset-ink/25 bg-upset-amber/20 text-upset-ink dark:border-upset-amber/30 dark:bg-upset-amber/10 dark:text-upset-amber'
            }`}
          >
            {totalCost === 0
              ? t.costZero
              : cost?.tag === 'PENALTY_UPSET'
                ? t.costPenalty(totalCost)
                : cost?.isUpset
                  ? t.costUpset(totalCost)
                  : t.costDraw(totalCost)}
          </span>
        ) : (
          <span className="text-[10px] text-zinc-400 dark:text-zinc-600">
            {t.waitingTeam}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between gap-1 sm:gap-1.5">
        <div
          className="flex min-w-0 items-center gap-1 sm:gap-1.5"
          title={homeTeam?.name ?? match.homeLabel}
        >
          {homeTeam ? (
            <TeamFlag teamId={homeTeam.id} size="sm" />
          ) : (
            <span className="h-3.5 w-5 shrink-0 rounded-[3px] bg-pitch-200 dark:bg-pitch-800" />
          )}
          <span
            className={`truncate text-[11px] font-bold sm:text-xs ${
              homeTeam
                ? match.winnerTeamId === homeTeam.id
                  ? 'font-mono-num text-lime-ink dark:text-lime-electric'
                  : 'font-mono-num text-pitch-950 dark:text-zinc-100'
                : 'font-normal text-zinc-400 dark:text-zinc-500'
            }`}
          >
            {homeTeam ? homeTeam.id : match.homeLabel}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
          <button
            type="button"
            disabled={!isReady || match.homeScore <= 0}
            onClick={() => onAdjustScore(match.id, 'home', -1)}
            className="flex h-6 w-6 items-center justify-center rounded-md border border-pitch-200 bg-pitch-50 text-pitch-950 transition active:scale-95 hover:border-lime-ink/40 disabled:opacity-30 dark:border-pitch-800 dark:bg-pitch-950 dark:text-zinc-300 dark:hover:border-lime-electric/40 sm:h-7 sm:w-7"
          >
            <Minus className="h-3 w-3" />
          </button>
          <span className="font-mono-num w-4 text-center text-xs font-bold text-pitch-950 dark:text-zinc-100 sm:w-5 sm:text-sm">
            {isReady ? match.homeScore : '-'}
          </span>
          <button
            type="button"
            disabled={!isReady || match.homeScore >= 15}
            onClick={() => onAdjustScore(match.id, 'home', 1)}
            className="flex h-6 w-6 items-center justify-center rounded-md border border-pitch-200 bg-pitch-50 text-pitch-950 transition active:scale-95 hover:border-lime-ink/40 disabled:opacity-30 dark:border-pitch-800 dark:bg-pitch-950 dark:text-zinc-300 dark:hover:border-lime-electric/40 sm:h-7 sm:w-7"
          >
            <Plus className="h-3 w-3" />
          </button>

          <span className="px-0.5 text-xs font-semibold text-zinc-400 dark:text-zinc-600">:</span>

          <button
            type="button"
            disabled={!isReady || match.awayScore <= 0}
            onClick={() => onAdjustScore(match.id, 'away', -1)}
            className="flex h-6 w-6 items-center justify-center rounded-md border border-pitch-200 bg-pitch-50 text-pitch-950 transition active:scale-95 hover:border-lime-ink/40 disabled:opacity-30 dark:border-pitch-800 dark:bg-pitch-950 dark:text-zinc-300 dark:hover:border-lime-electric/40 sm:h-7 sm:w-7"
          >
            <Minus className="h-3 w-3" />
          </button>
          <span className="font-mono-num w-4 text-center text-xs font-bold text-pitch-950 dark:text-zinc-100 sm:w-5 sm:text-sm">
            {isReady ? match.awayScore : '-'}
          </span>
          <button
            type="button"
            disabled={!isReady || match.awayScore >= 15}
            onClick={() => onAdjustScore(match.id, 'away', 1)}
            className="flex h-6 w-6 items-center justify-center rounded-md border border-pitch-200 bg-pitch-50 text-pitch-950 transition active:scale-95 hover:border-lime-ink/40 disabled:opacity-30 dark:border-pitch-800 dark:bg-pitch-950 dark:text-zinc-300 dark:hover:border-lime-electric/40 sm:h-7 sm:w-7"
          >
            <Plus className="h-3 w-3" />
          </button>
        </div>

        <div
          className="flex min-w-0 items-center justify-end gap-1 sm:gap-1.5"
          title={awayTeam?.name ?? match.awayLabel}
        >
          <span
            className={`truncate text-[11px] font-bold sm:text-xs ${
              awayTeam
                ? match.winnerTeamId === awayTeam.id
                  ? 'font-mono-num text-lime-ink dark:text-lime-electric'
                  : 'font-mono-num text-pitch-950 dark:text-zinc-100'
                : 'font-normal text-zinc-400 dark:text-zinc-500'
            }`}
          >
            {awayTeam ? awayTeam.id : match.awayLabel}
          </span>
          {awayTeam ? (
            <TeamFlag teamId={awayTeam.id} size="sm" />
          ) : (
            <span className="h-3.5 w-5 shrink-0 rounded-[3px] bg-pitch-200 dark:bg-pitch-800" />
          )}
        </div>
      </div>

      {/* Pilihan Adu Penalti */}
      {isReady && match.needsPenalty && homeTeam && awayTeam && (
        <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-pitch-200 pt-2 dark:border-pitch-800">
          <span className="text-[10px] text-zinc-500 dark:text-zinc-400">
            {t.penaltyLabel}
          </span>
          <div className="grid flex-1 grid-cols-2 gap-1.5">
            {[homeTeam, awayTeam].map(team => {
              const selected = match.penaltyWinnerId === team.id;
              return (
                <button
                  key={team.id}
                  type="button"
                  onClick={() => onSelectPenaltyWinner(match.id, team.id)}
                  className={`flex items-center justify-center gap-1.5 rounded-md border px-2 py-1 text-[11px] font-semibold transition ${
                    selected
                      ? 'border-lime-ink/40 bg-lime-electric/25 text-lime-ink dark:border-lime-electric/50 dark:bg-lime-electric/15 dark:text-lime-electric'
                      : 'border-pitch-200 bg-pitch-50 text-zinc-600 hover:border-pitch-700/40 dark:border-pitch-800 dark:bg-pitch-950 dark:text-zinc-400 dark:hover:border-pitch-700 dark:hover:text-zinc-200'
                  }`}
                >
                  <TeamFlag teamId={team.id} size="sm" />
                  <span className="font-mono-num">{team.id}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

const KnockoutView: React.FC<KnockoutViewProps> = ({
  knockoutState,
  teamsMap,
  matchCosts,
  onAdjustScore,
  onSelectPenaltyWinner,
}) => {
  const language = useGameStore(state => state.language);
  const t = getTranslations(language);
  const [roundFilter, setRoundFilter] = useState<'ALL' | KnockoutRound>('ALL');

  const availableRounds = roundOrder.filter(round =>
    knockoutState.matches.some(item => item.round === round),
  );
  const visibleRounds =
    roundFilter === 'ALL'
      ? availableRounds
      : availableRounds.filter(round => round === roundFilter);

  const champion = knockoutState.championTeamId
    ? teamsMap[knockoutState.championTeamId]
    : null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <button
            type="button"
            onClick={() => setRoundFilter('ALL')}
            className={`shrink-0 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
              roundFilter === 'ALL'
                ? 'border-pitch-950 bg-pitch-950 text-lime-electric dark:border-lime-electric dark:bg-lime-electric dark:text-pitch-950'
                : 'border-pitch-200 bg-white text-zinc-600 hover:border-pitch-700/40 dark:border-pitch-800 dark:bg-pitch-900/80 dark:text-zinc-400 dark:hover:border-pitch-700 dark:hover:text-zinc-200'
            }`}
          >
            {t.allRounds}
          </button>
          {availableRounds.map(round => (
            <button
              key={round}
              type="button"
              onClick={() => setRoundFilter(round)}
              className={`shrink-0 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                roundFilter === round
                  ? 'border-pitch-950 bg-pitch-950 text-lime-electric dark:border-lime-electric dark:bg-lime-electric dark:text-pitch-950'
                  : 'border-pitch-200 bg-white text-zinc-600 hover:border-pitch-700/40 dark:border-pitch-800 dark:bg-pitch-900/80 dark:text-zinc-400 dark:hover:border-pitch-700 dark:hover:text-zinc-200'
              }`}
            >
              {t.roundTitles[round]}
            </button>
          ))}
        </div>

        {champion && (
          <div className="inline-flex items-center gap-2 rounded-xl border border-lime-ink/25 bg-lime-electric/20 px-3 py-1.5 text-xs dark:border-lime-electric/35 dark:bg-lime-electric/12">
            <Trophy className="h-4 w-4 text-upset-ink dark:text-upset-amber" />
            <span className="text-zinc-600 dark:text-zinc-300">{t.championLabel}</span>
            <TeamFlag teamId={champion.id} size="sm" />
            <span className="font-mono-num font-bold text-pitch-950 dark:text-lime-electric">
              {champion.id}
            </span>
          </div>
        )}
      </div>

      <div className="space-y-5">
        {visibleRounds.map(round => {
          const roundMatches = knockoutState.matches.filter(item => item.round === round);

          return (
            <div key={round} className="space-y-2">
              <h2 className="px-0.5 text-[11px] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                {t.roundTitles[round]} ({t.matchesCount(roundMatches.length)})
              </h2>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {roundMatches.map(match => (
                  <KnockoutMatchCard
                    key={match.id}
                    match={match}
                    teamsMap={teamsMap}
                    cost={matchCosts[match.id]}
                    t={t}
                    onAdjustScore={onAdjustScore}
                    onSelectPenaltyWinner={onSelectPenaltyWinner}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default KnockoutView;
