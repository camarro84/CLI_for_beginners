import { SupportedLanguage } from '../i18n';

export type RedirectType = 'overwrite' | 'append';

export type CommandSegment = {
  args: string[];
  redirect?: { type: RedirectType; path: string };
};

export function tokenize(input: string): string[] {
  const regex = /"([^"]*)"|'([^']*)'|([^\s"]+)/g;
  const tokens: string[] = [];
  let match;

  while ((match = regex.exec(input)) !== null) {
    tokens.push(match[1] || match[2] || match[3]);
  }

  return tokens;
}

export function parseLine(input: string): CommandSegment[] {
  const tokens = tokenize(input);
  const commands: CommandSegment[] = [];
  let current: CommandSegment = { args: [] };

  for (let i = 0; i < tokens.length; i += 1) {
    const token = tokens[i];
    if (token === '|') {
      commands.push(current);
      current = { args: [] };
      continue;
    }
    if (token === '>' || token === '>>') {
      const next = tokens[i + 1];
      if (!next) break;
      current.redirect = { type: token === '>' ? 'overwrite' : 'append', path: next };
      i += 1;
      continue;
    }
    current.args.push(token);
  }

  if (current.args.length > 0 || current.redirect) {
    commands.push(current);
  }

  return commands;
}

export type CommandResult = {
  output: string;
  error?: string;
  updatedFs?: unknown;
  cwd?: string;
  success?: boolean;
};

export type ShellEnvironment = {
  cwd: string;
  fs: unknown;
  history: string[];
  user: string;
  groups: string[];
  services: Record<string, { active: boolean; status: string }>;
  containers: Array<{ id: string; name: string; status: string }>;
  language: SupportedLanguage;
  lastCommand: string;
};
