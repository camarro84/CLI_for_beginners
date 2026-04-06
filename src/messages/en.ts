const en = {
  ui: {
    appTitle: 'Linux CLI Trainer',
    learnMode: 'Learn',
    practiceMode: 'Practice',
    sandboxMode: 'Sandbox',
    objective: 'Objective',
    hint: 'Hint',
    explainSolution: 'Explain solution',
    resetEnvironment: 'Reset environment',
    nextMission: 'Next mission',
    showObjective: 'Show objective',
    getHint: 'Get hint',
    success: 'Success',
    error: 'Error',
    clearTerminal: 'Clear terminal',
    language: 'Language',
    mode: 'Mode',
    mission: 'Mission',
    progress: 'Progress',
    terminal: 'Terminal',
    history: 'History',
    commandPrompt: 'Type command and press Enter...',
    ready: 'Ready for your command',
    topPanel: 'Terminal environment for beginners',
    noHints: 'No hints available yet.',
    missionCompleted: 'Mission completed!',
    resetNotice: 'The mission environment has been reset.',
    hintLevel: 'Hint level',
    solutionExplanation: 'Solution explanation',
    step: 'Step',
    back: 'Back',
    next: 'Next'
  },
  module: {
    whatIsTerminal: {
      title: 'What is a Terminal?',
      description: 'Understanding the terminal interface and basic command structure'
    },
    firstNavigation: {
      title: 'First Navigation',
      description: 'Moving around the filesystem with pwd, ls, and cd'
    },
    filesAndFolders: {
      title: 'Files and Folders',
      description: 'Creating, moving, copying, and deleting files and directories'
    },
    readingFileContents: {
      title: 'Reading File Contents',
      description: 'Viewing and inspecting text files with various tools'
    },
    hiddenFilesAndDetails: {
      title: 'Hidden Files and Details',
      description: 'Understanding file permissions and hidden files'
    },
    searchBasics: {
      title: 'Search Basics',
      description: 'Finding files and searching within files'
    },
    pipesAndRedirection: {
      title: 'Pipes and Redirection',
      description: 'Combining commands and redirecting input/output'
    },
    textToolsBasics: {
      title: 'Text Tools Basics',
      description: 'Processing and manipulating text with command-line tools'
    },
    permissionsAndIdentity: {
      title: 'Permissions and Identity',
      description: 'Understanding users, groups, and file permissions'
    },
    processes: {
      title: 'Processes',
      description: 'Managing running programs and system processes'
    },
    systemInspection: {
      title: 'System Inspection',
      description: 'Checking system resources and information'
    },
    logsAndServices: {
      title: 'Logs and Services',
      description: 'Reading system logs and managing services'
    },
    networkingBasics: {
      title: 'Networking Basics',
      description: 'Basic network connectivity and inspection'
    },
    dockerBasics: {
      title: 'Docker Basics',
      description: 'Understanding container concepts and basic Docker commands'
    },
    mixedBeginnerDrills: {
      title: 'Mixed Beginner Drills',
      description: 'Combining concepts in practical scenarios'
    },
    juniorMiniIncidents: {
      title: 'Junior Mini-Incidents',
      description: 'Basic troubleshooting and incident response'
    }
  },
  lesson: {
    terminalBasics: {
      title: 'Terminal Basics',
      description: 'Understanding command structure and the terminal interface'
    },
    navigationBasics: {
      title: 'Navigation Basics',
      description: 'Moving around directories and understanding your location'
    },
    fileOperations: {
      title: 'File Operations',
      description: 'Creating, copying, moving, and deleting files and folders'
    },
    fileReading: {
      title: 'File Reading',
      description: 'Viewing file contents with various reading tools'
    },
    advancedListing: {
      title: 'Advanced Listing',
      description: 'Understanding file details, permissions, and hidden files'
    },
    searching: {
      title: 'Searching',
      description: 'Finding files and content within files'
    },
    piping: {
      title: 'Piping and Redirection',
      description: 'Combining commands and managing input/output streams'
    },
    textProcessing: {
      title: 'Text Processing',
      description: 'Manipulating and analyzing text data'
    },
    userPermissions: {
      title: 'User Permissions',
      description: 'Understanding users, groups, and access control'
    },
    processManagement: {
      title: 'Process Management',
      description: 'Monitoring and controlling system processes'
    },
    systemInfo: {
      title: 'System Information',
      description: 'Inspecting system resources and status'
    },
    systemServices: {
      title: 'System Services',
      description: 'Managing system services and reading logs'
    },
    networking: {
      title: 'Networking',
      description: 'Basic network connectivity and inspection tools'
    },
    containers: {
      title: 'Containers',
      description: 'Understanding Docker containers and basic operations'
    },
    mixedPractice: {
      title: 'Mixed Practice',
      description: 'Applying multiple concepts in realistic scenarios'
    },
    troubleshooting: {
      title: 'Troubleshooting',
      description: 'Basic incident response and problem solving'
    }
  },
  task: {
    // Module 1 - What terminal is
    whatIsTerminal: {
      title: 'What is a Terminal?',
      goal: 'Understand the terminal interface',
      description: 'The terminal is a text-based interface to interact with your computer. It displays a prompt showing your current location and waits for commands.',
      objective: 'Run pwd to see your current location in the terminal.',
      hints: [
        'The terminal prompt shows your current directory.',
        'Type pwd and press Enter to print the working directory.',
        'pwd stands for "print working directory".'
      ],
      solution: 'The terminal is your command-line interface. The pwd command shows your current location in the filesystem.'
    },
    commandStructure: {
      title: 'Command Structure',
      goal: 'Understand how commands work',
      description: 'Commands have a name followed by arguments and flags. The ls command lists directory contents.',
      objective: 'Run ls to see what files and folders are in the current directory.',
      hints: [
        'ls lists the contents of the current directory.',
        'Type ls and press Enter.',
        'ls shows files and folders in your current location.'
      ],
      solution: 'Commands follow the pattern: command [arguments] [flags]. ls shows directory contents.'
    },
    understandingPrompt: {
      title: 'Understanding the Prompt',
      goal: 'Read the terminal prompt correctly',
      description: 'The prompt shows your username, hostname, and current directory. It ends with $ for regular users.',
      objective: 'Run pwd to confirm you understand where you are.',
      hints: [
        'The prompt shows your current location.',
        'pwd displays the full path of your current directory.',
        'The prompt typically shows: user@host:~/directory$'
      ],
      solution: 'The prompt displays your current working directory and indicates the terminal is ready for input.'
    },
    currentDirectory: {
      title: 'Current Directory',
      goal: 'Know your current location',
      description: 'Every terminal session has a current working directory. pwd shows this location.',
      objective: 'Use pwd to display your current working directory.',
      hints: [
        'pwd prints the current working directory.',
        'Type pwd exactly as shown.',
        'This shows the full path from the root directory.'
      ],
      solution: 'pwd (print working directory) shows your current location in the filesystem hierarchy.'
    },
    commandArguments: {
      title: 'Command Arguments',
      goal: 'Pass arguments to commands',
      description: 'Commands can take arguments to specify what to operate on. ls documents shows the contents of the documents folder.',
      objective: 'Run ls documents to list the contents of the documents directory.',
      hints: [
        'ls can take a directory name as an argument.',
        'Type ls followed by a space and documents.',
        'This shows what\'s inside the documents folder.'
      ],
      solution: 'Arguments tell commands what to operate on. ls documents lists the contents of the documents directory.'
    },
    flagsBasics: {
      title: 'Command Flags',
      goal: 'Use flags to modify command behavior',
      description: 'Flags (also called options) change how commands work. The -l flag shows detailed information.',
      objective: 'Run ls -l to see detailed file information.',
      hints: [
        'The -l flag shows long listing format.',
        'Type ls -l to see file permissions, sizes, and dates.',
        'Flags start with a dash and modify command output.'
      ],
      solution: 'Flags modify command behavior. ls -l shows detailed file information including permissions and timestamps.'
    },
    fileVsFolder: {
      title: 'Files vs Folders',
      goal: 'Distinguish between files and directories',
      description: 'Files contain data, folders organize files. ls shows both, but they look different in detailed listings.',
      objective: 'Run ls to see the difference between files and folders.',
      hints: [
        'Files contain data, folders contain other files.',
        'ls shows both files and directories.',
        'In detailed view, directories are marked with d at the start.'
      ],
      solution: 'Files store data, directories organize files. The ls command shows both types of filesystem objects.'
    },
    relativeVsAbsolute: {
      title: 'Relative vs Absolute Paths',
      goal: 'Understand path types',
      description: 'Absolute paths start with /, relative paths are relative to current directory. ls /home/user shows absolute path.',
      objective: 'Run ls /home/user to list contents using an absolute path.',
      hints: [
        'Absolute paths start with / (root).',
        'Relative paths are relative to current directory.',
        'ls /home/user uses an absolute path to the user directory.'
      ],
      solution: 'Absolute paths start from root (/), relative paths start from current directory. Both can be used with commands.'
    },

    // Module 2 - First navigation
    pwdBasics: {
      title: 'Print Working Directory',
      goal: 'Display current location',
      description: 'pwd shows your current working directory - the folder you\'re currently "in" in the terminal.',
      objective: 'Run pwd to see your current directory.',
      hints: [
        'pwd stands for "print working directory".',
        'Type pwd and press Enter.',
        'This shows the full path of your current location.'
      ],
      solution: 'pwd displays the absolute path of your current working directory.'
    },
    lsBasics: {
      title: 'List Directory Contents',
      goal: 'See what\'s in a directory',
      description: 'ls lists the files and folders in the current directory or a specified directory.',
      objective: 'Run ls to list the contents of the current directory.',
      hints: [
        'ls lists files and directories.',
        'Type ls and press Enter.',
        'This shows all visible items in your current location.'
      ],
      solution: 'ls displays the names of files and directories in the current working directory.'
    },
    cdBasics: {
      title: 'Change Directory',
      goal: 'Move to a different directory',
      description: 'cd changes your current working directory. cd documents moves you into the documents folder.',
      objective: 'Use cd to move into the documents directory.',
      hints: [
        'cd changes your current directory.',
        'Type cd documents to enter the documents folder.',
        'Use pwd after cd to confirm your location.'
      ],
      solution: 'cd documents changes your working directory to the documents subdirectory.'
    },
    cdBack: {
      title: 'Go Back (cd ..)',
      goal: 'Move up one directory level',
      description: 'cd .. moves you up one level in the directory hierarchy, to the parent directory.',
      objective: 'From documents directory, use cd .. to go back to the parent directory.',
      hints: [
        'cd .. goes up one directory level.',
        'From /home/user/documents, this takes you to /home/user.',
        'The .. represents the parent directory.'
      ],
      solution: 'cd .. moves you to the parent directory, going up one level in the filesystem hierarchy.'
    },
    cdHome: {
      title: 'Go Home (cd ~)',
      goal: 'Return to home directory',
      description: 'cd ~ or just cd takes you to your home directory, regardless of where you currently are.',
      objective: 'From any location, use cd to return to your home directory.',
      hints: [
        'cd with no arguments goes to your home directory.',
        'cd ~ also goes to your home directory.',
        '~ represents your home directory.'
      ],
      solution: 'cd (with no arguments) or cd ~ takes you to your home directory (/home/user).'
    },
    navigateIntoFolder: {
      title: 'Navigate into Folder',
      goal: 'Enter a subdirectory',
      description: 'Use cd followed by a directory name to enter that folder.',
      objective: 'Change to the documents directory.',
      hints: [
        'cd followed by a directory name enters that directory.',
        'Type cd documents.',
        'This changes your working directory to documents.'
      ],
      solution: 'cd documents moves you into the documents subdirectory of your current location.'
    },
    navigateBack: {
      title: 'Navigate Back',
      goal: 'Return to parent directory',
      description: 'cd .. takes you back to the directory that contains your current directory.',
      objective: 'Use cd .. to go back to the parent directory.',
      hints: [
        'cd .. moves up one directory level.',
        'This takes you to the directory containing your current one.',
        'Use pwd to see where you end up.'
      ],
      solution: 'cd .. moves you to the parent directory, which contains your current directory.'
    },
    understandLocation: {
      title: 'Understand Your Location',
      goal: 'Confirm your current directory',
      description: 'Always know where you are. Use pwd to check your current working directory.',
      objective: 'Run pwd to see your current location.',
      hints: [
        'pwd shows your current working directory.',
        'Type pwd to see the full path.',
        'This helps you understand where you are in the filesystem.'
      ],
      solution: 'pwd displays the absolute path of your current working directory, helping you understand your location.'
    },

    // Module 3 - Files and folders
    mkdirBasics: {
      title: 'Create Directory (mkdir)',
      goal: 'Make a new folder',
      description: 'mkdir creates new directories. mkdir testdir creates a directory called testdir.',
      objective: 'Create a directory called testdir.',
      hints: [
        'mkdir creates new directories.',
        'Type mkdir testdir.',
        'Use ls to verify the directory was created.'
      ],
      solution: 'mkdir testdir creates a new directory named testdir in the current working directory.'
    },
    touchBasics: {
      title: 'Create File (touch)',
      goal: 'Create an empty file',
      description: 'touch creates empty files or updates the timestamp of existing files.',
      objective: 'Create a file called newfile.txt.',
      hints: [
        'touch creates empty files.',
        'Type touch newfile.txt.',
        'This creates an empty text file.'
      ],
      solution: 'touch newfile.txt creates an empty file named newfile.txt.'
    },
    rmBasics: {
      title: 'Remove File (rm)',
      goal: 'Delete a file',
      description: 'rm removes (deletes) files. Be careful - this action cannot be undone.',
      objective: 'Delete the notes.txt file.',
      hints: [
        'rm removes files.',
        'Type rm notes.txt.',
        'This permanently deletes the file.'
      ],
      solution: 'rm notes.txt permanently deletes the notes.txt file from the current directory.'
    },
    rmdirBasics: {
      title: 'Remove Directory (rmdir)',
      goal: 'Delete an empty directory',
      description: 'rmdir removes empty directories. The directory must be empty before it can be removed.',
      objective: 'Remove the documents directory.',
      hints: [
        'rmdir removes empty directories.',
        'Type rmdir documents.',
        'The directory must be empty first.'
      ],
      solution: 'rmdir documents removes the empty documents directory.'
    },
    cpBasics: {
      title: 'Copy File (cp)',
      goal: 'Make a copy of a file',
      description: 'cp copies files from one location to another. cp source destination creates a copy.',
      objective: 'Copy notes.txt to notes_copy.txt.',
      hints: [
        'cp copies files.',
        'Type cp notes.txt notes_copy.txt.',
        'This creates notes_copy.txt with the same content.'
      ],
      solution: 'cp notes.txt notes_copy.txt creates a copy of notes.txt named notes_copy.txt.'
    },
    mvBasics: {
      title: 'Move File (mv)',
      goal: 'Move a file to a new location',
      description: 'mv moves files from one location to another. It can also rename files.',
      objective: 'Move notes.txt into the documents directory.',
      hints: [
        'mv moves files.',
        'Type mv notes.txt documents/.',
        'This moves the file into the documents folder.'
      ],
      solution: 'mv notes.txt documents/ moves notes.txt into the documents directory.'
    },
    renameFile: {
      title: 'Rename File',
      goal: 'Change a file\'s name',
      description: 'mv can rename files by moving them to the same directory with a different name.',
      objective: 'Rename notes.txt to renamed.txt.',
      hints: [
        'mv can rename files.',
        'Type mv notes.txt renamed.txt.',
        'This changes the filename while keeping it in the same directory.'
      ],
      solution: 'mv notes.txt renamed.txt renames the file from notes.txt to renamed.txt.'
    },
    deleteSafely: {
      title: 'Delete Safely',
      goal: 'Remove a file you created',
      description: 'Practice safe deletion by removing a file you know you can delete.',
      objective: 'Delete the newfile.txt you created earlier.',
      hints: [
        'rm removes files.',
        'Type rm newfile.txt.',
        'Only delete files you are sure about.'
      ],
      solution: 'rm newfile.txt safely deletes the empty file you created with touch.'
    },
    nestedStructure: {
      title: 'Create Nested Structure',
      goal: 'Create directories within directories',
      description: 'Create a nested directory structure for organizing files.',
      objective: 'Create the directory structure projects/code/ and create main.py inside it.',
      hints: [
        'Use mkdir -p to create nested directories.',
        'mkdir -p projects/code creates both directories.',
        'Then use touch to create the file inside.'
      ],
      solution: 'mkdir -p projects/code && touch projects/code/main.py creates the nested structure and file.'
    },

    // Module 4 - Reading file contents
    catBasics: {
      title: 'Display File (cat)',
      goal: 'View entire file contents',
      description: 'cat displays the entire contents of a file to the terminal.',
      objective: 'Use cat to display the contents of notes.txt.',
      hints: [
        'cat displays file contents.',
        'Type cat notes.txt.',
        'This shows the entire file content.'
      ],
      solution: 'cat notes.txt displays all the content of the notes.txt file.'
    },
    lessBasics: {
      title: 'Paged Viewing (less)',
      goal: 'View large files page by page',
      description: 'less displays file contents one page at a time, allowing you to scroll through large files.',
      objective: 'Use less to view notes.txt.',
      hints: [
        'less shows files page by page.',
        'Type less notes.txt.',
        'Use arrow keys to scroll, q to quit.'
      ],
      solution: 'less notes.txt opens the file in a pager where you can scroll through the content.'
    },
    headBasics: {
      title: 'First Lines (head)',
      goal: 'View the beginning of a file',
      description: 'head displays the first few lines of a file (default is 10 lines).',
      objective: 'Use head to see the first lines of notes.txt.',
      hints: [
        'head shows the beginning of files.',
        'Type head notes.txt.',
        'This shows the first 10 lines by default.'
      ],
      solution: 'head notes.txt displays the first 10 lines of the notes.txt file.'
    },
    tailBasics: {
      title: 'Last Lines (tail)',
      goal: 'View the end of a file',
      description: 'tail displays the last few lines of a file (default is 10 lines).',
      objective: 'Use tail to see the last lines of notes.txt.',
      hints: [
        'tail shows the end of files.',
        'Type tail notes.txt.',
        'This shows the last 10 lines by default.'
      ],
      solution: 'tail notes.txt displays the last 10 lines of the notes.txt file.'
    },
    readConfig: {
      title: 'Read Configuration File',
      goal: 'View system configuration',
      description: 'Configuration files contain settings. Use cat to view the config file.',
      objective: 'Read the contents of /etc/config.txt.',
      hints: [
        'Configuration files contain settings.',
        'Type cat /etc/config.txt.',
        'This shows server configuration settings.'
      ],
      solution: 'cat /etc/config.txt displays the configuration file with server settings.'
    },
    readLogs: {
      title: 'Read System Logs',
      goal: 'View system log files',
      description: 'Log files record system events and errors. Use cat to view recent logs.',
      objective: 'Read the system log file /var/log/syslog.',
      hints: [
        'Log files record system events.',
        'Type cat /var/log/syslog.',
        'This shows recent system messages.'
      ],
      solution: 'cat /var/log/syslog displays the system log with startup and error messages.'
    },
    findImportantLines: {
      title: 'Find Important Lines',
      goal: 'Locate error messages in logs',
      description: 'Use grep to find specific patterns like ERROR in log files.',
      objective: 'Find ERROR messages in the syslog.',
      hints: [
        'grep finds specific text in files.',
        'Type grep ERROR /var/log/syslog.',
        'This shows only lines containing ERROR.'
      ],
      solution: 'grep ERROR /var/log/syslog finds and displays all lines containing "ERROR" in the log file.'
    },

    // Module 5 - Hidden files and listing details
    lsHidden: {
      title: 'Show Hidden Files (ls -a)',
      goal: 'Reveal files starting with dot',
      description: 'Files starting with . are hidden. ls -a shows all files including hidden ones.',
      objective: 'Use ls -a to show all files including hidden ones.',
      hints: [
        'ls -a shows all files.',
        'Type ls -a.',
        'Hidden files start with a dot (.).'
      ],
      solution: 'ls -a displays all files in the directory, including hidden files that start with a dot.'
    },
    lsLong: {
      title: 'Detailed Listing (ls -l)',
      goal: 'Show file details and permissions',
      description: 'ls -l shows detailed information including permissions, owner, size, and modification time.',
      objective: 'Use ls -l to see detailed file information.',
      hints: [
        'ls -l shows detailed file info.',
        'Type ls -l.',
        'This shows permissions, owner, size, and dates.'
      ],
      solution: 'ls -l displays detailed information for each file including permissions, owner, size, and timestamps.'
    },
    lsLongAll: {
      title: 'Show Everything (ls -la)',
      goal: 'See all files with full details',
      description: 'ls -la combines -l (detailed) and -a (all files) to show everything with full information.',
      objective: 'Use ls -la to see all files with complete details.',
      hints: [
        'ls -la shows all files with details.',
        'Type ls -la.',
        'This combines detailed view with hidden files.'
      ],
      solution: 'ls -la shows all files (including hidden) with detailed information like permissions and timestamps.'
    },
    hiddenFiles: {
      title: 'Understanding Hidden Files',
      goal: 'Know what hidden files are for',
      description: 'Hidden files (starting with .) often contain configuration or are system files that shouldn\'t be edited casually.',
      objective: 'List all files to see what\'s hidden.',
      hints: [
        'Hidden files start with dot.',
        'They often contain configuration.',
        'ls -a reveals them.'
      ],
      solution: 'Hidden files (.filename) typically store configuration data and are not shown by default ls.'
    },
    permissionsBasics: {
      title: 'File Permissions',
      goal: 'Understand permission strings',
      description: 'The first column in ls -l shows permissions: r=read, w=write, x=execute for user/group/others.',
      objective: 'Use ls -l to examine file permissions.',
      hints: [
        'Permissions are shown in ls -l.',
        'r=read, w=write, x=execute.',
        'Format: user-group-others (3 characters each).'
      ],
      solution: 'File permissions show what actions are allowed: r (read), w (write), x (execute) for user, group, and others.'
    },
    ownerGroupBasics: {
      title: 'Owner and Group',
      goal: 'Understand file ownership',
      description: 'Files have an owner and group. The third and fourth columns in ls -l show these.',
      objective: 'Use ls -l to see file owners and groups.',
      hints: [
        'ls -l shows owner and group.',
        'Third column is owner, fourth is group.',
        'This determines access permissions.'
      ],
      solution: 'The owner and group columns in ls -l show who owns the file and which group it belongs to.'
    },

    // Module 6 - Search basics
    findByName: {
      title: 'Find by Name',
      goal: 'Locate files by filename',
      description: 'find searches for files by name in a directory tree.',
      objective: 'Find all files named notes.txt.',
      hints: [
        'find searches for files.',
        'Type find . -name notes.txt.',
        'The . means current directory and subdirectories.'
      ],
      solution: 'find . -name notes.txt searches the current directory and subdirectories for files named notes.txt.'
    },
    findInDirectories: {
      title: 'Find in Directories',
      goal: 'Search for file patterns',
      description: 'find can search for patterns like *.txt to find all text files.',
      objective: 'Find all .txt files in the system.',
      hints: [
        'find can use wildcards.',
        'Type find / -name "*.txt".',
        '*.txt matches all files ending with .txt.'
      ],
      solution: 'find / -name "*.txt" searches the entire filesystem for files with .txt extension.'
    },
    grepInFiles: {
      title: 'Search Inside Files (grep)',
      goal: 'Find text within files',
      description: 'grep searches for text patterns inside files.',
      objective: 'Find the word "password" in notes.txt.',
      hints: [
        'grep searches inside files.',
        'Type grep password notes.txt.',
        'This shows lines containing "password".'
      ],
      solution: 'grep password notes.txt searches for the word "password" inside the notes.txt file.'
    },
    grepErrors: {
      title: 'Find Error Messages',
      goal: 'Locate errors in logs',
      description: 'Use grep to find ERROR messages in system logs.',
      objective: 'Search for ERROR in the syslog.',
      hints: [
        'grep finds specific text.',
        'Type grep ERROR /var/log/syslog.',
        'This shows all error messages in the log.'
      ],
      solution: 'grep ERROR /var/log/syslog finds all lines containing "ERROR" in the system log file.'
    },
    grepVsFind: {
      title: 'grep vs find',
      goal: 'Understand the difference',
      description: 'find locates files by name/path, grep searches content within files.',
      objective: 'Find lines containing "Welcome" in notes.txt.',
      hints: [
        'grep searches file contents.',
        'find searches for files by name.',
        'grep shows matching lines, find shows file paths.'
      ],
      solution: 'grep Welcome notes.txt searches for "Welcome" inside the file content, unlike find which searches filenames.'
    },

    // Module 7 - Pipes and redirection
    redirectOutput: {
      title: 'Redirect Output (>)',
      goal: 'Save command output to file',
      description: '> redirects command output to a file, overwriting the file if it exists.',
      objective: 'Save the output of pwd to a file called output.txt.',
      hints: [
        '> redirects output to file.',
        'Type pwd > output.txt.',
        'This saves the directory path to the file.'
      ],
      solution: 'pwd > output.txt redirects the output of pwd into output.txt, creating or overwriting the file.'
    },
    appendOutput: {
      title: 'Append Output (>>)',
      goal: 'Add to existing file',
      description: '>> appends output to a file instead of overwriting it.',
      objective: 'Append ls output to output.txt.',
      hints: [
        '>> appends to existing file.',
        'Type ls >> output.txt.',
        'This adds to the file instead of replacing it.'
      ],
      solution: 'ls >> output.txt appends the directory listing to output.txt without overwriting existing content.'
    },
    pipeBasics: {
      title: 'Pipe Commands (|)',
      goal: 'Send output to another command',
      description: '| sends the output of one command as input to another command.',
      objective: 'Use a pipe to combine commands.',
      hints: [
        '| connects command outputs to inputs.',
        'Try ls | head -5.',
        'This shows first 5 lines of ls output.'
      ],
      solution: 'ls | head -5 pipes the directory listing to head, showing only the first 5 items.'
    },
    combineCommands: {
      title: 'Combine Commands',
      goal: 'Chain multiple commands',
      description: 'Use pipes to create command pipelines that process data through multiple steps.',
      objective: 'Use grep with a pipe to filter output.',
      hints: [
        'Pipes chain commands together.',
        'Try ls | grep txt.',
        'This shows only .txt files from the listing.'
      ],
      solution: 'ls | grep txt pipes ls output to grep, showing only lines containing "txt".'
    },
    saveToFile: {
      title: 'Save Results to File',
      goal: 'Redirect pipeline output',
      description: 'Save the results of a command pipeline to a file.',
      objective: 'Save filtered results to result.txt.',
      hints: [
        'Combine pipes and redirection.',
        'Try ls | grep txt > result.txt.',
        'This saves filtered output to a file.'
      ],
      solution: 'ls | grep txt > result.txt saves the filtered directory listing to result.txt.'
    },
    filterOutput: {
      title: 'Filter Command Output',
      goal: 'Process output through filters',
      description: 'Use pipes with head/tail to limit the amount of output you see.',
      objective: 'Show only the first few lines of a long listing.',
      hints: [
        'Pipe to head for first lines.',
        'Try ls -la | head.',
        'This shows the first 10 lines of detailed listing.'
      ],
      solution: 'ls -la | head displays only the first 10 lines of the detailed directory listing.'
    },

    // Module 8 - Text tools basics
    wcBasics: {
      title: 'Word Count (wc)',
      goal: 'Count lines, words, and characters',
      description: 'wc counts lines, words, and characters in files.',
      objective: 'Count the content in notes.txt.',
      hints: [
        'wc counts file content.',
        'Type wc notes.txt.',
        'Shows lines, words, characters, filename.'
      ],
      solution: 'wc notes.txt displays the number of lines (3), words (12), and characters (78) in the file.'
    },
    sortBasics: {
      title: 'Sort Text (sort)',
      goal: 'Sort lines alphabetically',
      description: 'sort arranges lines of text in alphabetical order.',
      objective: 'Sort the contents of notes.txt.',
      hints: [
        'sort arranges lines alphabetically.',
        'Type sort notes.txt.',
        'This sorts the file content by line.'
      ],
      solution: 'sort notes.txt displays the file content with lines arranged in alphabetical order.'
    },
    uniqBasics: {
      title: 'Unique Lines (uniq)',
      goal: 'Remove duplicate lines',
      description: 'uniq removes consecutive duplicate lines from input.',
      objective: 'Process text to remove duplicates.',
      hints: [
        'uniq removes duplicate lines.',
        'Try echo -e "a\\na\\nb" | uniq.',
        'This removes consecutive identical lines.'
      ],
      solution: 'uniq removes consecutive duplicate lines. Use sort first if you want to remove all duplicates.'
    },
    cutBasics: {
      title: 'Cut Columns (cut)',
      goal: 'Extract specific columns',
      description: 'cut extracts specific columns or fields from lines of text.',
      objective: 'Extract columns from structured text.',
      hints: [
        'cut extracts columns.',
        'Try cut -d: -f1 /etc/passwd.',
        'This extracts the first field from colon-separated data.'
      ],
      solution: 'cut -d: -f1 extracts the first field from colon-delimited text like /etc/passwd.'
    },
    trBasics: {
      title: 'Translate Characters (tr)',
      goal: 'Replace or delete characters',
      description: 'tr translates or deletes characters in text.',
      objective: 'Transform text using tr.',
      hints: [
        'tr replaces characters.',
        'Try echo "hello" | tr a-z A-Z.',
        'This converts lowercase to uppercase.'
      ],
      solution: 'tr a-z A-Z converts all lowercase letters to uppercase in the input text.'
    },
    countLines: {
      title: 'Count Lines',
      goal: 'Count how many lines in a file',
      description: 'wc -l counts only the lines in a file.',
      objective: 'Count the lines in notes.txt.',
      hints: [
        'wc -l counts lines only.',
        'Type wc -l notes.txt.',
        'Shows just the number of lines.'
      ],
      solution: 'wc -l notes.txt displays only the line count (3) for the notes.txt file.'
    },
    extractColumns: {
      title: 'Extract Columns',
      goal: 'Get specific data columns',
      description: 'Use cut with delimiters to extract specific fields from structured data.',
      objective: 'Extract the first column from delimited data.',
      hints: [
        'cut -d specifies delimiter.',
        'cut -d" " -f1 extracts first space-separated field.',
        'Use quotes around delimiters with spaces.'
      ],
      solution: 'cut -d" " -f1 extracts the first field from space-delimited text.'
    },
    transformText: {
      title: 'Transform Text',
      goal: 'Change text case or characters',
      description: 'Use tr to perform character transformations like case conversion.',
      objective: 'Convert text to uppercase.',
      hints: [
        'tr transforms characters.',
        'echo "hello" | tr a-z A-Z.',
        'This changes lowercase to uppercase.'
      ],
      solution: 'tr a-z A-Z converts all lowercase letters to uppercase letters in the input stream.'
    },

    // Module 9 - Permissions and identity
    whoamiBasics: {
      title: 'Who Am I? (whoami)',
      goal: 'See your current username',
      description: 'whoami displays your current username.',
      objective: 'Find out which user you are.',
      hints: [
        'whoami shows your username.',
        'Type whoami.',
        'This displays your current user identity.'
      ],
      solution: 'whoami displays "user" - your current username in the system.'
    },
    idBasics: {
      title: 'User ID (id)',
      goal: 'See detailed user information',
      description: 'id shows your user ID, group ID, and group memberships.',
      objective: 'Get detailed information about your user account.',
      hints: [
        'id shows user and group IDs.',
        'Type id.',
        'This shows uid, gid, and groups.'
      ],
      solution: 'id displays your user ID (uid), group ID (gid), and all groups you belong to.'
    },
    groupsBasics: {
      title: 'Group Memberships (groups)',
      goal: 'See which groups you belong to',
      description: 'groups lists all the groups your user account belongs to.',
      objective: 'List your group memberships.',
      hints: [
        'groups shows your groups.',
        'Type groups.',
        'This lists all groups you belong to.'
      ],
      solution: 'groups displays "users" - the groups your user account is a member of.'
    },
    chmodBasics: {
      title: 'Change Permissions (chmod)',
      goal: 'Modify file permissions',
      description: 'chmod changes file permissions using octal notation or symbolic mode.',
      objective: 'Make a file executable.',
      hints: [
        'chmod changes permissions.',
        'Type chmod +x script.sh.',
        'This adds execute permission to the script.'
      ],
      solution: 'chmod +x script.sh adds execute permission, allowing the script to be run.'
    },
    permissionDenied: {
      title: 'Permission Denied',
      goal: 'Understand permission errors',
      description: 'Permission denied errors occur when you lack access rights to files or directories.',
      objective: 'Try to access a restricted file and understand the error.',
      hints: [
        'Permission denied means no access.',
        'This happens when you lack read/write/execute rights.',
        'Use ls -l to check permissions.'
      ],
      solution: 'Permission denied occurs when file permissions don\'t allow the requested operation.'
    },
    executableBit: {
      title: 'Executable Permission',
      goal: 'Understand execute permissions',
      description: 'The execute bit (x) allows files to be run as programs or allows directory access.',
      objective: 'Check and set execute permissions.',
      hints: [
        'x permission allows execution.',
        'ls -l shows permissions.',
        'chmod +x adds execute permission.'
      ],
      solution: 'Execute permission (x) allows running scripts/programs or accessing directories.'
    },
    sudoConcept: {
      title: 'Super User (sudo)',
      goal: 'Understand elevated privileges',
      description: 'sudo allows running commands as root/administrator with elevated privileges.',
      objective: 'Understand when sudo is needed.',
      hints: [
        'sudo runs commands as root.',
        'Needed for system administration.',
        'Requires proper permissions to use.'
      ],
      solution: 'sudo elevates privileges to perform system administration tasks that require root access.'
    },

    // Module 10 - Processes
    psBasics: {
      title: 'Process List (ps)',
      goal: 'See running processes',
      description: 'ps displays information about running processes.',
      objective: 'List your current processes.',
      hints: [
        'ps shows running processes.',
        'Type ps.',
        'This shows your processes with PIDs.'
      ],
      solution: 'ps displays a list of your running processes including their process IDs (PID).'
    },
    topBasics: {
      title: 'Process Monitor (top)',
      goal: 'Monitor system processes',
      description: 'top shows real-time information about running processes and system resources.',
      objective: 'View the process monitor.',
      hints: [
        'top shows live process info.',
        'Type top.',
        'Press q to quit when done.'
      ],
      solution: 'top displays real-time process information, CPU usage, and memory usage.'
    },
    findProcess: {
      title: 'Find Specific Process',
      goal: 'Locate a running process',
      description: 'Use ps with grep to find specific processes.',
      objective: 'Find processes containing a specific name.',
      hints: [
        'ps | grep finds specific processes.',
        'Try ps aux | grep bash.',
        'This shows bash-related processes.'
      ],
      solution: 'ps aux | grep bash finds all processes containing "bash" in their command line.'
    },
    killProcess: {
      title: 'Kill Process (kill)',
      goal: 'Stop a running process',
      description: 'kill sends signals to processes, typically to terminate them.',
      objective: 'Learn how to stop processes.',
      hints: [
        'kill terminates processes.',
        'kill PID stops the process with that ID.',
        'Use ps to find process IDs first.'
      ],
      solution: 'kill followed by a process ID terminates that process.'
    },
    processIdBasics: {
      title: 'Process IDs',
      goal: 'Understand process identification',
      description: 'Every process has a unique Process ID (PID) used to manage it.',
      objective: 'Identify process IDs in listings.',
      hints: [
        'PID is the process identifier.',
        'ps shows PIDs in the first column.',
        'Each process has a unique PID.'
      ],
      solution: 'Process IDs (PIDs) are unique numbers assigned to each running process.'
    },
    stuckProcess: {
      title: 'Handle Stuck Process',
      goal: 'Deal with unresponsive processes',
      description: 'Sometimes processes become unresponsive and need to be forcibly terminated.',
      objective: 'Learn to handle stuck processes.',
      hints: [
        'kill -9 forcibly terminates.',
        'killall kills by name.',
        'Use when processes are completely stuck.'
      ],
      solution: 'kill -9 PID or killall processname forcibly terminates unresponsive processes.'
    },

    // Module 11 - System inspection
    unameBasics: {
      title: 'System Information (uname)',
      goal: 'See system details',
      description: 'uname displays basic system information like kernel version and architecture.',
      objective: 'Check system information.',
      hints: [
        'uname shows system info.',
        'Type uname -a.',
        'This shows kernel, hostname, architecture.'
      ],
      solution: 'uname -a displays detailed system information including kernel version and hardware.'
    },
    dfBasics: {
      title: 'Disk Free Space (df)',
      goal: 'Check disk usage',
      description: 'df shows disk space usage for mounted filesystems.',
      objective: 'Check available disk space.',
      hints: [
        'df shows disk space.',
        'Type df -h.',
        'This shows usage in human-readable format.'
      ],
      solution: 'df -h displays disk space usage in human-readable format (GB, MB, etc.).'
    },
    duBasics: {
      title: 'Disk Usage (du)',
      goal: 'Check directory sizes',
      description: 'du shows disk usage of directories and files.',
      objective: 'Check how much space directories use.',
      hints: [
        'du shows directory sizes.',
        'Type du -h.',
        'This shows sizes in human-readable format.'
      ],
      solution: 'du -h displays disk usage for directories in human-readable format.'
    },
    freeBasics: {
      title: 'Memory Usage (free)',
      goal: 'Check memory information',
      description: 'free displays information about system memory usage.',
      objective: 'Check system memory status.',
      hints: [
        'free shows memory info.',
        'Type free -h.',
        'This shows RAM and swap usage.'
      ],
      solution: 'free -h displays memory usage information in human-readable format.'
    },
    uptimeBasics: {
      title: 'System Uptime (uptime)',
      goal: 'See how long system has been running',
      description: 'uptime shows how long the system has been running and load averages.',
      objective: 'Check system uptime.',
      hints: [
        'uptime shows system runtime.',
        'Type uptime.',
        'This shows time since boot and load averages.'
      ],
      solution: 'uptime displays how long the system has been running and current load averages.'
    },
    diskUsage: {
      title: 'Check Disk Usage',
      goal: 'Monitor disk space',
      description: 'Use df with human-readable format to check disk space.',
      objective: 'Check disk space with readable units.',
      hints: [
        'df -h shows human-readable sizes.',
        'Type df -h.',
        'Look for disks that are nearly full.'
      ],
      solution: 'df -h displays disk usage with sizes in GB/MB for easy reading.'
    },
    freeMemory: {
      title: 'Check Free Memory',
      goal: 'Monitor memory usage',
      description: 'Use free with human-readable format to check memory.',
      objective: 'Check memory usage in readable format.',
      hints: [
        'free -h shows readable memory info.',
        'Type free -h.',
        'Check available vs used memory.'
      ],
      solution: 'free -h displays memory information with sizes in GB/MB for easy understanding.'
    },

    // Module 12 - Logs and services
    journalctlBasics: {
      title: 'System Logs (journalctl)',
      goal: 'View system journal',
      description: 'journalctl displays systemd journal logs.',
      objective: 'View recent system logs.',
      hints: [
        'journalctl shows system logs.',
        'Type journalctl -n 20.',
        'This shows the last 20 log entries.'
      ],
      solution: 'journalctl displays systemd journal entries, showing system events and messages.'
    },
    systemctlStatus: {
      title: 'Service Status (systemctl)',
      goal: 'Check service status',
      description: 'systemctl shows the status of systemd services.',
      objective: 'Check the status of a system service.',
      hints: [
        'systemctl status shows service info.',
        'Try systemctl status ssh.',
        'This shows if the service is running.'
      ],
      solution: 'systemctl status servicename displays the current status and recent logs for that service.'
    },
    serviceStatus: {
      title: 'Service Management',
      goal: 'Check service state',
      description: 'service command manages SysV-style services.',
      objective: 'Check service status.',
      hints: [
        'service status shows service state.',
        'Try service ssh status.',
        'This shows if the service is running or stopped.'
      ],
      solution: 'service servicename status displays whether the service is running, stopped, or has errors.'
    },
    readServiceLogs: {
      title: 'Read Service Logs',
      goal: 'Check service-specific logs',
      description: 'Use journalctl with -u to see logs for a specific service.',
      objective: 'View logs for a specific service.',
      hints: [
        'journalctl -u shows service logs.',
        'Try journalctl -u ssh.',
        'This shows logs only for that service.'
      ],
      solution: 'journalctl -u servicename displays journal entries only for the specified service.'
    },
    serviceFailed: {
      title: 'Troubleshoot Failed Service',
      goal: 'Investigate service failures',
      description: 'Check status and logs when a service fails to start.',
      objective: 'Investigate a failed service.',
      hints: [
        'Check systemctl status first.',
        'Then look at journalctl -u servicename.',
        'Look for error messages in the logs.'
      ],
      solution: 'systemctl status servicename followed by journalctl -u servicename shows why a service failed.'
    },

    // Module 13 - Networking basics
    pingBasics: {
      title: 'Test Connectivity (ping)',
      goal: 'Check network connectivity',
      description: 'ping tests network connectivity to a host.',
      objective: 'Test connection to a host.',
      hints: [
        'ping tests network connectivity.',
        'Try ping 8.8.8.8.',
        'This tests connection to Google DNS.'
      ],
      solution: 'ping sends test packets to check if a host is reachable and measures response time.'
    },
    curlBasics: {
      title: 'HTTP Requests (curl)',
      goal: 'Make web requests',
      description: 'curl transfers data from or to a server using various protocols.',
      objective: 'Make a simple HTTP request.',
      hints: [
        'curl makes web requests.',
        'Try curl http://httpbin.org/get.',
        'This fetches data from a test server.'
      ],
      solution: 'curl http://example.com fetches the content of a web page or API endpoint.'
    },
    ipBasics: {
      title: 'IP Information (ip)',
      goal: 'Show network interfaces',
      description: 'ip displays and manipulates routing, devices, and tunnels.',
      objective: 'Show network interface information.',
      hints: [
        'ip shows network info.',
        'Type ip addr.',
        'This shows IP addresses and interfaces.'
      ],
      solution: 'ip addr displays IP addresses and network interface information.'
    },
    ssBasics: {
      title: 'Socket Statistics (ss)',
      goal: 'Show network connections',
      description: 'ss displays network socket information.',
      objective: 'Show active network connections.',
      hints: [
        'ss shows network sockets.',
        'Type ss -t.',
        'This shows TCP connections.'
      ],
      solution: 'ss -t displays active TCP network connections and listening ports.'
    },
    listeningPorts: {
      title: 'Check Listening Ports',
      goal: 'See what services are listening',
      description: 'ss -l shows listening ports on the system.',
      objective: 'Check which ports are listening.',
      hints: [
        'ss -l shows listening ports.',
        'Type ss -l.',
        'This shows open ports waiting for connections.'
      ],
      solution: 'ss -l displays all listening network ports and the services waiting for connections.'
    },
    connectivity: {
      title: 'Test Connectivity',
      goal: 'Verify network reachability',
      description: 'Use ping to test if you can reach other hosts.',
      objective: 'Test connection to a remote host.',
      hints: [
        'ping tests reachability.',
        'Try ping google.com.',
        'This tests internet connectivity.'
      ],
      solution: 'ping google.com tests if you can reach Google\'s servers over the network.'
    },
    serviceResponse: {
      title: 'Check Service Response',
      goal: 'Test if services are responding',
      description: 'Use curl to test if web services are responding.',
      objective: 'Test a web service response.',
      hints: [
        'curl tests service responses.',
        'Try curl -I http://example.com.',
        'This checks if the server responds.'
      ],
      solution: 'curl -I http://example.com checks if a web server is responding with HTTP headers.'
    },

    // Module 14 - Docker basics
    dockerPs: {
      title: 'List Containers (docker ps)',
      goal: 'See running containers',
      description: 'docker ps lists running Docker containers.',
      objective: 'List running Docker containers.',
      hints: [
        'docker ps shows running containers.',
        'Type docker ps.',
        'This lists active containers.'
      ],
      solution: 'docker ps displays a list of currently running Docker containers.'
    },
    dockerImages: {
      title: 'List Images (docker images)',
      goal: 'See available Docker images',
      description: 'docker images shows downloaded Docker images.',
      objective: 'List available Docker images.',
      hints: [
        'docker images shows images.',
        'Type docker images.',
        'This lists downloaded container images.'
      ],
      solution: 'docker images displays all Docker images available locally on the system.'
    },
    dockerLogs: {
      title: 'Container Logs (docker logs)',
      goal: 'View container output',
      description: 'docker logs shows the logs from a container.',
      objective: 'View logs from a container.',
      hints: [
        'docker logs shows container output.',
        'Try docker logs container_name.',
        'This shows stdout and stderr from the container.'
      ],
      solution: 'docker logs container_name displays the log output from the specified container.'
    },
    dockerExec: {
      title: 'Execute in Container (docker exec)',
      goal: 'Run commands in containers',
      description: 'docker exec runs commands inside a running container.',
      objective: 'Execute a command in a container.',
      hints: [
        'docker exec runs commands in containers.',
        'Try docker exec -it container_name bash.',
        'This opens a shell inside the container.'
      ],
      solution: 'docker exec -it container_name bash opens an interactive shell inside the running container.'
    },
    containersConcept: {
      title: 'Understanding Containers',
      goal: 'Learn container concepts',
      description: 'Containers are isolated environments running applications.',
      objective: 'Understand container basics.',
      hints: [
        'Containers isolate applications.',
        'docker ps shows running ones.',
        'Each container has its own filesystem.'
      ],
      solution: 'Containers provide isolated environments for running applications with their own filesystems and processes.'
    },

    // Module 15 - Mixed beginner drills
    mixedDrill1: {
      title: 'Mixed Drill 1',
      goal: 'Combine ls and hidden files',
      description: 'Use ls -la to show all files with details.',
      objective: 'List all files with full details.',
      hints: [
        'ls -la shows everything.',
        'Type ls -la.',
        'This combines -l and -a flags.'
      ],
      solution: 'ls -la displays all files (including hidden) with detailed permissions, ownership, and timestamps.'
    },
    mixedDrill2: {
      title: 'Mixed Drill 2',
      goal: 'Navigate and list',
      description: 'Change to documents directory and list contents.',
      objective: 'Navigate to documents and see what\'s there.',
      hints: [
        'cd changes directory.',
        'Then ls shows contents.',
        'cd documents && ls.'
      ],
      solution: 'cd documents && ls changes to the documents directory and lists its contents.'
    },
    mixedDrill3: {
      title: 'Mixed Drill 3',
      goal: 'Create and verify',
      description: 'Create a test file and confirm it exists.',
      objective: 'Create test.txt and verify it exists.',
      hints: [
        'touch creates files.',
        'ls confirms creation.',
        'touch test.txt && ls.'
      ],
      solution: 'touch test.txt && ls creates the file and then lists the directory to confirm it exists.'
    },
    mixedDrill4: {
      title: 'Mixed Drill 4',
      goal: 'Search file content',
      description: 'Find the password in notes.txt.',
      objective: 'Search for password in the notes file.',
      hints: [
        'grep searches content.',
        'grep password notes.txt.',
        'Shows lines containing password.'
      ],
      solution: 'grep password notes.txt searches for and displays lines containing "password" in notes.txt.'
    },
    mixedDrill5: {
      title: 'Mixed Drill 5',
      goal: 'Read file contents',
      description: 'Display the contents of notes.txt.',
      objective: 'Show what\'s in the notes file.',
      hints: [
        'cat displays file contents.',
        'cat notes.txt.',
        'Shows the entire file.'
      ],
      solution: 'cat notes.txt displays all the content of the notes.txt file.'
    },

    // Module 16 - Junior mini-incidents
    diskFull: {
      title: 'Disk Full Incident',
      goal: 'Check disk space when full',
      description: 'When disk is full, check usage with df -h.',
      objective: 'Check disk space usage.',
      hints: [
        'df -h shows disk usage.',
        'Look for 100% usage.',
        'Identify which filesystem is full.'
      ],
      solution: 'df -h shows disk usage in human-readable format, revealing which filesystems are full.'
    },
    serviceNotResponding: {
      title: 'Service Not Responding',
      goal: 'Check service status',
      description: 'When a service doesn\'t respond, check its status.',
      objective: 'Check if a service is running.',
      hints: [
        'systemctl status checks service.',
        'Look for "active" or "failed".',
        'Check recent logs for errors.'
      ],
      solution: 'systemctl status servicename shows if the service is running and any recent error messages.'
    },
    processHangs: {
      title: 'Process Hanging',
      goal: 'Identify stuck processes',
      description: 'Use ps or top to find processes that are not responding.',
      objective: 'Find and identify hanging processes.',
      hints: [
        'ps shows running processes.',
        'top shows real-time process info.',
        'Look for high CPU or unresponsive processes.'
      ],
      solution: 'ps aux or top displays running processes, helping identify which ones might be hanging.'
    },
    cannotFindFile: {
      title: 'Cannot Find File',
      goal: 'Locate missing files',
      description: 'Use find or locate to search for files when you can\'t find them.',
      objective: 'Search for a file by name.',
      hints: [
        'find searches for files.',
        'find / -name filename.',
        'locate filename is faster but needs updated database.'
      ],
      solution: 'find / -name filename searches the entire filesystem for files with that exact name.'
    },
    logErrors: {
      title: 'Log Errors',
      goal: 'Find errors in logs',
      description: 'Search system logs for ERROR messages.',
      objective: 'Find error messages in syslog.',
      hints: [
        'grep ERROR searches for errors.',
        'grep ERROR /var/log/syslog.',
        'Shows all lines containing ERROR.'
      ],
      solution: 'grep ERROR /var/log/syslog finds and displays all error messages in the system log.'
    },
    wrongPath: {
      title: 'Wrong Path',
      goal: 'Verify current location',
      description: 'When commands fail due to wrong path, check where you are.',
      objective: 'Confirm your current directory.',
      hints: [
        'pwd shows current directory.',
        'Type pwd.',
        'This shows your exact location.'
      ],
      solution: 'pwd displays your current working directory, helping confirm if you\'re in the right place.'
    },
    permissionDeniedIncident: {
      title: 'Permission Denied',
      goal: 'Check file permissions',
      description: 'When access is denied, check permissions with ls -l.',
      objective: 'Check permissions on files.',
      hints: [
        'ls -l shows permissions.',
        'Look at the permission string.',
        'r=read, w=write, x=execute.'
      ],
      solution: 'ls -l displays file permissions, showing whether you have read, write, or execute access.'
    },
    listHidden: {
      title: 'Show hidden files',
      goal: 'Reveal files that start with a dot',
      description: 'Some files are hidden by default. Use a flag to list them all.',
      objective: 'Use ls -la in /home/user to see hidden files.',
      success: 'You listed hidden files using ls -la.',
      hints: [
        'ls shows directory contents. A hidden file begins with a dot.',
        'Use ls -la to list all files and show details.',
        'Type ls -la /home/user to reveal hidden files in home.'
      ],
      solution: 'ls -la lists all files, including hidden ones, and shows more detail for each item.'
    },
    readFile: {
      title: 'Read a file',
      goal: 'Open a notes file using a simple viewer',
      description: 'Files contain text you can read in the terminal. Use a command to display it.',
      objective: 'Show the contents of /home/user/notes.txt using cat.',
      success: 'You used cat to read notes.txt.',
      hints: [
        'cat prints file contents to the screen.',
        'Use cat followed by the file path.',
        'Type cat /home/user/notes.txt to read the notes.'
      ],
      solution: 'cat reads the whole file and sends it to the terminal output. It is a basic way to inspect text files.'
    },
    searchText: {
      title: 'Search inside text',
      goal: 'Find a keyword inside a file',
      description: 'Use grep to search within a file for a term or phrase.',
      objective: 'Search for the word password inside /home/user/notes.txt using grep.',
      success: 'You found the keyword using grep.',
      hints: [
        'grep searches text for patterns.',
        'Use grep password /home/user/notes.txt.',
        'The command should print the matching line from the file.'
      ],
      solution: 'grep scans each line of a file and shows only the lines that contain the search term.'
    },
    redirect: {
      title: 'Redirect output',
      goal: 'Save command output to a file',
      description: 'Use > to send command output into a file instead of the screen.',
      objective: 'Create /home/user/result.txt by redirecting echo output.',
      success: 'You wrote text into result.txt using redirect.',
      hints: [
        'echo outputs text to the terminal.',
        'Use > after the command to save the output to a file.',
        'A command like echo hello > /home/user/result.txt will create the file.'
      ],
      solution: 'The > operator sends the command output into a file. If the file does not exist, it is created.'
    }
},
terminal: {
    commandNotFound: 'Command not found: {command}. Try a different Linux command or type help.',
    cdNoDirectory: 'cd: no such file or directory: {path}',
    permissionDenied: 'Permission denied: {path}',
    notDirectory: 'Not a directory: {path}',
    fileNotFound: 'No such file: {path}',
    invalidOption: 'Invalid option or syntax for {command}.',
    missingArguments: 'Missing required arguments for {command}.',
    cannotRemove: 'Cannot remove {path}. Make sure it exists and is empty if removing a directory.',
    noMatch: 'No matches found.',
    welcome: 'Welcome to Linux CLI Trainer. Start with pwd to check your current directory.',
    serviceNotFound: 'Service not found: {name}',
    needSudo: 'You need sudo to run {command}. Try prefixing with sudo.',
    environmentReset: 'Mission environment reset. Ready for the next attempt.',
    commandHistory: 'Command history:',
    bashPrompt: 'user@linux:$ '
  },
  reference: {
    title: 'Command Reference',
    searchPlaceholder: 'Search commands...',
    filterByCategory: 'Filter by category',
    allCategories: 'All categories',
    categories: {
      navigation: 'Navigation',
      files: 'Files',
      text: 'Text Tools',
      permissions: 'Permissions',
      processes: 'Processes',
      system: 'System Info',
      networking: 'Networking',
      logs: 'Logs',
      docker: 'Docker'
    },
    commandDetails: 'Command Details',
    syntax: 'Syntax',
    commonFlags: 'Common Flags',
    examples: 'Examples',
    commonMistakes: 'Common Mistakes',
    thinkingTip: 'Thinking Tip',
    relatedCommands: 'Related Commands',
    noResults: 'No commands found',
    openReference: 'Open command reference',
    learnCommand: 'Learn this command',
    viewExamples: 'View examples'
  }
};

export default en;
