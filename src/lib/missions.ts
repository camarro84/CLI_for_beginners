import { createDirectory, createFile, createDefaultFilesystem, FsDirectory, getNodeAtPath, normalizePath } from './vfs';

export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export type TaskId =
  // Module 1 - What terminal is
  | 'whatIsTerminal'
  | 'commandStructure'
  | 'understandingPrompt'
  | 'currentDirectory'
  | 'commandArguments'
  | 'flagsBasics'
  | 'fileVsFolder'
  | 'relativeVsAbsolute'
  // Module 2 - First navigation
  | 'pwdBasics'
  | 'lsBasics'
  | 'cdBasics'
  | 'cdBack'
  | 'cdHome'
  | 'navigateIntoFolder'
  | 'navigateBack'
  | 'understandLocation'
  // Module 3 - Files and folders
  | 'mkdirBasics'
  | 'touchBasics'
  | 'rmBasics'
  | 'rmdirBasics'
  | 'cpBasics'
  | 'mvBasics'
  | 'renameFile'
  | 'deleteSafely'
  | 'nestedStructure'
  // Module 4 - Reading file contents
  | 'catBasics'
  | 'lessBasics'
  | 'headBasics'
  | 'tailBasics'
  | 'readConfig'
  | 'readLogs'
  | 'findImportantLines'
  // Module 5 - Hidden files and listing details
  | 'lsHidden'
  | 'lsLong'
  | 'lsLongAll'
  | 'hiddenFiles'
  | 'permissionsBasics'
  | 'ownerGroupBasics'
  // Module 6 - Search basics
  | 'findByName'
  | 'findInDirectories'
  | 'grepInFiles'
  | 'grepErrors'
  | 'grepVsFind'
  // Module 7 - Pipes and redirection
  | 'redirectOutput'
  | 'appendOutput'
  | 'pipeBasics'
  | 'combineCommands'
  | 'saveToFile'
  | 'filterOutput'
  // Module 8 - Text tools basics
  | 'wcBasics'
  | 'sortBasics'
  | 'uniqBasics'
  | 'cutBasics'
  | 'trBasics'
  | 'countLines'
  | 'extractColumns'
  | 'transformText'
  // Module 9 - Permissions and identity
  | 'whoamiBasics'
  | 'idBasics'
  | 'groupsBasics'
  | 'chmodBasics'
  | 'permissionDenied'
  | 'executableBit'
  | 'sudoConcept'
  // Module 10 - Processes
  | 'psBasics'
  | 'topBasics'
  | 'findProcess'
  | 'killProcess'
  | 'processIdBasics'
  | 'stuckProcess'
  // Module 11 - System inspection
  | 'unameBasics'
  | 'dfBasics'
  | 'duBasics'
  | 'freeBasics'
  | 'uptimeBasics'
  | 'diskUsage'
  | 'freeMemory'
  // Module 12 - Logs and services
  | 'journalctlBasics'
  | 'systemctlStatus'
  | 'serviceStatus'
  | 'readServiceLogs'
  | 'serviceFailed'
  // Module 13 - Networking basics
  | 'pingBasics'
  | 'curlBasics'
  | 'ipBasics'
  | 'ssBasics'
  | 'listeningPorts'
  | 'connectivity'
  | 'serviceResponse'
  // Module 14 - Docker basics
  | 'dockerPs'
  | 'dockerImages'
  | 'dockerLogs'
  | 'dockerExec'
  | 'containersConcept'
  // Module 15 - Mixed beginner drills
  | 'mixedDrill1'
  | 'mixedDrill2'
  | 'mixedDrill3'
  | 'mixedDrill4'
  | 'mixedDrill5'
  // Module 16 - Junior mini-incidents
  | 'diskFull'
  | 'serviceNotResponding'
  | 'processHangs'
  | 'cannotFindFile'
  | 'logErrors'
  | 'wrongPath'
  | 'permissionDeniedIncident';

export type TaskDefinition = {
  id: TaskId;
  translationKey: string;
  difficulty: Difficulty;
  initialCwd: string;
  check: (state: { cwd: string; lastCommand: string; fs: FsDirectory; output: string }) => boolean;
};

