import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Flag } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { getTranslations } from '../i18n/translations';

const SurrenderModal: React.FC = () => {
  const showSurrenderModal = useGameStore(state => state.showSurrenderModal);
  const language = useGameStore(state => state.language);
  const closeSurrenderModal = useGameStore(state => state.closeSurrenderModal);
  const surrenderScenario = useGameStore(state => state.surrenderScenario);

  if (!showSurrenderModal) return null;

  const t = getTranslations(language);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={closeSurrenderModal}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.16 }}
        onClick={event => event.stopPropagation()}
        className="w-full max-w-md rounded-3xl border border-pitch-200 bg-white p-5 text-pitch-950 shadow-2xl dark:border-pitch-800 dark:bg-pitch-950 dark:text-zinc-100 sm:p-6"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-danger-ink/25 bg-danger-red/20 text-danger-ink dark:border-danger-red/35 dark:bg-danger-red/15 dark:text-danger-red">
            <Flag className="h-5 w-5" />
          </div>
          <h2 className="text-base font-bold tracking-tight">
            {t.surrenderModalTitle}
          </h2>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
          {t.surrenderModalDesc}
        </p>

        <div className="mt-3 flex items-start gap-2 rounded-xl border border-upset-ink/25 bg-upset-amber/20 p-3 text-xs text-upset-ink dark:border-upset-amber/35 dark:bg-upset-amber/12 dark:text-upset-amber">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{t.surrenderModalWarning}</span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={closeSurrenderModal}
            className="rounded-xl border border-pitch-200 bg-pitch-50 px-3 py-2.5 text-xs font-semibold text-pitch-950 transition hover:bg-pitch-100 dark:border-pitch-800 dark:bg-pitch-900 dark:text-zinc-200 dark:hover:border-pitch-700"
          >
            {t.surrenderCancel}
          </button>
          <button
            type="button"
            onClick={() => surrenderScenario()}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-danger-red px-3 py-2.5 text-xs font-bold text-pitch-950 transition hover:brightness-105"
          >
            <Flag className="h-3.5 w-3.5" />
            <span>{t.surrenderConfirm}</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default SurrenderModal;
