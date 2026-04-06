import { translate } from '../i18n';
import {
  cloneNode,
  copyNode,
  createDirectory,
  fileExists,
  findNodes,
  getDirectoryEntries,
  getNodeAtPath,
  getParentDirectory,
  listDirectory,
  makeDirectory,
  moveNode,
  normalizePath,
  nodeToLongFormat,
  removeNode,
  writeFile,
  FsDirectory,
  FsNode,
  FsFile,
} from '../vfs';
import { CommandResult, CommandSegment, parseLine, ShellEnvironment } from './parser';

function formatError(lang: string, key: string, params?: Record<string, string>) {
  return translate(lang as any, `terminal.${key}`, params);
}

function getNodeTypeLabel(node: FsNode) {
  return node.type === 'dir' ? 'dir' : 'file';
}

function readFileContent(env: ShellEnvironment, path: string): string | null {
  const fullPath = normalizePath(env.cwd, path);
  const node = getNodeAtPath(env.fs as FsDirectory, fullPath);
  if (!node || node.type !== 'file') return null;
  return node.content;
}

function resolvePath(env: ShellEnvironment, target?: string): string {
  if (!target) return env.cwd;
  return normalizePath(env.cwd, target);
}

function listPath(env: ShellEnvironment, target?: string, showHidden = false): string {
  const path = resolvePath(env, target);
  const node = getNodeAtPath(env.fs as FsDirectory, path);
  if (!node) return formatError(env.language, 'fileNotFound', { path });
  if (node.type === 'file') return node.name;
  const entries = getDirectoryEntries(env.fs as FsDirectory, path, showHidden);
  const names = entries.map((child) => (showHidden ? nodeToLongFormat(child) : child.name + (child.type === 'dir' ? '/' : '')));
  return names.join('\n');
}

function listLong(env: ShellEnvironment, target?: string): string {
  const path = resolvePath(env, target);
  const node = getNodeAtPath(env.fs as FsDirectory, path);
  if (!node) return formatError(env.language, 'fileNotFound', { path });
  if (node.type === 'file') return formatError(env.language, 'notDirectory', { path });
  const entries = getDirectoryEntries(env.fs as FsDirectory, path, true);
  return entries.map(nodeToLongFormat).join('\n');
}