export type LessonDefinition = {
  id: string;
  translationKey: string;
  tasks: TaskDefinition[];
};

export type ModuleDefinition = {
  id: string;
  translationKey: string;
  lessons: LessonDefinition[];
};

function createMissionFs(): FsDirectory {
  const root = createDefaultFilesystem();
  const home = createDirectory('home');
  const user = createDirectory('user');
  const documents = createDirectory('documents');
  const varDir = createDirectory('var');
  const logDir = createDirectory('log');
  const etc = createDirectory('etc');
  const config = createFile('config.txt', 'server_port=8080\ndatabase_url=localhost\nlog_level=info');
  const syslog = createFile('syslog', 'Apr 06 12:00:00 system started.\nApr 06 12:01:00 service nginx started.\nApr 06 12:02:00 ERROR: disk space low\nApr 06 12:03:00 service mysql failed to start');
  const hiddenFile = createFile('.hidden', 'This is a hidden file');
  const script = createFile('script.sh', '#!/bin/bash\necho "Hello World"');
  script.mode = 'rwxr-xr-x';

  root.children.push(home, varDir, etc);
  home.children.push(user);
  user.children.push(documents, createFile('notes.txt', 'Welcome to Linux CLI Trainer!\nThe password is secure.\nRemember to use pwd and cd.'), hiddenFile, script);
  documents.children.push(createFile('readme.txt', 'This folder contains practice notes.'));
  varDir.children.push(logDir);
  logDir.children.push(syslog);
  etc.children.push(config);

  return root;
}

