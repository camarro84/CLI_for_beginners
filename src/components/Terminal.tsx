'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';

const commands = ['pwd', 'ls', 'cd', 'mkdir', 'rmdir', 'touch', 'cp', 'mv', 'rm', 'cat', 'less', 'head', 'tail', 'echo', 'clear', 'history', 'which', 'find', 'grep', 'sort', 'uniq', 'wc', 'cut', 'tr', 'whoami', 'id', 'groups', 'chmod', 'chown', 'sudo', 'ps', 'top', 'kill', 'killall', 'uname', 'df', 'du', 'free', 'uptime', 'systemctl', 'service', 'ping', 'curl', 'wget', 'ip', 'ss', 'netstat', 'nslookup', 'dig', 'ssh', 'journalctl', 'docker', 'tar', 'zip', 'unzip', 'apt', 'help'];

type OutputLine = { text: string; type: 'output' | 'error' | 'info' };

type Props = {
  cwd: string;
  outputLines: OutputLine[];
  history: string[];
  onSubmit: (command: string) => void;
  onClear: () => void;
  promptLabel: string;
  title: string;
  clearLabel: string;
};

export function Terminal({ cwd, outputLines, history, onSubmit, onClear, promptLabel, title, clearLabel }: Props) {
  const [input, setInput] = useState('');
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    panelRef.current?.scrollTo({ top: panelRef.current.scrollHeight, behavior: 'smooth' });
  }, [outputLines]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const suggestions = useMemo(() => {
    const term = input.trim();
    if (!term) return [];
    return commands.filter((cmd) => cmd.startsWith(term)).slice(0, 6);
  }, [input]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      if (input.trim().length === 0) return;
      onSubmit(input.trim());
      setInput('');
      setHistoryIndex(-1);
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (history.length === 0) return;
      const nextIndex = historyIndex < 0 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex] || '');
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (history.length === 0) return;
      const nextIndex = historyIndex < 0 ? history.length - 1 : Math.min(history.length - 1, historyIndex + 1);
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex] || '');
    }

    if (event.key === 'Tab') {
      event.preventDefault();
      if (suggestions.length > 0) {
        setInput(suggestions[0] + ' ');
      }
    }
  };

  return (
    <div className="rounded-3xl border border-slate-700 bg-slate-950/95 p-4 shadow-xl shadow-black/20">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-slate-400">{title}</p>
          <p className="mt-2 text-xs text-slate-500">{cwd}</p>
        </div>
        <button onClick={onClear} className="rounded-2xl bg-slate-800 px-3 py-2 text-sm text-slate-100 hover:bg-slate-700">
          {clearLabel}
        </button>
      </div>
      <div className="mb-4 h-[340px] overflow-y-auto rounded-3xl border border-slate-800 bg-slate-900 p-4 text-sm leading-6 text-slate-200 scrollbar-thin" ref={panelRef}>
        {outputLines.length === 0 ? <div className="text-slate-500">{promptLabel}</div> : null}
        {outputLines.map((line, index) => (
          <div key={index} className={line.type === 'error' ? 'text-rose-300' : line.type === 'info' ? 'text-slate-400' : 'text-slate-100'}>
            {line.text}
          </div>
        ))}
      </div>
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-4">
        <div className="mb-3 flex flex-wrap gap-2 text-xs text-slate-400">
          {suggestions.map((item) => (
            <span key={item} className="rounded-full bg-slate-800 px-2 py-1">{item}</span>
          ))}
        </div>
        <label className="sr-only">Terminal input</label>
        <div className="flex gap-2">
          <span className="inline-flex items-center rounded-2xl border border-slate-700 bg-slate-950 px-3 text-slate-400">{title === 'Terminal' ? '$' : '>'}</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(event: React.ChangeEvent<HTMLInputElement>) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            className="min-w-0 flex-1 rounded-2xl bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none ring-1 ring-slate-800 focus:ring-teal-400"
            placeholder={promptLabel}
          />
        </div>
      </div>
    </div>
  );
}
