'use client';

import React from 'react';
import { TaskDefinition } from '../lib/missions';
import { useLanguage } from '../context/LanguageContext';
import { getMessages } from '../lib/i18n';
import { getHintText } from '../lib/hints';

type Props = {
  task: TaskDefinition;
  taskIndex: number;
  completed: boolean;
  hintLevel: number;
  onHint: () => void;
  onExplain: () => void;
  onNext: () => void;
  onReset: () => void;
  onOpenReference?: (command?: string) => void;
  objectiveText: string;
  description: string;
  goalText: string;
};

export function MissionPanel({ task, taskIndex, completed, hintLevel, onHint, onExplain, onNext, onReset, onOpenReference, objectiveText, description, goalText }: Props) {
  const { t, language } = useLanguage();
  const messages = getMessages(language);

  // Get real hints array for the current mission and language
  let hints: string[] = [];
  try {
    const path = task.translationKey.split('.');
    let node: any = messages;
    for (const key of path) node = node?.[key];
    hints = Array.isArray(node?.hints) ? node.hints : [];
  } catch {}
  const totalHints = hints.length;
  const currentHint = hints[hintLevel - 1];
  const allHintsShown = hintLevel > totalHints;

  return (
    <div className="space-y-4 rounded-3xl border border-slate-700 bg-slate-950/95 p-5 shadow-xl shadow-black/20">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-slate-400">{t('ui.mission')}</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">{goalText}</h2>
        </div>
        <div className="rounded-2xl bg-slate-900 px-3 py-2 text-sm font-medium text-slate-100">{t('ui.step')} {taskIndex + 1}</div>
      </div>
      <div className="rounded-2xl bg-slate-900 p-4 text-slate-200">
        <p className="font-medium text-slate-100">{t('ui.objective')}</p>
        <p className="mt-2 text-sm leading-6">{objectiveText}</p>
      </div>
      <div className="space-y-3">
        <p className="text-sm leading-6 text-slate-300">{description}</p>
        <div className="grid gap-2 sm:grid-cols-2">
          <button
            onClick={onHint}
            className="rounded-2xl bg-slate-800 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-700"
            disabled={allHintsShown || totalHints === 0}
          >
            {t('ui.getHint')} ({Math.min(hintLevel, totalHints)}/{totalHints})
          </button>
          <button onClick={onExplain} className="rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm font-medium text-slate-100 transition hover:border-slate-500">
            {t('ui.explainSolution')}
          </button>
          {onOpenReference && (
            <>
              <button onClick={() => onOpenReference()} className="rounded-2xl bg-blue-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-blue-500">
                {t('reference.openReference')}
              </button>
              <button onClick={() => onOpenReference(task?.id)} className="rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm font-medium text-slate-100 transition hover:border-slate-500">
                {t('reference.learnCommand')}
              </button>
            </>
          )}
        </div>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <button onClick={onReset} className="rounded-2xl bg-amber-600 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-500">
          {t('ui.resetEnvironment')}
        </button>
        <button onClick={onNext} disabled={!completed} className="rounded-2xl bg-teal-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-teal-400 disabled:cursor-not-allowed disabled:opacity-50">
          {t('ui.nextMission')}
        </button>
      </div>

      {/* Hints UI */}
      <div className="mt-4">
        {totalHints > 0 && hintLevel > 0 && hintLevel <= totalHints && (
          <div className="rounded-2xl bg-slate-800 px-4 py-3 text-sm text-white mb-2">
            <span className="font-semibold">{t('ui.hint')} {hintLevel}:</span> {currentHint}
          </div>
        )}
        {totalHints > 0 && hintLevel > totalHints && (
          <div className="rounded-2xl bg-slate-800 px-4 py-3 text-sm text-white mb-2">
            {t('ui.noHints')}
          </div>
        )}
        {totalHints === 0 && (
          <div className="rounded-2xl bg-slate-800 px-4 py-3 text-sm text-white mb-2">
            {t('ui.noHints')}
          </div>
        )}
      </div>

      {completed ? <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">{t('ui.missionCompleted')}</div> : null}
    </div>
  );
}
