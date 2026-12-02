import React from 'react';
import { getIsoCodeForTeam } from '../data/teamsCatalog';

interface TeamFlagProps {
  teamId: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeClassMap = {
  sm: 'h-3.5 w-5',
  md: 'h-4 w-6',
  lg: 'h-5 w-7',
};

const TeamFlag: React.FC<TeamFlagProps> = ({ teamId, size = 'md', className = '' }) => {
  const isoCode = getIsoCodeForTeam(teamId);

  return (
    <span
      className={`fi fi-${isoCode} fis-reset inline-block shrink-0 rounded-[3px] bg-cover bg-center ring-1 ring-black/15 dark:ring-white/15 ${sizeClassMap[size]} ${className}`}
      aria-hidden="true"
    />
  );
};

export default TeamFlag;