const tasks: TaskDefinition[] = [
  // Module 1 - What terminal is
  {
    id: 'whatIsTerminal',
    translationKey: 'task.whatIsTerminal',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.trim() === 'pwd',
  },
  {
    id: 'commandStructure',
    translationKey: 'task.commandStructure',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.trim() === 'ls',
  },
  {
    id: 'understandingPrompt',
    translationKey: 'task.understandingPrompt',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.trim() === 'pwd',
  },
  {
    id: 'currentDirectory',
    translationKey: 'task.currentDirectory',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.trim() === 'pwd',
  },
  {
    id: 'commandArguments',
    translationKey: 'task.commandArguments',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.trim() === 'ls documents',
  },
  {
    id: 'flagsBasics',
    translationKey: 'task.flagsBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.trim() === 'ls -l',
  },
  {
    id: 'fileVsFolder',
    translationKey: 'task.fileVsFolder',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.trim() === 'ls',
  },
  {
    id: 'relativeVsAbsolute',
    translationKey: 'task.relativeVsAbsolute',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.trim() === 'ls /home/user',
  },

  // Module 2 - First navigation
  {
    id: 'pwdBasics',
    translationKey: 'task.pwdBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.trim() === 'pwd',
  },
  {
    id: 'lsBasics',
    translationKey: 'task.lsBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.trim() === 'ls',
  },
  {
    id: 'cdBasics',
    translationKey: 'task.cdBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ cwd }) => cwd === '/home/user/documents',
  },
  {
    id: 'cdBack',
    translationKey: 'task.cdBack',
    difficulty: 'beginner',
    initialCwd: '/home/user/documents',
    check: ({ cwd }) => cwd === '/home/user',
  },
  {
    id: 'cdHome',
    translationKey: 'task.cdHome',
    difficulty: 'beginner',
    initialCwd: '/home/user/documents',
    check: ({ cwd }) => cwd === '/home/user',
  },
  {
    id: 'navigateIntoFolder',
    translationKey: 'task.navigateIntoFolder',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ cwd }) => cwd === '/home/user/documents',
  },
  {
    id: 'navigateBack',
    translationKey: 'task.navigateBack',
    difficulty: 'beginner',
    initialCwd: '/home/user/documents',
    check: ({ cwd }) => cwd === '/home/user',
  },
  {
    id: 'understandLocation',
    translationKey: 'task.understandLocation',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.trim() === 'pwd',
  },

  // Module 3 - Files and folders
  {
    id: 'mkdirBasics',
    translationKey: 'task.mkdirBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ fs }) => !!getNodeAtPath(fs, '/home/user/testdir'),
  },
  {
    id: 'touchBasics',
    translationKey: 'task.touchBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ fs }) => !!getNodeAtPath(fs, '/home/user/newfile.txt'),
  },
  {
    id: 'rmBasics',
    translationKey: 'task.rmBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ fs }) => !getNodeAtPath(fs, '/home/user/notes.txt'),
  },
  {
    id: 'rmdirBasics',
    translationKey: 'task.rmdirBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ fs }) => !getNodeAtPath(fs, '/home/user/documents'),
  },
  {
    id: 'cpBasics',
    translationKey: 'task.cpBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ fs }) => !!getNodeAtPath(fs, '/home/user/notes_copy.txt'),
  },
  {
    id: 'mvBasics',
    translationKey: 'task.mvBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ fs }) => !!getNodeAtPath(fs, '/home/user/documents/notes.txt'),
  },
  {
    id: 'renameFile',
    translationKey: 'task.renameFile',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ fs }) => !!getNodeAtPath(fs, '/home/user/renamed.txt'),
  },
  {
    id: 'deleteSafely',
    translationKey: 'task.deleteSafely',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ fs }) => !getNodeAtPath(fs, '/home/user/newfile.txt'),
  },
  {
    id: 'nestedStructure',
    translationKey: 'task.nestedStructure',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ fs }) => !!getNodeAtPath(fs, '/home/user/projects/code/main.py'),
  },

  // Module 4 - Reading file contents
  {
    id: 'catBasics',
    translationKey: 'task.catBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('cat') && lastCommand.includes('notes.txt'),
  },
  {
    id: 'lessBasics',
    translationKey: 'task.lessBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('less') && lastCommand.includes('notes.txt'),
  },
  {
    id: 'headBasics',
    translationKey: 'task.headBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('head') && lastCommand.includes('notes.txt'),
  },
  {
    id: 'tailBasics',
    translationKey: 'task.tailBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('tail') && lastCommand.includes('notes.txt'),
  },
  {
    id: 'readConfig',
    translationKey: 'task.readConfig',
    difficulty: 'beginner',
    initialCwd: '/etc',
    check: ({ lastCommand }) => lastCommand.includes('cat') && lastCommand.includes('config.txt'),
  },
  {
    id: 'readLogs',
    translationKey: 'task.readLogs',
    difficulty: 'beginner',
    initialCwd: '/var/log',
    check: ({ lastCommand }) => lastCommand.includes('cat') && lastCommand.includes('syslog'),
  },
  {
    id: 'findImportantLines',
    translationKey: 'task.findImportantLines',
    difficulty: 'intermediate',
    initialCwd: '/var/log',
    check: ({ lastCommand }) => lastCommand.includes('grep') && lastCommand.includes('ERROR'),
  },

  // Module 5 - Hidden files and listing details
  {
    id: 'lsHidden',
    translationKey: 'task.lsHidden',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('ls -a'),
  },
  {
    id: 'lsLong',
    translationKey: 'task.lsLong',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('ls -l'),
  },
  {
    id: 'lsLongAll',
    translationKey: 'task.lsLongAll',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('ls -la') || lastCommand.includes('ls -al'),
  },
  {
    id: 'hiddenFiles',
    translationKey: 'task.hiddenFiles',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('ls -a'),
  },
  {
    id: 'permissionsBasics',
    translationKey: 'task.permissionsBasics',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('ls -l'),
  },
  {
    id: 'ownerGroupBasics',
    translationKey: 'task.ownerGroupBasics',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('ls -l'),
  },

  // Module 6 - Search basics
  {
    id: 'findByName',
    translationKey: 'task.findByName',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('find') && lastCommand.includes('notes.txt'),
  },
  {
    id: 'findInDirectories',
    translationKey: 'task.findInDirectories',
    difficulty: 'intermediate',
    initialCwd: '/',
    check: ({ lastCommand }) => lastCommand.includes('find') && lastCommand.includes('*.txt'),
  },
  {
    id: 'grepInFiles',
    translationKey: 'task.grepInFiles',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('grep') && lastCommand.includes('password'),
  },
  {
    id: 'grepErrors',
    translationKey: 'task.grepErrors',
    difficulty: 'intermediate',
    initialCwd: '/var/log',
    check: ({ lastCommand }) => lastCommand.includes('grep') && lastCommand.includes('ERROR'),
  },
  {
    id: 'grepVsFind',
    translationKey: 'task.grepVsFind',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('grep') && lastCommand.includes('Welcome'),
  },

  // Module 7 - Pipes and redirection
  {
    id: 'redirectOutput',
    translationKey: 'task.redirectOutput',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ fs }) => !!getNodeAtPath(fs, '/home/user/output.txt'),
  },
  {
    id: 'appendOutput',
    translationKey: 'task.appendOutput',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ fs }) => !!getNodeAtPath(fs, '/home/user/output.txt'),
  },
  {
    id: 'pipeBasics',
    translationKey: 'task.pipeBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('|'),
  },
  {
    id: 'combineCommands',
    translationKey: 'task.combineCommands',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('|') && lastCommand.includes('grep'),
  },
  {
    id: 'saveToFile',
    translationKey: 'task.saveToFile',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ fs }) => !!getNodeAtPath(fs, '/home/user/result.txt'),
  },
  {
    id: 'filterOutput',
    translationKey: 'task.filterOutput',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('|') && lastCommand.includes('head'),
  },

  // Module 8 - Text tools basics
  {
    id: 'wcBasics',
    translationKey: 'task.wcBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('wc') && lastCommand.includes('notes.txt'),
  },
  {
    id: 'sortBasics',
    translationKey: 'task.sortBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('sort') && lastCommand.includes('notes.txt'),
  },
  {
    id: 'uniqBasics',
    translationKey: 'task.uniqBasics',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('uniq'),
  },
  {
    id: 'cutBasics',
    translationKey: 'task.cutBasics',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('cut'),
  },
  {
    id: 'trBasics',
    translationKey: 'task.trBasics',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('tr'),
  },
  {
    id: 'countLines',
    translationKey: 'task.countLines',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('wc -l'),
  },
  {
    id: 'extractColumns',
    translationKey: 'task.extractColumns',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('cut -d'),
  },
  {
    id: 'transformText',
    translationKey: 'task.transformText',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('tr'),
  },

  // Module 9 - Permissions and identity
  {
    id: 'whoamiBasics',
    translationKey: 'task.whoamiBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.trim() === 'whoami',
  },
  {
    id: 'idBasics',
    translationKey: 'task.idBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.trim() === 'id',
  },
  {
    id: 'groupsBasics',
    translationKey: 'task.groupsBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.trim() === 'groups',
  },
  {
    id: 'chmodBasics',
    translationKey: 'task.chmodBasics',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('chmod'),
  },
  {
    id: 'permissionDenied',
    translationKey: 'task.permissionDenied',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('chmod'),
  },
  {
    id: 'executableBit',
    translationKey: 'task.executableBit',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('chmod') && lastCommand.includes('+x'),
  },
  {
    id: 'sudoConcept',
    translationKey: 'task.sudoConcept',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('sudo'),
  },

  // Module 10 - Processes
  {
    id: 'psBasics',
    translationKey: 'task.psBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.trim() === 'ps',
  },
  {
    id: 'topBasics',
    translationKey: 'task.topBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.trim() === 'top',
  },
  {
    id: 'findProcess',
    translationKey: 'task.findProcess',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('ps') && lastCommand.includes('grep'),
  },
  {
    id: 'killProcess',
    translationKey: 'task.killProcess',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('kill'),
  },
  {
    id: 'processIdBasics',
    translationKey: 'task.processIdBasics',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('ps'),
  },
  {
    id: 'stuckProcess',
    translationKey: 'task.stuckProcess',
    difficulty: 'advanced',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('kill') || lastCommand.includes('killall'),
  },

  // Module 11 - System inspection
  {
    id: 'unameBasics',
    translationKey: 'task.unameBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.trim() === 'uname',
  },
  {
    id: 'dfBasics',
    translationKey: 'task.dfBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.trim() === 'df',
  },
  {
    id: 'duBasics',
    translationKey: 'task.duBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.trim() === 'du',
  },
  {
    id: 'freeBasics',
    translationKey: 'task.freeBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.trim() === 'free',
  },
  {
    id: 'uptimeBasics',
    translationKey: 'task.uptimeBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.trim() === 'uptime',
  },
  {
    id: 'diskUsage',
    translationKey: 'task.diskUsage',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('df') && lastCommand.includes('-h'),
  },
  {
    id: 'freeMemory',
    translationKey: 'task.freeMemory',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('free') && lastCommand.includes('-h'),
  },

  // Module 12 - Logs and services
  {
    id: 'journalctlBasics',
    translationKey: 'task.journalctlBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.trim() === 'journalctl',
  },
  {
    id: 'systemctlStatus',
    translationKey: 'task.systemctlStatus',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('systemctl') && lastCommand.includes('status'),
  },
  {
    id: 'serviceStatus',
    translationKey: 'task.serviceStatus',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('service') && lastCommand.includes('status'),
  },
  {
    id: 'readServiceLogs',
    translationKey: 'task.readServiceLogs',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('journalctl') && lastCommand.includes('-u'),
  },
  {
    id: 'serviceFailed',
    translationKey: 'task.serviceFailed',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('systemctl') && lastCommand.includes('status'),
  },

  // Module 13 - Networking basics
  {
    id: 'pingBasics',
    translationKey: 'task.pingBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('ping'),
  },
  {
    id: 'curlBasics',
    translationKey: 'task.curlBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('curl'),
  },
  {
    id: 'ipBasics',
    translationKey: 'task.ipBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.trim() === 'ip',
  },
  {
    id: 'ssBasics',
    translationKey: 'task.ssBasics',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.trim() === 'ss',
  },
  {
    id: 'listeningPorts',
    translationKey: 'task.listeningPorts',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('ss') && lastCommand.includes('-l'),
  },
  {
    id: 'connectivity',
    translationKey: 'task.connectivity',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('ping'),
  },
  {
    id: 'serviceResponse',
    translationKey: 'task.serviceResponse',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('curl'),
  },

  // Module 14 - Docker basics
  {
    id: 'dockerPs',
    translationKey: 'task.dockerPs',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('docker ps'),
  },
  {
    id: 'dockerImages',
    translationKey: 'task.dockerImages',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('docker images'),
  },
  {
    id: 'dockerLogs',
    translationKey: 'task.dockerLogs',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('docker logs'),
  },
  {
    id: 'dockerExec',
    translationKey: 'task.dockerExec',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('docker exec'),
  },
  {
    id: 'containersConcept',
    translationKey: 'task.containersConcept',
    difficulty: 'beginner',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('docker ps'),
  },

  // Module 15 - Mixed beginner drills
  {
    id: 'mixedDrill1',
    translationKey: 'task.mixedDrill1',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('ls') && lastCommand.includes('-la'),
  },
  {
    id: 'mixedDrill2',
    translationKey: 'task.mixedDrill2',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ cwd }) => cwd === '/home/user/documents',
  },
  {
    id: 'mixedDrill3',
    translationKey: 'task.mixedDrill3',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ fs }) => !!getNodeAtPath(fs, '/home/user/test.txt'),
  },
  {
    id: 'mixedDrill4',
    translationKey: 'task.mixedDrill4',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('grep') && lastCommand.includes('password'),
  },
  {
    id: 'mixedDrill5',
    translationKey: 'task.mixedDrill5',
    difficulty: 'intermediate',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('cat') && lastCommand.includes('notes.txt'),
  },

  // Module 16 - Junior mini-incidents
  {
    id: 'diskFull',
    translationKey: 'task.diskFull',
    difficulty: 'advanced',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('df') && lastCommand.includes('-h'),
  },
  {
    id: 'serviceNotResponding',
    translationKey: 'task.serviceNotResponding',
    difficulty: 'advanced',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('systemctl') && lastCommand.includes('status'),
  },
  {
    id: 'processHangs',
    translationKey: 'task.processHangs',
    difficulty: 'advanced',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('ps') || lastCommand.includes('top'),
  },
  {
    id: 'cannotFindFile',
    translationKey: 'task.cannotFindFile',
    difficulty: 'advanced',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('find') || lastCommand.includes('locate'),
  },
  {
    id: 'logErrors',
    translationKey: 'task.logErrors',
    difficulty: 'advanced',
    initialCwd: '/var/log',
    check: ({ lastCommand }) => lastCommand.includes('grep') && lastCommand.includes('ERROR'),
  },
  {
    id: 'wrongPath',
    translationKey: 'task.wrongPath',
    difficulty: 'advanced',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.trim() === 'pwd',
  },
  {
    id: 'permissionDeniedIncident',
    translationKey: 'task.permissionDeniedIncident',
    difficulty: 'advanced',
    initialCwd: '/home/user',
    check: ({ lastCommand }) => lastCommand.includes('ls') && lastCommand.includes('-l'),
  },
];

