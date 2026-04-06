'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { LanguageProvider, useLanguage } from '../context/LanguageContext';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { MissionPanel } from '../components/MissionPanel';
import { ProgressBar } from '../components/ProgressBar';
import { Terminal } from '../components/Terminal';
import { CommandReference } from '../components/CommandReference';
import { curriculum, getTaskById, createTaskEnvironment, getAllTasks } from '../lib/missions';
import { getMessages } from '../lib/i18n';
import { runShellCommand } from '../lib/commands/commandHandlers';
import { loadProgress, saveProgress } from '../lib/storage';
import {
  getHintText,
  getTaskDescription,
  getTaskGoal,
  getObjectiveText,
  getTaskSolution,
  getTaskTitle,
} from '../lib/hints';

type OutputLine = { text: string; type: 'output' | 'error' | 'info' };

function TrainerApp() {
  const { language, t } = useLanguage();
  const messages = useMemo(() => getMessages(language), [language]);

  const [mode, setMode] = useState<'learn' | 'practice' | 'sandbox'>('learn');
  const [taskIndex, setTaskIndex] = useState(0);
  const [cwd, setCwd] = useState('/home/user');
  const [fs, setFs] = useState(createTaskEnvironment('whatIsTerminal').fs);
  const [history, setHistory] = useState<string[]>([]);
  const [outputLines, setOutputLines] = useState<OutputLine[]>([{ text: t('terminal.welcome'), type: 'info' }]);
  const [hintLevel, setHintLevel] = useState(1);
  const [solutionVisible, setSolutionVisible] = useState(false);
  const [lastCommand, setLastCommand] = useState('');
  const [lastOutput, setLastOutput] = useState('');
  const [completed, setCompleted] = useState(false);
  const [commandReferenceOpen, setCommandReferenceOpen] = useState(false);
  const [referenceCommand, setReferenceCommand] = useState<string | undefined>();

  const openCommandReference = (command?: string) => {
    setReferenceCommand(command);
    setCommandReferenceOpen(true);
  };

  const closeCommandReference = () => {
    setCommandReferenceOpen(false);
    setReferenceCommand(undefined);
  };

  const allTasks = getAllTasks();
  const activeTask = allTasks[taskIndex];

  useEffect(() => {
    const progress = loadProgress();
    if (progress) {
      try {
        const data = JSON.parse(progress) as { taskIndex: number };
        if (typeof data.taskIndex === 'number' && data.taskIndex >= 0 && data.taskIndex < allTasks.length) {
          setTaskIndex(data.taskIndex);
          const env = createTaskEnvironment(allTasks[data.taskIndex].id);
          setCwd(env.cwd);
          setFs(env.fs);
        }
      } catch {
        // ignore parse errors
      }
    }
  }, []);

  useEffect(() => {
    saveProgress({ taskIndex });
  }, [taskIndex]);

  useEffect(() => {
    const env = createTaskEnvironment(activeTask.id);
    setCwd(env.cwd);
    setFs(env.fs);
    setHistory([]);
    setOutputLines([{ text: t('terminal.welcome'), type: 'info' }]);
    setHintLevel(1);
    setSolutionVisible(false);
    setLastCommand('');
    setLastOutput('');
    setCompleted(false);
  }, [activeTask.id, t]);

  useEffect(() => {
    const done = activeTask.check({ cwd, lastCommand, fs, output: lastOutput });
    setCompleted(done);
  }, [activeTask, cwd, lastCommand, fs, lastOutput]);

  const handleCommand = (command: string) => {
    const env = {
      cwd,
      fs,
      history,
      user: 'user',
      groups: ['users'],
      services: {},
      containers: [],
      language,
      lastCommand: command,
    };
    const result = runShellCommand(command, env);
    const nextLines: OutputLine[] = [];

    nextLines.push({ text: `${t('terminal.bashPrompt')}${command}`, type: 'info' });
    if (command === 'clear') {
      setOutputLines([]);
    } else if (result.error) {
      nextLines.push({ text: result.error, type: 'error' });
      setOutputLines((prev: OutputLine[]) => [...prev, ...nextLines]);
    } else if (result.output) {
      nextLines.push({ text: result.output, type: 'output' });
      setOutputLines((prev: OutputLine[]) => [...prev, ...nextLines]);
    } else {
      setOutputLines((prev: OutputLine[]) => [...prev, ...nextLines]);
    }

    setCwd(result.cwd);
    setFs(result.fs);
    setHistory(result.history);
    setLastCommand(command);
    setLastOutput(result.output || '');
    setSolutionVisible(false);
  };

  const handleHint = () => setHintLevel((level: number) => Math.min(level + 1, 3));
  const handleExplain = () => setSolutionVisible(true);
  const handleReset = () => {
    const env = createTaskEnvironment(activeTask.id);
    setCwd(env.cwd);
    setFs(env.fs);
    setHistory([]);
    setOutputLines([{ text: t('terminal.environmentReset'), type: 'info' }]);
    setHintLevel(1);
    setSolutionVisible(false);
    setCompleted(false);
    setLastCommand('');
    setLastOutput('');
  };
  const handleNext = () => {
    if (!completed) return;
    const nextIndex = Math.min(taskIndex + 1, allTasks.length - 1);
    setTaskIndex(nextIndex);
  };

  return (
    <div className="min-h-screen bg-[#07111f] text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-4 rounded-3xl border border-slate-800 bg-slate-950/95 p-6 shadow-xl shadow-black/20 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">{t('ui.appTitle')}</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">{t('ui.topPanel')}</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">{t('ui.ready')}</p>
          </div>
          <div className="flex flex-col gap-3 sm:items-end">
            <div className="flex gap-2">
              <LanguageSwitcher />
              <button
                onClick={() => openCommandReference()}
                className="rounded-2xl bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-700 transition-colors"
              >
                {t('reference.title')}
              </button>
            </div>
            <div className="rounded-2xl bg-slate-900 px-4 py-3 text-sm text-slate-200 shadow-inner shadow-black/20">
              {t('ui.mode')}:
              <div className="mt-2 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setMode('learn')}
                  className={`rounded-2xl px-3 py-2 text-xs font-semibold ${mode === 'learn' ? 'bg-teal-500 text-slate-950' : 'bg-slate-800 text-slate-300'}`}
                >
                  {t('ui.learnMode')}
                </button>
                <button
                  type="button"
                  onClick={() => setMode('practice')}
                  className={`rounded-2xl px-3 py-2 text-xs font-semibold ${mode === 'practice' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'}`}
                >
                  {t('ui.practiceMode')}
                </button>
                <button
                  type="button"
                  onClick={() => setMode('sandbox')}
                  className={`rounded-2xl px-3 py-2 text-xs font-semibold ${mode === 'sandbox' ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-300'}`}
                >
                  {t('ui.sandboxMode')}
                </button>
              </div>
            </div>
          </div>
        </header>

        <div className="grid gap-6 xl:grid-cols-[1.8fr_1fr]">
          <div className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-3xl border border-slate-700 bg-slate-950/95 p-5 shadow-xl shadow-black/20">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{t('ui.progress')}</p>
                    <p className="mt-1 text-xl font-semibold">{getTaskTitle(activeTask, messages)}</p>
                  </div>
                  <div className="rounded-2xl bg-slate-900 px-3 py-2 text-sm text-slate-100">{taskIndex + 1}/{allTasks.length}</div>
                </div>
                <div className="mt-4">
                  <ProgressBar current={taskIndex + (completed ? 1 : 0)} total={allTasks.length} />
                </div>
              </div>
              <div className="rounded-3xl border border-slate-700 bg-slate-950/95 p-5 shadow-xl shadow-black/20">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{t('ui.mission')}</p>
                    <p className="mt-1 text-lg font-semibold text-white">{getTaskTitle(activeTask, messages)}</p>
                  </div>
                  <div className="rounded-2xl bg-slate-900 px-3 py-2 text-sm text-slate-100">{completed ? t('ui.success') : t('ui.error')}</div>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-300">{getTaskDescription(activeTask, messages)}</p>
              </div>
            </div>

            <Terminal
              cwd={cwd}
              outputLines={outputLines}
              history={history}
              onSubmit={handleCommand}
              onClear={() => setOutputLines([])}
              promptLabel={t('ui.commandPrompt')}
              title={t('ui.terminal')}
              clearLabel={t('ui.clearTerminal')}
            />
          </div>

          <MissionPanel
            task={activeTask}
            taskIndex={taskIndex}
            completed={completed}
            hintLevel={hintLevel}
            onHint={handleHint}
            onExplain={handleExplain}
            onNext={handleNext}
            onReset={handleReset}
            onOpenReference={openCommandReference}
            objectiveText={getObjectiveText(activeTask, messages)}
            description={getTaskDescription(activeTask, messages)}
            goalText={getTaskGoal(activeTask, messages)}
          />
        </div>

        <div className="rounded-3xl border border-slate-700 bg-slate-950/95 p-6 shadow-xl shadow-black/20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-white">{t('ui.hint')}</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{getHintText(activeTask, hintLevel, messages)}</p>
            </div>
            {solutionVisible ? (
              <div className="rounded-3xl bg-slate-900 p-4 text-sm text-slate-200">
                <p className="font-semibold">{t('ui.solutionExplanation')}</p>
                <p className="mt-2 text-slate-300">{getTaskSolution(activeTask, messages)}</p>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <CommandReference
        isOpen={commandReferenceOpen}
        onClose={closeCommandReference}
        initialCommand={referenceCommand}
      />
    </div>
  );
}

export default function Page() {
  return (
    <LanguageProvider>
      <TrainerApp />
    </LanguageProvider>
  );
}