function executeInternalCommand(segment: CommandSegment, env: ShellEnvironment, stdin = ''): CommandResult {
  const args = segment.args;
  if (args.length === 0) return { output: '', success: true };
  const command = args[0];
  const flags = args.filter((arg) => arg.startsWith('-'));
  const params = args.slice(1).filter((arg) => !arg.startsWith('-'));

  function invalid(option?: string) {
    return { output: '', error: formatError(env.language, 'invalidOption', { command: command || 'command' }), success: false };
  }

  switch (command) {
    case 'help':
      return {
        output: [
          'Supported commands: pwd ls cd mkdir rmdir touch cp mv rm cat less head tail echo clear history which find grep sort uniq wc cut tr',
          'whoami id groups chmod chown sudo ps top kill killall uname df du free uptime systemctl service',
          'ping curl wget ip ss netstat nslookup dig ssh journalctl tail docker tar zip unzip apt',
        ].join('\n'),
        success: true,
      };
    case 'pwd':
      return { output: env.cwd, success: true };
    case 'ls': {
      const showHidden = flags.includes('-a') || flags.includes('-la') || flags.includes('-al');
      const long = flags.includes('-l') || flags.includes('-la') || flags.includes('-al');
      if (long) return { output: listLong(env, params[0]), success: true };
      return { output: listPath(env, params[0], showHidden), success: true };
    }
    case 'cd': {
      const target = params[0] || '/home/user';
      const resolved = normalizePath(env.cwd, target);
      const node = getNodeAtPath(env.fs as FsDirectory, resolved);
      if (!node) return { output: '', error: formatError(env.language, 'cdNoDirectory', { path: target }), success: false };
      if (node.type !== 'dir') return { output: '', error: formatError(env.language, 'notDirectory', { path: target }), success: false };
      return { output: '', cwd: resolved, success: true };
    }
    case 'mkdir': {
      const target = params[0];
      if (!target) return { output: '', error: formatError(env.language, 'missingArguments', { command }), success: false };
      const path = normalizePath(env.cwd, target);
      const success = makeDirectory(env.fs as FsDirectory, path);
      if (!success) return { output: '', error: formatError(env.language, 'invalidOption', { command }), success: false };
      return { output: '', success: true };
    }
    case 'rmdir': {
      const target = params[0];
      if (!target) return { output: '', error: formatError(env.language, 'missingArguments', { command }), success: false };
      const path = normalizePath(env.cwd, target);
      const node = getNodeAtPath(env.fs as FsDirectory, path);
      if (!node || node.type !== 'dir') return { output: '', error: formatError(env.language, 'fileNotFound', { path }), success: false };
      if (node.children.length > 0) return { output: '', error: formatError(env.language, 'cannotRemove', { path }), success: false };
      removeNode(env.fs as FsDirectory, path);
      return { output: '', success: true };
    }
    case 'touch': {
      const target = params[0];
      if (!target) return { output: '', error: formatError(env.language, 'missingArguments', { command }), success: false };
      const path = normalizePath(env.cwd, target);
      writeFile(env.fs as FsDirectory, path, '');
      return { output: '', success: true };
    }
    case 'cp': {
      if (params.length < 2) return { output: '', error: formatError(env.language, 'missingArguments', { command }), success: false };
      const source = normalizePath(env.cwd, params[0]);
      const target = normalizePath(env.cwd, params[1]);
      const ok = copyNode(env.fs as FsDirectory, source, target);
      if (!ok) return { output: '', error: formatError(env.language, 'fileNotFound', { path: params[0] }), success: false };
      return { output: '', success: true };
    }
    case 'mv': {
      if (params.length < 2) return { output: '', error: formatError(env.language, 'missingArguments', { command }), success: false };
      const source = normalizePath(env.cwd, params[0]);
      const target = normalizePath(env.cwd, params[1]);
      const ok = moveNode(env.fs as FsDirectory, source, target);
      if (!ok) return { output: '', error: formatError(env.language, 'fileNotFound', { path: params[0] }), success: false };
      return { output: '', success: true };
    }
    case 'rm': {
      if (params.length < 1) return { output: '', error: formatError(env.language, 'missingArguments', { command }), success: false };
      const recursive = flags.includes('-r') || flags.includes('-rf') || flags.includes('-fr');
      const path = normalizePath(env.cwd, params[0]);
      const node = getNodeAtPath(env.fs as FsDirectory, path);
      if (!node) return { output: '', error: formatError(env.language, 'fileNotFound', { path }), success: false };
      if (node.type === 'dir' && !recursive) return { output: '', error: formatError(env.language, 'cannotRemove', { path }), success: false };
      removeNode(env.fs as FsDirectory, path);
      return { output: '', success: true };
    }
    case 'cat': {
      const target = params[0];
      if (!target) {
        return { output: stdin, success: true };
      }
      const content = readFileContent(env, target);
      if (content === null) return { output: '', error: formatError(env.language, 'fileNotFound', { path: target }), success: false };
      return { output: content, success: true };
    }
    case 'less':
      return { output: executeInternalCommand({ args: ['cat', ...(params.length ? params : [])] }, env, stdin).output, success: true };
    case 'head': {
      const maybe = params[0] || ''; const path = maybe || '';
      const content = readFileContent(env, path);
      if (content === null) return { output: '', error: formatError(env.language, 'fileNotFound', { path }), success: false };
      return { output: content.split('\n').slice(0, 10).join('\n'), success: true };
    }
    case 'tail': {
      const maybe = params[0] || ''; const path = maybe || '';
      const content = readFileContent(env, path);
      if (content === null) return { output: '', error: formatError(env.language, 'fileNotFound', { path }), success: false };
      const lines = content.split('\n');
      return { output: lines.slice(-10).join('\n'), success: true };
    }
    case 'echo':
      return { output: params.join(' '), success: true };
    case 'clear':
      return { output: '', success: true };
    case 'history':
      return { output: [formatError(env.language, 'commandHistory'), ...env.history].join('\n'), success: true };
    case 'which':
      return { output: params.map((cmd) => (supportedCommands.includes(cmd) ? `/usr/bin/${cmd}` : '')).filter(Boolean).join('\n') || formatError(env.language, 'commandNotFound', { command: params[0] || '' }), success: true };
    case 'find': {
      const start = params[0] || env.cwd;
      const pattern = params[1] || '';
      const results = findNodes(env.fs as FsDirectory, normalizePath(env.cwd, start), pattern);
      return { output: results.join('\n') || formatError(env.language, 'noMatch'), success: true };
    }
    case 'grep': {
      const search = params[0];
      const target = params[1];
      if (!search) return { output: '', error: formatError(env.language, 'missingArguments', { command }), success: false };
      const content = target ? readFileContent(env, target) : stdin;
      if (target && content === null) return { output: '', error: formatError(env.language, 'fileNotFound', { path: target }), success: false };
      const active = content ?? '';
      const lines = active.split('\n').filter((line) => line.includes(search));
      return { output: lines.join('\n') || formatError(env.language, 'noMatch'), success: true };
    }
    case 'sort':
      return { output: (stdin || params.join(' ')).split('\n').sort().join('\n'), success: true };
    case 'uniq':
      return { output: (stdin || params.join(' ')).split('\n').filter((line, index, arr) => line !== arr[index - 1]).join('\n'), success: true };
    case 'wc': {
      const input = stdin || (params[0] ? readFileContent(env, params[0]) ?? '' : '');
      const lines = input.split('\n').length;
      const words = input.trim() ? input.trim().split(/\s+/).length : 0;
      const bytes = input.length;
      return { output: `${lines} ${words} ${bytes}`, success: true };
    }
    case 'cut': {
      if (!stdin && !params[1]) return { output: '', error: formatError(env.language, 'missingArguments', { command }), success: false };
      const delimiterArg = params.find((arg) => arg.startsWith('-d='));
      const fieldArg = params.find((arg) => arg.startsWith('-f='));
      const delimiter = delimiterArg ? delimiterArg.slice(3) : '\t';
      const field = fieldArg ? Number(fieldArg.slice(3)) - 1 : 0;
      const input = stdin || readFileContent(env, params[params.length - 1]) || '';
      return { output: input.split('\n').map((line) => line.split(delimiter)[field] || '').join('\n'), success: true };
    }
    case 'tr': {
      if (params.length < 2) return { output: '', error: formatError(env.language, 'missingArguments', { command }), success: false };
      const from = params[0];
      const to = params[1];
      return { output: stdin.split('').map((char) => (from.includes(char) ? to[from.indexOf(char)] || char : char)).join(''), success: true };
    }
    case 'whoami':
      return { output: env.user, success: true };
    case 'id':
      return { output: `uid=1000(${env.user}) gid=1000(${env.groups[0]}) groups=1000(${env.groups[0]})`, success: true };
    case 'groups':
      return { output: env.groups.join(' '), success: true };
    case 'chmod':
      return { output: 'Permission mode updated (simulated).', success: true };
    case 'chown':
      return { output: 'Owner changed (simulated).', success: true };
    case 'sudo': {
      if (params.length === 0) return { output: '', error: formatError(env.language, 'missingArguments', { command }), success: false };
      const nested = { args: params, redirect: segment.redirect };
      return executeInternalCommand(nested, env, stdin);
    }
    case 'ps':
      return { output: ['USER PID CMD', 'root 1 /sbin/init', 'user 210 bash', 'user 413 node app'].join('\n'), success: true };
    case 'top':
      return { output: ['top - 12:00:00 up 1:23, 2 users, load average: 0.05, 0.02, 0.01', 'Tasks: 123 total, 1 running, 122 sleeping'].join('\n'), success: true };
    case 'kill':
      return { output: params.length ? `Sent TERM to ${params[0]}` : formatError(env.language, 'missingArguments', { command }), success: !!params.length };
    case 'killall':
      return { output: params.length ? `Sent TERM to all ${params[0]} processes` : formatError(env.language, 'missingArguments', { command }), success: !!params.length };
    case 'uname':
      return { output: 'Linux', success: true };
    case 'df':
      return { output: ['Filesystem 1K-blocks Used Available Use% Mounted on', '/dev/root 20480000 10240000 9216000 53% /'].join('\n'), success: true };
    case 'du':
      return { output: params.map((p) => `${p} 4K`).join('\n') || './ 4K', success: true };
    case 'free':
      return { output: ['total used free shared buff/cache available', 'Mem: 8000 3200 1200 300 3600 4100'].join('\n'), success: true };
    case 'uptime':
      return { output: '12:00:00 up 1:23, 2 users, load average: 0.05, 0.02, 0.01', success: true };
    case 'systemctl':
      return {
        output: params.includes('status')
          ? 'nginx.service - A high performance web server\n   Active: active (running)'
          : 'Usage: systemctl status <service>',
        success: true,
      };
    case 'service':
      return {
        output: params.includes('status') ? 'nginx is running' : 'Usage: service <name> status',
        success: true,
      };
    case 'ping':
      return {
        output: params[0]
          ? `PING ${params[0]} (127.0.0.1): 56 data bytes\n64 bytes from 127.0.0.1: icmp_seq=0 ttl=64 time=0.045 ms`
          : formatError(env.language, 'missingArguments', { command }),
        success: !!params.length,
      };
    case 'curl':
      return {
        output: 'HTTP/1.1 200 OK\nContent-Type: text/plain\n\nHello from the simulated service.',
        success: true,
      };
    case 'wget':
      return {
        output: 'Saving to: "index.html"\n100% [======================================>] 123 bytes',
        success: true,
      };
    case 'ip':
      return { output: ['inet 127.0.0.1/8 scope host lo', 'inet 192.168.1.10/24 brd 192.168.1.255 scope global eth0'].join('\n'), success: true };
    case 'ss':
      return { output: ['Netid State Recv-Q Send-Q Local Address:Port Peer Address:Port', 'tcp LISTEN 0 128 0.0.0.0:22 0.0.0.0:*'].join('\n'), success: true };
    case 'netstat':
      return { output: 'Active Internet connections (servers and established)', success: true };
    case 'nslookup':
      return {
        output: 'Server: 127.0.0.53\nAddress: 127.0.0.53#53\nName: example.com\nAddress: 93.184.216.34',
        success: true,
      };
    case 'dig':
      return {
        output: ';; ANSWER SECTION:\nexample.com. 3600 IN A 93.184.216.34',
        success: true,
      };
    case 'ssh':
      return {
        output: params[0]
          ? `Connecting to ${params[0]}...\nPermission denied (publickey).`
          : formatError(env.language, 'missingArguments', { command }),
        success: !!params.length,
      };
    case 'journalctl':
      return {
        output: ['Apr 06 12:00:00 server systemd[1]: Started simulated service.', 'Apr 06 12:01:00 server nginx[210]: Started worker process.'].join('\n'),
        success: true,
      };
    case 'docker': {
      if (params[0] === 'ps') return { output: 'CONTAINER ID NAME STATUS\nabc123 webapp running', success: true };
      if (params[0] === 'images') return { output: 'REPOSITORY TAG IMAGE ID SIZE\nwebapp latest abc123 200MB', success: true };
      if (params[0] === 'logs') return { output: 'Starting web server...\nListening on port 8080', success: true };
      if (params[0] === 'exec') return { output: 'Executing command in container...', success: true };
      return { output: 'docker command simulated', success: true };
    }
    case 'tar':
      return { output: 'tar: Archive created successfully (simulated).', success: true };
    case 'zip':
      return { output: 'adding: file.txt (stored 0%)', success: true };
    case 'unzip':
      return {
        output: 'Archive: archive.zip\n inflating: file.txt',
        success: true,
      };
    case 'apt':
      return { output: params.includes('update') ? 'Get:1 http://archive.ubuntu.com ...' : 'apt simulated. Use sudo apt update', success: true };
    default:
      return { output: '', error: formatError(env.language, 'commandNotFound', { command }), success: false };
  }
}

