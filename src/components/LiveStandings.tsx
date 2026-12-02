import React from 'react';
import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import type { GroupStandings, Team } from '../types';
import { useGameStore } from '../store/gameStore';
import { getTranslations } from '../i18n/translations';
import TeamFlag from './TeamFlag';

interface LiveStandingsProps {
  groupStandings: GroupStandings;
  teamsMap: Record<string, Team>;
  groupLabel: string;
  isLocked?: boolean;
}

const zoneBarMap = {
  QUALIFIED: 'bg-lime-electric',
  PLAYOFF: 'bg-upset-amber',
  ELIMINATED: 'bg-pitch-200 dark:bg-pitch-700',
};

const LiveStandings: React.FC<LiveStandingsProps> = ({
  groupStandings,
  teamsMap,
  groupLabel,
  isLocked = false,
}) => {
  const language = useGameStore(state => state.language);
  const t = getTranslations(language);

  return (
    <section className="min-w-0 rounded-2xl border border-pitch-200 bg-white/90 p-3 shadow-xs dark:border-pitch-800 dark:bg-pitch-900/80 dark:shadow-none sm:p-4">
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1.5">
          <h2 className="truncate text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
            {t.standingsHeading(groupLabel)}
          </h2>
          {isLocked && (
            <span className="inline-flex shrink-0 items-center gap-1 rounded bg-pitch-100 px-1.5 py-0.5 text-[10px] font-medium text-zinc-600 dark:bg-pitch-800 dark:text-zinc-400">
              <Lock className="h-2.5 w-2.5" />
              {t.lockedBadge}
            </span>
          )}
        </div>
        <span className="font-mono-num shrink-0 text-[11px] text-zinc-500 dark:text-zinc-400">
          {t.goalsCount(groupStandings.totalGoals)}
        </span>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-pitch-200 text-[10px] text-zinc-500 uppercase dark:border-pitch-800">
              <th className="py-2 pr-1 pl-2 font-medium sm:pr-1.5 sm:pl-2.5">#</th>
              <th className="py-2 font-medium">{t.colTeam}</th>
              <th className="px-1 py-2 text-center font-medium" title="Played">{t.colPlayed}</th>
              <th className="px-1 py-2 text-center font-medium" title="Win">{t.colWon}</th>
              <th className="px-1 py-2 text-center font-medium" title="Draw">{t.colDrawn}</th>
              <th className="px-1 py-2 text-center font-medium" title="Lose">{t.colLost}</th>
              <th className="px-1 py-2 text-center font-medium" title="Goal Difference">{t.colGd}</th>
              <th className="py-2 pr-1.5 pl-1 text-right font-medium sm:pr-2" title="Points">{t.colPts}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-pitch-200/70 dark:divide-pitch-800/70">
            {groupStandings.standings.map(row => {
              const team = teamsMap[row.teamId];
              const gdDisplay =
                row.goalDifference > 0
                  ? `+${row.goalDifference}`
                  : `${row.goalDifference}`;
              const gdColor =
                row.goalDifference > 0
                  ? 'text-lime-ink dark:text-lime-electric'
                  : row.goalDifference < 0
                    ? 'text-danger-ink dark:text-danger-red'
                    : 'text-zinc-500 dark:text-zinc-400';

              return (
                <motion.tr
                  key={row.teamId}
                  layout
                  transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                  className="relative bg-transparent"
                >
                  <td className="relative py-2 pr-1 pl-2.5 sm:pr-1.5 sm:pl-3">
                    <span
                      className={`absolute top-1.5 bottom-1.5 left-0 w-1 rounded-full ${zoneBarMap[row.zone]}`}
                    />
                    <span className="font-mono-num font-semibold text-zinc-700 dark:text-zinc-300">
                      {row.rank}
                    </span>
                  </td>
                  <td className="py-2 pr-1" title={team?.name ?? row.teamId}>
                    <div className="flex items-center gap-1 sm:gap-1.5">
                      <TeamFlag teamId={row.teamId} size="sm" />
                      <span className="font-mono-num text-[11px] font-bold tracking-tight text-pitch-950 dark:text-zinc-100 sm:text-xs">
                        {row.teamId}
                      </span>
                      <span className="font-mono-num rounded bg-pitch-100 px-1 py-0.5 text-[8px] text-zinc-600 dark:bg-pitch-800 dark:text-zinc-400 sm:text-[9px]">
                        #{row.fifaRank}
                      </span>
                    </div>
                  </td>
                  <td className="font-mono-num px-1 py-2 text-center text-zinc-500 dark:text-zinc-400">
                    {row.played}
                  </td>
                  <td className="font-mono-num px-1 py-2 text-center text-zinc-700 dark:text-zinc-300">
                    {row.won}
                  </td>
                  <td className="font-mono-num px-1 py-2 text-center text-zinc-500 dark:text-zinc-400">
                    {row.drawn}
                  </td>
                  <td className="font-mono-num px-1 py-2 text-center text-zinc-400 dark:text-zinc-500">
                    {row.lost}
                  </td>
                  <td className={`font-mono-num px-1 py-2 text-center font-semibold ${gdColor}`}>
                    {gdDisplay}
                  </td>
                  <td className="font-mono-num py-2 pr-1.5 pl-1 text-right text-sm font-bold text-pitch-950 dark:text-zinc-100 sm:pr-2">
                    {row.points}
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Legenda Zona Ringkas */}
      <div className="mt-3 flex items-center gap-4 border-t border-pitch-200/70 pt-2.5 text-[11px] text-zinc-500 dark:border-pitch-800">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-lime-electric ring-1 ring-lime-ink/25 dark:ring-0" />
          {t.zoneQualified}
        </span>
        {groupStandings.standings.some(item => item.zone === 'PLAYOFF') && (
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-upset-amber" />
            {t.zonePlayoff}
          </span>
        )}
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-pitch-200 dark:bg-pitch-700" />
          {t.zoneEliminated}
        </span>
      </div>
    </section>
  );
};

export default LiveStandings;
