import React from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Coins,
  Gauge,
  GraduationCap,
  Scale,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { getTranslations } from '../i18n/translations';
import { tutorialScenarioId } from '../data/scenarios';

const HowToPlayModal: React.FC = () => {
  const showHowToPlayModal = useGameStore(state => state.showHowToPlayModal);
  const language = useGameStore(state => state.language);
  const closeHowToPlayModal = useGameStore(state => state.closeHowToPlayModal);
  const selectScenario = useGameStore(state => state.selectScenario);

  if (!showHowToPlayModal) return null;

  const t = getTranslations(language);

  const steps = [
    {
      icon: SlidersHorizontal,
      title: t.htpStep1Title,
      body: t.htpStep1Body,
      accent:
        'text-lime-ink bg-lime-electric/25 border-lime-ink/25 dark:text-lime-electric dark:bg-lime-electric/12 dark:border-lime-electric/30',
    },
    {
      icon: Gauge,
      title: t.htpStep2Title,
      body: t.htpStep2Body,
      accent:
        'text-upset-ink bg-upset-amber/25 border-upset-ink/25 dark:text-upset-amber dark:bg-upset-amber/12 dark:border-upset-amber/30',
    },
    {
      icon: Coins,
      title: t.htpStep3Title,
      body: t.htpStep3Body,
      accent:
        'text-danger-ink bg-danger-red/20 border-danger-ink/25 dark:text-danger-red dark:bg-danger-red/12 dark:border-danger-red/30',
    },
    {
      icon: Scale,
      title: t.htpStep4Title,
      body: t.htpStep4Body,
      accent:
        'text-sky-700 bg-sky-500/15 border-sky-500/25 dark:text-sky-300 dark:bg-sky-500/12 dark:border-sky-400/30',
    },
  ];

  const handleStartTutorial = () => {
    closeHowToPlayModal();
    selectScenario(tutorialScenarioId);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-4"
      onClick={closeHowToPlayModal}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.18 }}
        onClick={event => event.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-pitch-200 bg-white text-pitch-950 shadow-2xl dark:border-pitch-800 dark:bg-pitch-950 dark:text-zinc-100"
      >
        <div className="flex items-start justify-between gap-3 border-b border-pitch-200 px-5 py-4 dark:border-pitch-800 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-lime-ink/25 bg-lime-electric/25 text-lime-ink dark:border-lime-electric/35 dark:bg-lime-electric/15 dark:text-lime-electric">
              <BookOpen className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight">{t.htpTitle}</h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">{t.htpSubtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeHowToPlayModal}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-pitch-200 bg-pitch-50 text-zinc-500 transition hover:text-pitch-950 dark:border-pitch-800 dark:bg-pitch-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4 sm:px-6">
          {steps.map(step => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="flex gap-3 rounded-2xl border border-pitch-200/80 bg-pitch-50/75 p-3.5 dark:border-pitch-800 dark:bg-pitch-900/70"
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${step.accent}`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xs font-semibold text-pitch-950 dark:text-zinc-100">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {step.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-2 border-t border-pitch-200 bg-pitch-50/80 px-5 py-4 dark:border-pitch-800 dark:bg-pitch-950 sm:flex-row sm:px-6">
          <button
            type="button"
            onClick={handleStartTutorial}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-lime-electric px-4 py-2.5 text-xs font-bold text-pitch-950 shadow-sm transition hover:bg-lime-hover"
          >
            <GraduationCap className="h-4 w-4" />
            <span>{t.htpPlayTutorial}</span>
          </button>
          <button
            type="button"
            onClick={closeHowToPlayModal}
            className="inline-flex items-center justify-center rounded-xl border border-pitch-200 bg-white px-4 py-2.5 text-xs font-medium text-zinc-700 transition hover:bg-pitch-100 dark:border-pitch-800 dark:bg-pitch-900 dark:text-zinc-200 dark:hover:border-pitch-700"
          >
            {t.htpClose}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default HowToPlayModal;