const supportedCommands = [
  'pwd', 'ls', 'cd', 'mkdir', 'rmdir', 'touch', 'cp', 'mv', 'rm', 'cat', 'less', 'head', 'tail', 'echo', 'clear', 'history', 'which',
  'find', 'grep', 'sort', 'uniq', 'wc', 'cut', 'tr',
  'whoami', 'id', 'groups', 'chmod', 'chown', 'sudo',
  'ps', 'top', 'kill', 'killall', 'uname', 'df', 'du', 'free', 'uptime', 'systemctl', 'service',
  'ping', 'curl', 'wget', 'ip', 'ss', 'netstat', 'nslookup', 'dig', 'ssh',
  'journalctl', 'docker', 'tar', 'zip', 'unzip', 'apt', 'help'
];

export function runShellCommand(input: string, env: ShellEnvironment): CommandResult & { cwd: string; fs: FsDirectory; history: string[] } {
  const segments = parseLine(input);
  let stdout = '';
  let stderr = '';
  let stdin = '';
  let cwd = env.cwd;
  let fs = cloneNode(env.fs as FsDirectory) as FsDirectory;

  segments.forEach((segment, index) => {
    const result = executeInternalCommand(segment, { ...env, cwd, fs, history: env.history, language: env.language }, stdin);
    if (result.error) stderr = result.error;
    if (result.output) stdout = result.output;
    if (result.cwd) cwd = result.cwd;
    if (result.success !== false) {
      stdin = result.output;
    }
    if (result.success === false && stderr && stdout === '') {
      stdout = '';
    }
  });

  const finalOutput = stderr || stdout;
  const lastSegment = segments[segments.length - 1];
  if (lastSegment?.redirect && finalOutput) {
    const path = normalizePath(cwd, lastSegment.redirect.path);
    const existing = getNodeAtPath(fs, path);
    const content = lastSegment.redirect.type === 'overwrite' ? finalOutput : ((existing && existing.type === 'file' ? existing.content : '') + finalOutput);
    writeFile(fs, path, content);
    return { output: '', cwd, fs, history: [...env.history, input], success: true };
  }

  return { output: finalOutput, cwd, fs, history: [...env.history, input], success: stderr === '' };
}