export const curriculum: ModuleDefinition[] = [
  {
    id: 'whatIsTerminal',
    translationKey: 'module.whatIsTerminal',
    lessons: [
      {
        id: 'terminalBasics',
        translationKey: 'lesson.terminalBasics',
        tasks: tasks.filter(t => ['whatIsTerminal', 'commandStructure', 'understandingPrompt', 'currentDirectory', 'commandArguments', 'flagsBasics', 'fileVsFolder', 'relativeVsAbsolute'].includes(t.id))
      }
    ]
  },
  {
    id: 'firstNavigation',
    translationKey: 'module.firstNavigation',
    lessons: [
      {
        id: 'navigationBasics',
        translationKey: 'lesson.navigationBasics',
        tasks: tasks.filter(t => ['pwdBasics', 'lsBasics', 'cdBasics', 'cdBack', 'cdHome', 'navigateIntoFolder', 'navigateBack', 'understandLocation'].includes(t.id))
      }
    ]
  },
  {
    id: 'filesAndFolders',
    translationKey: 'module.filesAndFolders',
    lessons: [
      {
        id: 'fileOperations',
        translationKey: 'lesson.fileOperations',
        tasks: tasks.filter(t => ['mkdirBasics', 'touchBasics', 'rmBasics', 'rmdirBasics', 'cpBasics', 'mvBasics', 'renameFile', 'deleteSafely', 'nestedStructure'].includes(t.id))
      }
    ]
  },
  {
    id: 'readingFileContents',
    translationKey: 'module.readingFileContents',
    lessons: [
      {
        id: 'fileReading',
        translationKey: 'lesson.fileReading',
        tasks: tasks.filter(t => ['catBasics', 'lessBasics', 'headBasics', 'tailBasics', 'readConfig', 'readLogs', 'findImportantLines'].includes(t.id))
      }
    ]
  },
  {
    id: 'hiddenFilesAndDetails',
    translationKey: 'module.hiddenFilesAndDetails',
    lessons: [
      {
        id: 'advancedListing',
        translationKey: 'lesson.advancedListing',
        tasks: tasks.filter(t => ['lsHidden', 'lsLong', 'lsLongAll', 'hiddenFiles', 'permissionsBasics', 'ownerGroupBasics'].includes(t.id))
      }
    ]
  },
  {
    id: 'searchBasics',
    translationKey: 'module.searchBasics',
    lessons: [
      {
        id: 'searching',
        translationKey: 'lesson.searching',
        tasks: tasks.filter(t => ['findByName', 'findInDirectories', 'grepInFiles', 'grepErrors', 'grepVsFind'].includes(t.id))
      }
    ]
  },
  {
    id: 'pipesAndRedirection',
    translationKey: 'module.pipesAndRedirection',
    lessons: [
      {
        id: 'piping',
        translationKey: 'lesson.piping',
        tasks: tasks.filter(t => ['redirectOutput', 'appendOutput', 'pipeBasics', 'combineCommands', 'saveToFile', 'filterOutput'].includes(t.id))
      }
    ]
  },
  {
    id: 'textToolsBasics',
    translationKey: 'module.textToolsBasics',
    lessons: [
      {
        id: 'textProcessing',
        translationKey: 'lesson.textProcessing',
        tasks: tasks.filter(t => ['wcBasics', 'sortBasics', 'uniqBasics', 'cutBasics', 'trBasics', 'countLines', 'extractColumns', 'transformText'].includes(t.id))
      }
    ]
  },
  {
    id: 'permissionsAndIdentity',
    translationKey: 'module.permissionsAndIdentity',
    lessons: [
      {
        id: 'userPermissions',
        translationKey: 'lesson.userPermissions',
        tasks: tasks.filter(t => ['whoamiBasics', 'idBasics', 'groupsBasics', 'chmodBasics', 'permissionDenied', 'executableBit', 'sudoConcept'].includes(t.id))
      }
    ]
  },
  {
    id: 'processes',
    translationKey: 'module.processes',
    lessons: [
      {
        id: 'processManagement',
        translationKey: 'lesson.processManagement',
        tasks: tasks.filter(t => ['psBasics', 'topBasics', 'findProcess', 'killProcess', 'processIdBasics', 'stuckProcess'].includes(t.id))
      }
    ]
  },
  {
    id: 'systemInspection',
    translationKey: 'module.systemInspection',
    lessons: [
      {
        id: 'systemInfo',
        translationKey: 'lesson.systemInfo',
        tasks: tasks.filter(t => ['unameBasics', 'dfBasics', 'duBasics', 'freeBasics', 'uptimeBasics', 'diskUsage', 'freeMemory'].includes(t.id))
      }
    ]
  },
  {
    id: 'logsAndServices',
    translationKey: 'module.logsAndServices',
    lessons: [
      {
        id: 'systemServices',
        translationKey: 'lesson.systemServices',
        tasks: tasks.filter(t => ['journalctlBasics', 'systemctlStatus', 'serviceStatus', 'readServiceLogs', 'serviceFailed'].includes(t.id))
      }
    ]
  },
  {
    id: 'networkingBasics',
    translationKey: 'module.networkingBasics',
    lessons: [
      {
        id: 'networking',
        translationKey: 'lesson.networking',
        tasks: tasks.filter(t => ['pingBasics', 'curlBasics', 'ipBasics', 'ssBasics', 'listeningPorts', 'connectivity', 'serviceResponse'].includes(t.id))
      }
    ]
  },
  {
    id: 'dockerBasics',
    translationKey: 'module.dockerBasics',
    lessons: [
      {
        id: 'containers',
        translationKey: 'lesson.containers',
        tasks: tasks.filter(t => ['dockerPs', 'dockerImages', 'dockerLogs', 'dockerExec', 'containersConcept'].includes(t.id))
      }
    ]
  },
  {
    id: 'mixedBeginnerDrills',
    translationKey: 'module.mixedBeginnerDrills',
    lessons: [
      {
        id: 'mixedPractice',
        translationKey: 'lesson.mixedPractice',
        tasks: tasks.filter(t => ['mixedDrill1', 'mixedDrill2', 'mixedDrill3', 'mixedDrill4', 'mixedDrill5'].includes(t.id))
      }
    ]
  },
  {
    id: 'juniorMiniIncidents',
    translationKey: 'module.juniorMiniIncidents',
    lessons: [
      {
        id: 'troubleshooting',
        translationKey: 'lesson.troubleshooting',
        tasks: tasks.filter(t => ['diskFull', 'serviceNotResponding', 'processHangs', 'cannotFindFile', 'logErrors', 'wrongPath', 'permissionDeniedIncident'].includes(t.id))
      }
    ]
  }
];

export function getTaskById(taskId: TaskId): TaskDefinition | undefined {
  return tasks.find(task => task.id === taskId);
}

export function getAllTasks(): TaskDefinition[] {
  return tasks;
}

export function getTasksByModule(moduleId: string): TaskDefinition[] {
  const module = curriculum.find(m => m.id === moduleId);
  if (!module) return [];
  return module.lessons.flatMap(lesson => lesson.tasks);
}

export function getTasksByLesson(moduleId: string, lessonId: string): TaskDefinition[] {
  const module = curriculum.find(m => m.id === moduleId);
  if (!module) return [];
  const lesson = module.lessons.find(l => l.id === lessonId);
  if (!lesson) return [];
  return lesson.tasks;
}

export function createTaskEnvironment(taskId: TaskId): { fs: FsDirectory; cwd: string } {
  const fs = createMissionFs();
  const task = getTaskById(taskId);
  return { fs, cwd: task?.initialCwd ?? '/home/user' };
}
