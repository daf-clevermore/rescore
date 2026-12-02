import React, { useState } from 'react';

interface TooltipProps {
  content: string;
  children: React.ReactNode;
  align?: 'left' | 'center' | 'right';
}

const alignClassMap = {
  left: 'left-0',
  center: 'left-1/2 -translate-x-1/2',
  right: 'right-0',
};

const Tooltip: React.FC<TooltipProps> = ({ content, children, align = 'left' }) => {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative inline-flex max-w-full min-w-0"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}

      {open && (
        <div
          role="tooltip"
          className={`pointer-events-none absolute top-full z-50 mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-xl border border-pitch-200 bg-white/95 px-3 py-2 text-left text-xs leading-relaxed font-normal text-zinc-700 shadow-xl backdrop-blur-md dark:border-pitch-700 dark:bg-pitch-900/95 dark:text-zinc-200 sm:w-80 ${alignClassMap[align]}`}
        >
          {content}
        </div>
      )}
    </div>
  );
};

export default Tooltip;
