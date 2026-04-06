export type CommandCategory =
  | 'navigation'
  | 'files'
  | 'text'
  | 'permissions'
  | 'processes'
  | 'system'
  | 'networking'
  | 'logs'
  | 'docker';

export type CommandTranslation = {
  title: string;
  shortDescription: string;
  explanation: string;
  commonMistakes: string[];
  thinkingTip: string;
};

export type CommandExample = {
  command: string;
  explanation: {
    en: string;
    uk: string;
    pl: string;
    ru: string;
  };
};

export type CommandReference = {
  id: string;
  category: CommandCategory;
  command: string;
  syntax: string;
  flags: string[];
  examples: CommandExample[];
  relatedCommands: string[];
  translations: {
    en: CommandTranslation;
    uk: CommandTranslation;
    pl: CommandTranslation;
    ru: CommandTranslation;
  };
};

export const commandReferences: CommandReference[] = [
  {
    id: 'pwd',
    category: 'navigation',
    command: 'pwd',
    syntax: 'pwd',
    flags: [],
    examples: [
      {
        command: 'pwd',
        explanation: {
          en: 'Shows your current directory location',
          uk: 'Показує ваше поточне місцезнаходження у директорії',
          pl: 'Pokazuje twoją obecną lokalizację katalogu',
          ru: 'Показывает ваше текущее местоположение в каталоге'
        }
      },
      {
        command: 'cd /home/user && pwd',
        explanation: {
          en: 'Changes to home directory and shows the new location',
          uk: 'Переходить до домашньої директорії та показує нове місцезнаходження',
          pl: 'Przechodzi do katalogu domowego i pokazuje nową lokalizację',
          ru: 'Переходит в домашний каталог и показывает новое местоположение'
        }
      },
      {
        command: 'cd .. && pwd',
        explanation: {
          en: 'Goes up one directory level and shows where you are',
          uk: 'Переходить на один рівень вище та показує, де ви знаходитесь',
          pl: 'Przechodzi o jeden poziom katalogu w górę i pokazuje gdzie jesteś',
          ru: 'Переходит на один уровень каталога выше и показывает, где вы находитесь'
        }
      },
      {
        command: 'pwd > current_location.txt',
        explanation: {
          en: 'Saves your current directory path to a file',
          uk: 'Зберігає шлях до поточної директорії у файл',
          pl: 'Zapisuje ścieżkę do bieżącego katalogu do pliku',
          ru: 'Сохраняет путь к текущему каталогу в файл'
        }
      }
    ],
    relatedCommands: ['cd', 'ls'],
    translations: {
      en: {
        title: 'Print Working Directory',
        shortDescription: 'Shows your current location in the filesystem',
        explanation: 'The pwd command tells you exactly where you are in the computer\'s folder structure. Think of it like asking "Where am I?" in a big building. It shows the full path from the root directory to your current folder.',
        commonMistakes: [
          'Forgetting that pwd shows the full path, not just the current folder name',
          'Thinking pwd changes your location (it doesn\'t - it only shows it)'
        ],
        thinkingTip: 'Always know where you are before moving somewhere else'
      },
      uk: {
        title: 'Показати Робочу Директорію',
        shortDescription: 'Показує ваше поточне місцезнаходження у файловій системі',
        explanation: 'Команда pwd розповідає вам точно, де ви знаходитесь у структурі папок комп\'ютера. Уявіть це як запит "Де я?" у великому будинку. Вона показує повний шлях від кореневої директорії до вашої поточної папки.',
        commonMistakes: [
          'Забувати, що pwd показує повний шлях, а не лише назву поточної папки',
          'Думати, що pwd змінює ваше місцезнаходження (вона лише показує його)'
        ],
        thinkingTip: 'Завжди знайте, де ви знаходитесь, перед тим як кудись переміститися'
      },
      pl: {
        title: 'Wyświetl Bieżący Katalog',
        shortDescription: 'Pokazuje twoją obecną lokalizację w systemie plików',
        explanation: 'Polecenie pwd mówi ci dokładnie, gdzie jesteś w strukturze folderów komputera. Pomyśl o tym jak o pytaniu "Gdzie jestem?" w dużym budynku. Pokazuje pełną ścieżkę od katalogu głównego do twojego obecnego folderu.',
        commonMistakes: [
          'Zapominanie, że pwd pokazuje pełną ścieżkę, nie tylko nazwę obecnego folderu',
          'Myślenie, że pwd zmienia twoją lokalizację (nie zmienia - tylko pokazuje)'
        ],
        thinkingTip: 'Zawsze wiedz, gdzie jesteś, zanim przejdziesz gdzieś indziej'
      },
      ru: {
        title: 'Показать Рабочий Каталог',
        shortDescription: 'Показывает ваше текущее местоположение в файловой системе',
        explanation: 'Команда pwd сообщает вам точно, где вы находитесь в структуре папок компьютера. Представьте это как вопрос "Где я?" в большом здании. Она показывает полный путь от корневого каталога до вашей текущей папки.',
        commonMistakes: [
          'Забывать, что pwd показывает полный путь, а не только имя текущей папки',
          'Думать, что pwd изменяет ваше местоположение (она только показывает его)'
        ],
        thinkingTip: 'Всегда знайте, где вы находитесь, прежде чем перемещаться куда-то еще'
      }
    }
  },
  {
    id: 'ls',
    category: 'navigation',
    command: 'ls',
    syntax: 'ls [options] [directory]',
    flags: ['-l (long format)', '-a (show hidden files)', '-h (human readable sizes)'],
    examples: [
      {
        command: 'ls',
        explanation: {
          en: 'Lists files and folders in the current directory',
          uk: 'Перераховує файли та папки у поточній директорії',
          pl: 'Wyświetla pliki i foldery w bieżącym katalogu',
          ru: 'Перечисляет файлы и папки в текущем каталоге'
        }
      },
      {
        command: 'ls -l',
        explanation: {
          en: 'Shows detailed information including permissions, sizes, and dates',
          uk: 'Показує детальну інформацію, включаючи дозволи, розміри та дати',
          pl: 'Pokazuje szczegółowe informacje włącznie z uprawnieniami, rozmiarami i datami',
          ru: 'Показывает подробную информацию, включая разрешения, размеры и даты'
        }
      },
      {
        command: 'ls -la',
        explanation: {
          en: 'Shows all files including hidden ones with detailed information',
          uk: 'Показує всі файли, включаючи приховані, з детальною інформацією',
          pl: 'Pokazuje wszystkie pliki włącznie z ukrytymi ze szczegółowymi informacjami',
          ru: 'Показывает все файлы, включая скрытые, с подробной информацией'
        }
      },
      {
        command: 'ls /home/user',
        explanation: {
          en: 'Lists contents of a specific directory',
          uk: 'Перераховує вміст конкретної директорії',
          pl: 'Wyświetla zawartość określonego katalogu',
          ru: 'Перечисляет содержимое определенного каталога'
        }
      },
      {
        command: 'ls -lh',
        explanation: {
          en: 'Shows file sizes in human-readable format (KB, MB, GB)',
          uk: 'Показує розміри файлів у зручному для читання форматі (KB, MB, GB)',
          pl: 'Pokazuje rozmiary plików w formacie czytelnym dla człowieka (KB, MB, GB)',
          ru: 'Показывает размеры файлов в удобном для чтения формате (KB, MB, GB)'
        }
      },
      {
        command: 'ls *.txt',
        explanation: {
          en: 'Lists only files with .txt extension using wildcards',
          uk: 'Перераховує лише файли з розширенням .txt використовуючи wildcards',
          pl: 'Wyświetla tylko pliki z rozszerzeniem .txt używając symboli wieloznacznych',
          ru: 'Перечисляет только файлы с расширением .txt используя подстановочные знаки'
        }
      }
    ],
    relatedCommands: ['pwd', 'cd', 'find'],
    translations: {
      en: {
        title: 'List Directory Contents',
        shortDescription: 'Shows what files and folders are in a directory',
        explanation: 'The ls command is like opening a drawer and seeing what\'s inside. It lists all the files and folders in the current directory (or a specified one). Without options, it shows just the names. With -l, it shows detailed information like sizes and permissions.',
        commonMistakes: [
          'Using ls without -a to see hidden files (that start with .)',
          'Thinking ls shows file contents (it only shows names)',
          'Forgetting that ls without arguments shows current directory'
        ],
        thinkingTip: 'ls is your "what\'s here?" command - use it often to orient yourself'
      },
      uk: {
        title: 'Показати Вміст Директорії',
        shortDescription: 'Показує, які файли та папки знаходяться у директорії',
        explanation: 'Команда ls схожа на відкриття шухляди та перегляд її вмісту. Вона перераховує всі файли та папки у поточній директорії (або вказаній). Без опцій вона показує лише назви. З -l вона показує детальну інформацію, як розміри та дозволи.',
        commonMistakes: [
          'Використання ls без -a для перегляду прихованих файлів (що починаються з .)',
          'Думати, що ls показує вміст файлів (вона показує лише назви)',
          'Забувати, що ls без аргументів показує поточну директорію'
        ],
        thinkingTip: 'ls - це ваша команда "що тут?" - використовуйте її часто для орієнтації'
      },
      pl: {
        title: 'Wyświetl Zawartość Katalogu',
        shortDescription: 'Pokazuje jakie pliki i foldery są w katalogu',
        explanation: 'Polecenie ls jest jak otwarcie szuflady i zobaczenie co jest w środku. Wyświetla wszystkie pliki i foldery w bieżącym katalogu (lub wskazanym). Bez opcji pokazuje tylko nazwy. Z -l pokazuje szczegółowe informacje jak rozmiary i uprawnienia.',
        commonMistakes: [
          'Używanie ls bez -a do zobaczenia ukrytych plików (które zaczynają się od .)',
          'Myślenie, że ls pokazuje zawartość plików (pokazuje tylko nazwy)',
          'Zapominanie, że ls bez argumentów pokazuje bieżący katalog'
        ],
        thinkingTip: 'ls to twoje polecenie "co tu jest?" - używaj go często do orientacji'
      },
      ru: {
        title: 'Показать Содержимое Каталога',
        shortDescription: 'Показывает какие файлы и папки находятся в каталоге',
        explanation: 'Команда ls похожа на открытие ящика и просмотр его содержимого. Она перечисляет все файлы и папки в текущем каталоге (или указанном). Без опций показывает только имена. С -l показывает подробную информацию, такую как размеры и разрешения.',
        commonMistakes: [
          'Использование ls без -a для просмотра скрытых файлов (которые начинаются с .)',
          'Думать, что ls показывает содержимое файлов (она показывает только имена)',
          'Забывать, что ls без аргументов показывает текущий каталог'
        ],
        thinkingTip: 'ls - это ваша команда "что здесь?" - используйте её часто для ориентации'
      }
    }
  },
  {
    id: 'cd',
    category: 'navigation',
    command: 'cd',
    syntax: 'cd [directory]',
    flags: [],
    examples: [
      {
        command: 'cd /home/user',
        explanation: {
          en: 'Changes to the user\'s home directory using absolute path',
          uk: 'Переходить до домашньої директорії користувача використовуючи абсолютний шлях',
          pl: 'Przechodzi do katalogu domowego użytkownika używając ścieżki bezwzględnej',
          ru: 'Переходит в домашний каталог пользователя используя абсолютный путь'
        }
      },
      {
        command: 'cd ..',
        explanation: {
          en: 'Moves up one directory level to the parent folder',
          uk: 'Переміщується на один рівень вище до батьківської папки',
          pl: 'Przechodzi o jeden poziom w górę do folderu nadrzędnego',
          ru: 'Перемещается на один уровень выше в родительскую папку'
        }
      },
      {
        command: 'cd ~',
        explanation: {
          en: 'Goes to your home directory (same as cd without arguments)',
          uk: 'Переходить до вашої домашньої директорії (те саме, що cd без аргументів)',
          pl: 'Przechodzi do twojego katalogu domowego (to samo co cd bez argumentów)',
          ru: 'Переходит в ваш домашний каталог (то же самое, что cd без аргументов)'
        }
      },
      {
        command: 'cd documents',
        explanation: {
          en: 'Changes to the documents subdirectory using relative path',
          uk: 'Переходить до піддиректорії documents використовуючи відносний шлях',
          pl: 'Przechodzi do podkatalogu documents używając ścieżki względnej',
          ru: 'Переходит в подкаталог documents используя относительный путь'
        }
      },
      {
        command: 'cd /',
        explanation: {
          en: 'Goes to the root directory of the filesystem',
          uk: 'Переходить до кореневої директорії файлової системи',
          pl: 'Przechodzi do katalogu głównego systemu plików',
          ru: 'Переходит в корневой каталог файловой системы'
        }
      },
      {
        command: 'cd -',
        explanation: {
          en: 'Returns to the previous directory you were in',
          uk: 'Повертається до попередньої директорії, в якій ви були',
          pl: 'Wraca do poprzedniego katalogu, w którym byłeś',
          ru: 'Возвращается в предыдущий каталог, в котором вы были'
        }
      }
    ],
    relatedCommands: ['pwd', 'ls'],
    translations: {
      en: {
        title: 'Change Directory',
        shortDescription: 'Moves you to a different folder',
        explanation: 'The cd command changes your current location in the filesystem. It\'s like walking from one room to another in a house. You can go to an absolute path (starting with /) or a relative path (from where you are now). Special shortcuts: .. means "parent directory", ~ means "home directory".',
        commonMistakes: [
          'Trying to cd into a file (cd only works with directories)',
          'Forgetting that cd without arguments goes to home directory',
          'Using wrong path separators (always use /, not \\)',
          'Not using quotes for paths with spaces'
        ],
        thinkingTip: 'Think of cd as "teleport" - it instantly moves you to a new location'
      },
      uk: {
        title: 'Змінити Директорію',
        shortDescription: 'Переміщує вас до іншої папки',
        explanation: 'Команда cd змінює ваше поточне місцезнаходження у файловій системі. Це схоже на перехід з однієї кімнати до іншої у будинку. Ви можете перейти до абсолютного шляху (що починається з /) або відносного шляху (від того місця, де ви зараз). Спеціальні скорочення: .. означає "батьківську директорію", ~ означає "домашню директорію".',
        commonMistakes: [
          'Спроба cd у файл (cd працює лише з директоріями)',
          'Забувати, що cd без аргументів переходить до домашньої директорії',
          'Використання неправильних роздільників шляхів (завжди використовуйте /, не \\)',
          'Не використовувати лапки для шляхів з пробілами'
        ],
        thinkingTip: 'Думайте про cd як про "телепорт" - він миттєво переміщує вас до нового місця'
      },
      pl: {
        title: 'Zmień Katalog',
        shortDescription: 'Przenosi cię do innego folderu',
        explanation: 'Polecenie cd zmienia twoją obecną lokalizację w systemie plików. To jak przejście z jednego pokoju do drugiego w domu. Możesz przejść do ścieżki bezwzględnej (zaczynającej się od /) lub względnej (od miejsca, gdzie jesteś teraz). Specjalne skróty: .. oznacza "katalog nadrzędny", ~ oznacza "katalog domowy".',
        commonMistakes: [
          'Próbowanie cd do pliku (cd działa tylko z katalogami)',
          'Zapominanie, że cd bez argumentów przechodzi do katalogu domowego',
          'Używanie złych separatorów ścieżek (zawsze używaj /, nie \\)',
          'Nie używanie cudzysłowów dla ścieżek ze spacjami'
        ],
        thinkingTip: 'Pomyśl o cd jak o "teleporcie" - natychmiast przenosi cię do nowej lokalizacji'
      },
      ru: {
        title: 'Изменить Каталог',
        shortDescription: 'Перемещает вас в другую папку',
        explanation: 'Команда cd изменяет ваше текущее местоположение в файловой системе. Это как переход из одной комнаты в другую в доме. Вы можете перейти к абсолютному пути (начинающемуся с /) или относительному пути (от того места, где вы сейчас). Специальные сокращения: .. означает "родительский каталог", ~ означает "домашний каталог".',
        commonMistakes: [
          'Попытка cd в файл (cd работает только с каталогами)',
          'Забывать, что cd без аргументов переходит в домашний каталог',
          'Использование неправильных разделителей путей (всегда используйте /, не \\)',
          'Не использовать кавычки для путей с пробелами'
        ],
        thinkingTip: 'Думайте о cd как о "телепорте" - он мгновенно перемещает вас в новое место'
      }
    }
  },
  {
    id: 'mkdir',
    category: 'files',
    command: 'mkdir',
    syntax: 'mkdir [options] directory_name',
    flags: ['-p (create parent directories if needed)'],
    examples: [
      {
        command: 'mkdir myfolder',
        explanation: {
          en: 'Creates a new directory called myfolder in current location',
          uk: 'Створює нову директорію з назвою myfolder в поточному місці',
          pl: 'Tworzy nowy katalog o nazwie myfolder w bieżącej lokalizacji',
          ru: 'Создает новый каталог с именем myfolder в текущем месте'
        }
      },
      {
        command: 'mkdir -p projects/web/app',
        explanation: {
          en: 'Creates nested directories, creating parent directories if they don\'t exist',
          uk: 'Створює вкладені директорії, створюючи батьківські директорії, якщо вони не існують',
          pl: 'Tworzy zagnieżdżone katalogi, tworząc katalogi nadrzędne jeśli nie istnieją',
          ru: 'Создает вложенные каталоги, создавая родительские каталоги если они не существуют'
        }
      },
      {
        command: 'mkdir -v folder1 folder2 folder3',
        explanation: {
          en: 'Creates multiple directories at once and shows confirmation messages',
          uk: 'Створює кілька директорій одночасно та показує повідомлення підтвердження',
          pl: 'Tworzy wiele katalogów jednocześnie i pokazuje komunikaty potwierdzające',
          ru: 'Создает несколько каталогов одновременно и показывает подтверждающие сообщения'
        }
      },
      {
        command: 'mkdir -m 755 secure',
        explanation: {
          en: 'Creates a directory with specific permissions (755 = read/write/execute for owner, read/execute for group and others)',
          uk: 'Створює директорію з конкретними дозволами (755 = читання/запис/виконання для власника, читання/виконання для групи та інших)',
          pl: 'Tworzy katalog z określonymi uprawnieniami (755 = odczyt/zapis/wykonywanie dla właściciela, odczyt/wykonywanie dla grupy i innych)',
          ru: 'Создает каталог с определенными правами доступа (755 = чтение/запись/выполнение для владельца, чтение/выполнение для группы и других)'
        }
      },
      {
        command: 'mkdir ~/backups/$(date +%Y-%m-%d)',
        explanation: {
          en: 'Creates a dated backup directory in your home folder using command substitution',
          uk: 'Створює директорію резервних копій з датою у вашій домашній папці використовуючи підстановку команд',
          pl: 'Tworzy katalog kopii zapasowej z datą w folderze domowym używając podstawiania poleceń',
          ru: 'Создает каталог резервных копий с датой в вашей домашней папке используя подстановку команд'
        }
      }
    ],
    relatedCommands: ['rmdir', 'touch', 'ls'],
    translations: {
      en: {
        title: 'Make Directory',
        shortDescription: 'Creates a new folder',
        explanation: 'The mkdir command creates a new directory (folder). It\'s like building a new room in your house. You give it a name, and it creates an empty folder with that name in the current directory. Use -p to create multiple levels of directories at once.',
        commonMistakes: [
          'Trying to create a directory that already exists',
          'Forgetting -p when creating nested directories',
          'Using mkdir on a file (it only creates directories)'
        ],
        thinkingTip: 'mkdir is for organizing - create folders to group related files together'
      },
      uk: {
        title: 'Створити Директорію',
        shortDescription: 'Створює нову папку',
        explanation: 'Команда mkdir створює нову директорію (папку). Це схоже на будівництво нової кімнати у вашому будинку. Ви даєте їй назву, і вона створює порожню папку з цією назвою у поточній директорії. Використовуйте -p для створення кількох рівнів директорій одночасно.',
        commonMistakes: [
          'Спроба створити директорію, яка вже існує',
          'Забувати -p при створенні вкладених директорій',
          'Використання mkdir на файлі (вона створює лише директорії)'
        ],
        thinkingTip: 'mkdir для організації - створюйте папки для групування пов\'язаних файлів'
      },
      pl: {
        title: 'Utwórz Katalog',
        shortDescription: 'Tworzy nowy folder',
        explanation: 'Polecenie mkdir tworzy nowy katalog (folder). To jak zbudowanie nowego pokoju w twoim domu. Podajesz nazwę, a ono tworzy pusty folder o tej nazwie w bieżącym katalogu. Użyj -p, aby utworzyć wiele poziomów katalogów naraz.',
        commonMistakes: [
          'Próbowanie utworzyć katalog, który już istnieje',
          'Zapominanie o -p przy tworzeniu zagnieżdżonych katalogów',
          'Używanie mkdir na pliku (tworzy tylko katalogi)'
        ],
        thinkingTip: 'mkdir służy do organizowania - twórz foldery, aby grupować powiązane pliki'
      },
      ru: {
        title: 'Создать Каталог',
        shortDescription: 'Создает новую папку',
        explanation: 'Команда mkdir создает новый каталог (папку). Это как строительство новой комнаты в вашем доме. Вы даете ей имя, и она создает пустую папку с этим именем в текущем каталоге. Используйте -p для создания нескольких уровней каталогов одновременно.',
        commonMistakes: [
          'Попытка создать каталог, который уже существует',
          'Забывать -p при создании вложенных каталогов',
          'Использование mkdir на файле (она создает только каталоги)'
        ],
        thinkingTip: 'mkdir для организации - создавайте папки для группировки связанных файлов'
      }
    }
  },
  {
    id: 'touch',
    category: 'files',
    command: 'touch',
    syntax: 'touch [options] filename',
    flags: [],
    examples: [
      {
        command: 'touch notes.txt',
        explanation: {
          en: 'Creates a new empty file called notes.txt',
          uk: 'Створює новий порожній файл з назвою notes.txt',
          pl: 'Tworzy nowy pusty plik o nazwie notes.txt',
          ru: 'Создает новый пустой файл с именем notes.txt'
        }
      },
      {
        command: 'touch file1.txt file2.txt file3.txt',
        explanation: {
          en: 'Creates multiple empty files at once',
          uk: 'Створює кілька порожніх файлів одночасно',
          pl: 'Tworzy wiele pustych plików jednocześnie',
          ru: 'Создает несколько пустых файлов одновременно'
        }
      },
      {
        command: 'touch existing-file.txt',
        explanation: {
          en: 'Updates the timestamp of an existing file without changing its content',
          uk: 'Оновлює часовий штамп існуючого файлу без зміни його вмісту',
          pl: 'Aktualizuje znacznik czasu istniejącego pliku bez zmiany jego zawartości',
          ru: 'Обновляет временную метку существующего файла без изменения его содержимого'
        }
      },
      {
        command: 'touch -t 202312251200 file.txt',
        explanation: {
          en: 'Sets a specific timestamp on a file (format: YYYYMMDDHHMM)',
          uk: 'Встановлює конкретний часовий штамп на файл (формат: YYYYMMDDHHMM)',
          pl: 'Ustawia określony znacznik czasu na pliku (format: YYYYMMDDHHMM)',
          ru: 'Устанавливает определенную временную метку на файл (формат: YYYYMMDDHHMM)'
        }
      },
      {
        command: 'touch -a script.sh',
        explanation: {
          en: 'Updates only the access time of a file, leaving modification time unchanged',
          uk: 'Оновлює лише час доступу до файлу, залишаючи час модифікації незмінним',
          pl: 'Aktualizuje tylko czas dostępu do pliku, pozostawiając czas modyfikacji bez zmian',
          ru: 'Обновляет только время доступа к файлу, оставляя время модификации без изменений'
        }
      }
    ],
    relatedCommands: ['mkdir', 'rm', 'ls'],
    translations: {
      en: {
        title: 'Touch File',
        shortDescription: 'Creates an empty file or updates file timestamp',
        explanation: 'The touch command creates a new empty file if it doesn\'t exist, or updates the last modified time of an existing file. It\'s commonly used to create placeholder files or mark that you\'ve "touched" a file recently.',
        commonMistakes: [
          'Thinking touch adds content to files (it creates empty files)',
          'Using touch on directories (it\'s for files)',
          'Forgetting that touch updates timestamps of existing files'
        ],
        thinkingTip: 'touch is for creating file placeholders - like reserving a seat at a table'
      },
      uk: {
        title: 'Доторкнутися до Файлу',
        shortDescription: 'Створює порожній файл або оновлює час файлу',
        explanation: 'Команда touch створює новий порожній файл, якщо він не існує, або оновлює час останньої модифікації існуючого файлу. Зазвичай використовується для створення файлів-заповнювачів або позначення, що ви "доторкнулися" до файлу недавно.',
        commonMistakes: [
          'Думати, що touch додає вміст до файлів (вона створює порожні файли)',
          'Використання touch на директоріях (вона для файлів)',
          'Забувати, що touch оновлює часові мітки існуючих файлів'
        ],
        thinkingTip: 'touch для створення заповнювачів файлів - як резервування місця за столом'
      },
      pl: {
        title: 'Dotknij Plik',
        shortDescription: 'Tworzy pusty plik lub aktualizuje znacznik czasu pliku',
        explanation: 'Polecenie touch tworzy nowy pusty plik, jeśli nie istnieje, lub aktualizuje czas ostatniej modyfikacji istniejącego pliku. Jest commonly używane do tworzenia plików zastępczych lub oznaczenia, że "dotknąłeś" pliku niedawno.',
        commonMistakes: [
          'Myślenie, że touch dodaje zawartość do plików (tworzy puste pliki)',
          'Używanie touch na katalogach (jest dla plików)',
          'Zapominanie, że touch aktualizuje znaczniki czasu istniejących plików'
        ],
        thinkingTip: 'touch służy do tworzenia wypełniaczy plików - jak rezerwowanie miejsca przy stole'
      },
      ru: {
        title: 'Коснуться Файла',
        shortDescription: 'Создает пустой файл или обновляет время файла',
        explanation: 'Команда touch создает новый пустой файл, если он не существует, или обновляет время последней модификации существующего файла. Обычно используется для создания файлов-заполнителей или отметки, что вы "коснулись" файла недавно.',
        commonMistakes: [
          'Думать, что touch добавляет содержимое к файлам (она создает пустые файлы)',
          'Использование touch на каталогах (она для файлов)',
          'Забывать, что touch обновляет временные метки существующих файлов'
        ],
        thinkingTip: 'touch для создания заполнителей файлов - как бронирование места за столом'
      }
    }
  },
  {
    id: 'cp',
    category: 'files',
    command: 'cp',
    syntax: 'cp [options] source destination',
    flags: ['-r (copy directories recursively)', '-i (ask before overwriting)'],
    examples: [
      {
        command: 'cp file.txt backup.txt',
        explanation: {
          en: 'Creates a copy of file.txt named backup.txt in the same directory',
          uk: 'Створює копію file.txt з назвою backup.txt в тому ж каталозі',
          pl: 'Tworzy kopię pliku file.txt o nazwie backup.txt w tym samym katalogu',
          ru: 'Создает копию file.txt с именем backup.txt в том же каталоге'
        }
      },
      {
        command: 'cp -r documents backup/',
        explanation: {
          en: 'Recursively copies the entire documents directory to backup folder',
          uk: 'Рекурсивно копіює весь каталог documents до папки backup',
          pl: 'Rekursywnie kopiuje cały katalog documents do folderu backup',
          ru: 'Рекурсивно копирует весь каталог documents в папку backup'
        }
      },
      {
        command: 'cp *.txt archive/',
        explanation: {
          en: 'Copies all .txt files in current directory to the archive folder',
          uk: 'Копіює всі файли .txt в поточному каталозі до папки archive',
          pl: 'Kopiuje wszystkie pliki .txt w bieżącym katalogu do folderu archive',
          ru: 'Копирует все файлы .txt в текущем каталоге в папку archive'
        }
      },
      {
        command: 'cp -i important.txt backup.txt',
        explanation: {
          en: 'Copies file but asks for confirmation if backup.txt already exists',
          uk: 'Копіює файл, але запитує підтвердження, якщо backup.txt вже існує',
          pl: 'Kopiuje plik, ale pyta o potwierdzenie jeśli backup.txt już istnieje',
          ru: 'Копирует файл, но спрашивает подтверждение если backup.txt уже существует'
        }
      },
      {
        command: 'cp -v *.jpg pictures/',
        explanation: {
          en: 'Copies all .jpg files to pictures folder with verbose output showing progress',
          uk: 'Копіює всі файли .jpg до папки pictures з докладним виводом, що показує прогрес',
          pl: 'Kopiuje wszystkie pliki .jpg do folderu pictures z szczegółowym wyjściem pokazującym postęp',
          ru: 'Копирует все файлы .jpg в папку pictures с подробным выводом, показывающим прогресс'
        }
      },
      {
        command: 'cp -p script.sh script-backup.sh',
        explanation: {
          en: 'Copies file while preserving original permissions, timestamps, and ownership',
          uk: 'Копіює файл, зберігаючи оригінальні дозволи, часові мітки та власність',
          pl: 'Kopiuje plik zachowując oryginalne uprawnienia, znaczniki czasu i własność',
          ru: 'Копирует файл, сохраняя оригинальные права доступа, временные метки и владельца'
        }
      }
    ],
    relatedCommands: ['mv', 'rm', 'mkdir'],
    translations: {
      en: {
        title: 'Copy Files',
        shortDescription: 'Makes a duplicate of a file or directory',
        explanation: 'The cp command copies files and directories. It creates an exact duplicate of the source at the destination location. Use -r to copy entire directories (including their contents). It\'s like photocopying a document - you get an identical copy.',
        commonMistakes: [
          'Forgetting -r when copying directories',
          'Overwriting files without -i confirmation',
          'Trying to copy a directory into itself'
        ],
        thinkingTip: 'cp is "duplicate" - it makes an exact copy that you can modify separately'
      },
      uk: {
        title: 'Копіювати Файли',
        shortDescription: 'Створює дублікат файлу або директорії',
        explanation: 'Команда cp копіює файли та директорії. Вона створює точну копію джерела у місці призначення. Використовуйте -r для копіювання цілих директорій (включаючи їх вміст). Це схоже на фотокопіювання документа - ви отримуєте ідентичну копію.',
        commonMistakes: [
          'Забувати -r при копіюванні директорій',
          'Перезаписувати файли без підтвердження -i',
          'Спроба копіювати директорію саму в себе'
        ],
        thinkingTip: 'cp - це "дублювати" - він створює точну копію, яку ви можете змінювати окремо'
      },
      pl: {
        title: 'Kopiuj Pliki',
        shortDescription: 'Tworzy duplikat pliku lub katalogu',
        explanation: 'Polecenie cp kopiuje pliki i katalogi. Tworzy dokładny duplikat źródła w miejscu docelowym. Użyj -r, aby skopiować całe katalogi (w tym ich zawartość). To jak kserokopiowanie dokumentu - otrzymujesz identyczną kopię.',
        commonMistakes: [
          'Zapominanie o -r przy kopiowaniu katalogów',
          'Nadpisywanie plików bez potwierdzenia -i',
          'Próbowanie skopiować katalog do samego siebie'
        ],
        thinkingTip: 'cp to "duplikuj" - tworzy dokładną kopię, którą możesz modyfikować oddzielnie'
      },
      ru: {
        title: 'Копировать Файлы',
        shortDescription: 'Создает дубликат файла или каталога',
        explanation: 'Команда cp копирует файлы и каталоги. Она создает точную копию источника в месте назначения. Используйте -r для копирования целых каталогов (включая их содержимое). Это как ксерокопирование документа - вы получаете идентичную копию.',
        commonMistakes: [
          'Забывать -r при копировании каталогов',
          'Перезаписывать файлы без подтверждения -i',
          'Попытка скопировать каталог в самого себя'
        ],
        thinkingTip: 'cp - это "дублировать" - он создает точную копию, которую вы можете изменять отдельно'
      }
    }
  },
  {
    id: 'mv',
    category: 'files',
    command: 'mv',
    syntax: 'mv [options] source destination',
    flags: ['-i (ask before overwriting)'],
    examples: [
      {
        command: 'mv file.txt documents/',
        explanation: {
          en: 'Moves file.txt into the documents directory',
          uk: 'Переміщує file.txt до директорії documents',
          pl: 'Przenosi file.txt do katalogu documents',
          ru: 'Перемещает file.txt в каталог documents'
        }
      },
      {
        command: 'mv oldname.txt newname.txt',
        explanation: {
          en: 'Renames oldname.txt to newname.txt in the same directory',
          uk: 'Перейменовує oldname.txt на newname.txt в тому ж каталозі',
          pl: 'Zmienia nazwę oldname.txt na newname.txt w tym samym katalogu',
          ru: 'Переименовывает oldname.txt в newname.txt в том же каталоге'
        }
      },
      {
        command: 'mv *.txt archive/',
        explanation: {
          en: 'Moves all .txt files in current directory to the archive folder',
          uk: 'Переміщує всі файли .txt в поточному каталозі до папки archive',
          pl: 'Przenosi wszystkie pliki .txt w bieżącym katalogu do folderu archive',
          ru: 'Перемещает все файлы .txt в текущем каталоге в папку archive'
        }
      },
      {
        command: 'mv -i important.txt backup.txt',
        explanation: {
          en: 'Moves/renames file but asks for confirmation if backup.txt already exists',
          uk: 'Переміщує/перейменовує файл, але запитує підтвердження, якщо backup.txt вже існує',
          pl: 'Przenosi/zmienia nazwę pliku, ale pyta o potwierdzenie jeśli backup.txt już istnieje',
          ru: 'Перемещает/переименовывает файл, но спрашивает подтверждение если backup.txt уже существует'
        }
      },
      {
        command: 'mv -v project/ ~/projects/',
        explanation: {
          en: 'Moves the project directory to home projects folder with verbose output',
          uk: 'Переміщує директорію project до домашньої папки projects з докладним виводом',
          pl: 'Przenosi katalog project do folderu domowego projects ze szczegółowym wyjściem',
          ru: 'Перемещает каталог project в домашнюю папку projects с подробным выводом'
        }
      },
      {
        command: 'mv file1.txt file2.txt file3.txt documents/',
        explanation: {
          en: 'Moves multiple files into the documents directory at once',
          uk: 'Переміщує кілька файлів до директорії documents одночасно',
          pl: 'Przenosi wiele plików do katalogu documents jednocześnie',
          ru: 'Перемещает несколько файлов в каталог documents одновременно'
        }
      }
    ],
    relatedCommands: ['cp', 'rm', 'mkdir'],
    translations: {
      en: {
        title: 'Move/Rename Files',
        shortDescription: 'Moves files to new location or renames them',
        explanation: 'The mv command moves files and directories from one location to another, or renames them if you keep them in the same directory. It\'s like picking up a file and placing it somewhere else - the original disappears from its old location.',
        commonMistakes: [
          'Confusing mv with cp (mv removes the original)',
          'Trying to move a directory into itself',
          'Overwriting files without realizing it'
        ],
        thinkingTip: 'mv is "relocate" - the file physically moves to a new place'
      },
      uk: {
        title: 'Перемістити/Перейменувати Файли',
        shortDescription: 'Переміщує файли до нового місця або перейменовує їх',
        explanation: 'Команда mv переміщує файли та директорії з одного місця до іншого, або перейменовує їх, якщо ви залишаєте їх у тій самій директорії. Це схоже на підйом файлу та розміщення його десь інде - оригінал зникає зі старого місця.',
        commonMistakes: [
          'Плутати mv з cp (mv видаляє оригінал)',
          'Спроба перемістити директорію саму в себе',
          'Перезаписувати файли, не усвідомлюючи цього'
        ],
        thinkingTip: 'mv - це "перемістити" - файл фізично переміщується до нового місця'
      },
      pl: {
        title: 'Przenieś/Zmień Nazwę Plików',
        shortDescription: 'Przenosi pliki do nowej lokalizacji lub zmienia ich nazwę',
        explanation: 'Polecenie mv przenosi pliki i katalogi z jednej lokalizacji do drugiej lub zmienia ich nazwę, jeśli pozostawisz je w tym samym katalogu. To jak podniesienie pliku i umieszczenie go gdzieś indziej - oryginał znika ze starej lokalizacji.',
        commonMistakes: [
          'Myślenie, że mv to cp (mv usuwa oryginał)',
          'Próbowanie przenieść katalog do samego siebie',
          'Nadpisywanie plików bez uświadomienia sobie tego'
        ],
        thinkingTip: 'mv to "przemieść" - plik fizycznie przenosi się do nowego miejsca'
      },
      ru: {
        title: 'Переместить/Переименовать Файлы',
        shortDescription: 'Перемещает файлы в новое место или переименовывает их',
        explanation: 'Команда mv перемещает файлы и каталоги из одного места в другое или переименовывает их, если вы оставляете их в том же каталоге. Это как поднятие файла и размещение его где-то еще - оригинал исчезает со старого места.',
        commonMistakes: [
          'Путать mv с cp (mv удаляет оригинал)',
          'Попытка переместить каталог в самого себя',
          'Перезаписывать файлы, не осознавая этого'
        ],
        thinkingTip: 'mv - это "переместить" - файл физически перемещается в новое место'
      }
    }
  },
  {
    id: 'rm',
    category: 'files',
    command: 'rm',
    syntax: 'rm [options] file/directory',
    flags: ['-r (remove directories recursively)', '-f (force, no confirmation)', '-i (ask before deleting)'],
    examples: [
      {
        command: 'rm file.txt',
        explanation: {
          en: 'Deletes the file.txt file permanently',
          uk: 'Видаляє файл file.txt назавжди',
          pl: 'Usuwa plik file.txt na stałe',
          ru: 'Удаляет файл file.txt навсегда'
        }
      },
      {
        command: 'rm -r documents/',
        explanation: {
          en: 'Recursively deletes the entire documents directory and all its contents',
          uk: 'Рекурсивно видаляє весь каталог documents та весь його вміст',
          pl: 'Rekursywnie usuwa cały katalog documents i całą jego zawartość',
          ru: 'Рекурсивно удаляет весь каталог documents и все его содержимое'
        }
      },
      {
        command: 'rm -i *.txt',
        explanation: {
          en: 'Asks for confirmation before deleting each .txt file',
          uk: 'Запитує підтвердження перед видаленням кожного файлу .txt',
          pl: 'Pyta o potwierdzenie przed usunięciem każdego pliku .txt',
          ru: 'Спрашивает подтверждение перед удалением каждого файла .txt'
        }
      },
      {
        command: 'rm -f temp.log',
        explanation: {
          en: 'Force deletes temp.log without asking for confirmation (ignores write-protected files)',
          uk: 'Примусово видаляє temp.log без запиту підтвердження (ігнорує файли з захистом від запису)',
          pl: 'Wymusza usunięcie temp.log bez pytania o potwierdzenie (ignoruje pliki chronione przed zapisem)',
          ru: 'Принудительно удаляет temp.log без запроса подтверждения (игнорирует файлы, защищенные от записи)'
        }
      },
      {
        command: 'rm -rf old-project/',
        explanation: {
          en: 'Force deletes the entire old-project directory and contents without confirmation',
          uk: 'Примусово видаляє весь каталог old-project та вміст без підтвердження',
          pl: 'Wymusza usunięcie całego katalogu old-project i zawartości bez potwierdzenia',
          ru: 'Принудительно удаляет весь каталог old-project и содержимое без подтверждения'
        }
      },
      {
        command: 'rm -v *.tmp',
        explanation: {
          en: 'Deletes all .tmp files with verbose output showing what was deleted',
          uk: 'Видаляє всі файли .tmp з докладним виводом, що показує, що було видалено',
          pl: 'Usuwa wszystkie pliki .tmp ze szczegółowym wyjściem pokazującym co zostało usunięte',
          ru: 'Удаляет все файлы .tmp с подробным выводом, показывающим что было удалено'
        }
      }
    ],
    relatedCommands: ['rmdir', 'mv', 'ls'],
    translations: {
      en: {
        title: 'Remove Files',
        shortDescription: 'Deletes files and directories permanently',
        explanation: 'The rm command permanently deletes files and directories. Once deleted, they\'re gone forever (no recycle bin). Use -r to delete directories and their contents. Be very careful - there\'s no undo button!',
        commonMistakes: [
          'Using rm without thinking twice',
          'Forgetting -r when deleting directories',
          'Deleting important system files by accident'
        ],
        thinkingTip: 'rm is permanent - think "delete forever" not "move to trash"'
      },
      uk: {
        title: 'Видалити Файли',
        shortDescription: 'Видаляє файли та директорії назавжди',
        explanation: 'Команда rm назавжди видаляє файли та директорії. Після видалення вони зникають назавжди (без кошика). Використовуйте -r для видалення директорій та їх вмісту. Будьте дуже обережні - немає кнопки скасування!',
        commonMistakes: [
          'Використання rm без другого подумання',
          'Забувати -r при видаленні директорій',
          'Видалення важливих системних файлів випадково'
        ],
        thinkingTip: 'rm - це назавжди - думайте "видалити назавжди", а не "перемістити до кошика"'
      },
      pl: {
        title: 'Usuń Pliki',
        shortDescription: 'Usuwa pliki i katalogi na stałe',
        explanation: 'Polecenie rm trwale usuwa pliki i katalogi. Po usunięciu znikają na zawsze (bez kosza). Użyj -r, aby usunąć katalogi i ich zawartość. Bądź bardzo ostrożny - nie ma przycisku cofnij!',
        commonMistakes: [
          'Używanie rm bez zastanowienia',
          'Zapominanie o -r przy usuwaniu katalogów',
          'Przypadkowe usunięcie ważnych plików systemowych'
        ],
        thinkingTip: 'rm jest permanentne - pomyśl "usuń na zawsze" nie "przenieś do kosza"'
      },
      ru: {
        title: 'Удалить Файлы',
        shortDescription: 'Удаляет файлы и каталоги навсегда',
        explanation: 'Команда rm навсегда удаляет файлы и каталоги. После удаления они исчезают навсегда (без корзины). Используйте -r для удаления каталогов и их содержимого. Будьте очень осторожны - нет кнопки отмены!',
        commonMistakes: [
          'Использование rm без второго размышления',
          'Забывать -r при удалении каталогов',
          'Случайное удаление важных системных файлов'
        ],
        thinkingTip: 'rm - это навсегда - думайте "удалить навсегда", а не "переместить в корзину"'
      }
    }
  },
  {
    id: 'cat',
    category: 'text',
    command: 'cat',
    syntax: 'cat [options] [file]',
    flags: ['-n (number lines)', '-b (number non-empty lines)'],
    examples: [
      {
        command: 'cat notes.txt',
        explanation: {
          en: 'Displays the contents of notes.txt file on the screen',
          uk: 'Відображає вміст файлу notes.txt на екрані',
          pl: 'Wyświetla zawartość pliku notes.txt na ekranie',
          ru: 'Отображает содержимое файла notes.txt на экране'
        }
      },
      {
        command: 'cat file1.txt file2.txt',
        explanation: {
          en: 'Concatenates and displays the contents of both files one after another',
          uk: 'З\'єднує та відображає вміст обох файлів один за одним',
          pl: 'Łączy i wyświetla zawartość obu plików jeden po drugim',
          ru: 'Объединяет и отображает содержимое обоих файлов один за другим'
        }
      },
      {
        command: 'cat -n script.sh',
        explanation: {
          en: 'Displays script.sh with line numbers added to each line',
          uk: 'Відображає script.sh з номерами рядків, доданими до кожного рядка',
          pl: 'Wyświetla script.sh z numerami linii dodanymi do każdej linii',
          ru: 'Отображает script.sh с номерами строк, добавленными к каждой строке'
        }
      },
      {
        command: 'cat > newfile.txt',
        explanation: {
          en: 'Creates newfile.txt and allows you to type content (Ctrl+D to save)',
          uk: 'Створює newfile.txt та дозволяє вам вводити вміст (Ctrl+D для збереження)',
          pl: 'Tworzy newfile.txt i pozwala wpisać zawartość (Ctrl+D aby zapisać)',
          ru: 'Создает newfile.txt и позволяет вам ввести содержимое (Ctrl+D для сохранения)'
        }
      },
      {
        command: 'cat file1.txt >> file2.txt',
        explanation: {
          en: 'Appends the contents of file1.txt to the end of file2.txt',
          uk: 'Додає вміст file1.txt в кінець file2.txt',
          pl: 'Dołącza zawartość file1.txt na koniec file2.txt',
          ru: 'Добавляет содержимое file1.txt в конец file2.txt'
        }
      },
      {
        command: 'cat -b program.py',
        explanation: {
          en: 'Displays program.py with line numbers but skips blank lines',
          uk: 'Відображає program.py з номерами рядків, але пропускає порожні рядки',
          pl: 'Wyświetla program.py z numerami linii ale pomija puste linie',
          ru: 'Отображает program.py с номерами строк, но пропускает пустые строки'
        }
      }
    ],
    relatedCommands: ['less', 'head', 'tail', 'grep'],
    translations: {
      en: {
        title: 'Concatenate and Display',
        shortDescription: 'Shows the contents of text files',
        explanation: 'The cat command displays the entire contents of one or more text files. It\'s like opening a book and reading all the pages at once. Great for small files, but not ideal for very long ones.',
        commonMistakes: [
          'Using cat on binary files (shows gibberish)',
          'Trying to edit files with cat (it only displays)',
          'Using cat on very large files (better use less)'
        ],
        thinkingTip: 'cat is "show me everything" - perfect for small files you want to see completely'
      },
      uk: {
        title: 'Об\'єднати та Показати',
        shortDescription: 'Показує вміст текстових файлів',
        explanation: 'Команда cat відображає весь вміст одного або більше текстових файлів. Це схоже на відкриття книги та читання всіх сторінок одразу. Чудово для малих файлів, але не ідеально для дуже довгих.',
        commonMistakes: [
          'Використання cat на бінарних файлах (показує нісенітницю)',
          'Спроба редагувати файли за допомогою cat (вона лише відображає)',
          'Використання cat на дуже великих файлах (краще використовувати less)'
        ],
        thinkingTip: 'cat - це "покажи мені все" - ідеально для малих файлів, які ви хочете побачити повністю'
      },
      pl: {
        title: 'Połącz i Wyświetl',
        shortDescription: 'Pokazuje zawartość plików tekstowych',
        explanation: 'Polecenie cat wyświetla całą zawartość jednego lub więcej plików tekstowych. To jak otwarcie książki i przeczytanie wszystkich stron naraz. Świetne dla małych plików, ale nie idealne dla bardzo długich.',
        commonMistakes: [
          'Używanie cat na plikach binarnych (pokazuje bzdury)',
          'Próbowanie edytować pliki za pomocą cat (tylko wyświetla)',
          'Używanie cat na bardzo dużych plikach (lepiej użyć less)'
        ],
        thinkingTip: 'cat to "pokaż mi wszystko" - idealne dla małych plików, które chcesz zobaczyć w całości'
      },
      ru: {
        title: 'Объединить и Отобразить',
        shortDescription: 'Показывает содержимое текстовых файлов',
        explanation: 'Команда cat отображает все содержимое одного или нескольких текстовых файлов. Это как открытие книги и чтение всех страниц сразу. Отлично для небольших файлов, но не идеально для очень длинных.',
        commonMistakes: [
          'Использование cat на бинарных файлах (показывает чепуху)',
          'Попытка редактировать файлы с помощью cat (она только отображает)',
          'Использование cat на очень больших файлах (лучше использовать less)'
        ],
        thinkingTip: 'cat - это "покажи мне все" - идеально для небольших файлов, которые вы хотите увидеть полностью'
      }
    }
  },
  {
    id: 'echo',
    category: 'text',
    command: 'echo',
    syntax: 'echo [options] [string]',
    flags: ['-n (no trailing newline)', '-e (enable escape sequences)'],
    examples: [
      {
        command: 'echo "Hello World"',
        explanation: {
          en: 'Displays "Hello World" text on the screen',
          uk: 'Відображає текст "Hello World" на екрані',
          pl: 'Wyświetla tekst "Hello World" na ekranie',
          ru: 'Отображает текст "Hello World" на экране'
        }
      },
      {
        command: 'echo $HOME',
        explanation: {
          en: 'Displays the value of the HOME environment variable (your home directory path)',
          uk: 'Відображає значення змінної середовища HOME (шлях до вашої домашньої директорії)',
          pl: 'Wyświetla wartość zmiennej środowiskowej HOME (ścieżka do twojego katalogu domowego)',
          ru: 'Отображает значение переменной окружения HOME (путь к вашему домашнему каталогу)'
        }
      },
      {
        command: 'echo -n "No newline"',
        explanation: {
          en: 'Displays text without adding a newline character at the end',
          uk: 'Відображає текст без додавання символу нового рядка в кінці',
          pl: 'Wyświetla tekst bez dodawania znaku nowej linii na końcu',
          ru: 'Отображает текст без добавления символа новой строки в конце'
        }
      },
      {
        command: 'echo "Current date: $(date)"',
        explanation: {
          en: 'Displays text with command substitution to show current date',
          uk: 'Відображає текст з підстановкою команд для показу поточної дати',
          pl: 'Wyświetla tekst z podstawianiem poleceń aby pokazać bieżącą datę',
          ru: 'Отображает текст с подстановкой команд для показа текущей даты'
        }
      },
      {
        command: 'echo -e "Line 1\nLine 2\tTabbed"',
        explanation: {
          en: 'Interprets escape sequences: \\n for newline, \\t for tab',
          uk: 'Інтерпретує escape-послідовності: \\n для нового рядка, \\t для табуляції',
          pl: 'Interpretuje sekwencje ucieczki: \\n dla nowej linii, \\t dla tabulacji',
          ru: 'Интерпретирует управляющие последовательности: \\n для новой строки, \\t для табуляции'
        }
      },
      {
        command: 'echo "PATH is: $PATH"',
        explanation: {
          en: 'Displays the PATH environment variable showing where executable programs are found',
          uk: 'Відображає змінну середовища PATH, що показує, де знаходяться виконувані програми',
          pl: 'Wyświetla zmienną środowiskową PATH pokazującą gdzie znajdują się wykonywalne programy',
          ru: 'Отображает переменную окружения PATH, показывающую где находятся исполняемые программы'
        }
      }
    ],
    relatedCommands: ['printf', 'cat', 'grep'],
    translations: {
      en: {
        title: 'Echo Text',
        shortDescription: 'Displays text or variables to the terminal',
        explanation: 'The echo command prints text to the terminal. It\'s like the computer repeating what you say. You can display simple text, variables, or the result of commands. Very useful for seeing what variables contain or testing scripts.',
        commonMistakes: [
          'Forgetting quotes around text with spaces',
          'Not using $ before variable names',
          'Confusing echo with actual commands'
        ],
        thinkingTip: 'echo is "repeat after me" - it shows exactly what you tell it to show'
      },
      uk: {
        title: 'Відлуння Тексту',
        shortDescription: 'Відображає текст або змінні у терміналі',
        explanation: 'Команда echo друкує текст у терміналі. Це схоже на те, що комп\'ютер повторює те, що ви говорите. Ви можете відображати простий текст, змінні або результат команд. Дуже корисна для перегляду вмісту змінних або тестування скриптів.',
        commonMistakes: [
          'Забувати лапки навколо тексту з пробілами',
          'Не використовувати $ перед назвами змінних',
          'Плутати echo з фактичними командами'
        ],
        thinkingTip: 'echo - це "повтори за мною" - воно показує точно те, що ви йому скажете показати'
      },
      pl: {
        title: 'Echo Tekst',
        shortDescription: 'Wyświetla tekst lub zmienne w terminalu',
        explanation: 'Polecenie echo drukuje tekst w terminalu. To jak komputer powtarzający to, co mówisz. Możesz wyświetlić prosty tekst, zmienne lub wynik poleceń. Bardzo przydatne do zobaczenia, co zawierają zmienne lub testowania skryptów.',
        commonMistakes: [
          'Zapominanie o cudzysłowach wokół tekstu ze spacjami',
          'Nie używanie $ przed nazwami zmiennych',
          'Myślenie, że echo to rzeczywiste polecenia'
        ],
        thinkingTip: 'echo to "powtórz za mną" - pokazuje dokładnie to, co każesz mu pokazać'
      },
      ru: {
        title: 'Эхо Текста',
        shortDescription: 'Отображает текст или переменные в терминале',
        explanation: 'Команда echo печатает текст в терминале. Это как компьютер повторяющий то, что вы говорите. Вы можете отображать простой текст, переменные или результат команд. Очень полезно для просмотра содержимого переменных или тестирования скриптов.',
        commonMistakes: [
          'Забывать кавычки вокруг текста с пробелами',
          'Не использовать $ перед именами переменных',
          'Путать echo с реальными командами'
        ],
        thinkingTip: 'echo - это "повтори за мной" - оно показывает точно то, что вы ему говорите показать'
      }
    }
  },
  {
    id: 'grep',
    category: 'text',
    command: 'grep',
    syntax: 'grep [options] pattern [file]',
    flags: ['-i (case insensitive)', '-n (show line numbers)', '-r (recursive)', '-v (invert match)'],
    examples: [
      {
        command: 'grep "error" logfile.txt',
        explanation: {
          en: 'Searches for the word "error" in logfile.txt and displays matching lines',
          uk: 'Шукає слово "error" в logfile.txt та відображає відповідні рядки',
          pl: 'Szuka słowa "error" w logfile.txt i wyświetla pasujące linie',
          ru: 'Ищет слово "error" в logfile.txt и отображает соответствующие строки'
        }
      },
      {
        command: 'grep -i "warning" *.log',
        explanation: {
          en: 'Case-insensitive search for "warning" in all .log files',
          uk: 'Пошук без урахування регістру для "warning" у всіх файлах .log',
          pl: 'Wyszukiwanie bez uwzględniania wielkości liter dla "warning" we wszystkich plikach .log',
          ru: 'Поиск без учета регистра для "warning" во всех файлах .log'
        }
      },
      {
        command: 'grep -r "password" /home/',
        explanation: {
          en: 'Recursively searches for "password" in all files under /home/ directory',
          uk: 'Рекурсивно шукає "password" у всіх файлах під директорією /home/',
          pl: 'Rekursywnie szuka "password" we wszystkich plikach pod katalogiem /home/',
          ru: 'Рекурсивно ищет "password" во всех файлах под каталогом /home/'
        }
      },
      {
        command: 'grep -n "function" script.js',
        explanation: {
          en: 'Shows line numbers where "function" appears in script.js',
          uk: 'Показує номери рядків, де з\'являється "function" в script.js',
          pl: 'Pokazuje numery linii gdzie pojawia się "function" w script.js',
          ru: 'Показывает номера строк, где появляется "function" в script.js'
        }
      },
      {
        command: 'grep -v "comment" code.py',
        explanation: {
          en: 'Displays all lines in code.py that do NOT contain "comment"',
          uk: 'Відображає всі рядки в code.py, які НЕ містять "comment"',
          pl: 'Wyświetla wszystkie linie w code.py które NIE zawierają "comment"',
          ru: 'Отображает все строки в code.py которые НЕ содержат "comment"'
        }
      },
      {
        command: 'grep "^#" config.txt',
        explanation: {
          en: 'Finds all lines that start with # (comments) in config.txt',
          uk: 'Знаходить всі рядки, що починаються з # (коментарі) в config.txt',
          pl: 'Znajduje wszystkie linie zaczynające się od # (komentarze) w config.txt',
          ru: 'Находит все строки, начинающиеся с # (комментарии) в config.txt'
        }
      }
    ],
    relatedCommands: ['find', 'cat', 'sed', 'awk'],
    translations: {
      en: {
        title: 'Global Regular Expression Print',
        shortDescription: 'Searches for text patterns in files',
        explanation: 'The grep command searches for specific text patterns in files. It\'s like using "Find" in a document, but for the command line. It shows you all lines that contain your search term. Perfect for finding specific information in logs or code.',
        commonMistakes: [
          'Using grep without quotes around patterns with spaces',
          'Forgetting -i for case-insensitive searches',
          'Trying to use grep on binary files'
        ],
        thinkingTip: 'grep is "find this text" - it scans through files looking for your specific words or patterns'
      },
      uk: {
        title: 'Глобальний Пошук за Регулярними Виразами',
        shortDescription: 'Шукає текстові шаблони у файлах',
        explanation: 'Команда grep шукає конкретні текстові шаблони у файлах. Це схоже на використання "Знайти" у документі, але для командного рядка. Вона показує вам всі рядки, що містять ваш пошуковий термін. Ідеально для знаходження конкретної інформації у логах або коді.',
        commonMistakes: [
          'Використання grep без лапок навколо шаблонів з пробілами',
          'Забувати -i для пошуку без урахування регістру',
          'Спроба використовувати grep на бінарних файлах'
        ],
        thinkingTip: 'grep - це "знайти цей текст" - він сканує файли, шукаючи ваші конкретні слова або шаблони'
      },
      pl: {
        title: 'Globalne Wyrażenia Regularne Print',
        shortDescription: 'Wyszukuje wzorce tekstowe w plikach',
        explanation: 'Polecenie grep wyszukuje określone wzorce tekstowe w plikach. To jak używanie "Znajdź" w dokumencie, ale dla wiersza poleceń. Pokazuje wszystkie linie zawierające twój wyszukiwany termin. Idealne do znajdowania konkretnych informacji w logach lub kodzie.',
        commonMistakes: [
          'Używanie grep bez cudzysłowów wokół wzorców ze spacjami',
          'Zapominanie o -i dla wyszukiwań bez uwzględniania wielkości liter',
          'Próbowanie użyć grep na plikach binarnych'
        ],
        thinkingTip: 'grep to "znajdź ten tekst" - skanuje pliki szukając twoich konkretnych słów lub wzorców'
      },
      ru: {
        title: 'Глобальный Поиск по Регулярным Выражениям',
        shortDescription: 'Ищет текстовые шаблоны в файлах',
        explanation: 'Команда grep ищет конкретные текстовые шаблоны в файлах. Это как использование "Найти" в документе, но для командной строки. Она показывает вам все строки, содержащие ваш поисковый термин. Идеально для поиска конкретной информации в логах или коде.',
        commonMistakes: [
          'Использование grep без кавычек вокруг шаблонов с пробелами',
          'Забывать -i для поиска без учета регистра',
          'Попытка использовать grep на бинарных файлах'
        ],
        thinkingTip: 'grep - это "найти этот текст" - он сканирует файлы в поисках ваших конкретных слов или шаблонов'
      }
    }
  },
  {
    id: 'chmod',
    category: 'permissions',
    command: 'chmod',
    syntax: 'chmod [options] permissions file',
    flags: ['-R (recursive)'],
    examples: [
      {
        command: 'chmod 755 script.sh',
        explanation: {
          en: 'Sets script.sh to be executable by owner (7=rwx), readable by group/users (5=rx)',
          uk: 'Встановлює script.sh як виконуваний власником (7=rwx), читабельний групою/користувачами (5=rx)',
          pl: 'Ustawia script.sh jako wykonywalny przez właściciela (7=rwx), czytelny przez grupę/użytkowników (5=rx)',
          ru: 'Устанавливает script.sh как исполняемый владельцем (7=rwx), читаемый группой/пользователями (5=rx)'
        }
      },
      {
        command: 'chmod +x program',
        explanation: {
          en: 'Adds execute permission to program for all users (owner, group, others)',
          uk: 'Додає дозвіл на виконання до program для всіх користувачів (власник, група, інші)',
          pl: 'Dodaje uprawnienie wykonania do program dla wszystkich użytkowników (właściciel, grupa, inni)',
          ru: 'Добавляет право выполнения к program для всех пользователей (владелец, группа, другие)'
        }
      },
      {
        command: 'chmod -R 644 documents/',
        explanation: {
          en: 'Recursively sets all files in documents/ to readable/writable by owner, readable by others',
          uk: 'Рекурсивно встановлює всі файли в documents/ як читабельні/записувані власником, читабельні іншими',
          pl: 'Rekursywnie ustawia wszystkie pliki w documents/ jako czytelne/zapisywalne przez właściciela, czytelne przez innych',
          ru: 'Рекурсивно устанавливает все файлы в documents/ как читаемые/записываемые владельцем, читаемые другими'
        }
      },
      {
        command: 'chmod 600 private.txt',
        explanation: {
          en: 'Makes private.txt readable and writable only by owner (no access for group/others)',
          uk: 'Робить private.txt читабельним та записуваним лише власником (немає доступу для групи/інших)',
          pl: 'Sprawia, że private.txt jest czytelny i zapisywalny tylko przez właściciela (brak dostępu dla grupy/innych)',
          ru: 'Делает private.txt читаемым и записываемым только владельцем (нет доступа для группы/других)'
        }
      },
      {
        command: 'chmod u+x,g-w,o+r file.txt',
        explanation: {
          en: 'Adds execute for owner (u+x), removes write for group (g-w), adds read for others (o+r)',
          uk: 'Додає виконання для власника (u+x), видаляє запис для групи (g-w), додає читання для інших (o+r)',
          pl: 'Dodaje wykonanie dla właściciela (u+x), usuwa zapis dla grupy (g-w), dodaje odczyt dla innych (o+r)',
          ru: 'Добавляет выполнение для владельца (u+x), удаляет запись для группы (g-w), добавляет чтение для других (o+r)'
        }
      },
      {
        command: 'chmod 777 public/',
        explanation: {
          en: 'Gives full permissions (read/write/execute) to everyone on the public directory',
          uk: 'Надає повні дозволи (читання/запис/виконання) всім на директорію public',
          pl: 'Nadaje pełne uprawnienia (odczyt/zapis/wykonanie) wszystkim w katalogu publicznym',
          ru: 'Предоставляет полные права (чтение/запись/выполнение) всем в каталоге public'
        }
      }
    ],
    relatedCommands: ['chown', 'ls', 'whoami'],
    translations: {
      en: {
        title: 'Change Mode',
        shortDescription: 'Changes file permissions',
        explanation: 'The chmod command controls who can read, write, or execute files. Permissions are shown as three numbers (like 755) or letters (rwx). The first number is for the owner, second for the group, third for others. Think of it as setting locks on doors.',
        commonMistakes: [
          'Using wrong permission numbers',
          'Forgetting -R for directories',
          'Not understanding rwx meanings (read/write/execute)'
        ],
        thinkingTip: 'chmod is "set locks" - it controls who can access what'
      },
      uk: {
        title: 'Змінити Режим',
        shortDescription: 'Змінює дозволи файлів',
        explanation: 'Команда chmod контролює, хто може читати, писати або виконувати файли. Дозволи показуються як три числа (як 755) або літери (rwx). Перше число для власника, друге для групи, третє для інших. Думайте про це як про встановлення замків на дверях.',
        commonMistakes: [
          'Використання неправильних чисел дозволів',
          'Забувати -R для директорій',
          'Не розуміти значень rwx (читати/писати/виконувати)'
        ],
        thinkingTip: 'chmod - це "встановити замки" - він контролює, хто може отримати доступ до чого'
      },
      pl: {
        title: 'Zmień Tryb',
        shortDescription: 'Zmienia uprawnienia plików',
        explanation: 'Polecenie chmod kontroluje, kto może czytać, pisać lub wykonywać pliki. Uprawnienia są pokazane jako trzy liczby (jak 755) lub litery (rwx). Pierwsza liczba dla właściciela, druga dla grupy, trzecia dla innych. Pomyśl o tym jak o ustawianiu zamków na drzwiach.',
        commonMistakes: [
          'Używanie nieprawidłowych numerów uprawnień',
          'Zapominanie o -R dla katalogów',
          'Nie rozumienie znaczeń rwx (czytaj/pisz/wykonaj)'
        ],
        thinkingTip: 'chmod to "ustaw zamki" - kontroluje kto może uzyskać dostęp do czego'
      },
      ru: {
        title: 'Изменить Режим',
        shortDescription: 'Изменяет разрешения файлов',
        explanation: 'Команда chmod контролирует, кто может читать, писать или выполнять файлы. Разрешения показываются как три числа (как 755) или буквы (rwx). Первое число для владельца, второе для группы, третье для других. Думайте об этом как об установке замков на дверях.',
        commonMistakes: [
          'Использование неправильных чисел разрешений',
          'Забывать -R для каталогов',
          'Не понимать значений rwx (читать/писать/выполнять)'
        ],
        thinkingTip: 'chmod - это "установить замки" - он контролирует, кто может получить доступ к чему'
      }
    }
  },
  {
    id: 'ps',
    category: 'processes',
    command: 'ps',
    syntax: 'ps [options]',
    flags: ['aux (show all processes)', 'u (user-oriented format)', 'f (full format)'],
    examples: [
      {
        command: 'ps',
        explanation: {
          en: 'Shows processes running in current terminal session',
          uk: 'Показує процеси, що працюють в поточній сесії терміналу',
          pl: 'Pokazuje procesy działające w bieżącej sesji terminala',
          ru: 'Показывает процессы, работающие в текущей сессии терминала'
        }
      },
      {
        command: 'ps aux',
        explanation: {
          en: 'Shows all processes for all users with detailed information (CPU, memory, etc.)',
          uk: 'Показує всі процеси для всіх користувачів з детальною інформацією (CPU, пам\'ять тощо)',
          pl: 'Pokazuje wszystkie procesy dla wszystkich użytkowników ze szczegółowymi informacjami (CPU, pamięć itp.)',
          ru: 'Показывает все процессы для всех пользователей с подробной информацией (CPU, память и т.д.)'
        }
      },
      {
        command: 'ps -u username',
        explanation: {
          en: 'Shows all processes owned by specific user',
          uk: 'Показує всі процеси, що належать конкретному користувачу',
          pl: 'Pokazuje wszystkie procesy należące do określonego użytkownika',
          ru: 'Показывает все процессы, принадлежащие определенному пользователю'
        }
      },
      {
        command: 'ps -f',
        explanation: {
          en: 'Shows full format listing with parent process ID (PPID) and command arguments',
          uk: 'Показує повний формат списку з ID батьківського процесу (PPID) та аргументами команди',
          pl: 'Pokazuje pełne formatowanie listy z ID procesu nadrzędnego (PPID) i argumentami polecenia',
          ru: 'Показывает полный формат списка с ID родительского процесса (PPID) и аргументами команды'
        }
      },
      {
        command: 'ps -e | head -10',
        explanation: {
          en: 'Shows all processes and displays only first 10 lines',
          uk: 'Показує всі процеси та відображає лише перші 10 рядків',
          pl: 'Pokazuje wszystkie procesy i wyświetla tylko pierwsze 10 linii',
          ru: 'Показывает все процессы и отображает только первые 10 строк'
        }
      },
      {
        command: 'ps -C apache2',
        explanation: {
          en: 'Shows only processes with command name "apache2"',
          uk: 'Показує лише процеси з назвою команди "apache2"',
          pl: 'Pokazuje tylko procesy z nazwą polecenia "apache2"',
          ru: 'Показывает только процессы с именем команды "apache2"'
        }
      }
    ],
    relatedCommands: ['top', 'kill', 'pgrep'],
    translations: {
      en: {
        title: 'Process Status',
        shortDescription: 'Shows information about running processes',
        explanation: 'The ps command displays information about processes running on the system. It shows process IDs, names, and other details. ps aux shows all processes from all users. Think of it as a "who\'s doing what" on your computer.',
        commonMistakes: [
          'Using ps without aux to see all processes',
          'Confusing ps with top (ps is snapshot, top is live)',
          'Not knowing what PID column means'
        ],
        thinkingTip: 'ps is "show me what\'s running" - it gives you a snapshot of active programs'
      },
      uk: {
        title: 'Статус Процесів',
        shortDescription: 'Показує інформацію про запущені процеси',
        explanation: 'Команда ps відображає інформацію про процеси, що працюють у системі. Вона показує ID процесів, назви та інші деталі. ps aux показує всі процеси від всіх користувачів. Думайте про це як про "хто що робить" на вашому комп\'ютері.',
        commonMistakes: [
          'Використання ps без aux для перегляду всіх процесів',
          'Плутати ps з top (ps - це знімок, top - живий)',
          'Не знати, що означає колонка PID'
        ],
        thinkingTip: 'ps - це "покажи мені, що працює" - він дає вам знімок активних програм'
      },
      pl: {
        title: 'Status Procesów',
        shortDescription: 'Pokazuje informacje o uruchomionych procesach',
        explanation: 'Polecenie ps wyświetla informacje o procesach działających w systemie. Pokazuje identyfikatory procesów, nazwy i inne szczegóły. ps aux pokazuje wszystkie procesy od wszystkich użytkowników. Pomyśl o tym jak o "kto co robi" na twoim komputerze.',
        commonMistakes: [
          'Używanie ps bez aux do zobaczenia wszystkich procesów',
          'Myślenie, że ps to top (ps to migawka, top to na żywo)',
          'Nie wiedza co oznacza kolumna PID'
        ],
        thinkingTip: 'ps to "pokaż mi co działa" - daje ci migawkę aktywnych programów'
      },
      ru: {
        title: 'Статус Процессов',
        shortDescription: 'Показывает информацию о запущенных процессах',
        explanation: 'Команда ps отображает информацию о процессах, работающих в системе. Она показывает ID процессов, имена и другие детали. ps aux показывает все процессы от всех пользователей. Думайте об этом как о "кто что делает" на вашем компьютере.',
        commonMistakes: [
          'Использование ps без aux для просмотра всех процессов',
          'Путать ps с top (ps - это снимок, top - живой)',
          'Не знать, что означает колонка PID'
        ],
        thinkingTip: 'ps - это "покажи мне, что работает" - он дает вам снимок активных программ'
      }
    }
  },
  {
    id: 'kill',
    category: 'processes',
    command: 'kill',
    syntax: 'kill [signal] pid',
    flags: [],
    examples: [
      {
        command: 'kill 1234',
        explanation: {
          en: 'Sends SIGTERM signal to process with PID 1234 (graceful termination)',
          uk: 'Надсилає сигнал SIGTERM процесу з PID 1234 (graceful завершення)',
          pl: 'Wysyła sygnał SIGTERM do procesu z PID 1234 (łagodne zakończenie)',
          ru: 'Посылает сигнал SIGTERM процессу с PID 1234 (graceful завершение)'
        }
      },
      {
        command: 'kill -9 1234',
        explanation: {
          en: 'Force kills process 1234 immediately (SIGKILL - cannot be ignored)',
          uk: 'Примусово вбиває процес 1234 негайно (SIGKILL - не може бути проігноровано)',
          pl: 'Wymusza natychmiastowe zabicie procesu 1234 (SIGKILL - nie może być zignorowany)',
          ru: 'Принудительно убивает процесс 1234 немедленно (SIGKILL - не может быть проигнорирован)'
        }
      },
      {
        command: 'kill -TERM 1234',
        explanation: {
          en: 'Explicitly sends SIGTERM signal (same as kill 1234)',
          uk: 'Явно надсилає сигнал SIGTERM (те саме, що kill 1234)',
          pl: 'Wyraźnie wysyła sygnał SIGTERM (to samo co kill 1234)',
          ru: 'Явно посылает сигнал SIGTERM (то же самое, что kill 1234)'
        }
      },
      {
        command: 'kill -HUP 5678',
        explanation: {
          en: 'Sends SIGHUP to process 5678 (hangup - often used to reload configuration)',
          uk: 'Надсилає SIGHUP до процесу 5678 (hangup - часто використовується для перезавантаження конфігурації)',
          pl: 'Wysyła SIGHUP do procesu 5678 (hangup - często używany do przeładowania konfiguracji)',
          ru: 'Посылает SIGHUP процессу 5678 (hangup - часто используется для перезагрузки конфигурации)'
        }
      },
      {
        command: 'kill -STOP 9999',
        explanation: {
          en: 'Pauses/stops process 9999 (can be resumed with -CONT)',
          uk: 'Призупиняє/зупиняє процес 9999 (може бути відновлено з -CONT)',
          pl: 'Wstrzymuje/zatrzymuje proces 9999 (może być wznowiony z -CONT)',
          ru: 'Приостанавливает/останавливает процесс 9999 (может быть возобновлен с -CONT)'
        }
      },
      {
        command: 'killall firefox',
        explanation: {
          en: 'Kills all processes named "firefox" (alternative to kill command)',
          uk: 'Вбиває всі процеси з назвою "firefox" (альтернатива команді kill)',
          pl: 'Zabija wszystkie procesy o nazwie "firefox" (alternatywa dla polecenia kill)',
          ru: 'Убивает все процессы с именем "firefox" (альтернатива команде kill)'
        }
      }
    ],
    relatedCommands: ['ps', 'pgrep', 'pkill'],
    translations: {
      en: {
        title: 'Kill Process',
        shortDescription: 'Stops a running process',
        explanation: 'The kill command sends a signal to stop a process. The most common signal is -9 (SIGKILL) which forces the process to stop immediately. You need the process ID (PID) from ps or top. It\'s like telling a program "time to quit".',
        commonMistakes: [
          'Using kill without a PID',
          'Killing the wrong process',
          'Not using -9 when a process is frozen'
        ],
        thinkingTip: 'kill is "stop this program" - it sends a message telling the process to end'
      },
      uk: {
        title: 'Вбити Процес',
        shortDescription: 'Зупиняє запущений процес',
        explanation: 'Команда kill надсилає сигнал для зупинки процесу. Найпоширеніший сигнал - -9 (SIGKILL), який примусово зупиняє процес негайно. Вам потрібен ID процесу (PID) з ps або top. Це схоже на сказання програмі "час закінчувати".',
        commonMistakes: [
          'Використання kill без PID',
          'Вбивання неправильного процесу',
          'Не використання -9, коли процес завис'
        ],
        thinkingTip: 'kill - це "зупини цю програму" - він надсилає повідомлення, що каже процесу закінчитися'
      },
      pl: {
        title: 'Zabij Proces',
        shortDescription: 'Zatrzymuje uruchomiony proces',
        explanation: 'Polecenie kill wysyła sygnał, aby zatrzymać proces. Najczęstszy sygnał to -9 (SIGKILL), który zmusza proces do natychmiastowego zatrzymania. Potrzebujesz identyfikatora procesu (PID) z ps lub top. To jak powiedzenie programowi "czas się kończyć".',
        commonMistakes: [
          'Używanie kill bez PID',
          'Zabijanie niewłaściwego procesu',
          'Nie używanie -9 gdy proces jest zamrożony'
        ],
        thinkingTip: 'kill to "zatrzymaj ten program" - wysyła wiadomość mówiącą procesowi, aby się zakończył'
      },
      ru: {
        title: 'Убить Процесс',
        shortDescription: 'Останавливает запущенный процесс',
        explanation: 'Команда kill посылает сигнал для остановки процесса. Самый распространенный сигнал - -9 (SIGKILL), который принудительно останавливает процесс немедленно. Вам нужен ID процесса (PID) из ps или top. Это как сказать программе "время заканчивать".',
        commonMistakes: [
          'Использование kill без PID',
          'Убивание неправильного процесса',
          'Не использование -9, когда процесс завис'
        ],
        thinkingTip: 'kill - это "останови эту программу" - он посылает сообщение, говорящее процессу закончиться'
      }
    }
  },
  {
    id: 'df',
    category: 'system',
    command: 'df',
    syntax: 'df [options] [file]',
    flags: ['-h (human readable)', '-i (inode information)'],
    examples: [
      {
        command: 'df',
        explanation: {
          en: 'Shows disk space usage for all mounted filesystems in bytes',
          uk: 'Показує використання дискового простору для всіх змонтованих файлових систем у байтах',
          pl: 'Pokazuje wykorzystanie miejsca na dysku dla wszystkich zamontowanych systemów plików w bajtach',
          ru: 'Показывает использование дискового пространства для всех смонтированных файловых систем в байтах'
        }
      },
      {
        command: 'df -h',
        explanation: {
          en: 'Shows disk usage in human-readable format (GB, MB, KB)',
          uk: 'Показує використання диска в зручному для читання форматі (GB, MB, KB)',
          pl: 'Pokazuje wykorzystanie dysku w formacie czytelnym dla człowieka (GB, MB, KB)',
          ru: 'Показывает использование диска в удобном для чтения формате (GB, MB, KB)'
        }
      },
      {
        command: 'df /home',
        explanation: {
          en: 'Shows disk usage only for the /home partition',
          uk: 'Показує використання диска лише для розділу /home',
          pl: 'Pokazuje wykorzystanie dysku tylko dla partycji /home',
          ru: 'Показывает использование диска только для раздела /home'
        }
      },
      {
        command: 'df -i',
        explanation: {
          en: 'Shows inode usage instead of block usage (useful for many small files)',
          uk: 'Показує використання inode замість використання блоків (корисно для багатьох маленьких файлів)',
          pl: 'Pokazuje wykorzystanie inode zamiast wykorzystania bloków (przydatne dla wielu małych plików)',
          ru: 'Показывает использование inode вместо использования блоков (полезно для многих маленьких файлов)'
        }
      },
      {
        command: 'df -T',
        explanation: {
          en: 'Shows filesystem type (ext4, ntfs, etc.) along with disk usage',
          uk: 'Показує тип файлової системи (ext4, ntfs тощо) разом з використанням диска',
          pl: 'Pokazuje typ systemu plików (ext4, ntfs itp.) wraz z wykorzystaniem dysku',
          ru: 'Показывает тип файловой системы (ext4, ntfs и т.д.) вместе с использованием диска'
        }
      },
      {
        command: 'df -h --total',
        explanation: {
          en: 'Shows human-readable disk usage with a total summary at the end',
          uk: 'Показує використання диска в зручному форматі з підсумком в кінці',
          pl: 'Pokazuje wykorzystanie dysku w czytelnym formacie z podsumowaniem na końcu',
          ru: 'Показывает использование диска в удобном формате с итоговым суммированием в конце'
        }
      }
    ],
    relatedCommands: ['du', 'ls', 'mount'],
    translations: {
      en: {
        title: 'Disk Free',
        shortDescription: 'Shows disk space usage',
        explanation: 'The df command shows how much disk space is used and available on your system. It displays information for all mounted filesystems. Use -h for human-readable sizes (GB instead of bytes). Think of it as checking your "fuel gauge" for storage.',
        commonMistakes: [
          'Not using -h for readable sizes',
          'Confusing df with du (df shows filesystem usage, du shows directory usage)',
          'Not understanding that df shows mounted drives'
        ],
        thinkingTip: 'df is "how full are my drives?" - it shows available storage space'
      },
      uk: {
        title: 'Вільне Місце на Диску',
        shortDescription: 'Показує використання дискового простору',
        explanation: 'Команда df показує, скільки дискового простору використано та доступно у вашій системі. Вона відображає інформацію для всіх змонтованих файлових систем. Використовуйте -h для розмірів, зрозумілих людині (ГБ замість байтів). Думайте про це як про перевірку "вказівника палива" для зберігання.',
        commonMistakes: [
          'Не використання -h для зрозумілих розмірів',
          'Плутати df з du (df показує використання файлової системи, du - використання директорії)',
          'Не розуміти, що df показує змонтовані диски'
        ],
        thinkingTip: 'df - це "наскільки повні мої диски?" - він показує доступний простір зберігання'
      },
      pl: {
        title: 'Wolne Miejsce na Dysku',
        shortDescription: 'Pokazuje wykorzystanie miejsca na dysku',
        explanation: 'Polecenie df pokazuje, ile miejsca na dysku jest użyte i dostępne w twoim systemie. Wyświetla informacje dla wszystkich zamontowanych systemów plików. Użyj -h dla rozmiarów czytelnych dla człowieka (GB zamiast bajtów). Pomyśl o tym jak o sprawdzeniu "wskaźnika paliwa" dla pamięci.',
        commonMistakes: [
          'Nie używanie -h dla czytelnych rozmiarów',
          'Myślenie, że df to du (df pokazuje wykorzystanie systemu plików, du pokazuje wykorzystanie katalogu)',
          'Nie rozumienie, że df pokazuje zamontowane dyski'
        ],
        thinkingTip: 'df to "jak pełne są moje dyski?" - pokazuje dostępną przestrzeń pamięci'
      },
      ru: {
        title: 'Свободное Место на Диске',
        shortDescription: 'Показывает использование дискового пространства',
        explanation: 'Команда df показывает, сколько дискового пространства использовано и доступно в вашей системе. Она отображает информацию для всех смонтированных файловых систем. Используйте -h для размеров, понятных человеку (ГБ вместо байтов). Думайте об этом как о проверке "указателя топлива" для хранения.',
        commonMistakes: [
          'Не использование -h для понятных размеров',
          'Путать df с du (df показывает использование файловой системы, du - использование каталога)',
          'Не понимать, что df показывает смонтированные диски'
        ],
        thinkingTip: 'df - это "насколько полны мои диски?" - он показывает доступное пространство хранения'
      }
    }
  },
  {
    id: 'free',
    category: 'system',
    command: 'free',
    syntax: 'free [options]',
    flags: ['-h (human readable)', '-s (continuous output)'],
    examples: [
      {
        command: 'free',
        explanation: {
          en: 'Shows memory usage in kilobytes (RAM and swap)',
          uk: 'Показує використання пам\'яті в кілобайтах (RAM та swap)',
          pl: 'Pokazuje wykorzystanie pamięci w kilobajtach (RAM i swap)',
          ru: 'Показывает использование памяти в килобайтах (RAM и swap)'
        }
      },
      {
        command: 'free -h',
        explanation: {
          en: 'Shows memory usage in human-readable format (GB, MB, KB)',
          uk: 'Показує використання пам\'яті в зручному для читання форматі (GB, MB, KB)',
          pl: 'Pokazuje wykorzystanie pamięci w formacie czytelnym dla człowieka (GB, MB, KB)',
          ru: 'Показывает использование памяти в удобном для чтения формате (GB, MB, KB)'
        }
      },
      {
        command: 'free -s 5',
        explanation: {
          en: 'Continuously displays memory usage every 5 seconds',
          uk: 'Безперервно відображає використання пам\'яті кожні 5 секунд',
          pl: 'Ciągle wyświetla wykorzystanie pamięci co 5 sekund',
          ru: 'Непрерывно отображает использование памяти каждые 5 секунд'
        }
      },
      {
        command: 'free -m',
        explanation: {
          en: 'Shows memory usage in megabytes',
          uk: 'Показує використання пам\'яті в мегабайтах',
          pl: 'Pokazuje wykorzystanie pamięci w megabajtach',
          ru: 'Показывает использование памяти в мегабайтах'
        }
      },
      {
        command: 'free -g',
        explanation: {
          en: 'Shows memory usage in gigabytes',
          uk: 'Показує використання пам\'яті в гігабайтах',
          pl: 'Pokazuje wykorzystanie pamięci w gigabajtach',
          ru: 'Показывает использование памяти в гигабайтах'
        }
      },
      {
        command: 'free -t',
        explanation: {
          en: 'Shows total memory including RAM and swap combined',
          uk: 'Показує загальну пам\'ять включаючи RAM та swap разом',
          pl: 'Pokazuje całkowitą pamięć włącznie z RAM i swap razem',
          ru: 'Показывает общую память включая RAM и swap вместе'
        }
      }
    ],
    relatedCommands: ['top', 'vmstat', 'ps'],
    translations: {
      en: {
        title: 'Free Memory',
        shortDescription: 'Shows memory usage information',
        explanation: 'The free command displays information about your system\'s memory (RAM) usage. It shows total, used, free, shared, buffer, and cached memory. Use -h for human-readable sizes. Think of it as checking how much "brain space" your computer has available.',
        commonMistakes: [
          'Not using -h for readable sizes',
          'Confusing free memory with available memory',
          'Not understanding that buffers/cache can be freed if needed'
        ],
        thinkingTip: 'free is "how much memory do I have?" - it shows RAM availability'
      },
      uk: {
        title: 'Вільна Пам\'ять',
        shortDescription: 'Показує інформацію про використання пам\'яті',
        explanation: 'Команда free відображає інформацію про використання пам\'яті (RAM) вашої системи. Вона показує загальну, використану, вільну, спільну, буферну та кешовану пам\'ять. Використовуйте -h для розмірів, зрозумілих людині. Думайте про це як про перевірку, скільки "місця в мозку" має ваш комп\'ютер.',
        commonMistakes: [
          'Не використання -h для зрозумілих розмірів',
          'Плутати вільну пам\'ять з доступною пам\'яттю',
          'Не розуміти, що буфери/кеш можуть бути звільнені за потреби'
        ],
        thinkingTip: 'free - це "скільки у мене пам\'яті?" - він показує доступність RAM'
      },
      pl: {
        title: 'Wolna Pamięć',
        shortDescription: 'Pokazuje informacje o wykorzystaniu pamięci',
        explanation: 'Polecenie free wyświetla informacje o wykorzystaniu pamięci (RAM) twojego systemu. Pokazuje całkowitą, używaną, wolną, wspólną, buforowaną i cache\'owaną pamięć. Użyj -h dla rozmiarów czytelnych dla człowieka. Pomyśl o tym jak o sprawdzeniu, ile "miejsca w mózgu" ma twój komputer.',
        commonMistakes: [
          'Nie używanie -h dla czytelnych rozmiarów',
          'Myślenie, że wolna pamięć to dostępna pamięć',
          'Nie rozumienie, że bufory/cache mogą być zwolnione w razie potrzeby'
        ],
        thinkingTip: 'free to "ile mam pamięci?" - pokazuje dostępność RAM'
      },
      ru: {
        title: 'Свободная Память',
        shortDescription: 'Показывает информацию об использовании памяти',
        explanation: 'Команда free отображает информацию об использовании памяти (RAM) вашей системы. Она показывает общую, использованную, свободную, общую, буферную и кешированную память. Используйте -h для размеров, понятных человеку. Думайте об этом как о проверке, сколько "места в мозге" имеет ваш компьютер.',
        commonMistakes: [
          'Не использование -h для понятных размеров',
          'Путать свободную память с доступной памятью',
          'Не понимать, что буферы/кеш могут быть освобождены при необходимости'
        ],
        thinkingTip: 'free - это "сколько у меня памяти?" - он показывает доступность RAM'
      }
    }
  },
  {
    id: 'ping',
    category: 'networking',
    command: 'ping',
    syntax: 'ping [options] destination',
    flags: ['-c (count)', '-i (interval)', '-t (timeout)'],
    examples: [
      {
        command: 'ping google.com',
        explanation: {
          en: 'Tests network connectivity to google.com (continues until stopped with Ctrl+C)',
          uk: 'Тестує мережеву з\'єднаність з google.com (продовжується поки не буде зупинено Ctrl+C)',
          pl: 'Testuje łączność sieciową z google.com (kontynuuje aż do zatrzymania Ctrl+C)',
          ru: 'Тестирует сетевую связь с google.com (продолжается пока не будет остановлено Ctrl+C)'
        }
      },
      {
        command: 'ping -c 4 192.168.1.1',
        explanation: {
          en: 'Sends exactly 4 ping packets to IP address 192.168.1.1 then stops',
          uk: 'Надсилає точно 4 пакети ping до IP-адреси 192.168.1.1, потім зупиняється',
          pl: 'Wysyła dokładnie 4 pakiety ping do adresu IP 192.168.1.1, potem zatrzymuje się',
          ru: 'Посылает точно 4 пакета ping на IP-адрес 192.168.1.1, затем останавливается'
        }
      },
      {
        command: 'ping -i 2 example.com',
        explanation: {
          en: 'Pings example.com with 2-second intervals between packets',
          uk: 'Пінгує example.com з 2-секундними інтервалами між пакетами',
          pl: 'Pinguje example.com z 2-sekundowymi odstępami między pakietami',
          ru: 'Пингует example.com с 2-секундными интервалами между пакетами'
        }
      },
      {
        command: 'ping -s 100 google.com',
        explanation: {
          en: 'Sends ping packets with 100 bytes of data payload',
          uk: 'Надсилає пакети ping з 100 байтами корисного навантаження даних',
          pl: 'Wysyła pakiety ping z 100 bajtami ładunku danych',
          ru: 'Посылает пакеты ping с 100 байтами полезной нагрузки данных'
        }
      },
      {
        command: 'ping -t 10 8.8.8.8',
        explanation: {
          en: 'Sets TTL (time to live) to 10 hops for the ping packets',
          uk: 'Встановлює TTL (time to live) на 10 хопів для пакетів ping',
          pl: 'Ustawia TTL (time to live) na 10 skoków dla pakietów ping',
          ru: 'Устанавливает TTL (time to live) на 10 хопов для пакетов ping'
        }
      },
      {
        command: 'ping -q -c 5 yahoo.com',
        explanation: {
          en: 'Quiet mode - shows only summary statistics after sending 5 packets',
          uk: 'Тихий режим - показує лише підсумкову статистику після надсилання 5 пакетів',
          pl: 'Tryb cichy - pokazuje tylko statystyki podsumowujące po wysłaniu 5 pakietów',
          ru: 'Тихий режим - показывает только итоговую статистику после отправки 5 пакетов'
        }
      }
    ],
    relatedCommands: ['traceroute', 'nslookup', 'curl'],
    translations: {
      en: {
        title: 'Ping',
        shortDescription: 'Tests network connectivity to a host',
        explanation: 'The ping command sends small packets to test if a network host is reachable and measures response time. It\'s like knocking on someone\'s door to see if they\'re home. Successful ping means the host is up and your network connection works.',
        commonMistakes: [
          'Pinging without -c (runs forever)',
          'Not knowing what ping times mean',
          'Trying to ping when firewall blocks ICMP'
        ],
        thinkingTip: 'ping is "can I reach this?" - it tests basic network connectivity'
      },
      uk: {
        title: 'Пінг',
        shortDescription: 'Тестує мережеву з\'єднаність з хостом',
        explanation: 'Команда ping надсилає маленькі пакети для тестування, чи доступний мережевий хост, та вимірює час відповіді. Це схоже на стукіт у чиїсь двері, щоб подивитися, чи вони вдома. Успішний ping означає, що хост працює та ваше мережеве з\'єднання функціонує.',
        commonMistakes: [
          'Пінгування без -c (працює вічно)',
          'Не знати, що означають часи ping',
          'Спроба пінгувати, коли firewall блокує ICMP'
        ],
        thinkingTip: 'ping - це "чи можу я досягти цього?" - він тестує базову мережеву з\'єднаність'
      },
      pl: {
        title: 'Ping',
        shortDescription: 'Testuje łączność sieciową z hostem',
        explanation: 'Polecenie ping wysyła małe pakiety, aby przetestować, czy host sieciowy jest osiągalny i mierzy czas odpowiedzi. To jak pukanie do czyichś drzwi, aby zobaczyć, czy są w domu. Pomyślny ping oznacza, że host działa i twoje połączenie sieciowe działa.',
        commonMistakes: [
          'Pukanie bez -c (działa w nieskończoność)',
          'Nie wiedza co oznaczają czasy ping',
          'Próbowanie pukania gdy firewall blokuje ICMP'
        ],
        thinkingTip: 'ping to "czy mogę to osiągnąć?" - testuje podstawową łączność sieciową'
      },
      ru: {
        title: 'Пинг',
        shortDescription: 'Тестирует сетевую связь с хостом',
        explanation: 'Команда ping посылает маленькие пакеты для тестирования доступности сетевого хоста и измеряет время ответа. Это как стук в чью-то дверь, чтобы посмотреть, дома ли они. Успешный ping означает, что хост работает и ваше сетевое соединение функционирует.',
        commonMistakes: [
          'Пинговать без -c (работает вечно)',
          'Не знать, что означают времена ping',
          'Пытаться пинговать, когда firewall блокирует ICMP'
        ],
        thinkingTip: 'ping - это "могу ли я достичь этого?" - он тестирует базовую сетевую связь'
      }
    }
  },
  {
    id: 'curl',
    category: 'networking',
    command: 'curl',
    syntax: 'curl [options] [URL]',
    flags: ['-I (headers only)', '-o (save output)', '-X (specify method)'],
    examples: [
      {
        command: 'curl https://example.com',
        explanation: {
          en: 'Downloads and displays the content of the webpage https://example.com',
          uk: 'Завантажує та відображає вміст веб-сторінки https://example.com',
          pl: 'Pobiera i wyświetla zawartość strony internetowej https://example.com',
          ru: 'Загружает и отображает содержимое веб-страницы https://example.com'
        }
      },
      {
        command: 'curl -I https://google.com',
        explanation: {
          en: 'Fetches only HTTP headers from google.com (no body content)',
          uk: 'Отримує лише HTTP заголовки з google.com (без вмісту body)',
          pl: 'Pobiera tylko nagłówki HTTP z google.com (bez zawartości body)',
          ru: 'Получает только HTTP заголовки с google.com (без содержимого body)'
        }
      },
      {
        command: 'curl -o file.html https://site.com',
        explanation: {
          en: 'Downloads the content from site.com and saves it as file.html',
          uk: 'Завантажує вміст з site.com та зберігає його як file.html',
          pl: 'Pobiera zawartość z site.com i zapisuje ją jako file.html',
          ru: 'Загружает содержимое с site.com и сохраняет его как file.html'
        }
      },
      {
        command: 'curl -L http://example.com',
        explanation: {
          en: 'Follows HTTP redirects automatically (useful for shortened URLs)',
          uk: 'Автоматично слідує за HTTP перенаправленнями (корисно для скорочених URL)',
          pl: 'Automatycznie podąża za przekierowaniami HTTP (przydatne dla skróconych URL)',
          ru: 'Автоматически следует за HTTP перенаправлениями (полезно для сокращенных URL)'
        }
      },
      {
        command: 'curl -X POST -d "name=john" https://api.example.com/users',
        explanation: {
          en: 'Sends a POST request with form data to create a new user',
          uk: 'Надсилає POST запит з даними форми для створення нового користувача',
          pl: 'Wysyła żądanie POST z danymi formularza aby utworzyć nowego użytkownika',
          ru: 'Посылает POST запрос с данными формы для создания нового пользователя'
        }
      },
      {
        command: 'curl -u username:password https://secure.example.com',
        explanation: {
          en: 'Accesses a password-protected URL using basic authentication',
          uk: 'Отримує доступ до захищеного паролем URL використовуючи базову аутентифікацію',
          pl: 'Uzyskuje dostęp do chronionego hasłem URL używając podstawowego uwierzytelniania',
          ru: 'Получает доступ к защищенному паролем URL используя базовую аутентификацию'
        }
      }
    ],
    relatedCommands: ['wget', 'ping', 'nslookup'],
    translations: {
      en: {
        title: 'Client URL',
        shortDescription: 'Transfers data from or to a server',
        explanation: 'The curl command is a tool for transferring data using various protocols. Most commonly used to download web pages or test APIs. It can send GET, POST, PUT, DELETE requests and handle authentication. Think of it as a command-line web browser.',
        commonMistakes: [
          'Using curl without https://',
          'Not using quotes for URLs with special characters',
          'Confusing curl with wget (curl is more flexible)'
        ],
        thinkingTip: 'curl is "talk to web servers" - it makes HTTP requests from the command line'
      },
      uk: {
        title: 'Клієнт URL',
        shortDescription: 'Передає дані від або до сервера',
        explanation: 'Команда curl - це інструмент для передачі даних з використанням різних протоколів. Найчастіше використовується для завантаження веб-сторінок або тестування API. Вона може надсилати GET, POST, PUT, DELETE запити та обробляти аутентифікацію. Думайте про це як про браузер командного рядка.',
        commonMistakes: [
          'Використання curl без https://',
          'Не використання лапок для URL з спеціальними символами',
          'Плутати curl з wget (curl більш гнучкий)'
        ],
        thinkingTip: 'curl - це "розмовляти з веб-серверами" - він робить HTTP запити з командного рядка'
      },
      pl: {
        title: 'Klient URL',
        shortDescription: 'Przesyła dane z lub do serwera',
        explanation: 'Polecenie curl to narzędzie do transferu danych przy użyciu różnych protokołów. Najczęściej używane do pobierania stron internetowych lub testowania API. Może wysyłać żądania GET, POST, PUT, DELETE i obsługiwać uwierzytelnianie. Pomyśl o tym jak o przeglądarce wiersza poleceń.',
        commonMistakes: [
          'Używanie curl bez https://',
          'Nie używanie cudzysłowów dla URL ze znakami specjalnymi',
          'Myślenie, że curl to wget (curl jest bardziej elastyczny)'
        ],
        thinkingTip: 'curl to "rozmawiaj z serwerami www" - wykonuje żądania HTTP z wiersza poleceń'
      },
      ru: {
        title: 'Клиент URL',
        shortDescription: 'Передает данные от или к серверу',
        explanation: 'Команда curl - это инструмент для передачи данных с использованием различных протоколов. Чаще всего используется для загрузки веб-страниц или тестирования API. Она может отправлять GET, POST, PUT, DELETE запросы и обрабатывать аутентификацию. Думайте об этом как о браузере командной строки.',
        commonMistakes: [
          'Использование curl без https://',
          'Не использование кавычек для URL со специальными символами',
          'Путать curl с wget (curl более гибкий)'
        ],
        thinkingTip: 'curl - это "разговаривать с веб-серверами" - он делает HTTP запросы из командной строки'
      }
    }
  },
  {
    id: 'clear',
    category: 'text',
    command: 'clear',
    syntax: 'clear',
    flags: [],
    examples: [
      {
        command: 'clear',
        explanation: {
          en: 'Clears the terminal screen and moves cursor to top-left',
          uk: 'Очищає екран терміналу та переміщує курсор вгору-вліво',
          pl: 'Czyści ekran terminala i przesuwa kursor na górę-lewo',
          ru: 'Очищает экран терминала и перемещает курсор в верхний левый угол'
        }
      },
      {
        command: 'Ctrl+L',
        explanation: {
          en: 'Keyboard shortcut that does the same as clear command',
          uk: 'Комбінація клавіш, яка робить те саме, що команда clear',
          pl: 'Skrót klawiszowy, który robi to samo co polecenie clear',
          ru: 'Комбинация клавиш, которая делает то же самое, что команда clear'
        }
      },
      {
        command: 'reset',
        explanation: {
          en: 'Resets the terminal completely (more thorough than clear)',
          uk: 'Повністю скидає термінал (більш ретельно ніж clear)',
          pl: 'Całkowicie resetuje terminal (bardziej gruntownie niż clear)',
          ru: 'Полностью сбрасывает терминал (более тщательно чем clear)'
        }
      }
    ],
    relatedCommands: ['history'],
    translations: {
      en: {
        title: 'Clear Terminal Screen',
        shortDescription: 'Clears the terminal display',
        explanation: 'The clear command removes all previous output from the terminal screen, giving you a clean slate to work with. It doesn\'t delete any files or affect your commands - it just cleans up the display.',
        commonMistakes: [
          'Thinking clear deletes files (it only clears the screen)',
          'Using clear when you want to scroll up to see previous output'
        ],
        thinkingTip: 'clear is "wipe the slate clean" - use it when your terminal gets cluttered'
      },
      uk: {
        title: 'Очистити Екран Терміналу',
        shortDescription: 'Очищає відображення терміналу',
        explanation: 'Команда clear видаляє весь попередній вивід з екрану терміналу, даючи вам чисту дошку для роботи. Вона не видаляє файли та не впливає на ваші команди - просто очищає відображення.',
        commonMistakes: [
          'Думати, що clear видаляє файли (вона лише очищає екран)',
          'Використовувати clear, коли ви хочете прокрутити вгору, щоб побачити попередній вивід'
        ],
        thinkingTip: 'clear - це "витерти дошку чисто" - використовуйте, коли ваш термінал стає захаращеним'
      },
      pl: {
        title: 'Wyczyść Ekran Terminala',
        shortDescription: 'Czyści wyświetlanie terminala',
        explanation: 'Polecenie clear usuwa wszystkie poprzednie wyjścia z ekranu terminala, dając ci czystą kartkę do pracy. Nie usuwa żadnych plików ani nie wpływa na twoje polecenia - po prostu czyści wyświetlanie.',
        commonMistakes: [
          'Myśleć, że clear usuwa pliki (czyści tylko ekran)',
          'Używać clear gdy chcesz przewinąć w górę, aby zobaczyć poprzednie wyjście'
        ],
        thinkingTip: 'clear to "wymazać tablicę na czysto" - używaj gdy twój terminal staje się zaśmiecony'
      },
      ru: {
        title: 'Очистить Экран Терминала',
        shortDescription: 'Очищает отображение терминала',
        explanation: 'Команда clear удаляет весь предыдущий вывод с экрана терминала, давая вам чистый лист для работы. Она не удаляет файлы и не влияет на ваши команды - просто очищает отображение.',
        commonMistakes: [
          'Думать, что clear удаляет файлы (она только очищает экран)',
          'Использовать clear, когда вы хотите прокрутить вверх, чтобы увидеть предыдущий вывод'
        ],
        thinkingTip: 'clear - это "стереть доску начисто" - используйте, когда ваш терминал становится захламленным'
      }
    }
  },
  {
    id: 'history',
    category: 'text',
    command: 'history',
    syntax: 'history [n]',
    flags: [],
    examples: [
      {
        command: 'history',
        explanation: {
          en: 'Shows all commands you\'ve typed in this terminal session',
          uk: 'Показує всі команди, які ви вводили в цій сесії терміналу',
          pl: 'Pokazuje wszystkie polecenia, które wpisałeś w tej sesji terminala',
          ru: 'Показывает все команды, которые вы вводили в этой сессии терминала'
        }
      },
      {
        command: 'history 10',
        explanation: {
          en: 'Shows the last 10 commands from your history',
          uk: 'Показує останні 10 команд з вашої історії',
          pl: 'Pokazuje ostatnie 10 poleceń z twojej historii',
          ru: 'Показывает последние 10 команд из вашей истории'
        }
      },
      {
        command: '!42',
        explanation: {
          en: 'Re-executes the command that was number 42 in your history',
          uk: 'Повторно виконує команду, яка була номером 42 в вашій історії',
          pl: 'Ponownie wykonuje polecenie, które było numerem 42 w twojej historii',
          ru: 'Повторно выполняет команду, которая была номером 42 в вашей истории'
        }
      },
      {
        command: '!!',
        explanation: {
          en: 'Re-executes the last command you typed',
          uk: 'Повторно виконує останню команду, яку ви ввели',
          pl: 'Ponownie wykonuje ostatnie polecenie, które wpisałeś',
          ru: 'Повторно выполняет последнюю команду, которую вы ввели'
        }
      },
      {
        command: '!ls',
        explanation: {
          en: 'Re-executes the most recent command that started with "ls"',
          uk: 'Повторно виконує найостаннішу команду, яка починалася з "ls"',
          pl: 'Ponownie wykonuje najnowsze polecenie, które zaczynało się od "ls"',
          ru: 'Повторно выполняет самую недавнюю команду, которая начиналась с "ls"'
        }
      },
      {
        command: 'history -c',
        explanation: {
          en: 'Clears your command history (removes all stored commands)',
          uk: 'Очищає вашу історію команд (видаляє всі збережені команди)',
          pl: 'Czyści twoją historię poleceń (usuwa wszystkie zapisane polecenia)',
          ru: 'Очищает вашу историю команд (удаляет все сохраненные команды)'
        }
      }
    ],
    relatedCommands: ['clear'],
    translations: {
      en: {
        title: 'Command History',
        shortDescription: 'Shows previously executed commands',
        explanation: 'The history command displays a list of commands you\'ve run recently. You can see command numbers and rerun them using ! followed by the number. This is incredibly useful for repeating complex commands.',
        commonMistakes: [
          'Not knowing you can rerun commands with !number',
          'Using history when you want to clear the screen (use clear instead)',
          'Thinking history shows what happened, not what you typed'
        ],
        thinkingTip: 'history is "what did I do before?" - your command memory bank'
      },
      uk: {
        title: 'Історія Команд',
        shortDescription: 'Показує раніше виконані команди',
        explanation: 'Команда history відображає список команд, які ви виконували недавно. Ви можете бачити номери команд і перезапустити їх за допомогою ! після номера. Це надзвичайно корисне для повторення складних команд.',
        commonMistakes: [
          'Не знати, що ви можете перезапускати команди з !номер',
          'Використовувати history, коли ви хочете очистити екран (використовуйте clear замість)',
          'Думати, що history показує, що сталося, а не що ви набирали'
        ],
        thinkingTip: 'history - це "що я робив раніше?" - ваш банк пам\'яті команд'
      },
      pl: {
        title: 'Historia Poleceń',
        shortDescription: 'Pokazuje wcześniej wykonane polecenia',
        explanation: 'Polecenie history wyświetla listę poleceń, które uruchomiłeś ostatnio. Możesz zobaczyć numery poleceń i ponownie je uruchomić używając ! po którym następuje numer. Jest to niezwykle przydatne do powtarzania złożonych poleceń.',
        commonMistakes: [
          'Nie wiedzieć, że możesz ponownie uruchomić polecenia z !numer',
          'Używać history gdy chcesz wyczyścić ekran (użyj clear zamiast)',
          'Myśleć, że history pokazuje co się stało, nie co wpisałeś'
        ],
        thinkingTip: 'history to "co robiłem wcześniej?" - twój bank pamięci poleceń'
      },
      ru: {
        title: 'История Команд',
        shortDescription: 'Показывает ранее выполненные команды',
        explanation: 'Команда history отображает список команд, которые вы выполняли недавно. Вы можете видеть номера команд и перезапустить их с помощью ! после номера. Это невероятно полезно для повторения сложных команд.',
        commonMistakes: [
          'Не знать, что вы можете перезапускать команды с !номер',
          'Использовать history, когда вы хотите очистить экран (используйте clear вместо)',
          'Думать, что history показывает, что произошло, а не что вы набирали'
        ],
        thinkingTip: 'history - это "что я делал раньше?" - ваш банк памяти команд'
      }
    }
  },
  {
    id: 'whoami',
    category: 'permissions',
    command: 'whoami',
    syntax: 'whoami',
    flags: [],
    examples: [
      {
        command: 'whoami',
        explanation: {
          en: 'Shows your current username',
          uk: 'Показує ваше поточне ім\'я користувача',
          pl: 'Pokazuje twoją bieżącą nazwę użytkownika',
          ru: 'Показывает ваше текущее имя пользователя'
        }
      },
      {
        command: 'who',
        explanation: {
          en: 'Shows who is logged in to the system (alternative to whoami)',
          uk: 'Показує, хто увійшов в систему (альтернатива whoami)',
          pl: 'Pokazuje kto jest zalogowany do systemu (alternatywa dla whoami)',
          ru: 'Показывает кто вошел в систему (альтернатива whoami)'
        }
      },
      {
        command: 'id',
        explanation: {
          en: 'Shows detailed user information including UID and GID',
          uk: 'Показує детальну інформацію про користувача включаючи UID та GID',
          pl: 'Pokazuje szczegółowe informacje o użytkowniku włącznie z UID i GID',
          ru: 'Показывает подробную информацию о пользователе включая UID и GID'
        }
      },
      {
        command: 'whoami && pwd',
        explanation: {
          en: 'Shows both your username and current directory',
          uk: 'Показує як ваше ім\'я користувача, так і поточну директорію',
          pl: 'Pokazuje zarówno twoją nazwę użytkownika, jak i bieżący katalog',
          ru: 'Показывает как ваше имя пользователя, так и текущий каталог'
        }
      }
    ],
    relatedCommands: ['id', 'who'],
    translations: {
      en: {
        title: 'Who Am I',
        shortDescription: 'Shows your current username',
        explanation: 'The whoami command tells you which user account you\'re currently logged in as. This is important because different users have different permissions and access to files.',
        commonMistakes: [
          'Confusing whoami with who (whoami shows current user, who shows logged-in users)',
          'Thinking whoami shows your real name (it shows username)'
        ],
        thinkingTip: 'whoami is "who am I logged in as?" - your identity in the system'
      },
      uk: {
        title: 'Хто Я',
        shortDescription: 'Показує ваше поточне ім\'я користувача',
        explanation: 'Команда whoami розповідає вам, під яким обліковим записом користувача ви зараз увійшли. Це важливо, тому що різні користувачі мають різні дозволи та доступ до файлів.',
        commonMistakes: [
          'Плутати whoami з who (whoami показує поточного користувача, who показує увійшли користувачі)',
          'Думати, що whoami показує ваше справжнє ім\'я (воно показує ім\'я користувача)'
        ],
        thinkingTip: 'whoami - це "під ким я увійшов?" - ваша ідентичність у системі'
      },
      pl: {
        title: 'Kim Jestem',
        shortDescription: 'Pokazuje twoją obecną nazwę użytkownika',
        explanation: 'Polecenie whoami mówi ci, na którym koncie użytkownika jesteś obecnie zalogowany. Jest to ważne, ponieważ różni użytkownicy mają różne uprawnienia i dostęp do plików.',
        commonMistakes: [
          'Mylić whoami z who (whoami pokazuje bieżącego użytkownika, who pokazuje zalogowanych użytkowników)',
          'Myśleć, że whoami pokazuje twoje prawdziwe imię (pokazuje nazwę użytkownika)'
        ],
        thinkingTip: 'whoami to "jako kto jestem zalogowany?" - twoja tożsamość w systemie'
      },
      ru: {
        title: 'Кто Я',
        shortDescription: 'Показывает ваше текущее имя пользователя',
        explanation: 'Команда whoami сообщает вам, под каким учетным записью пользователя вы сейчас вошли. Это важно, потому что разные пользователи имеют разные разрешения и доступ к файлам.',
        commonMistakes: [
          'Путать whoami с who (whoami показывает текущего пользователя, who показывает вошедших пользователей)',
          'Думать, что whoami показывает ваше настоящее имя (оно показывает имя пользователя)'
        ],
        thinkingTip: 'whoami - это "под кем я вошел?" - ваша идентичность в системе'
      }
    }
  },
  {
    id: 'find',
    category: 'files',
    command: 'find',
    syntax: 'find [path] [expression]',
    flags: ['-name (search by name)', '-type (search by type)', '-exec (execute command)'],
    examples: [
      {
        command: 'find . -name "*.txt"',
        explanation: {
          en: 'Finds all .txt files in current directory and subdirectories',
          uk: 'Знаходить всі файли .txt в поточній директорії та піддиректоріях',
          pl: 'Znajduje wszystkie pliki .txt w bieżącym katalogu i podkatalogach',
          ru: 'Находит все файлы .txt в текущем каталоге и подкаталогах'
        }
      },
      {
        command: 'find /home -type f',
        explanation: {
          en: 'Finds all regular files (not directories) under /home',
          uk: 'Знаходить всі звичайні файли (не директорії) під /home',
          pl: 'Znajduje wszystkie zwykłe pliki (nie katalogi) pod /home',
          ru: 'Находит все обычные файлы (не каталоги) под /home'
        }
      },
      {
        command: 'find . -name "test" -exec rm {} \\;',
        explanation: {
          en: 'Finds all files named "test" and deletes them',
          uk: 'Знаходить всі файли з назвою "test" та видаляє їх',
          pl: 'Znajduje wszystkie pliki o nazwie "test" i usuwa je',
          ru: 'Находит все файлы с именем "test" и удаляет их'
        }
      },
      {
        command: 'find /var/log -mtime -7',
        explanation: {
          en: 'Finds files in /var/log modified within the last 7 days',
          uk: 'Знаходить файли в /var/log, змінені протягом останніх 7 днів',
          pl: 'Znajduje pliki w /var/log zmodyfikowane w ciągu ostatnich 7 dni',
          ru: 'Находит файлы в /var/log, измененные в течение последних 7 дней'
        }
      },
      {
        command: 'find . -size +100M',
        explanation: {
          en: 'Finds files larger than 100 megabytes in current directory',
          uk: 'Знаходить файли більше 100 мегабайт в поточній директорії',
          pl: 'Znajduje pliki większe niż 100 megabajtów w bieżącym katalogu',
          ru: 'Находит файлы больше 100 мегабайт в текущем каталоге'
        }
      },
      {
        command: 'find /home -user john',
        explanation: {
          en: 'Finds all files owned by user "john"',
          uk: 'Знаходить всі файли, що належать користувачу "john"',
          pl: 'Znajduje wszystkie pliki należące do użytkownika "john"',
          ru: 'Находит все файлы, принадлежащие пользователю "john"'
        }
      }
    ],
    relatedCommands: ['locate', 'grep'],
    translations: {
      en: {
        title: 'Find Files',
        shortDescription: 'Searches for files and directories',
        explanation: 'The find command is a powerful tool for locating files and directories based on various criteria. You can search by name, type, size, modification time, and more. It\'s like having a detective that can find anything in your filesystem.',
        commonMistakes: [
          'Using find without a path (searches everything)',
          'Not using quotes around patterns with wildcards',
          'Thinking find is slow (it\'s actually very efficient)'
        ],
        thinkingTip: 'find is "locate anything" - your filesystem search expert'
      },
      uk: {
        title: 'Знайти Файли',
        shortDescription: 'Шукає файли та директорії',
        explanation: 'Команда find - це потужний інструмент для знаходження файлів та директорій на основі різних критеріїв. Ви можете шукати за назвою, типом, розміром, часом модифікації та більше. Це як мати детектива, який може знайти все у вашій файловій системі.',
        commonMistakes: [
          'Використання find без шляху (шукає все)',
          'Не використовувати лапки навколо шаблонів з wildcards',
          'Думати, що find повільний (він насправді дуже ефективний)'
        ],
        thinkingTip: 'find - це "знайти все" - ваш експерт з пошуку у файловій системі'
      },
      pl: {
        title: 'Znajdź Pliki',
        shortDescription: 'Wyszukuje pliki i katalogi',
        explanation: 'Polecenie find to potężne narzędzie do lokalizowania plików i katalogów na podstawie różnych kryteriów. Możesz wyszukiwać według nazwy, typu, rozmiaru, czasu modyfikacji i więcej. To jak mieć detektywa, który może znaleźć wszystko w twoim systemie plików.',
        commonMistakes: [
          'Używanie find bez ścieżki (przeszukuje wszystko)',
          'Nie używanie cudzysłowów wokół wzorców z symbolami wieloznacznymi',
          'Myślenie, że find jest wolny (jest w rzeczywistości bardzo efektywny)'
        ],
        thinkingTip: 'find to "zlokalizuj wszystko" - twój ekspert wyszukiwania w systemie plików'
      },
      ru: {
        title: 'Найти Файлы',
        shortDescription: 'Ищет файлы и каталоги',
        explanation: 'Команда find - это мощный инструмент для поиска файлов и каталогов на основе различных критериев. Вы можете искать по имени, типу, размеру, времени модификации и многому другому. Это как иметь детектива, который может найти все в вашей файловой системе.',
        commonMistakes: [
          'Использование find без пути (ищет везде)',
          'Не использование кавычек вокруг шаблонов с подстановочными знаками',
          'Думать, что find медленный (он на самом деле очень эффективен)'
        ],
        thinkingTip: 'find - это "найти все" - ваш эксперт поиска в файловой системе'
      }
    }
  },
  {
    id: 'head',
    category: 'text',
    command: 'head',
    syntax: 'head [options] [file]',
    flags: ['-n (number of lines)'],
    examples: [
      {
        command: 'head file.txt',
        explanation: {
          en: 'Shows the first 10 lines of file.txt',
          uk: 'Показує перші 10 рядків file.txt',
          pl: 'Pokazuje pierwsze 10 linii pliku file.txt',
          ru: 'Показывает первые 10 строк file.txt'
        }
      },
      {
        command: 'head -n 5 file.txt',
        explanation: {
          en: 'Shows the first 5 lines of file.txt',
          uk: 'Показує перші 5 рядків file.txt',
          pl: 'Pokazuje pierwsze 5 linii pliku file.txt',
          ru: 'Показывает первые 5 строк file.txt'
        }
      },
      {
        command: 'head -n 20 /var/log/syslog',
        explanation: {
          en: 'Shows the first 20 lines of the system log',
          uk: 'Показує перші 20 рядків системного журналу',
          pl: 'Pokazuje pierwsze 20 linii dziennika systemowego',
          ru: 'Показывает первые 20 строк системного журнала'
        }
      },
      {
        command: 'head -c 100 file.txt',
        explanation: {
          en: 'Shows the first 100 bytes (characters) of file.txt',
          uk: 'Показує перші 100 байтів (символів) file.txt',
          pl: 'Pokazuje pierwsze 100 bajtów (znaków) pliku file.txt',
          ru: 'Показывает первые 100 байтов (символов) file.txt'
        }
      },
      {
        command: 'head -q file1.txt file2.txt',
        explanation: {
          en: 'Shows first 10 lines from both files without headers',
          uk: 'Показує перші 10 рядків з обох файлів без заголовків',
          pl: 'Pokazuje pierwsze 10 linii z obu plików bez nagłówków',
          ru: 'Показывает первые 10 строк из обоих файлов без заголовков'
        }
      }
    ],
    relatedCommands: ['tail', 'cat', 'less'],
    translations: {
      en: {
        title: 'Head of File',
        shortDescription: 'Shows the beginning of a file',
        explanation: 'The head command displays the first few lines of a text file. By default, it shows the first 10 lines. This is perfect for quickly checking what\'s at the beginning of a file without reading everything.',
        commonMistakes: [
          'Using head on binary files (shows gibberish)',
          'Not specifying -n when you want more/fewer lines',
          'Thinking head shows the "important" part (it just shows the beginning)'
        ],
        thinkingTip: 'head is "show me the start" - perfect for peeking at file beginnings'
      },
      uk: {
        title: 'Початок Файлу',
        shortDescription: 'Показує початок файлу',
        explanation: 'Команда head відображає перші кілька рядків текстового файлу. За замовчуванням вона показує перші 10 рядків. Це ідеально для швидкої перевірки, що знаходиться на початку файлу, без читання всього.',
        commonMistakes: [
          'Використання head на бінарних файлах (показує нісенітницю)',
          'Не вказувати -n, коли ви хочете більше/менше рядків',
          'Думати, що head показує "важливу" частину (вона просто показує початок)'
        ],
        thinkingTip: 'head - це "покажи мені початок" - ідеально для загляду на початку файлів'
      },
      pl: {
        title: 'Początek Pliku',
        shortDescription: 'Pokazuje początek pliku',
        explanation: 'Polecenie head wyświetla pierwsze kilka linii pliku tekstowego. Domyślnie pokazuje pierwsze 10 linii. Jest to idealne do szybkiego sprawdzenia, co znajduje się na początku pliku bez czytania wszystkiego.',
        commonMistakes: [
          'Używanie head na plikach binarnych (pokazuje bzdury)',
          'Nie określanie -n gdy chcesz więcej/mniej linii',
          'Myślenie, że head pokazuje "ważną" część (po prostu pokazuje początek)'
        ],
        thinkingTip: 'head to "pokaż mi początek" - idealne do zaglądania na początki plików'
      },
      ru: {
        title: 'Начало Файла',
        shortDescription: 'Показывает начало файла',
        explanation: 'Команда head отображает первые несколько строк текстового файла. По умолчанию показывает первые 10 строк. Это идеально для быстрой проверки, что находится в начале файла, без чтения всего.',
        commonMistakes: [
          'Использование head на бинарных файлах (показывает чепуху)',
          'Не указывать -n, когда вы хотите больше/меньше строк',
          'Думать, что head показывает "важную" часть (она просто показывает начало)'
        ],
        thinkingTip: 'head - это "покажи мне начало" - идеально для заглядывания в начала файлов'
      }
    }
  },
  {
    id: 'tail',
    category: 'text',
    command: 'tail',
    syntax: 'tail [options] [file]',
    flags: ['-n (number of lines)', '-f (follow file)'],
    examples: [
      {
        command: 'tail file.txt',
        explanation: {
          en: 'Shows the last 10 lines of file.txt',
          uk: 'Показує останні 10 рядків file.txt',
          pl: 'Pokazuje ostatnie 10 linii pliku file.txt',
          ru: 'Показывает последние 10 строк file.txt'
        }
      },
      {
        command: 'tail -n 20 logfile.txt',
        explanation: {
          en: 'Shows the last 20 lines of logfile.txt',
          uk: 'Показує останні 20 рядків logfile.txt',
          pl: 'Pokazuje ostatnie 20 linii pliku logfile.txt',
          ru: 'Показывает последние 20 строк logfile.txt'
        }
      },
      {
        command: 'tail -f /var/log/syslog',
        explanation: {
          en: 'Follows the system log, showing new lines as they are added',
          uk: 'Слідкує за системним журналом, показуючи нові рядки по мірі їх додавання',
          pl: 'Śledzi dziennik systemowy, pokazując nowe linie w miarę ich dodawania',
          ru: 'Следит за системным журналом, показывая новые строки по мере их добавления'
        }
      },
      {
        command: 'tail -n +5 file.txt',
        explanation: {
          en: 'Shows all lines from line 5 to the end of file.txt',
          uk: 'Показує всі рядки з рядка 5 до кінця file.txt',
          pl: 'Pokazuje wszystkie linie od linii 5 do końca pliku file.txt',
          ru: 'Показывает все строки с строки 5 до конца file.txt'
        }
      },
      {
        command: 'tail -c 500 logfile.txt',
        explanation: {
          en: 'Shows the last 500 bytes (characters) of logfile.txt',
          uk: 'Показує останні 500 байтів (символів) logfile.txt',
          pl: 'Pokazuje ostatnie 500 bajtów (znaków) pliku logfile.txt',
          ru: 'Показывает последние 500 байтов (символов) logfile.txt'
        }
      },
      {
        command: 'tail -F access.log',
        explanation: {
          en: 'Follows access.log and survives log rotation (keeps following even if file is recreated)',
          uk: 'Слідкує за access.log та переживає ротацію журналу (продовжує слідкувати навіть якщо файл перестворено)',
          pl: 'Śledzi access.log i przetrwa rotację dziennika (kontynuuje śledzenie nawet jeśli plik zostanie odtworzony)',
          ru: 'Следит за access.log и переживает ротацию журнала (продолжает следить даже если файл пересоздан)'
        }
      }
    ],
    relatedCommands: ['head', 'cat', 'less'],
    translations: {
      en: {
        title: 'Tail of File',
        shortDescription: 'Shows the end of a file',
        explanation: 'The tail command displays the last few lines of a text file. By default, it shows the last 10 lines. Use -f to follow the file as it grows (great for log files). This is perfect for seeing recent activity.',
        commonMistakes: [
          'Using tail on binary files',
          'Not using -f for log monitoring',
          'Thinking tail shows the "end" chronologically (it shows the last lines written)'
        ],
        thinkingTip: 'tail is "show me the end" - perfect for recent activity and log monitoring'
      },
      uk: {
        title: 'Кінець Файлу',
        shortDescription: 'Показує кінець файлу',
        explanation: 'Команда tail відображає останні кілька рядків текстового файлу. За замовчуванням вона показує останні 10 рядків. Використовуйте -f для слідкування за файлом, коли він росте (відмінно для лог-файлів). Це ідеально для перегляду недавньої активності.',
        commonMistakes: [
          'Використання tail на бінарних файлах',
          'Не використовувати -f для моніторингу логів',
          'Думати, що tail показує "кінець" хронологічно (вона показує останні записані рядки)'
        ],
        thinkingTip: 'tail - це "покажи мені кінець" - ідеально для недавньої активності та моніторингу логів'
      },
      pl: {
        title: 'Koniec Pliku',
        shortDescription: 'Pokazuje koniec pliku',
        explanation: 'Polecenie tail wyświetla ostatnie kilka linii pliku tekstowego. Domyślnie pokazuje ostatnie 10 linii. Użyj -f, aby śledzić plik w miarę jego wzrostu (świetne dla plików log). Jest to idealne do zobaczenia niedawnej aktywności.',
        commonMistakes: [
          'Używanie tail na plikach binarnych',
          'Nie używanie -f do monitorowania logów',
          'Myślenie, że tail pokazuje "koniec" chronologicznie (pokazuje ostatnie zapisane linie)'
        ],
        thinkingTip: 'tail to "pokaż mi koniec" - idealne do niedawnej aktywności i monitorowania logów'
      },
      ru: {
        title: 'Конец Файла',
        shortDescription: 'Показывает конец файла',
        explanation: 'Команда tail отображает последние несколько строк текстового файла. По умолчанию показывает последние 10 строк. Используйте -f для отслеживания файла по мере его роста (отлично для файлов логов). Это идеально для просмотра недавней активности.',
        commonMistakes: [
          'Использование tail на бинарных файлах',
          'Не использование -f для мониторинга логов',
          'Думать, что tail показывает "конец" хронологически (она показывает последние записанные строки)'
        ],
        thinkingTip: 'tail - это "покажи мне конец" - идеально для недавней активности и мониторинга логов'
      }
    }
  },
  {
    id: 'less',
    category: 'text',
    command: 'less',
    syntax: 'less [file]',
    flags: [],
    examples: [
      {
        command: 'less file.txt',
        explanation: {
          en: 'Opens file.txt in the less pager for comfortable reading',
          uk: 'Відкриває file.txt в пейджері less для комфортного читання',
          pl: 'Otwiera file.txt w pagerze less do wygodnego czytania',
          ru: 'Открывает file.txt в пейджере less для комфортного чтения'
        }
      },
      {
        command: 'less /var/log/syslog',
        explanation: {
          en: 'Views the system log file with navigation capabilities',
          uk: 'Переглядає файл системного журналу з можливостями навігації',
          pl: 'Przegląda plik dziennika systemowego z możliwościami nawigacji',
          ru: 'Просматривает файл системного журнала с возможностями навигации'
        }
      },
      {
        command: 'less -N script.sh',
        explanation: {
          en: 'Shows script.sh with line numbers',
          uk: 'Показує script.sh з номерами рядків',
          pl: 'Pokazuje script.sh z numerami linii',
          ru: 'Показывает script.sh с номерами строк'
        }
      },
      {
        command: 'less -S widefile.txt',
        explanation: {
          en: 'Views widefile.txt without line wrapping (use arrow keys to scroll horizontally)',
          uk: 'Переглядає widefile.txt без перенесення рядків (використовуйте стрілки для горизонтальної прокрутки)',
          pl: 'Przegląda widefile.txt bez zawijania linii (użyj klawiszy strzałek do przewijania w poziomie)',
          ru: 'Просматривает widefile.txt без переноса строк (используйте стрелки для горизонтальной прокрутки)'
        }
      },
      {
        command: 'less +G logfile.txt',
        explanation: {
          en: 'Opens logfile.txt and jumps directly to the end (last lines)',
          uk: 'Відкриває logfile.txt та переходить безпосередньо в кінець (останні рядки)',
          pl: 'Otwiera logfile.txt i przeskakuje bezpośrednio na koniec (ostatnie linie)',
          ru: 'Открывает logfile.txt и переходит непосредственно в конец (последние строки)'
        }
      },
      {
        command: 'less -p "error" logfile.txt',
        explanation: {
          en: 'Opens logfile.txt and highlights all occurrences of "error"',
          uk: 'Відкриває logfile.txt та виділяє всі входження "error"',
          pl: 'Otwiera logfile.txt i wyróżnia wszystkie wystąpienia "error"',
          ru: 'Открывает logfile.txt и выделяет все вхождения "error"'
        }
      }
    ],
    relatedCommands: ['more', 'cat', 'head', 'tail'],
    translations: {
      en: {
        title: 'Less Pager',
        shortDescription: 'Views file contents with navigation',
        explanation: 'The less command is a pager that lets you view file contents one screen at a time. You can scroll up and down, search within the file, and navigate efficiently. Press \'q\' to quit. It\'s much better than cat for large files.',
        commonMistakes: [
          'Using cat instead of less for large files',
          'Not knowing how to quit (press q)',
          'Thinking less edits files (it only views them)'
        ],
        thinkingTip: 'less is "read comfortably" - your file viewing companion for large texts'
      },
      uk: {
        title: 'Less Пейджер',
        shortDescription: 'Переглядає вміст файлів з навігацією',
        explanation: 'Команда less - це пейджер, який дозволяє переглядати вміст файлів по одному екрану за раз. Ви можете прокручувати вгору та вниз, шукати всередині файлу та ефективно навігувати. Натисніть \'q\' для виходу. Вона набагато краща за cat для великих файлів.',
        commonMistakes: [
          'Використання cat замість less для великих файлів',
          'Не знати, як вийти (натисніть q)',
          'Думати, що less редагує файли (вона лише переглядає їх)'
        ],
        thinkingTip: 'less - це "читати комфортно" - ваш компаньйон для перегляду великих текстів'
      },
      pl: {
        title: 'Less Pager',
        shortDescription: 'Przegląda zawartość plików z nawigacją',
        explanation: 'Polecenie less to pager, który pozwala przeglądać zawartość plików po jednym ekranie na raz. Możesz przewijać w górę i w dół, wyszukiwać w pliku i nawigować efektywnie. Naciśnij \'q\', aby wyjść. Jest znacznie lepsze niż cat dla dużych plików.',
        commonMistakes: [
          'Używanie cat zamiast less dla dużych plików',
          'Nie wiedzieć jak wyjść (naciśnij q)',
          'Myśleć, że less edytuje pliki (tylko je przegląda)'
        ],
        thinkingTip: 'less to "czytaj komfortowo" - twój towarzysz do przeglądania dużych tekstów'
      },
      ru: {
        title: 'Less Pager',
        shortDescription: 'Просматривает содержимое файлов с навигацией',
        explanation: 'Команда less - это pager, который позволяет просматривать содержимое файлов по одному экрану за раз. Вы можете прокручивать вверх и вниз, искать внутри файла и эффективно перемещаться. Нажмите \'q\' для выхода. Она намного лучше cat для больших файлов.',
        commonMistakes: [
          'Использование cat вместо less для больших файлов',
          'Не знать, как выйти (нажмите q)',
          'Думать, что less редактирует файлы (она только просматривает их)'
        ],
        thinkingTip: 'less - это "читать комфортно" - ваш компаньон для просмотра больших текстов'
      }
    }
  },
  {
    id: 'wc',
    category: 'text',
    command: 'wc',
    syntax: 'wc [options] [file]',
    flags: ['-l (lines)', '-w (words)', '-c (characters)'],
    examples: [
      {
        command: 'wc file.txt',
        explanation: {
          en: 'Counts lines, words, and characters in file.txt',
          uk: 'Рахує рядки, слова та символи в file.txt',
          pl: 'Liczy linie, słowa i znaki w pliku file.txt',
          ru: 'Считает строки, слова и символы в file.txt'
        }
      },
      {
        command: 'wc -l file.txt',
        explanation: {
          en: 'Counts only the number of lines in file.txt',
          uk: 'Рахує лише кількість рядків в file.txt',
          pl: 'Liczy tylko liczbę linii w pliku file.txt',
          ru: 'Считает только количество строк в file.txt'
        }
      },
      {
        command: 'wc -w *.txt',
        explanation: {
          en: 'Counts total words in all .txt files in current directory',
          uk: 'Рахує загальну кількість слів у всіх файлах .txt в поточній директорії',
          pl: 'Liczy całkowitą liczbę słów we wszystkich plikach .txt w bieżącym katalogu',
          ru: 'Считает общее количество слов во всех файлах .txt в текущем каталоге'
        }
      },
      {
        command: 'wc -c largefile.dat',
        explanation: {
          en: 'Counts bytes (file size) in largefile.dat',
          uk: 'Рахує байти (розмір файлу) в largefile.dat',
          pl: 'Liczy bajty (rozmiar pliku) w largefile.dat',
          ru: 'Считает байты (размер файла) в largefile.dat'
        }
      },
      {
        command: 'wc -L file.txt',
        explanation: {
          en: 'Shows the length of the longest line in file.txt',
          uk: 'Показує довжину найдовшого рядка в file.txt',
          pl: 'Pokazuje długość najdłuższej linii w pliku file.txt',
          ru: 'Показывает длину самой длинной строки в file.txt'
        }
      },
      {
        command: 'cat file.txt | wc -l',
        explanation: {
          en: 'Counts lines in file.txt using pipe (same as wc -l file.txt)',
          uk: 'Рахує рядки в file.txt використовуючи pipe (те саме, що wc -l file.txt)',
          pl: 'Liczy linie w pliku file.txt używając pipe (to samo co wc -l file.txt)',
          ru: 'Считает строки в file.txt используя pipe (то же самое, что wc -l file.txt)'
        }
      }
    ],
    relatedCommands: ['cat', 'grep', 'sort'],
    translations: {
      en: {
        title: 'Word Count',
        shortDescription: 'Counts lines, words, and characters in files',
        explanation: 'The wc command counts the number of lines, words, and characters (bytes) in a file. Without flags, it shows all three counts. Use -l for lines only, -w for words only, -c for characters only. Great for getting file statistics.',
        commonMistakes: [
          'Confusing character count with byte count',
          'Using wc on binary files (gives meaningless numbers)',
          'Not knowing that spaces and punctuation count as characters'
        ],
        thinkingTip: 'wc is "count the contents" - your file statistics tool'
      },
      uk: {
        title: 'Підрахунок Слів',
        shortDescription: 'Рахує рядки, слова та символи у файлах',
        explanation: 'Команда wc рахує кількість рядків, слів та символів (байтів) у файлі. Без прапорців вона показує всі три підрахунки. Використовуйте -l лише для рядків, -w лише для слів, -c лише для символів. Відмінно для отримання статистики файлів.',
        commonMistakes: [
          'Плутати підрахунок символів з підрахунком байтів',
          'Використання wc на бінарних файлах (дає безглузді числа)',
          'Не знати, що пробіли та пунктуація рахуються як символи'
        ],
        thinkingTip: 'wc - це "підрахувати вміст" - ваш інструмент статистики файлів'
      },
      pl: {
        title: 'Liczenie Słów',
        shortDescription: 'Liczy linie, słowa i znaki w plikach',
        explanation: 'Polecenie wc liczy liczbę linii, słów i znaków (bajtów) w pliku. Bez flag pokazuje wszystkie trzy liczniki. Użyj -l tylko dla linii, -w tylko dla słów, -c tylko dla znaków. Świetne do uzyskania statystyk plików.',
        commonMistakes: [
          'Mylić liczenie znaków z liczeniem bajtów',
          'Używanie wc na plikach binarnych (daje bezsensowne liczby)',
          'Nie wiedzieć, że spacje i interpunkcja liczą się jako znaki'
        ],
        thinkingTip: 'wc to "policz zawartość" - twoje narzędzie statystyk plików'
      },
      ru: {
        title: 'Подсчет Слов',
        shortDescription: 'Считает строки, слова и символы в файлах',
        explanation: 'Команда wc считает количество строк, слов и символов (байтов) в файле. Без флагов показывает все три подсчета. Используйте -l только для строк, -w только для слов, -c только для символов. Отлично для получения статистики файлов.',
        commonMistakes: [
          'Путать подсчет символов с подсчетом байтов',
          'Использование wc на бинарных файлах (дает бессмысленные числа)',
          'Не знать, что пробелы и пунктуация считаются как символы'
        ],
        thinkingTip: 'wc - это "подсчитать содержимое" - ваш инструмент статистики файлов'
      }
    }
  },
  {
    id: 'uname',
    category: 'system',
    command: 'uname',
    syntax: 'uname [options]',
    flags: ['-a (all information)', '-r (kernel release)', '-m (machine hardware)'],
    examples: [
      {
        command: 'uname',
        explanation: {
          en: 'Shows the kernel name (usually "Linux")',
          uk: 'Показує назву ядра (зазвичай "Linux")',
          pl: 'Pokazuje nazwę jądra (zwykle "Linux")',
          ru: 'Показывает имя ядра (обычно "Linux")'
        }
      },
      {
        command: 'uname -a',
        explanation: {
          en: 'Shows all system information (kernel, hostname, version, etc.)',
          uk: 'Показує всю інформацію про систему (ядро, ім\'я хоста, версія тощо)',
          pl: 'Pokazuje wszystkie informacje o systemie (jądro, nazwa hosta, wersja itp.)',
          ru: 'Показывает всю информацию о системе (ядро, имя хоста, версия и т.д.)'
        }
      },
      {
        command: 'uname -r',
        explanation: {
          en: 'Shows the kernel release version',
          uk: 'Показує версію випуску ядра',
          pl: 'Pokazuje wersję wydania jądra',
          ru: 'Показывает версию релиза ядра'
        }
      },
      {
        command: 'uname -m',
        explanation: {
          en: 'Shows the machine hardware name (architecture)',
          uk: 'Показує назву апаратного забезпечення машини (архітектуру)',
          pl: 'Pokazuje nazwę sprzętu maszyny (architekturę)',
          ru: 'Показывает имя аппаратного обеспечения машины (архитектуру)'
        }
      },
      {
        command: 'uname -n',
        explanation: {
          en: 'Shows the network hostname of the system',
          uk: 'Показує мережеве ім\'я хоста системи',
          pl: 'Pokazuje nazwę hosta sieciowego systemu',
          ru: 'Показывает сетевой hostname системы'
        }
      },
      {
        command: 'uname -s',
        explanation: {
          en: 'Shows the kernel name (same as uname without options)',
          uk: 'Показує назву ядра (те саме, що uname без опцій)',
          pl: 'Pokazuje nazwę jądra (to samo co uname bez opcji)',
          ru: 'Показывает имя ядра (то же самое, что uname без опций)'
        }
      }
    ],
    relatedCommands: ['whoami', 'hostname', 'uptime'],
    translations: {
      en: {
        title: 'Unix Name',
        shortDescription: 'Shows system information',
        explanation: 'The uname command displays information about your Unix-like operating system. Use -a for all available information including kernel version, hostname, and architecture. It\'s like asking your computer "what are you?"',
        commonMistakes: [
          'Using uname without -a for complete information',
          'Confusing uname with whoami (uname shows system info, whoami shows user)',
          'Thinking uname shows Linux version (it shows kernel info)'
        ],
        thinkingTip: 'uname is "tell me about yourself" - system identification'
      },
      uk: {
        title: 'Назва Unix',
        shortDescription: 'Показує інформацію про систему',
        explanation: 'Команда uname відображає інформацію про вашу Unix-подібну операційну систему. Використовуйте -a для всієї доступної інформації, включаючи версію ядра, ім\'я хоста та архітектуру. Це як запитати ваш комп\'ютер "хто ти?"',
        commonMistakes: [
          'Використання uname без -a для повної інформації',
          'Плутати uname з whoami (uname показує інформацію про систему, whoami - про користувача)',
          'Думати, що uname показує версію Linux (вона показує інформацію про ядро)'
        ],
        thinkingTip: 'uname - це "розкажи мені про себе" - ідентифікація системи'
      },
      pl: {
        title: 'Nazwa Unix',
        shortDescription: 'Pokazuje informacje o systemie',
        explanation: 'Polecenie uname wyświetla informacje o twoim systemie operacyjnym podobnym do Unix. Użyj -a dla wszystkich dostępnych informacji włączając wersję jądra, nazwę hosta i architekturę. To jak zapytać twój komputer "kim jesteś?"',
        commonMistakes: [
          'Używanie uname bez -a dla kompletnych informacji',
          'Mylić uname z whoami (uname pokazuje informacje o systemie, whoami o użytkowniku)',
          'Myśleć, że uname pokazuje wersję Linux (pokazuje informacje o jądrze)'
        ],
        thinkingTip: 'uname to "opowiedz mi o sobie" - identyfikacja systemu'
      },
      ru: {
        title: 'Название Unix',
        shortDescription: 'Показывает информацию о системе',
        explanation: 'Команда uname отображает информацию о вашей Unix-подобной операционной системе. Используйте -a для всей доступной информации, включая версию ядра, имя хоста и архитектуру. Это как спросить ваш компьютер "кто ты?"',
        commonMistakes: [
          'Использование uname без -a для полной информации',
          'Путать uname с whoami (uname показывает информацию о системе, whoami о пользователе)',
          'Думать, что uname показывает версию Linux (она показывает информацию о ядре)'
        ],
        thinkingTip: 'uname - это "расскажи мне о себе" - идентификация системы'
      }
    }
  },
  {
    id: 'uptime',
    category: 'system',
    command: 'uptime',
    syntax: 'uptime',
    flags: [],
    examples: [
      {
        command: 'uptime',
        explanation: {
          en: 'Shows how long the system has been running, current time, users, and load average',
          uk: 'Показує, як довго система працює, поточний час, користувачів та середнє навантаження',
          pl: 'Pokazuje jak długo system działa, bieżący czas, użytkowników i średnie obciążenie',
          ru: 'Показывает как долго система работает, текущее время, пользователей и среднюю нагрузку'
        }
      },
      {
        command: 'uptime -p',
        explanation: {
          en: 'Shows uptime in a pretty, human-readable format',
          uk: 'Показує час роботи в красивому, зручному для читання форматі',
          pl: 'Pokazuje czas pracy w ładnym, czytelnym dla człowieka formacie',
          ru: 'Показывает время работы в красивом, удобном для чтения формате'
        }
      },
      {
        command: 'uptime -s',
        explanation: {
          en: 'Shows when the system was booted (start time)',
          uk: 'Показує, коли система була завантажена (час запуску)',
          pl: 'Pokazuje kiedy system został uruchomiony (czas startu)',
          ru: 'Показывает когда система была загружена (время запуска)'
        }
      }
    ],
    relatedCommands: ['w', 'who', 'top'],
    translations: {
      en: {
        title: 'System Uptime',
        shortDescription: 'Shows how long the system has been running',
        explanation: 'The uptime command tells you how long your computer has been running since it was last booted. It also shows the current time, number of users, and system load averages. Think of it as checking your computer\'s "odometer".',
        commonMistakes: [
          'Confusing uptime with current time (it shows how long since boot)',
          'Not understanding load averages',
          'Thinking uptime shows when you logged in'
        ],
        thinkingTip: 'uptime is "how long have you been awake?" - system endurance meter'
      },
      uk: {
        title: 'Час Роботи Системи',
        shortDescription: 'Показує, як довго система працює',
        explanation: 'Команда uptime розповідає вам, як довго ваш комп\'ютер працює з моменту останнього завантаження. Вона також показує поточний час, кількість користувачів та середні навантаження системи. Думайте про це як про перевірку "одометра" вашого комп\'ютера.',
        commonMistakes: [
          'Плутати uptime з поточним часом (вона показує, як довго з моменту завантаження)',
          'Не розуміти середні навантаження',
          'Думати, що uptime показує, коли ви увійшли'
        ],
        thinkingTip: 'uptime - це "як довго ти не спав?" - лічильник витривалості системи'
      },
      pl: {
        title: 'Czas Działania Systemu',
        shortDescription: 'Pokazuje jak długo system działa',
        explanation: 'Polecenie uptime mówi ci, jak długo twój komputer działa od ostatniego uruchomienia. Pokazuje również bieżący czas, liczbę użytkowników i średnie obciążenia systemu. Pomyśl o tym jak o sprawdzeniu "licznika kilometrów" twojego komputera.',
        commonMistakes: [
          'Mylić uptime z bieżącym czasem (pokazuje jak długo od uruchomienia)',
          'Nie rozumieć średnich obciążeń',
          'Myśleć, że uptime pokazuje kiedy się zalogowałeś'
        ],
        thinkingTip: 'uptime to "jak długo nie spałeś?" - miernik wytrzymałości systemu'
      },
      ru: {
        title: 'Время Работы Системы',
        shortDescription: 'Показывает, как долго система работает',
        explanation: 'Команда uptime сообщает вам, как долго ваш компьютер работает с момента последнего запуска. Она также показывает текущее время, количество пользователей и средние нагрузки системы. Думайте об этом как о проверке "одометра" вашего компьютера.',
        commonMistakes: [
          'Путать uptime с текущим временем (она показывает, как долго с момента загрузки)',
          'Не понимать средние нагрузки',
          'Думать, что uptime показывает, когда вы вошли'
        ],
        thinkingTip: 'uptime - это "как долго ты не спал?" - счетчик выносливости системы'
      }
    }
  },
  {
    id: 'ip',
    category: 'networking',
    command: 'ip',
    syntax: 'ip [options] object [command]',
    flags: ['addr (show IP addresses)', 'route (show routing table)', 'link (show network interfaces)'],
    examples: [
      {
        command: 'ip addr show',
        explanation: {
          en: 'Shows all network interfaces and their IP addresses',
          uk: 'Показує всі мережеві інтерфейси та їх IP-адреси',
          pl: 'Pokazuje wszystkie interfejsy sieciowe i ich adresy IP',
          ru: 'Показывает все сетевые интерфейсы и их IP-адреса'
        }
      },
      {
        command: 'ip route',
        explanation: {
          en: 'Shows the routing table (how network traffic is routed)',
          uk: 'Показує таблицю маршрутизації (як маршрутизується мережевий трафік)',
          pl: 'Pokazuje tablicę routingu (jak jest routowany ruch sieciowy)',
          ru: 'Показывает таблицу маршрутизации (как маршрутизируется сетевой трафик)'
        }
      },
      {
        command: 'ip link',
        explanation: {
          en: 'Shows network interface status (up/down, MAC addresses)',
          uk: 'Показує статус мережевих інтерфейсів (up/down, MAC-адреси)',
          pl: 'Pokazuje status interfejsów sieciowych (up/down, adresy MAC)',
          ru: 'Показывает статус сетевых интерфейсов (up/down, MAC-адреса)'
        }
      },
      {
        command: 'ip addr add 192.168.1.100/24 dev eth0',
        explanation: {
          en: 'Adds IP address 192.168.1.100 to interface eth0',
          uk: 'Додає IP-адресу 192.168.1.100 до інтерфейсу eth0',
          pl: 'Dodaje adres IP 192.168.1.100 do interfejsu eth0',
          ru: 'Добавляет IP-адрес 192.168.1.100 к интерфейсу eth0'
        }
      },
      {
        command: 'ip link set eth0 up',
        explanation: {
          en: 'Brings the eth0 network interface up (activates it)',
          uk: 'Піднімає мережевий інтерфейс eth0 (активує його)',
          pl: 'Włącza interfejs sieciowy eth0 (aktywuje go)',
          ru: 'Поднимает сетевой интерфейс eth0 (активирует его)'
        }
      },
      {
        command: 'ip route add default via 192.168.1.1',
        explanation: {
          en: 'Adds a default route through gateway 192.168.1.1',
          uk: 'Додає маршрут за замовчуванням через шлюз 192.168.1.1',
          pl: 'Dodaje trasę domyślną przez bramę 192.168.1.1',
          ru: 'Добавляет маршрут по умолчанию через шлюз 192.168.1.1'
        }
      }
    ],
    relatedCommands: ['ifconfig', 'ping', 'ss'],
    translations: {
      en: {
        title: 'IP Configuration',
        shortDescription: 'Shows and configures network interfaces',
        explanation: 'The ip command is the modern replacement for ifconfig. It shows information about network interfaces, IP addresses, and routing. Use "ip addr show" to see your IP addresses, "ip route" for routing table, "ip link" for interface status.',
        commonMistakes: [
          'Using old ifconfig instead of ip',
          'Not specifying the object (addr, route, link)',
          'Thinking ip changes settings (it mostly shows information)'
        ],
        thinkingTip: 'ip is "network inspector" - your network configuration viewer'
      },
      uk: {
        title: 'Конфігурація IP',
        shortDescription: 'Показує та налаштовує мережеві інтерфейси',
        explanation: 'Команда ip - це сучасна заміна ifconfig. Вона показує інформацію про мережеві інтерфейси, IP-адреси та маршрутизацію. Використовуйте "ip addr show" для перегляду ваших IP-адрес, "ip route" для таблиці маршрутизації, "ip link" для статусу інтерфейсів.',
        commonMistakes: [
          'Використання старого ifconfig замість ip',
          'Не вказувати об\'єкт (addr, route, link)',
          'Думати, що ip змінює налаштування (вона переважно показує інформацію)'
        ],
        thinkingTip: 'ip - це "мережевий інспектор" - ваш переглядач мережевої конфігурації'
      },
      pl: {
        title: 'Konfiguracja IP',
        shortDescription: 'Pokazuje i konfiguruje interfejsy sieciowe',
        explanation: 'Polecenie ip to nowoczesna zamiana dla ifconfig. Pokazuje informacje o interfejsach sieciowych, adresach IP i routingu. Użyj "ip addr show" aby zobaczyć swoje adresy IP, "ip route" dla tablicy routingu, "ip link" dla statusu interfejsów.',
        commonMistakes: [
          'Używanie starego ifconfig zamiast ip',
          'Nie określanie obiektu (addr, route, link)',
          'Myślenie, że ip zmienia ustawienia (głównie pokazuje informacje)'
        ],
        thinkingTip: 'ip to "inspektor sieci" - twój przeglądarka konfiguracji sieci'
      },
      ru: {
        title: 'Конфигурация IP',
        shortDescription: 'Показывает и настраивает сетевые интерфейсы',
        explanation: 'Команда ip - это современная замена ifconfig. Она показывает информацию о сетевых интерфейсах, IP-адресах и маршрутизации. Используйте "ip addr show" для просмотра ваших IP-адресов, "ip route" для таблицы маршрутизации, "ip link" для статуса интерфейсов.',
        commonMistakes: [
          'Использование старого ifconfig вместо ip',
          'Не указывать объект (addr, route, link)',
          'Думать, что ip изменяет настройки (она в основном показывает информацию)'
        ],
        thinkingTip: 'ip - это "сетевой инспектор" - ваш просмотрщик сетевой конфигурации'
      }
    }
  },
  {
    id: 'ss',
    category: 'networking',
    command: 'ss',
    syntax: 'ss [options]',
    flags: ['-t (TCP sockets)', '-u (UDP sockets)', '-l (listening sockets)', '-n (numeric addresses)'],
    examples: [
      {
        command: 'ss',
        explanation: {
          en: 'Shows all network sockets (connections) on the system',
          uk: 'Показує всі мережеві сокети (з\'єднання) в системі',
          pl: 'Pokazuje wszystkie gniazda sieciowe (połączenia) w systemie',
          ru: 'Показывает все сетевые сокеты (соединения) в системе'
        }
      },
      {
        command: 'ss -tln',
        explanation: {
          en: 'Shows listening TCP sockets with numeric addresses and ports',
          uk: 'Показує TCP сокети, що прослуховують, з числовими адресами та портами',
          pl: 'Pokazuje nasłuchujące gniazda TCP z adresami i portami numerycznymi',
          ru: 'Показывает слушающие TCP сокеты с числовыми адресами и портами'
        }
      },
      {
        command: 'ss -tulpn',
        explanation: {
          en: 'Shows all listening sockets (TCP and UDP) with process names',
          uk: 'Показує всі сокети, що прослуховують (TCP та UDP), з назвами процесів',
          pl: 'Pokazuje wszystkie nasłuchujące gniazda (TCP i UDP) z nazwami procesów',
          ru: 'Показывает все слушающие сокеты (TCP и UDP) с именами процессов'
        }
      },
      {
        command: 'ss -s',
        explanation: {
          en: 'Shows socket usage summary statistics',
          uk: 'Показує підсумкову статистику використання сокетів',
          pl: 'Pokazuje podsumowujące statystyki wykorzystania gniazd',
          ru: 'Показывает итоговую статистику использования сокетов'
        }
      },
      {
        command: 'ss -p | grep ssh',
        explanation: {
          en: 'Shows socket connections related to SSH processes',
          uk: 'Показує з\'єднання сокетів, пов\'язані з процесами SSH',
          pl: 'Pokazuje połączenia gniazd związane z procesami SSH',
          ru: 'Показывает соединения сокетов, связанные с процессами SSH'
        }
      },
      {
        command: 'ss -4 -t state established',
        explanation: {
          en: 'Shows established IPv4 TCP connections',
          uk: 'Показує встановлені IPv4 TCP з\'єднання',
          pl: 'Pokazuje ustanowione połączenia IPv4 TCP',
          ru: 'Показывает установленные IPv4 TCP соединения'
        }
      }
    ],
    relatedCommands: ['netstat', 'ip', 'ping'],
    translations: {
      en: {
        title: 'Socket Statistics',
        shortDescription: 'Shows network socket information',
        explanation: 'The ss command displays information about network sockets (connections). It\'s the modern replacement for netstat. Use -t for TCP, -u for UDP, -l for listening sockets. It shows which programs are using which network ports.',
        commonMistakes: [
          'Using old netstat instead of ss',
          'Not using -n for numeric addresses (shows hostnames otherwise)',
          'Thinking ss shows network interfaces (it shows connections)'
        ],
        thinkingTip: 'ss is "who\'s talking on the network?" - socket connection inspector'
      },
      uk: {
        title: 'Статистика Сокетів',
        shortDescription: 'Показує інформацію про мережеві сокети',
        explanation: 'Команда ss відображає інформацію про мережеві сокети (з\'єднання). Це сучасна заміна netstat. Використовуйте -t для TCP, -u для UDP, -l для сокетів, що слухають. Вона показує, які програми використовують які мережеві порти.',
        commonMistakes: [
          'Використання старого netstat замість ss',
          'Не використовувати -n для числових адрес (інакше показує імена хостів)',
          'Думати, що ss показує мережеві інтерфейси (вона показує з\'єднання)'
        ],
        thinkingTip: 'ss - це "хто розмовляє в мережі?" - інспектор з\'єднань сокетів'
      },
      pl: {
        title: 'Statystyki Gniazd',
        shortDescription: 'Pokazuje informacje o gniazdach sieciowych',
        explanation: 'Polecenie ss wyświetla informacje o gniazdach sieciowych (połączeniach). Jest to nowoczesna zamiana dla netstat. Użyj -t dla TCP, -u dla UDP, -l dla gniazd nasłuchujących. Pokazuje które programy używają których portów sieciowych.',
        commonMistakes: [
          'Używanie starego netstat zamiast ss',
          'Nie używanie -n dla adresów numerycznych (w przeciwnym razie pokazuje nazwy hostów)',
          'Myślenie, że ss pokazuje interfejsy sieciowe (pokazuje połączenia)'
        ],
        thinkingTip: 'ss to "kto rozmawia w sieci?" - inspektor połączeń gniazd'
      },
      ru: {
        title: 'Статистика Сокетов',
        shortDescription: 'Показывает информацию о сетевых сокетах',
        explanation: 'Команда ss отображает информацию о сетевых сокетах (соединениях). Это современная замена netstat. Используйте -t для TCP, -u для UDP, -l для прослушивающих сокетов. Она показывает, какие программы используют какие сетевые порты.',
        commonMistakes: [
          'Использование старого netstat вместо ss',
          'Не использование -n для числовых адресов (иначе показывает имена хостов)',
          'Думать, что ss показывает сетевые интерфейсы (она показывает соединения)'
        ],
        thinkingTip: 'ss - это "кто разговаривает в сети?" - инспектор соединений сокетов'
      }
    }
  },
  {
    id: 'journalctl',
    category: 'logs',
    command: 'journalctl',
    syntax: 'journalctl [options]',
    flags: ['-u (unit)', '-f (follow)', '-n (number of lines)'],
    examples: [
      {
        command: 'journalctl',
        explanation: {
          en: 'Shows all systemd journal logs from oldest to newest',
          uk: 'Показує всі журнали systemd від найстарішого до найновішого',
          pl: 'Pokazuje wszystkie dzienniki systemd od najstarszego do najnowszego',
          ru: 'Показывает все журналы systemd от самого старого к самому новому'
        }
      },
      {
        command: 'journalctl -u ssh',
        explanation: {
          en: 'Shows logs only for the SSH service',
          uk: 'Показує журнали лише для служби SSH',
          pl: 'Pokazuje dzienniki tylko dla usługi SSH',
          ru: 'Показывает журналы только для службы SSH'
        }
      },
      {
        command: 'journalctl -f',
        explanation: {
          en: 'Follows the journal logs in real-time (like tail -f)',
          uk: 'Слідкує за журналами в режимі реального часу (як tail -f)',
          pl: 'Śledzi dzienniki w czasie rzeczywistym (jak tail -f)',
          ru: 'Следит за журналами в реальном времени (как tail -f)'
        }
      },
      {
        command: 'journalctl -n 50',
        explanation: {
          en: 'Shows the last 50 journal entries',
          uk: 'Показує останні 50 записів журналу',
          pl: 'Pokazuje ostatnie 50 wpisów dziennika',
          ru: 'Показывает последние 50 записей журнала'
        }
      },
      {
        command: 'journalctl --since "1 hour ago"',
        explanation: {
          en: 'Shows journal entries from the last hour',
          uk: 'Показує записи журналу за останню годину',
          pl: 'Pokazuje wpisy dziennika z ostatniej godziny',
          ru: 'Показывает записи журнала за последний час'
        }
      },
      {
        command: 'journalctl -p err',
        explanation: {
          en: 'Shows only error-level log messages and higher',
          uk: 'Показує лише повідомлення журналу рівня error та вище',
          pl: 'Pokazuje tylko komunikaty dziennika poziomu error i wyższego',
          ru: 'Показывает только сообщения журнала уровня error и выше'
        }
      }
    ],
    relatedCommands: ['systemctl', 'dmesg', 'tail'],
    translations: {
      en: {
        title: 'Journal Control',
        shortDescription: 'Views system logs managed by systemd',
        explanation: 'The journalctl command displays logs from systemd services. It shows system messages, service outputs, and error information. Use -u to filter by service, -f to follow new messages, -n to limit lines. This is your main tool for troubleshooting system issues.',
        commonMistakes: [
          'Using old syslog files instead of journalctl',
          'Not using -u to filter by service',
          'Running journalctl without sudo (may need privileges)'
        ],
        thinkingTip: 'journalctl is "what happened?" - your system event logger'
      },
      uk: {
        title: 'Контроль Журналу',
        shortDescription: 'Переглядає системні логи, керовані systemd',
        explanation: 'Команда journalctl відображає логи від служб systemd. Вона показує системні повідомлення, вивід служб та інформацію про помилки. Використовуйте -u для фільтрації за службою, -f для слідкування за новими повідомленнями, -n для обмеження рядків. Це ваш основний інструмент для усунення проблем системи.',
        commonMistakes: [
          'Використання старих файлів syslog замість journalctl',
          'Не використовувати -u для фільтрації за службою',
          'Запуск journalctl без sudo (може потребувати привілеїв)'
        ],
        thinkingTip: 'journalctl - це "що сталося?" - ваш реєстратор системних подій'
      },
      pl: {
        title: 'Kontrola Dziennika',
        shortDescription: 'Przegląda logi systemowe zarządzane przez systemd',
        explanation: 'Polecenie journalctl wyświetla logi z usług systemd. Pokazuje komunikaty systemowe, wyjścia usług i informacje o błędach. Użyj -u aby filtrować według usługi, -f aby śledzić nowe wiadomości, -n aby ograniczyć linie. Jest to twoje główne narzędzie do rozwiązywania problemów systemowych.',
        commonMistakes: [
          'Używanie starych plików syslog zamiast journalctl',
          'Nie używanie -u do filtrowania według usługi',
          'Uruchamianie journalctl bez sudo (może wymagać uprawnień)'
        ],
        thinkingTip: 'journalctl to "co się stało?" - twój rejestrator wydarzeń systemowych'
      },
      ru: {
        title: 'Контроль Журнала',
        shortDescription: 'Просматривает системные логи, управляемые systemd',
        explanation: 'Команда journalctl отображает логи от служб systemd. Она показывает системные сообщения, вывод служб и информацию об ошибках. Используйте -u для фильтрации по службе, -f для отслеживания новых сообщений, -n для ограничения строк. Это ваш основной инструмент для устранения проблем системы.',
        commonMistakes: [
          'Использование старых файлов syslog вместо journalctl',
          'Не использование -u для фильтрации по службе',
          'Запуск journalctl без sudo (может требовать привилегий)'
        ],
        thinkingTip: 'journalctl - это "что произошло?" - ваш регистратор системных событий'
      }
    }
  },
  {
    id: 'systemctl',
    category: 'logs',
    command: 'systemctl',
    syntax: 'systemctl [command] [unit]',
    flags: ['status', 'start', 'stop', 'restart', 'enable', 'disable'],
    examples: [
      {
        command: 'systemctl status ssh',
        explanation: {
          en: 'Shows the current status of the SSH service',
          uk: 'Показує поточний статус служби SSH',
          pl: 'Pokazuje bieżący status usługi SSH',
          ru: 'Показывает текущий статус службы SSH'
        }
      },
      {
        command: 'systemctl restart apache2',
        explanation: {
          en: 'Restarts the Apache web server service',
          uk: 'Перезапускає службу веб-сервера Apache',
          pl: 'Restartuje usługę serwera WWW Apache',
          ru: 'Перезапускает службу веб-сервера Apache'
        }
      },
      {
        command: 'systemctl enable nginx',
        explanation: {
          en: 'Enables the Nginx service to start automatically on boot',
          uk: 'Вмикає службу Nginx для автоматичного запуску при завантаженні',
          pl: 'Włącza usługę Nginx aby uruchamiała się automatycznie przy starcie systemu',
          ru: 'Включает службу Nginx для автоматического запуска при загрузке'
        }
      },
      {
        command: 'systemctl stop mysql',
        explanation: {
          en: 'Stops the MySQL database service',
          uk: 'Зупиняє службу бази даних MySQL',
          pl: 'Zatrzymuje usługę bazy danych MySQL',
          ru: 'Останавливает службу базы данных MySQL'
        }
      },
      {
        command: 'systemctl start docker',
        explanation: {
          en: 'Starts the Docker service',
          uk: 'Запускає службу Docker',
          pl: 'Uruchamia usługę Docker',
          ru: 'Запускает службу Docker'
        }
      },
      {
        command: 'systemctl list-units --type=service',
        explanation: {
          en: 'Lists all active service units managed by systemd',
          uk: 'Перераховує всі активні одиниці служб, керовані systemd',
          pl: 'Wyświetla wszystkie aktywne jednostki usług zarządzane przez systemd',
          ru: 'Перечисляет все активные единицы служб, управляемые systemd'
        }
      }
    ],
    relatedCommands: ['service', 'journalctl', 'ps'],
    translations: {
      en: {
        title: 'System Control',
        shortDescription: 'Controls systemd services and units',
        explanation: 'The systemctl command manages systemd services. You can start, stop, restart services, check their status, and enable/disable them to start automatically. It\'s the modern way to manage system services on Linux.',
        commonMistakes: [
          'Using old service command instead of systemctl',
          'Not knowing the difference between start/stop and enable/disable',
          'Trying to manage services without sudo'
        ],
        thinkingTip: 'systemctl is "service manager" - controls what runs on your system'
      },
      uk: {
        title: 'Контроль Системи',
        shortDescription: 'Керує службами та юнітами systemd',
        explanation: 'Команда systemctl керує службами systemd. Ви можете запускати, зупиняти, перезапускати служби, перевіряти їх статус та вмикати/вимикати їх автоматичний запуск. Це сучасний спосіб керування системними службами у Linux.',
        commonMistakes: [
          'Використання старої команди service замість systemctl',
          'Не знати різниці між start/stop та enable/disable',
          'Спроба керувати службами без sudo'
        ],
        thinkingTip: 'systemctl - це "менеджер служб" - контролює, що працює у вашій системі'
      },
      pl: {
        title: 'Kontrola Systemu',
        shortDescription: 'Kontroluje usługi i jednostki systemd',
        explanation: 'Polecenie systemctl zarządza usługami systemd. Możesz uruchamiać, zatrzymywać, restartować usługi, sprawdzać ich status i włączać/wyłączać automatyczne uruchamianie. Jest to nowoczesny sposób zarządzania usługami systemowymi w Linux.',
        commonMistakes: [
          'Używanie starej komendy service zamiast systemctl',
          'Nie wiedzieć różnicy między start/stop a enable/disable',
          'Próbować zarządzać usługami bez sudo'
        ],
        thinkingTip: 'systemctl to "menedżer usług" - kontroluje co działa w twoim systemie'
      },
      ru: {
        title: 'Контроль Системы',
        shortDescription: 'Управляет службами и юнитами systemd',
        explanation: 'Команда systemctl управляет службами systemd. Вы можете запускать, останавливать, перезапускать службы, проверять их статус и включать/отключать автоматический запуск. Это современный способ управления системными службами в Linux.',
        commonMistakes: [
          'Использование старой команды service вместо systemctl',
          'Не знать разницы между start/stop и enable/disable',
          'Пытаться управлять службами без sudo'
        ],
        thinkingTip: 'systemctl - это "менеджер служб" - контролирует, что работает в вашей системе'
      }
    }
  },
  {
    id: 'id',
    category: 'permissions',
    command: 'id',
    syntax: 'id [username]',
    flags: ['-u (user id)', '-g (group id)', '-G (all groups)'],
    examples: [
      {
        command: 'id',
        explanation: {
          en: 'Shows your user ID, group ID, and all groups you belong to',
          uk: 'Показує ваш ID користувача, ID групи та всі групи, до яких ви належите',
          pl: 'Pokazuje twój ID użytkownika, ID grupy i wszystkie grupy do których należysz',
          ru: 'Показывает ваш ID пользователя, ID группы и все группы, к которым вы принадлежите'
        }
      },
      {
        command: 'id -u',
        explanation: {
          en: 'Shows only your numeric user ID',
          uk: 'Показує лише ваш числовий ID користувача',
          pl: 'Pokazuje tylko twój liczbowy ID użytkownika',
          ru: 'Показывает только ваш числовой ID пользователя'
        }
      },
      {
        command: 'id -g',
        explanation: {
          en: 'Shows only your primary group ID',
          uk: 'Показує лише ваш ID основної групи',
          pl: 'Pokazuje tylko twój ID głównej grupy',
          ru: 'Показывает только ваш ID основной группы'
        }
      },
      {
        command: 'id john',
        explanation: {
          en: 'Shows user ID information for the user "john"',
          uk: 'Показує інформацію про ID користувача для користувача "john"',
          pl: 'Pokazuje informacje o ID użytkownika dla użytkownika "john"',
          ru: 'Показывает информацию о ID пользователя для пользователя "john"'
        }
      },
      {
        command: 'id -G',
        explanation: {
          en: 'Shows all group IDs you belong to (space-separated)',
          uk: 'Показує всі ID групи, до яких ви належите (розділені пробілами)',
          pl: 'Pokazuje wszystkie ID grup do których należysz (oddzielone spacjami)',
          ru: 'Показывает все ID групп, к которым вы принадлежите (разделены пробелами)'
        }
      }
    ],
    relatedCommands: ['groups', 'whoami', 'chmod'],
    translations: {
      en: {
        title: 'User Identity',
        shortDescription: 'Shows user and group IDs',
        explanation: 'The id command displays your user ID (UID), group ID (GID), and all groups you belong to. Each user and group has a unique numeric ID. This is useful for understanding permissions and user information.',
        commonMistakes: [
          'Confusing id with whoami (whoami shows username, id shows numeric IDs)',
          'Not realizing you can check other users with id username',
          'Thinking id shows passwords (it only shows IDs, not credentials)'
        ],
        thinkingTip: 'id shows "who am I numerically" - your numeric identity in the system'
      },
      uk: {
        title: 'Ідентичність Користувача',
        shortDescription: 'Показує ID користувача та групи',
        explanation: 'Команда id відображає ваш ID користувача (UID), ID групи (GID) та всі групи, до яких ви належите. Кожен користувач та група мають унікальний числовий ID. Це корисно для розуміння дозволів та інформації про користувача.',
        commonMistakes: [
          'Плутати id з whoami (whoami показує ім\'я користувача, id показує числові ID)',
          'Не знати, що ви можете перевірити інших користувачів з id username',
          'Думати, що id показує паролі (вона показує лише ID, не облікові дані)'
        ],
        thinkingTip: 'id показує "хто я чисельно" - ваша числова ідентичність у системі'
      },
      pl: {
        title: 'Tożsamość Użytkownika',
        shortDescription: 'Pokazuje ID użytkownika i grupy',
        explanation: 'Polecenie id wyświetla twój ID użytkownika (UID), ID grupy (GID) i wszystkie grupy do któr ych należysz. Każdy użytkownik i grupa mają unikalny liczbowy ID. Jest to przydatne do zrozumienia uprawnień i informacji o użytkowniku.',
        commonMistakes: [
          'Mylić id z whoami (whoami pokazuje nazwę użytkownika, id pokazuje liczbowe ID)',
          'Nie wiedzieć, że możesz sprawdzić innych użytkowników z id username',
          'Myślić, że id pokazuje hasła (pokazuje tylko ID, nie poświadczenia)'
        ],
        thinkingTip: 'id pokazuje "kim jestem numerycznie" - twoja liczbowa tożsamość w systemie'
      },
      ru: {
        title: 'Идентичность Пользователя',
        shortDescription: 'Показывает ID пользователя и группы',
        explanation: 'Команда id отображает ваш ID пользователя (UID), ID группы (GID) и все группы, к которым вы принадлежите. Каждый пользователь и группа имеют уникальный числовой ID. Это полезно для понимания прав доступа и информации о пользователе.',
        commonMistakes: [
          'Путать id с whoami (whoami показывает имя пользователя, id показывает числовые ID)',
          'Не знать, что вы можете проверить других пользователей с id username',
          'Думать, что id показывает пароли (она показывает только ID, не учетные данные)'
        ],
        thinkingTip: 'id показывает "кто я численно" - ваша численная идентичность в системе'
      }
    }
  },
  {
    id: 'groups',
    category: 'permissions',
    command: 'groups',
    syntax: 'groups [username]',
    flags: [],
    examples: [
      {
        command: 'groups',
        explanation: {
          en: 'Shows all groups your current user belongs to',
          uk: 'Показує всі групи, до яких належить ваш поточний користувач',
          pl: 'Pokazuje wszystkie grupy do których należy twój bieżący użytkownik',
          ru: 'Показывает все группы, к которым принадлежит ваш текущий пользователь'
        }
      },
      {
        command: 'groups john',
        explanation: {
          en: 'Shows which groups the user "john" belongs to',
          uk: 'Показує, до яких груп належить користувач "john"',
          pl: 'Pokazuje do jakich grup należy użytkownik "john"',
          ru: 'Показывает, к каким группам принадлежит пользователь "john"'
        }
      },
      {
        command: 'groups | grep docker',
        explanation: {
          en: 'Checks if your user belongs to the docker group',
          uk: 'Перевіряє, чи належить ваш користувач до групи docker',
          pl: 'Sprawdza czy twój użytkownik należy do grupy docker',
          ru: 'Проверяет, принадлежит ли ваш пользователь группе docker'
        }
      },
      {
        command: 'groups $(whoami)',
        explanation: {
          en: 'Shows groups for your current logged-in user (using whoami)',
          uk: 'Показує групи для вашого поточного авторизованого користувача (використовуючи whoami)',
          pl: 'Pokazuje grupy dla twojego bieżącego zalogowanego użytkownika (używając whoami)',
          ru: 'Показывает группы для вашего текущего вошедшего пользователя (используя whoami)'
        }
      }
    ],
    relatedCommands: ['id', 'whoami', 'usermod'],
    translations: {
      en: {
        title: 'Show Groups',
        shortDescription: 'Shows which groups a user belongs to',
        explanation: 'Groups in Linux control permissions for accessing files and resources. The groups command shows which groups you (or another user) belong to. Users in the same group can share file access.',
        commonMistakes: [
          'Thinking groups shows all system groups (it only shows groups for a specific user)',
          'Not realizing membership in groups affects file permissions',
          'Assuming admin can see all groups (some require admin privileges)'
        ],
        thinkingTip: 'groups shows "which teams do I belong to" - your group memberships'
      },
      uk: {
        title: 'Показати Групи',
        shortDescription: 'Показує, до яких груп належить користувач',
        explanation: 'Групи у Linux контролюють дозволи для доступу до файлів та ресурсів. Команда groups показує, до яких груп ви (або інший користувач) належите. Користувачі однієї групи можуть ділитися доступом до файлів.',
        commonMistakes: [
          'Думати, що groups показує всі системні групи (вона показує лише групи для конкретного користувача)',
          'Не розуміти, що членство в групах впливає на дозволи файлів',
          'Припускати, що адмін може побачити всі групи (деякі потребують прав адміністратора)'
        ],
        thinkingTip: 'groups показує "до яких команд я належу" - ваше членство в групах'
      },
      pl: {
        title: 'Pokaż Grupy',
        shortDescription: 'Pokazuje do jakich grup należy użytkownik',
        explanation: 'Grupy w Linux\'ie kontrolują uprawnienia do dostępu do plików i zasobów. Polecenie groups pokazuje do jakich grup należysz (lub inny użytkownik). Użytkownicy z tej samej grupy mogą dzielić dostęp do plików.',
        commonMistakes: [
          'Myślić że grupy pokazuje wszystkie grupy systemowe (pokazuje tylko grupy konkretnego użytkownika)',
          'Nie realizować że członkostwo w grupach wpływa na uprawnienia do plików',
          'Zakładać że admin może zobaczyć wszystkie grupy (niektóre wymagają uprawnień administratora)'
        ],
        thinkingTip: 'groups pokazuje "do jakich zespołów należę" - twoje członkostwa w grupach'
      },
      ru: {
        title: 'Показать Группы',
        shortDescription: 'Показывает, к каким группам принадлежит пользователь',
        explanation: 'Группы в Linux контролируют разрешения для доступа к файлам и ресурсам. Команда groups показывает, к каким группам вы (или другой пользователь) принадлежите. Пользователи одной группы могут совместно использовать доступ к файлам.',
        commonMistakes: [
          'Думать, что groups показывает все системные группы (она показывает только группы конкретного пользователя)',
          'Не понимать, что членство в группах влияет на разрешения файлов',
          'Предполагать, что администратор может видеть все группы (некоторые требуют прав администратора)'
        ],
        thinkingTip: 'groups показывает "к каким командам я принадлежу" - ваше членство в группах'
      }
    }
  },
  {
    id: 'cut',
    category: 'text',
    command: 'cut',
    syntax: 'cut [options] file',
    flags: ['-d (delimiter)', '-f (fields)', '-c (characters)'],
    examples: [
      {
        command: 'cut -d: -f1 /etc/passwd',
        explanation: {
          en: 'Extracts usernames from /etc/passwd file (field 1, delimiter is colon)',
          uk: 'Витягує імена користувачів з файлу /etc/passwd (поле 1, роздільник - двокрапка)',
          pl: 'Wydobywa nazwy użytkowników z pliku /etc/passwd (pole 1, ogranicznik to dwukropek)',
          ru: 'Извлекает имена пользователей из файла /etc/passwd (поле 1, разделитель - двоеточие)'
        }
      },
      {
        command: 'cut -d, -f2 data.csv',
        explanation: {
          en: 'Extracts second column from CSV file (delimiter is comma)',
          uk: 'Витягує другий стовпець з CSV файлу (роздільник - кома)',
          pl: 'Wydobywa drugą kolumnę z pliku CSV (ogranicznik to przecinek)',
          ru: 'Извлекает второй столбец из CSV файла (разделитель - запятая)'
        }
      },
      {
        command: 'cut -c1-5 file.txt',
        explanation: {
          en: 'Extracts first 5 characters from each line',
          uk: 'Витягує перші 5 символів з кожного рядка',
          pl: 'Wydobywa pierwsze 5 znaków z każdej linii',
          ru: 'Извлекает первые 5 символов из каждой строки'
        }
      },
      {
        command: 'cut -d: -f1,3,5 /etc/passwd',
        explanation: {
          en: 'Extracts fields 1, 3, and 5 from /etc/passwd (username, UID, home directory)',
          uk: 'Витягує поля 1, 3 та 5 з /etc/passwd (ім\'я користувача, UID, домашня директорія)',
          pl: 'Wydobywa pola 1, 3 i 5 z /etc/passwd (nazwa użytkownika, UID, katalog domowy)',
          ru: 'Извлекает поля 1, 3 и 5 из /etc/passwd (имя пользователя, UID, домашний каталог)'
        }
      },
      {
        command: 'echo "apple,banana,orange" | cut -d, -f2',
        explanation: {
          en: 'Extracts middle item from comma-separated list using pipe',
          uk: 'Витягує середній елемент зі списку розділеного комами використовуючи pipe',
          pl: 'Wydobywa środkowy element z listy oddzielonej przecinkami używając pipe',
          ru: 'Извлекает средний элемент из списка, разделенного запятыми, используя pipe'
        }
      }
    ],
    relatedCommands: ['awk', 'sed', 'grep'],
    translations: {
      en: {
        title: 'Cut Column',
        shortDescription: 'Extracts columns or fields from text',
        explanation: 'The cut command extracts specific columns or fields from text files. You can specify columns by position, character range, or field number with a delimiter. Perfect for processing structured data and CSV files.',
        commonMistakes: [
          'Forgetting to specify the delimiter (defaults to tab)',
          'Using -c and -d together (choose one method)',
          'Not realizing fields start at 1, not 0'
        ],
        thinkingTip: 'cut is "extract columns" - your tool for picking specific fields from structured data'
      },
      uk: {
        title: 'Вирізати Стовпець',
        shortDescription: 'Витягує стовпці або поля з тексту',
        explanation: 'Команда cut витягує конкретні стовпці або поля з текстових файлів. Ви можете вказати стовпці за позицією, діапазоном символів або номером поля з роздільником. Ідеально для обробки структурованих даних та CSV файлів.',
        commonMistakes: [
          'Забувати вказати роздільник (за замовчуванням - таб)',
          'Використовувати -c і -d разом (виберіть один метод)',
          'Не знати, що поля починаються з 1, не з 0'
        ],
        thinkingTip: 'cut - це "витягти стовпці" - ваш інструмент для вибору конкретних полів з упорядкованих даних'
      },
      pl: {
        title: 'Wytnij Kolumnę',
        shortDescription: 'Wydobywa kolumny lub pola z tekstu',
        explanation: 'Polecenie cut wydobywa określone kolumny lub pola z plików tekstowych. Możesz określić kolumny według pozycji, zakresu znaków lub numeru pola z ogranicznikiem. Idealne do przetwarzania danych strukturalnych i plików CSV.',
        commonMistakes: [
          'Zapominanie określenia ogranicznika (domyślnie tab)',
          'Używanie -c i -d razem (wyber aj jedną metodę)',
          'Nie wiedzieć że pola zaczynają się od 1, nie od 0'
        ],
        thinkingTip: 'cut to "wytnij kolumny" - twoje narzędzie do wybierania określonych pól z danych strukturalnych'
      },
      ru: {
        title: 'Вырезать Столбец',
        shortDescription: 'Извлекает столбцы или поля из текста',
        explanation: 'Команда cut извлекает определенные столбцы или поля из текстовых файлов. Вы можете указать столбцы по позиции, диапазону символов или номеру поля с разделителем. Идеально для обработки структурированных данных и CSV файлов.',
        commonMistakes: [
          'Забывать указывать разделитель (по умолчанию - табуляция)',
          'Использовать -c и -d вместе (выберите один метод)',
          'Не знать, что поля начинаются с 1, не с 0'
        ],
        thinkingTip: 'cut - это "вырезать столбцы" - ваш инструмент для выбора определенных полей из структурированных данных'
      }
    }
  },
  {
    id: 'sort',
    category: 'text',
    command: 'sort',
    syntax: 'sort [options] file',
    flags: ['-n (numeric)', '-r (reverse)', '-u (unique)'],
    examples: [
      {
        command: 'sort file.txt',
        explanation: {
          en: 'Sorts lines in file alphabetically',
          uk: 'Сортує рядки у файлі по алфавіту',
          pl: 'Sortuje linie w pliku alfabetycznie',
          ru: 'Сортирует строки в файле в алфавитном порядке'
        }
      },
      {
        command: 'sort -n numbers.txt',
        explanation: {
          en: 'Sorts lines numerically (not alphabetically)',
          uk: 'Сортує рядки чисельно (не по алфавіту)',
          pl: 'Sortuje linie numerycznie (nie alfabetycznie)',
          ru: 'Сортирует строки численно (не в алфавитном порядке)'
        }
      },
      {
        command: 'sort -r file.txt',
        explanation: {
          en: 'Sorts lines in reverse order (Z to A)',
          uk: 'Сортує рядки у зворотному порядку (З на А)',
          pl: 'Sortuje linie w odwrotnej kolejności (Z na A)',
          ru: 'Сортирует строки в обратном порядке (от Z до A)'
        }
      },
      {
        command: 'sort -u names.txt',
        explanation: {
          en: 'Sorts and removes duplicate lines',
          uk: 'Сортує та видаляє дублікати рядків',
          pl: 'Sortuje i usuwa zduplikowane linie',
          ru: 'Сортирует и удаляет дублирующиеся строки'
        }
      },
      {
        command: 'sort -t: -k3 -n /etc/passwd',
        explanation: {
          en: 'Sorts /etc/passwd by UID (field 3) numerically',
          uk: 'Сортує /etc/passwd за UID (поле 3) чисельно',
          pl: 'Sortuje /etc/passwd po UID (pole 3) numerycznie',
          ru: 'Сортирует /etc/passwd по UID (поле 3) численно'
        }
      }
    ],
    relatedCommands: ['uniq', 'cut', 'awk'],
    translations: {
      en: {
        title: 'Sort Lines',
        shortDescription: 'Sorts lines in a file',
        explanation: 'The sort command arranges lines in a file in a specified order. By default it sorts alphabetically. You can sort numerically, in reverse, and remove duplicates. Essential for organizing and processing text data.',
        commonMistakes: [
          'Using sort on numbers without -n (numbers are sorted as text: 10 comes before 2)',
          'Forgetting -u sorts but still includes some duplicates (use uniq after sort)',
          'Not specifying field delimiter when sorting structured data'
        ],
        thinkingTip: 'sort is "arrange in order" - your tool for organizing text data'
      },
      uk: {
        title: 'Сортувати Рядки',
        shortDescription: 'Сортує рядки у файлі',
        explanation: 'Команда sort впорядковує рядки у файлі в заданому порядку. За замовчуванням сортує по алфавіту. Ви можете сортувати чисельно, у зворотному порядку та видаляти дублікати. Необхідно для організації та обробки текстових даних.',
        commonMistakes: [
          'Використання sort на числах без -n (числа сортуються як текст: 10 йде до 2)',
          'Забуття -u сортує але все ще включає деякі дублікати (використовуйте uniq після sort)',
          'Не вказання роздільника полів при сортуванні структурованих даних'
        ],
        thinkingTip: 'sort - це "впорядкувати" - ваш інструмент для організації текстових даних'
      },
      pl: {
        title: 'Sortuj Linie',
        shortDescription: 'Sortuje linie w pliku',
        explanation: 'Polecenie sort porządkuje linie w pliku w określonej kolejności. Domyślnie sortuje alfabetycznie. Możesz sortować numerycznie, w odwrotnej kolejności i usuwać duplikaty. Niezbędne do organizowania i przetwarzania danych tekstowych.',
        commonMistakes: [
          'Używanie sort na liczbach bez -n (liczby są sortowane jako tekst: 10 poprzedza 2)',
          'Zapomnienie -u sortuje ale wciąż zawiera niektóre duplikaty (użyj uniq po sort)',
          'Nie określenie ogranicznika pola przy sortowaniu danych strukturalnych'
        ],
        thinkingTip: 'sort to "uporządkuj w kolejności" - twoje narzędzie do organizowania danych tekstowych'
      },
      ru: {
        title: 'Сортировать Строки',
        shortDescription: 'Сортирует строки в файле',
        explanation: 'Команда sort упорядочивает строки в файле в указанном порядке. По умолчанию сортирует в алфавитном порядке. Вы можете сортировать численно, в обратном порядке и удалять дубликаты. Необходимо для организации и обработки текстовых данных.',
        commonMistakes: [
          'Использование sort на числах без -n (числа сортируются как текст: 10 идет перед 2)',
          'Забывание -u сортирует но все еще включает некоторые дубликаты (используйте uniq после sort)',
          'Не указание разделителя поля при сортировке структурированных данных'
        ],
        thinkingTip: 'sort - это "упорядочить" - ваш инструмент для организации текстовых данных'
      }
    }
  },
  {
    id: 'uniq',
    category: 'text',
    command: 'uniq',
    syntax: 'uniq [options] file',
    flags: ['-c (count)', '-d (duplicates only)', '-u (unique only)'],
    examples: [
      {
        command: 'uniq file.txt',
        explanation: {
          en: 'Removes consecutive duplicate lines',
          uk: 'Видаляє послідовні дублікати рядків',
          pl: 'Usuwa kolejne zduplikowane linie',
          ru: 'Удаляет последовательные дублирующиеся строки'
        }
      },
      {
        command: 'sort file.txt | uniq',
        explanation: {
          en: 'Sorts and removes all duplicates (most common use)',
          uk: 'Сортує та видаляє всі дублікати (найпоширеніша користування)',
          pl: 'Sortuje i usuwa wszystkie duplikaty (najczęstsze użycie)',
          ru: 'Сортирует и удаляет все дубликаты (наиболее распространенное использование)'
        }
      },
      {
        command: 'uniq -c file.txt',
        explanation: {
          en: 'Shows count of consecutive duplicate lines',
          uk: 'Показує кількість послідовних дублікатів рядків',
          pl: 'Pokazuje liczbę kolejnych zduplikowanych linii',
          ru: 'Показывает количество последовательных дублирующихся строк'
        }
      },
      {
        command: 'uniq -d file.txt',
        explanation: {
          en: 'Shows only lines that are duplicated',
          uk: 'Показує лише рядки, які дублюються',
          pl: 'Pokazuje tylko linie które są zduplikowane',
          ru: 'Показывает только строки, которые являются дубликатами'
        }
      },
      {
        command: 'uniq -u file.txt',
        explanation: {
          en: 'Shows only lines that appear exactly once (unique lines)',
          uk: 'Показує лише рядки, які з\'являються рівно один раз (унікальні рядки)',
          pl: 'Pokazuje tylko linie które pojawiają się dokładnie raz (unikalne linie)',
          ru: 'Показывает только строки, которые появляются ровно один раз (уникальные строки)'
        }
      }
    ],
    relatedCommands: ['sort', 'cut', 'grep'],
    translations: {
      en: {
        title: 'Remove Duplicates',
        shortDescription: 'Removes or reports duplicate lines',
        explanation: 'The uniq command removes or reports duplicate lines in a file. Important: it only removes CONSECUTIVE duplicates. Usually used with sort first. You can count duplicates, show only duplicates, or show only unique lines.',
        commonMistakes: [
          'Forgetting to sort first (uniq only removes consecutive duplicates)',
          'Using uniq instead of uniq -u to find unique lines',
          'Not realizing -c counts consecutive duplicates, not all occurrences'
        ],
        thinkingTip: 'uniq is "remove duplicates" - use with sort for best results'
      },
      uk: {
        title: 'Видалити Дублікати',
        shortDescription: 'Видаляє або повідомляє про дублікати рядків',
        explanation: 'Команда uniq видаляє або повідомляє про дублікати рядків у файлі. Важливо: вона видаляє лише ПОСЛІДОВНІ дублікати. Зазвичай спочатку використовується sort. Ви можете підрахувати дублікати, показати лише дублікати або показати лише унікальні рядки.',
        commonMistakes: [
          'Забувати сортувати спочатку (uniq видаляє лише послідовні дублікати)',
          'Використання uniq замість uniq -u для пошуку унікальних рядків',
          'Не знати, що -c рахує послідовні дублікати, не всі входження'
        ],
        thinkingTip: 'uniq - це "видалити дублікати" - найкраще використовувати з sort'
      },
      pl: {
        title: 'Usuń Duplikaty',
        shortDescription: 'Usuwa lub raportuje zduplikowane linie',
        explanation: 'Polecenie uniq usuwa lub raportuje zduplikowane linie w pliku. Ważne: usuwa tylko KOLEJNE duplikaty. Zwykle używane z sort pierwszy. Możesz policzyć duplikaty, pokazać tylko duplikaty lub pokazać tylko unikalne linie.',
        commonMistakes: [
          'Zapominanie sortowania najpierw (uniq usuwa tylko kolejne duplikaty)',
          'Używanie uniq zamiast uniq -u do znalezienia unikalnych linii',
          'Nie wiedzieć że -c liczy kolejne duplikaty, nie wszystkie wystąpienia'
        ],
        thinkingTip: 'uniq to "usuń duplikaty" - najlepiej używać z sort'
      },
      ru: {
        title: 'Удалить Дубликаты',
        shortDescription: 'Удаляет или сообщает о дублирующихся строках',
        explanation: 'Команда uniq удаляет или сообщает о дублирующихся строках в файле. Важно: она удаляет только ПОСЛЕДОВАТЕЛЬНЫЕ дубликаты. Обычно сначала используется sort. Вы можете подсчитать дубликаты, показать только дубликаты или показать только уникальные строки.',
        commonMistakes: [
          'Забывание сортировать первым (uniq удаляет только последовательные дубликаты)',
          'Использование uniq вместо uniq -u для поиска уникальных строк',
          'Не знать что -c считает последовательные дубликаты, не все вхождения'
        ],
        thinkingTip: 'uniq - это "удалить дубликаты" - лучше всего использовать с sort'
      }
    }
  },
  {
    id: 'tr',
    category: 'text',
    command: 'tr',
    syntax: 'tr [options] set1 [set2]',
    flags: ['-d (delete)', '-s (squeeze)', '-c (complement)'],
    examples: [
      {
        command: 'tr a-z A-Z < file.txt',
        explanation: {
          en: 'Converts lowercase to uppercase',
          uk: 'Перетворює малі літери на великі',
          pl: 'Konwertuje małe litery na duże',
          ru: 'Преобразует строчные буквы в прописные'
        }
      },
      {
        command: 'echo "hello world" | tr " " "_"',
        explanation: {
          en: 'Replaces spaces with underscores',
          uk: 'Замінює пробіли на підкреслення',
          pl: 'Zamienia spacje na podkreślenia',
          ru: 'Заменяет пробелы на подчеркивания'
        }
      },
      {
        command: 'tr -d 123 < file.txt',
        explanation: {
          en: 'Deletes all digits 1, 2, and 3',
          uk: 'Видаляє всі цифри 1, 2 та 3',
          pl: 'Usuwa wszystkie cyfry 1, 2 i 3',
          ru: 'Удаляет все цифры 1, 2 и 3'
        }
      },
      {
        command: 'echo "aabbcc" | tr -s ab',
        explanation: {
          en: 'Squeezes consecutive occurrences of a or b into one',
          uk: 'Стискає послідовні входження a або b в одне',
          pl: 'Ścieśnia kolejne wystąpienia a lub b w jedno',
          ru: 'Сжимает последовательные вхождения a или b в одно'
        }
      },
      {
        command: 'echo "test123" | tr -cd 0-9',
        explanation: {
          en: 'Keeps only digits (removes everything except numbers)',
          uk: 'Зберігає лише цифри (видаляє все крім чисел)',
          pl: 'Zachowuje tylko cyfry (usuwa wszystko oprócz liczb)',
          ru: 'Сохраняет только цифры (удаляет все кроме чисел)'
        }
      }
    ],
    relatedCommands: ['sed', 'awk', 'cut'],
    translations: {
      en: {
        title: 'Translate Characters',
        shortDescription: 'Translates or deletes characters',
        explanation: 'The tr command translates, squeezes, or deletes characters. It\'s useful for case conversion, character replacement, and removing specific characters. Commonly used in pipelines to transform text.',
        commonMistakes: [
          'Forgetting to redirect input with < (use with input redirection or pipe)',
          'Thinking tr works on files directly (it reads from stdin)',
          'Confusing character sets (a-z is not the same as ab c)'
        ],
        thinkingTip: 'tr is "translate characters" - your tool for character transformations'
      },
      uk: {
        title: 'Перекласти Символи',
        shortDescription: 'Перекладає або видаляє символи',
        explanation: 'Команда tr перекладає, стискає або видаляє символи. Корисна для перетворення регістру, заміни символів та видалення конкретних символів. Часто використовується в конвеєрах для перетворення тексту.',
        commonMistakes: [
          'Забувати перенаправляти вхідні дані з < (використовуйте з перенаправленням вхідних даних або pipe)',
          'Думати, що tr працює на файлах прямо (вона читає з stdin)',
          'Плутати набори символів (a-z не те саме, що abc)'
        ],
        thinkingTip: 'tr - це "перекласти символи" - ваш інструмент для перетворення символів'
      },
      pl: {
        title: 'Przetłumacz Znaki',
        shortDescription: 'Tłumaczy lub usuwa znaki',
        explanation: 'Polecenie tr tłumaczy, ścieśnia lub usuwa znaki. Przydatne do konwersji wielkości liter, zamiany znaków i usuwania określonych znaków. Powszechnie używane w potokach do transformacji tekstu.',
        commonMistakes: [
          'Zapominanie o przekierowaniu wejścia z < (użyj z przekierowaniem wejścia lub pipe)',
          'Myślenie że tr pracuje na plikach bezpośrednio (czyta z stdin)',
          'Mylić zestawy znaków (a-z to nie to samo co abc)'
        ],
        thinkingTip: 'tr to "przetłumacz znaki" - twoje narzędzie do transformacji znaków'
      },
      ru: {
        title: 'Преобразовать Символы',
        shortDescription: 'Преобразует или удаляет символы',
        explanation: 'Команда tr преобразует, сжимает или удаляет символы. Полезна для преобразования регистра, замены символов и удаления определенных символов. Часто используется в конвейерах для преобразования текста.',
        commonMistakes: [
          'Забывание перенаправить вход с < (используйте с перенаправлением ввода или pipe)',
          'Думать что tr работает на файлах напрямую (она читает из stdin)',
          'Путать наборы символов (a-z не то же самое что abc)'
        ],
        thinkingTip: 'tr - это "преобразовать символы" - ваш инструмент для трансформации символов'
      }
    }
  },
  {
    id: 'chown',
    category: 'permissions',
    command: 'chown',
    syntax: 'chown [options] user[:group] file',
    flags: ['-R (recursive)', '-v (verbose)'],
    examples: [
      {
        command: 'chown john file.txt',
        explanation: {
          en: 'Changes ownership of file.txt to user john',
          uk: 'Змінює власника file.txt на користувача john',
          pl: 'Zmienia właściciela file.txt na użytkownika john',
          ru: 'Изменяет владельца file.txt на пользователя john'
        }
      },
      {
        command: 'chown john:developers file.txt',
        explanation: {
          en: 'Changes owner to john and group to developers',
          uk: 'Змінює власника на john та групу на developers',
          pl: 'Zmienia właściciela na john i grupę na developers',
          ru: 'Изменяет владельца на john и группу на developers'
        }
      },
      {
        command: 'chown -R john project/',
        explanation: {
          en: 'Recursively changes ownership of project folder and all contents to john',
          uk: 'Рекурсивно змінює власника папки project та всього вмісту на john',
          pl: 'Rekursywnie zmienia właściciela folderu project i całej zawartości na john',
          ru: 'Рекурсивно изменяет владельца папки project и всего содержимого на john'
        }
      },
      {
        command: 'chown :admin file.txt',
        explanation: {
          en: 'Changes only the group to admin (keeps same owner)',
          uk: 'Змінює лише групу на admin (зберігає того ж власника)',
          pl: 'Zmienia tylko grupę na admin (zachowuje tego samego właściciela)',
          ru: 'Изменяет только группу на admin (сохраняет того же владельца)'
        }
      }
    ],
    relatedCommands: ['chmod', 'chgrp', 'ls'],
    translations: {
      en: {
        title: 'Change Owner',
        shortDescription: 'Changes file or directory owner',
        explanation: 'The chown command changes the owner (and optionally group) of files and directories. Usually requires root/sudo privileges. You can change owner, group, or both together. Use -R to change ownership recursively for directories.',
        commonMistakes: [
          'Forgetting you need sudo for most chown operations',
          'Using as regular user (will get permission denied)',
          'Not using -R when changing ownership of directories with contents'
        ],
        thinkingTip: 'chown is "change owner" - determines who owns the file'
      },
      uk: {
        title: 'Змінити Власника',
        shortDescription: 'Змінює власника файлу чи директорії',
        explanation: 'Команда chown змінює власника (та опціонально групу) файлів та директорій. Зазвичай потребує привілеїв root/sudo. Ви можете змінити власника, групу або обидва разом. Використовуйте -R для рекурсивної зміни власника директорій з вмістом.',
        commonMistakes: [
          'Забувати, що вам потрібен sudo для більшості операцій chown',
          'Використання як звичайного користувача (отримаєте permission denied)',
          'Не використання -R при зміні власності директорій з вмістом'
        ],
        thinkingTip: 'chown - це "змінити власника" - визначає, хто є власником файлу'
      },
      pl: {
        title: 'Zmień Właściciela',
        shortDescription: 'Zmienia właściciela pliku lub katalogu',
        explanation: 'Polecenie chown zmienia właściciela (i opcjonalnie grupę) plików i katalogów. Zwykle wymaga uprawnień root/sudo. Możesz zmienić właściciela, grupę lub oba razem. Użyj -R aby zmienić własność katalogów z zawartością rekursywnie.',
        commonMistakes: [
          'Zapominanie że potrzebujesz sudo dla większości operacji chown',
          'Używanie jako zwykłego użytkownika (otrzymasz permission denied)',
          'Nie używanie -R przy zmianie własności katalogów z zawartością'
        ],
        thinkingTip: 'chown to "zmień właściciela" - określa kto jest właścicielem pliku'
      },
      ru: {
        title: 'Изменить Владельца',
        shortDescription: 'Изменяет владельца файла или каталога',
        explanation: 'Команда chown изменяет владельца (и опционально группу) файлов и каталогов. Обычно требует привилегий root/sudo. Вы можете изменить владельца, группу или оба вместе. Используйте -R для рекурсивного изменения владения каталогами с содержимым.',
        commonMistakes: [
          'Забывание что вам нужен sudo для большинства операций chown',
          'Использование как обычного пользователя (получите permission denied)',
          'Неиспользование -R при изменении владения каталогами с содержимым'
        ],
        thinkingTip: 'chown - это "изменить владельца" - определяет кто является владельцем файла'
      }
    }
  },
  {
    id: 'sudo',
    category: 'permissions',
    command: 'sudo',
    syntax: 'sudo [options] command',
    flags: ['-u (user)', '-l (list)', '-i (interactive shell)'],
    examples: [
      {
        command: 'sudo apt update',
        explanation: {
          en: 'Runs apt update with superuser privileges',
          uk: 'Запускає apt update з привілеями супер користувача',
          pl: 'Uruchamia apt update z uprawnieniami superużytkownika',
          ru: 'Запускает apt update с привилегиями суперпользователя'
        }
      },
      {
        command: 'sudo -l',
        explanation: {
          en: 'Lists commands you can run with sudo',
          uk: 'Перераховує команди, які ви можете запустити з sudo',
          pl: 'Wyświetla polecenia które możesz uruchomić z sudo',
          ru: 'Перечисляет команды которые вы можете запустить с sudo'
        }
      },
      {
        command: 'sudo -u john whoami',
        explanation: {
          en: 'Runs whoami as user john',
          uk: 'Запускає whoami від користувача john',
          pl: 'Uruchamia whoami jako użytkownik john',
          ru: 'Запускает whoami от пользователя john'
        }
      },
      {
        command: 'sudo !!',
        explanation: {
          en: 'Re-runs the last command with sudo',
          uk: 'Повторно запускає останню команду з sudo',
          pl: 'Ponownie uruchamia ostatnie polecenie z sudo',
          ru: 'Повторно запускает последнюю команду с sudo'
        }
      },
      {
        command: 'sudo -i',
        explanation: {
          en: 'Starts an interactive shell as root with full environment',
          uk: 'Запускає інтерактивну оболонку як root з повним середовищем',
          pl: 'Uruchamia interaktywną powłokę jako root z pełnym środowiskiem',
          ru: 'Запускает интерактивную оболочку как root с полным окружением'
        }
      }
    ],
    relatedCommands: ['su', 'passwd', 'chmod'],
    translations: {
      en: {
        title: 'Substitute User Do',
        shortDescription: 'Runs commands as another user (usually root)',
        explanation: 'The sudo command allows users to run programs with the security privileges of another user, usually root (superuser). It requires authentication and is logged. sudo is safer than directly becoming root because it provides fine-grained control and audit trails.',
        commonMistakes: [
          'Thinking sudo makes you permanently root (it only runs one command)',
          'Running sudo when you don\'t need to (avoid unnecessary privilege escalation)',
          'Not understanding that sudo requires a password'
        ],
        thinkingTip: 'sudo is "do this as superuser" - use when you need special privileges'
      },
      uk: {
        title: 'Замінити Користувача Зробити',
        shortDescription: 'Запускає команди від іншого користувача (зазвичай root)',
        explanation: 'Команда sudo дозволяє користувачам запускати програми з привілеями безпеки іншого користувача, зазвичай root (супер користувача). Вона потребує автентифікації та записується журналом. sudo безпечніша ніж прямо стати root, тому що забезпечує детальний контроль та шлях аудиту.',
        commonMistakes: [
          'Думати, що sudo робить вас постійно root (вона запускає лише одну команду)',
          'Запуск sudo, коли вам це не потрібно (уникайте непотрібної ескалації привілеїв)',
          'Не розуміння що sudo потребує пароль'
        ],
        thinkingTip: 'sudo - це "зробити це як супер користувач" - використовуйте, коли вам потрібні спеціальні привілеї'
      },
      pl: {
        title: 'Zastąp Użytkownika Zrób',
        shortDescription: 'Uruchamia polecenia jako inny użytkownik (zwykle root)',
        explanation: 'Polecenie sudo umożliwia użytkownikom uruchamianie programów z uprawnieniami bezpieczeństwa innego użytkownika, zwykle root (superużytkownika). Wymaga uwierzytelnienia i jest rejestrowane. sudo jest bezpieczniejsze niż bezpośrednie zostanie root, ponieważ zapewnia granularną kontrolę i ścieżki audytu.',
        commonMistakes: [
          'Myślenie że sudo czyni cię na stałe root (uruchamia tylko jedno polecenie)',
          'Uruchamianie sudo gdy nie potrzebujesz (unikaj niepotrzebnej eskalacji uprawnień)',
          'Niezrozumienie że sudo wymaga hasła'
        ],
        thinkingTip: 'sudo to "zrób to jako superużytkownik" - używaj gdy potrzebujesz specjalnych uprawnień'
      },
      ru: {
        title: 'Заменить Пользователя Сделать',
        shortDescription: 'Запускает команды от другого пользователя (обычно root)',
        explanation: 'Команда sudo позволяет пользователям запускать программы с привилегиями безопасности другого пользователя, обычно root (суперпользователя). Требует аутентификации и логируется. sudo безопаснее, чем прямое становление root, потому что обеспечивает детальный контроль и пути аудита.',
        commonMistakes: [
          'Думать что sudo делает вас постоянно root (она запускает только одну команду)',
          'Запуск sudo когда вам это не нужно (избегайте ненужного повышения привилегий)',
          'Непонимание что sudo требует пароль'
        ],
        thinkingTip: 'sudo - это "сделай это как суперпользователь" - используй когда тебе нужны специальные привилегии'
      }
    }
  },
  {
    id: 'top',
    category: 'processes',
    command: 'top',
    syntax: 'top [options]',
    flags: ['-u (user)', '-n (iterations)', '-p (pid)'],
    examples: [
      {
        command: 'top',
        explanation: {
          en: 'Shows real-time system resource usage and processes',
          uk: 'Показує використання системних ресурсів і процесів в реальному часі',
          pl: 'Pokazuje użycie zasobów systemowych i procesy w czasie rzeczywistym',
          ru: 'Показывает использование системных ресурсов и процессы в реальном времени'
        }
      },
      {
        command: 'top -u john',
        explanation: {
          en: 'Shows processes only for user john',
          uk: 'Показує процеси лише для користувача john',
          pl: 'Pokazuje procesy tylko dla użytkownika john',
          ru: 'Показывает процессы только для пользователя john'
        }
      },
      {
        command: 'top -n 1',
        explanation: {
          en: 'Shows one snapshot of top (non-interactive)',
          uk: 'Показує один снімок top (не інтерактивний)',
          pl: 'Pokazuje jeden zrzut top (nieinteraktywny)',
          ru: 'Показывает один снимок top (неинтерактивный)'
        }
      },
      {
        command: 'top -p 1234',
        explanation: {
          en: 'Shows only process with PID 1234',
          uk: 'Показує лише процес з PID 1234',
          pl: 'Pokazuje tylko proces z PID 1234',
          ru: 'Показывает только процесс с PID 1234'
        }
      },
      {
        command: 'top -b -n 1 > top_snapshot.txt',
        explanation: {
          en: 'Saves a batch (non-interactive) top snapshot to file',
          uk: 'Зберігає снімок top у пакетному (не інтерактивному) режимі у файл',
          pl: 'Zapisuje snimek top w trybie wsadowym (nieinteraktywnym) do pliku',
          ru: 'Сохраняет снимок top в пакетном (неинтерактивном) режиме в файл'
        }
      }
    ],
    relatedCommands: ['ps', 'htop', 'kill'],
    translations: {
      en: {
        title: 'Task Monitor',
        shortDescription: 'Shows real-time process and system resource usage',
        explanation: 'The top command displays a dynamic, real-time view of running processes. Shows CPU usage, memory consumption, process details and more. You can sort, filter, and interactively manage processes. Press \'q\' to quit.',
        commonMistakes: [
          'Forgetting that top is interactive (press q to quit, not Ctrl+C)',
          'Not knowing how to use top commands (k to kill, s to change speed)',
          'Thinking top can only be used for monitoring (use -b for batch/scripting)'
        ],
        thinkingTip: 'top is "see what\'s running" - your interactive system monitor'
      },
      uk: {
        title: 'Монітор Завдань',
        shortDescription: 'Показує використання системних ресурсів і процесів в реальному часі',
        explanation: 'Команда top відображає динамічний, перегляд в реальному часі запущених процесів. Показує використання CPU, споживання пам\'яті, деталі процесу та більше. Ви можете сортувати, фільтрувати та інтерактивно керувати процесами. Натисніть \'q\' для виходу.',
        commonMistakes: [
          'Забувати що top інтерактивна (натисніть q для виходу, не Ctrl+C)',
          'Не знати як використовувати команди top (k для убиття, s для зміни швидкості)',
          'Думати що top може бути використана лише для моніторингу (використовуйте -b для пакетного режиму)'
        ],
        thinkingTip: 'top - це "див, що працює" - ваш інтерактивний системний монітор'
      },
      pl: {
        title: 'Monitor Zadań',
        shortDescription: 'Pokazuje użycie zasobów systemowych i procesy w czasie rzeczywistym',
        explanation: 'Polecenie top wyświetla dynamiczny, widok w czasie rzeczywistym uruchomionych procesów. Pokazuje użycie CPU, zużycie pamięci, szczegóły procesu i więcej. Możesz sortować, filtrować i interaktywnie zarządzać procesami. Naciśnij \'q\' aby wyjść.',
        commonMistakes: [
          'Zapominanie że top jest interaktywna (naciśnij q aby wyjść, nie Ctrl+C)',
          'Nieznajomość jak używać poleceń top (k aby zabić, s aby zmienić szybkość)',
          'Myślenie że top może być używana tylko do monitoringu (użyj -b dla trybu wsadowego)'
        ],
        thinkingTip: 'top to "zobacz co biegnie" - twój interaktywny monitor systemowy'
      },
      ru: {
        title: 'Монитор Задач',
        shortDescription: 'Показывает использование системных ресурсов и процессы в реальном времени',
        explanation: 'Команда top отображает динамический, вид в реальном времени запущенных процессов. Показывает использование CPU, потребление памяти, детали процесса и многое другое. Вы можете сортировать, фильтровать и интерактивно управлять процессами. Нажмите \'q\' для выхода.',
        commonMistakes: [
          'Забывание что top интерактивна (нажмите q для выхода, не Ctrl+C)',
          'Неизвестность как использовать команды top (k для убивания, s для изменения скорости)',
          'Думать что top может быть использована только для мониторинга (используйте -b для пакетного режима)'
        ],
        thinkingTip: 'top - это "посмотри что работает" - ваш интерактивный системный монитор'
      }
    }
  },
  {
    id: 'killall',
    category: 'processes',
    command: 'killall',
    syntax: 'killall [options] name',
    flags: ['-9 (force kill)', '-u (user)', '-e (exact match)'],
    examples: [
      {
        command: 'killall firefox',
        explanation: {
          en: 'Kills all processes named firefox',
          uk: 'Убиває всі процеси з назвою firefox',
          pl: 'Zabija wszystkie procesy o nazwie firefox',
          ru: 'Убивает все процессы с именем firefox'
        }
      },
      {
        command: 'killall -9 chrome',
        explanation: {
          en: 'Force kills all Chrome processes (SIGKILL)',
          uk: 'Примусово убиває всі процеси Chrome (SIGKILL)',
          pl: 'Wymusza zabój wszystkich procesów Chrome (SIGKILL)',
          ru: 'Принудительно убивает все процессы Chrome (SIGKILL)'
        }
      },
      {
        command: 'killall -u john',
        explanation: {
          en: 'Kills all processes owned by user john',
          uk: 'Убиває всі процеси, що належать користувачу john',
          pl: 'Zabija wszystkie procesy należące do użytkownika john',
          ru: 'Убивает все процессы, принадлежащие пользователю john'
        }
      },
      {
        command: 'killall -e node',
        explanation: {
          en: 'Kills processes with exact name "node" (not "nodejs")',
          uk: 'Убиває процеси з точною назвою "node" (не "nodejs")',
          pl: 'Zabija procesy o dokładnej nazwie "node" (nie "nodejs")',
          ru: 'Убивает процессы с точным именем "node" (не "nodejs")'
        }
      },
      {
        command: 'killall -TERM apache2',
        explanation: {
          en: 'Sends SIGTERM to all apache2 processes (graceful shutdown)',
          uk: 'Надсилає SIGTERM до всіх процесів apache2 (graceful завершення)',
          pl: 'Wysyła SIGTERM do wszystkich procesów apache2 (łagodne wyłączenie)',
          ru: 'Посылает SIGTERM всем процессам apache2 (graceful завершение)'
        }
      }
    ],
    relatedCommands: ['kill', 'pkill', 'ps'],
    translations: {
      en: {
        title: 'Kill All Processes',
        shortDescription: 'Kills all processes with a given name',
        explanation: 'The killall command terminates all processes matching a given name. Similar to kill but works by process name instead of PID. Useful for stopping all instances of a program quickly. Can send different signals like TERM or KILL.',
        commonMistakes: [
          'Forgetting that killall kills ALL processes with that name',
          'Not realizing you need to know the exact process name',
          'Using killall without -e (may match partial names)'
        ],
        thinkingTip: 'killall is "kill everything with this name" - useful for terminating all instances'
      },
      uk: {
        title: 'Убити Всі Процеси',
        shortDescription: 'Убиває всі процеси з заданою назвою',
        explanation: 'Команда killall завершує всі процеси з заданою назвою. Подібна до kill, але працює за назвою процесу замість PID. Корисна для зупинення всіх екземплярів програми швидко. Може надсилати різні сигнали як TERM або KILL.',
        commonMistakes: [
          'Забувати що killall убиває ВСІ процеси з тою назвою',
          'Не знати що вам потрібно знати точну назву процесу',
          'Використання killall без -e (може збігатися з частковими назвами)'
        ],
        thinkingTip: 'killall - це "убити все з цією назвою" - корисно для припинення всіх екземплярів'
      },
      pl: {
        title: 'Zabij Wszystkie Procesy',
        shortDescription: 'Zabija wszystkie procesy o danej nazwie',
        explanation: 'Polecenie killall kończy wszystkie procesy pasujące do danej nazwy. Podobne do kill ale pracuje na nazwie procesu zamiast PID. Przydatne do szybkiego zatrzymania wszystkich instancji programu. Może wysyłać różne sygnały jak TERM lub KILL.',
        commonMistakes: [
          'Zapominanie że killall zabija WSZYSTKIE procesy o tej nazwie',
          'Nie wiedzieć że musisz znać dokładną nazwę procesu',
          'Używanie killall bez -e (może zbiegać się z częściowymi nazwami)'
        ],
        thinkingTip: 'killall to "zabij wszystko z tą nazwą" - przydatne do zatrzymania wszystkich instancji'
      },
      ru: {
        title: 'Убить Все Процессы',
        shortDescription: 'Убивает все процессы с данным именем',
        explanation: 'Команда killall завершает все процессы с данным именем. Похожа на kill но работает по имени процесса вместо PID. Полезна для быстрого остановления всех экземпляров программы. Может отправлять различные сигналы как TERM или KILL.',
        commonMistakes: [
          'Забывание что killall убивает ВСЕ процессы с этим названием',
          'Не зная что вам нужно знать точное имя процесса',
          'Использование killall без -e (может совпадать с частичными именами)'
        ],
        thinkingTip: 'killall - это "убей все с этим именем" - полезно для остановления всех экземпляров'
      }
    }
  },
  {
    id: 'du',
    category: 'system',
    command: 'du',
    syntax: 'du [options] [directory]',
    flags: ['-h (human readable)', '-s (summary)', '-a (all files)'],
    examples: [
      {
        command: 'du -h',
        explanation: {
          en: 'Shows disk usage of current directory in human-readable format',
          uk: 'Показує використання диска поточної директорії в зручному форматі',
          pl: 'Pokazuje użycie dysku bieżącego katalogu w formacie czytelnym',
          ru: 'Показывает использование диска текущего каталога в удобном формате'
        }
      },
      {
        command: 'du -sh',
        explanation: {
          en: 'Shows total size of current directory (summary)',
          uk: 'Показує загальний розмір поточної директорії (підсумок)',
          pl: 'Pokazuje całkowity rozmiar bieżącego katalogu (podsumowanie)',
          ru: 'Показывает общий размер текущего каталога (итого)'
        }
      },
      {
        command: 'du -sh /home/user',
        explanation: {
          en: 'Shows total disk space used by /home/user',
          uk: 'Показує загальний простір диска, використаний /home/user',
          pl: 'Pokazuje całkowitą przestrzeń dysku używaną przez /home/user',
          ru: 'Показывает общее дисковое пространство, используемое /home/user'
        }
      },
      {
        command: 'du -h * | sort -hr | head -10',
        explanation: {
          en: 'Shows 10 largest items in current directory',
          uk: 'Показує 10 найбільших елементів в поточній директорії',
          pl: 'Pokazuje 10 największych elementów w bieżącym katalogu',
          ru: 'Показывает 10 крупнейших элементов в текущем каталоге'
        }
      },
      {
        command: 'du -sh /var/*',
        explanation: {
          en: 'Shows disk usage for each subdirectory under /var',
          uk: 'Показує використання диска для кожної піддиректорії під /var',
          pl: 'Pokazuje użycie dysku dla każdego podkatalogu pod /var',
          ru: 'Показывает использование диска для каждого подкаталога под /var'
        }
      }
    ],
    relatedCommands: ['df', 'ls', 'find'],
    translations: {
      en: {
        title: 'Disk Usage',
        shortDescription: 'Shows disk usage of files and directories',
        explanation: 'The du command reports the amount of disk space used by files and directories. Unlike df which shows available space on filesystems, du shows actual usage. Use -h for human-readable sizes and -s for summaries.',
        commonMistakes: [
          'Confusing du with df (du shows usage, df shows available space)',
          'Not using -h for large directories (defaults to bytes)',
          'Using du on very large directories without patience (can be slow)'
        ],
        thinkingTip: 'du is "disk usage" - shows how much space things are taking'
      },
      uk: {
        title: 'Використання Диска',
        shortDescription: 'Показує використання диска файлів та директорій',
        explanation: 'Команда du звітує про обсяг дискового простору, використаного файлами та директоріями. На відміну від df, яка показує доступний простір на файлових системах, du показує фактичне використання. Використовуйте -h для розмірів, зручних для читання, та -s для підсумків.',
        commonMistakes: [
          'Плутати du з df (du показує використання, df показує доступний простір)',
          'Не використання -h для великих директорій (за замовчуванням в байтах)',
          'Використання du на дуже великих директоріях без терпіння (може бути повільно)'
        ],
        thinkingTip: 'du - це "використання диска" - показує, скільки місця займають речі'
      },
      pl: {
        title: 'Użycie Dysku',
        shortDescription: 'Pokazuje użycie dysku plików i katalogów',
        explanation: 'Polecenie du raportuje ilość przestrzeni dyskowej używanej przez pliki i katalogi. W przeciwieństwie do df która pokazuje dostępną przestrzeń na systemach plików, du pokazuje rzeczywiste użycie. Użyj -h dla rozmiarów czytelnych dla człowieka i -s dla podsumowań.',
        commonMistakes: [
          'Mylić du z df (du pokazuje użycie, df pokazuje dostępną przestrzeń)',
          'Nie używanie -h dla dużych katalogów (domyślnie w bajtach)',
          'Używanie du na bardzo dużych katalogach bez cierpliwości (może być powolne)'
        ],
        thinkingTip: 'du to "użycie dysku" - pokazuje ile miejsca zajmują rzeczy'
      },
      ru: {
        title: 'Использование Диска',
        shortDescription: 'Показывает использование диска файлами и каталогами',
        explanation: 'Команда du сообщает об объеме дискового пространства, используемого файлами и каталогами. В отличие от df, которая показывает доступное пространство на файловых системах, du показывает фактическое использование. Используйте -h для удобочитаемых размеров и -s для итогов.',
        commonMistakes: [
          'Путать du с df (du показывает использование, df показывает доступное пространство)',
          'Неиспользование -h для больших каталогов (по умолчанию в байтах)',
          'Использование du на очень больших каталогах без терпения (может быть медленно)'
        ],
        thinkingTip: 'du - это "использование диска" - показывает сколько место занимают вещи'
      }
    }
  },
  {
    id: 'wget',
    category: 'networking',
    command: 'wget',
    syntax: 'wget [options] URL',
    flags: ['-O (output file)', '-q (quiet)', '-c (continue)'],
    examples: [
      {
        command: 'wget https://example.com/file.tar.gz',
        explanation: {
          en: 'Downloads file from URL and saves with original name',
          uk: 'Завантажує файл з URL та зберігає з оригінальною назвою',
          pl: 'Pobiera plik z URL i zapisuje z oryginalną nazwą',
          ru: 'Загружает файл с URL и сохраняет с исходным именем'
        }
      },
      {
        command: 'wget -O myfile.zip https://example.com/archive.zip',
        explanation: {
          en: 'Downloads file and saves with custom name',
          uk: 'Завантажує файл та зберігає з користувацькою назвою',
          pl: 'Pobiera plik i zapisuje z niestandardową nazwą',
          ru: 'Загружает файл и сохраняет с пользовательским именем'
        }
      },
      {
        command: 'wget -c https://example.com/largefile.iso',
        explanation: {
          en: 'Continues incomplete download (resume)',
          uk: 'Продовжує незавершене завантаження (возобновлення)',
          pl: 'Kontynuuje niekompletne pobieranie (wznowienie)',
          ru: 'Продолжает незавершенное загрузку (возобновление)'
        }
      },
      {
        command: 'wget -q https://example.com/file.txt',
        explanation: {
          en: 'Downloads silently without progress output',
          uk: 'Завантажує в тишині без виведення прогресу',
          pl: 'Pobiera w ciszy bez wyświetlania postępu',
          ru: 'Загружает молча без вывода прогресса'
        }
      },
      {
        command: 'wget -r https://example.com',
        explanation: {
          en: 'Recursively downloads entire website',
          uk: 'Рекурсивно завантажує весь веб-сайт',
          pl: 'Rekursywnie pobiera całą stronę internetową',
          ru: 'Рекурсивно загружает весь веб-сайт'
        }
      }
    ],
    relatedCommands: ['curl', 'ftp', 'scp'],
    translations: {
      en: {
        title: 'Download File',
        shortDescription: 'Downloads files from the internet',
        explanation: 'The wget command downloads files from the web via HTTP, HTTPS, or FTP. It\'s command-line based and works in scripts. Supports resume, recursive downloading, and background operations. Great for automating downloads.',
        commonMistakes: [
          'Using wget on binary .exe files (works fine, but be careful)',
          'Forgetting -O when you want a custom filename',
          'Not using -c when download fails (leaves incomplete file)'
        ],
        thinkingTip: 'wget is "web get" - your command-line download tool'
      },
      uk: {
        title: 'Завантажити Файл',
        shortDescription: 'Завантажує файли з інтернету',
        explanation: 'Команда wget завантажує файли з веб через HTTP, HTTPS або FTP. Вона базується на командному рядку та працює у скриптах. Підтримує возобновлення, рекурсивне завантаження та фонові операції. Це відмінно для автоматизації завантажень.',
        commonMistakes: [
          'Використання wget на бінарних файлах .exe (працює добре, але будьте обережні)',
          'Забувати -O, коли вам потрібне користувацька назва файлу',
          'Неиспользование -c, коли завантаження не вдається (залишає неповний файл)'
        ],
        thinkingTip: 'wget - це "веб-отримання" - ваш інструмент завантаження командного рядка'
      },
      pl: {
        title: 'Pobierz Plik',
        shortDescription: 'Pobiera pliki z internetu',
        explanation: 'Polecenie wget pobiera pliki z sieci web poprzez HTTP, HTTPS lub FTP. Jest oparte na wierszu poleceń i działa w skryptach. Obsługuje wznowienie, pobieranie rekursywne i operacje w tle. Świetne do automatyzacji pobierania.',
        commonMistakes: [
          'Używanie wget na plikach binarnych .exe (działa dobrze, ale uważaj)',
          'Zapominanie -O gdy chcesz niestandardową nazwę pliku',
          'Nieużywanie -c gdy pobieranie się nie powiedzie (pozostawia niekompletny plik)'
        ],
        thinkingTip: 'wget to "webrowski" - twoje narzędzie pobierania wiersza poleceń'
      },
      ru: {
        title: 'Загрузить Файл',
        shortDescription: 'Загружает файлы из интернета',
        explanation: 'Команда wget загружает файлы из веб через HTTP, HTTPS или FTP. Она основана на командной строке и работает в скриптах. Поддерживает возобновление, рекурсивную загрузку и фоновые операции. Отлично для автоматизации загрузок.',
        commonMistakes: [
          'Использование wget на бинарных файлах .exe (работает хорошо, но будьте осторожны)',
          'Забывание -O когда вы хотите пользовательское имя файла',
          'Неиспользование -c когда загрузка не удается (оставляет неполный файл)'
        ],
        thinkingTip: 'wget - это "веб-получение" - ваш инструмент загрузки командной строки'
      }
    }
  },
  {
    id: 'ssh',
    category: 'networking',
    command: 'ssh',
    syntax: 'ssh [user@]hostname [command]',
    flags: ['-p (port)', '-i (identity file)', '-v (verbose)'],
    examples: [
      {
        command: 'ssh john@192.168.1.10',
        explanation: {
          en: 'Connects to remote host as user john',
          uk: 'З\'єднується з віддаленим хостом як користувач john',
          pl: 'Łączy się ze zddalonym hostem jako użytkownik john',
          ru: 'Подключается к удаленному хосту как пользователь john'
        }
      },
      {
        command: 'ssh -i ~/.ssh/id_rsa server.example.com',
        explanation: {
          en: 'Connects using specific private key file',
          uk: 'З\'єднується, використовуючи конкретний файл приватного ключа',
          pl: 'Łączy się używając określonego pliku klucza prywatnego',
          ru: 'Подключается, используя определенный файл приватного ключа'
        }
      },
      {
        command: 'ssh -p 2222 user@host.com',
        explanation: {
          en: 'Connects on non-standard port 2222',
          uk: 'З\'єднується на нестандартному порту 2222',
          pl: 'Łączy się na porcie niestandardowym 2222',
          ru: 'Подключается на нестандартном порту 2222'
        }
      },
      {
        command: 'ssh user@host "ls -l"',
        explanation: {
          en: 'Runs command on remote server without opening interactive shell',
          uk: 'Запускає команду на віддаленому сервері без відкриття інтерактивної оболонки',
          pl: 'Uruchamia polecenie na serwerze zdalnym bez otwierania interaktywnej powłoki',
          ru: 'Запускает команду на удаленном сервере без открытия интерактивной оболочки'
        }
      },
      {
        command: 'ssh -v user@host',
        explanation: {
          en: 'Connects with verbose output for debugging connection issues',
          uk: 'З\'єднується з докладним виводом для відладки проблем з з\'єднанням',
          pl: 'Łączy się ze szczegółowym wyjściem do debugowania problemów z połączeniem',
          ru: 'Подключается с подробным выводом для отладки проблем с подключением'
        }
      }
    ],
    relatedCommands: ['scp', 'sftp', 'ssh-keygen'],
    translations: {
      en: {
        title: 'Secure Shell',
        shortDescription: 'Connects to remote servers securely',
        explanation: 'SSH (Secure Shell) provides encrypted command-line access to remote computers. It replaces insecure protocols like Telnet. SSH provides authentication via passwords or keys, and all traffic is encrypted. Essential for remote system administration.',
        commonMistakes: [
          'Forgetting the username (defaults to current user, may not match remote)',
          'Using telnet or ftp instead of ssh/sftp (insecure)',
          'Not setting proper permissions on SSH keys (chmod 600)'
        ],
        thinkingTip: 'ssh is "remote login" - secure encrypted access to other computers'
      },
      uk: {
        title: 'Безпечна Оболонка',
        shortDescription: 'З\'єднується з віддаленими серверами безпечно',
        explanation: 'SSH (Secure Shell) забезпечує зашифроване командне управління віддаленими комп\'ютерами. Він замінює небезпечні протоколи, як Telnet. SSH забезпечує автентифікацію через паролі чи ключі, і весь трафік зашифрований. Необхідно для віддаленого адміністрування систем.',
        commonMistakes: [
          'Забувати ім\'я користувача (за замовчуванням - поточний користувач, може не збігатися з віддаленим)',
          'Використання telnet або ftp замість ssh/sftp (небезпечно)',
          'Неправильне встановлення прав доступу на SSH ключі (chmod 600)'
        ],
        thinkingTip: 'ssh - це "віддалене входження" - безпечний зашифрований доступ до інших комп\'ютерів'
      },
      pl: {
        title: 'Bezpieczna Powłoka',
        shortDescription: 'Łączy się ze zdnanymi serwerami bezpiecznie',
        explanation: 'SSH (Secure Shell) zapewnia zaszyfrowany dostęp z wiersza poleceń do zdalnych komputerów. Zastępuje niebezpieczne protokoły takie jak Telnet. SSH zapewnia uwierzytelnianie za pośrednictwem haseł lub kluczy, i cały ruch jest szyfrowany. Niezbędne do zdalnego administrowania systemami.',
        commonMistakes: [
          'Zapominanie nazwy użytkownika (domyślnie bieżący użytkownik, może nie pasować do zdalnego)',
          'Używanie telnet lub ftp zamiast ssh/sftp (niebezpieczne)',
          'Nieustanowienie prawidłowych uprawnień dla kluczy SSH (chmod 600)'
        ],
        thinkingTip: 'ssh to "zdalne logowanie" - bezpieczny szyfrowany dostęp do innych komputerów'
      },
      ru: {
        title: 'Безопасная Оболочка',
        shortDescription: 'Подключается к удаленным серверам безопасно',
        explanation: 'SSH (Secure Shell) обеспечивает зашифрованный доступ через командную строку к удаленным компьютерам. Заменяет небезопасные протоколы как Telnet. SSH обеспечивает аутентификацию через пароли или ключи, и весь трафик зашифрован. Необходимо для удаленного администрирования систем.',
        commonMistakes: [
          'Забывание имени пользователя (по умолчанию текущий пользователь, может не совпадать с удаленным)',
          'Использование telnet или ftp вместо ssh/sftp (небезопасно)',
          'Неправильное установление прав доступа на SSH ключи (chmod 600)'
        ],
        thinkingTip: 'ssh - это "удаленный вход" - безопасный зашифрованный доступ к другим компьютерам'
      }
    }
  },
  {
    id: 'service',
    category: 'logs',
    command: 'service',
    syntax: 'service name [action]',
    flags: [],
    examples: [
      {
        command: 'service nginx status',
        explanation: {
          en: 'Shows status of nginx service (older systems)',
          uk: 'Показує статус служби nginx (старші системи)',
          pl: 'Pokazuje status usługi nginx (starsze systemy)',
          ru: 'Показывает статус службы nginx (старые системы)'
        }
      },
      {
        command: 'service nginx start',
        explanation: {
          en: 'Starts nginx service',
          uk: 'Запускає службу nginx',
          pl: 'Uruchamia usługę nginx',
          ru: 'Запускает службу nginx'
        }
      },
      {
        command: 'service nginx stop',
        explanation: {
          en: 'Stops nginx service',
          uk: 'Зупиняє службу nginx',
          pl: 'Zatrzymuje usługę nginx',
          ru: 'Останавливает службу nginx'
        }
      },
      {
        command: 'service nginx restart',
        explanation: {
          en: 'Restarts nginx service',
          uk: 'Перезапускає службу nginx',
          pl: 'Restartuje usługę nginx',
          ru: 'Перезапускает службу nginx'
        }
      }
    ],
    relatedCommands: ['systemctl', 'chkconfig', 'update-rc.d'],
    translations: {
      en: {
        title: 'Service Manager',
        shortDescription: 'Manages services on older Linux systems',
        explanation: 'The service command manages services on SysVinit systems (older Linux distributions). On newer systems with systemd, use systemctl instead. Still works for backward compatibility. Use to start, stop, restart and check status of services.',
        commonMistakes: [
          'Using service on systemd systems (use systemctl instead)',
          'Forgetting service requires root/sudo privileges',
          'Not realizing service is deprecated on modern systems'
        ],
        thinkingTip: 'service is "manage services" - older way to control services (use systemctl on modern Linux)'
      },
      uk: {
        title: 'Менеджер Служб',
        shortDescription: 'Керує службами на старіших системах Linux',
        explanation: 'Команда service керує службами на SysVinit системах (старіші дистрибутиви Linux). На новіших системах з systemd, використовуйте systemctl замість цього. Все ще працює для зворотної сумісності. Використовуйте для запуску, зупинення, перезапуску та перевірки статусу служб.',
        commonMistakes: [
          'Використання service на systemd системах (використовуйте systemctl замість цього)',
          'Забувати що service потребує привілеїв root/sudo',
          'Не знати що service застаріла на сучасних системах'
        ],
        thinkingTip: 'service - це "керувати службами" - старіший спосіб контролю служб (використовуйте systemctl на сучасному Linux)'
      },
      pl: {
        title: 'Menedżer Usług',
        shortDescription: 'Zarządza usługami na starszych systemach Linux',
        explanation: 'Polecenie service zarządza usługami na systemach SysVinit (starsze dystrybucje Linux). Na nowszych systemach z systemd, użyj systemctl zamiast tego. Wciąż działa dla wstecznej kompatybilności. Używaj do uruchamiania, zatrzymywania, restartowania i sprawdzania statusu usług.',
        commonMistakes: [
          'Używanie service na systemach systemd (użyj systemctl zamiast tego)',
          'Zapominanie że service wymaga uprawnień root/sudo',
          'Niezraliz owanie że service jest przestarzała na nowoczesnych systemach'
        ],
        thinkingTip: 'service to "zarządzaj usługami" - starszy sposób kontroli usług (użyj systemctl na nowoczesnym Linux)'
      },
      ru: {
        title: 'Менеджер Служб',
        shortDescription: 'Управляет службами на старых системах Linux',
        explanation: 'Команда service управляет службами на системах SysVinit (старые дистрибутивы Linux). На новых системах с systemd используйте systemctl вместо этого. Все еще работает для обратной совместимости. Используйте для запуска, остановки, перезапуска и проверки статуса служб.',
        commonMistakes: [
          'Использование service на системах systemd (используйте systemctl вместо этого)',
          'Забывание что service требует привилегий root/sudo',
          'Не реализ ование что service устарела на современных системах'
        ],
        thinkingTip: 'service - это "управляй службами" - старый способ контроля служб (используйте systemctl на современном Linux)'
      }
    }
  },
  {
    id: 'tar',
    category: 'files',
    command: 'tar',
    syntax: 'tar [options] [archive] [files]',
    flags: ['-c (create)', '-x (extract)', '-z (gzip)', '-v (verbose)'],
    examples: [
      {
        command: 'tar -czf archive.tar.gz folder/',
        explanation: {
          en: 'Creates compressed tar archive from folder',
          uk: 'Створює стиснений tar архів з папки',
          pl: 'Tworzy ściśnięty archiwum tar z folderu',
          ru: 'Создает сжатый архив tar из папки'
        }
      },
      {
        command: 'tar -xzf archive.tar.gz',
        explanation: {
          en: 'Extracts compressed tar archive',
          uk: 'Витягує стиснений tar архів',
          pl: 'Wyodrębnia ściśnięty archiwum tar',
          ru: 'Извлекает сжатый архив tar'
        }
      },
      {
        command: 'tar -tzf archive.tar.gz',
        explanation: {
          en: 'Lists contents of tar archive without extracting',
          uk: 'Перераховує вміст tar архіву без витягу',
          pl: 'Wyświetla zawartość archiwu tar bez wyodrębniania',
          ru: 'Перечисляет содержимое архива tar без извлечения'
        }
      },
      {
        command: 'tar -cvf backup.tar file1.txt file2.txt dir/',
        explanation: {
          en: 'Creates uncompressed tar archive with verbose output',
          uk: 'Створює нестиснений tar архів з докладним виводом',
          pl: 'Tworzy nieskompresowane archiwum tar ze szczegółowym wyjściem',
          ru: 'Создает несжатый архив tar с подробным выводом'
        }
      }
    ],
    relatedCommands: ['gzip', 'zip', 'unzip'],
    translations: {
      en: {
        title: 'Tape Archive',
        shortDescription: 'Creates and extracts archive files',
        explanation: 'The tar command creates and extracts archive files. It can combine multiple files and directories into one file. Commonly used with gzip compression (-z). Used for backups and distribution of software packages.',
        commonMistakes: [
          'Confusing tar with zip (different formats)',
          'Using tar on Windows with wrong path separators',
          'Forgetting -z for gzip compression (creates larger files)'
        ],
        thinkingTip: 'tar is "archive files" - tape archive for bundling and backing up files'
      },
      uk: {
        title: 'Архів Стрічки',
        shortDescription: 'Створює та витягає файли архівів',
        explanation: 'Команда tar створює та витягує файли архівів. Вона може поєднувати кілька файлів та директорій в один файл. Часто використовується з gzip стиском (-z). Використовується для резервних копій та розповсюдження пакетів програмного забезпечення.',
        commonMistakes: [
          'Плутати tar з zip (різні формати)',
          'Використання tar на Windows з неправильними розділювачами шляху',
          'Забувати -z для gzip стиску (створює більші файли)'
        ],
        thinkingTip: 'tar - це "архівніти файли" - стрічка архіву для об\'єднання та резервного копіювання файлів'
      },
      pl: {
        title: 'Archiwum Taśmy',
        shortDescription: 'Tworzy i wyodrębnia pliki archiwów',
        explanation: 'Polecenie tar tworzy i wyodrębnia pliki archiwów. Może łączyć wiele plików i katalogów w jeden plik. Powszechnie używane z kompresją gzip (-z). Używane do tworzenia kopii zapasowych i dystrybucji pakietów oprogramowania.',
        commonMistakes: [
          'Mylić tar z zip (różne formaty)',
          'Używanie tar na Windows z nieprawidłowymi separatorami ścieżki',
          'Zapominanie -z dla kompresji gzip (tworzy większe pliki)'
        ],
        thinkingTip: 'tar to "archiwizuj pliki" - taśmowe archiwum do łączenia i tworzenia kopii zapasowych plików'
      },
      ru: {
        title: 'Архив Ленты',
        shortDescription: 'Создает и извлекает файлы архивов',
        explanation: 'Команда tar создает и извлекает файлы архивов. Может объединять несколько файлов и каталогов в один файл. Часто используется с сжатием gzip (-z). Используется для резервного копирования и распространения пакетов программного обеспечения.',
        commonMistakes: [
          'Путать tar с zip (разные форматы)',
          'Использование tar на Windows с неправильными разделителями пути',
          'Забывание -z для сжатия gzip (создает большие файлы)'
        ],
        thinkingTip: 'tar - это "архивировать файлы" - ленточный архив для объединения и резервного копирования файлов'
      }
    }
  },
  {
    id: 'zip',
    category: 'files',
    command: 'zip',
    syntax: 'zip [options] archive.zip [files]',
    flags: ['-r (recursive)', '-q (quiet)', '-e (encrypt)'],
    examples: [
      {
        command: 'zip archive.zip file1.txt file2.txt',
        explanation: {
          en: 'Creates zip archive containing two files',
          uk: 'Створює zip архів, що содержить два файли',
          pl: 'Tworzy archiwum zip zawierające dwa pliki',
          ru: 'Создает архив zip, содержащий два файла'
        }
      },
      {
        command: 'zip -r backup.zip folder/',
        explanation: {
          en: 'Recursively zips entire folder and contents',
          uk: 'Рекурсивно стискає весь папку та вміст',
          pl: 'Rekursywnie tworzy zip z całej folderu i zawartości',
          ru: 'Рекурсивно запаковывает всю папку и содержимое'
        }
      },
      {
        command: 'zip -q -e secure.zip important.txt',
        explanation: {
          en: 'Creates encrypted zip file without progress (quiet)',
          uk: 'Створює зашифрований zip файл без прогресу (tiho)',
          pl: 'Tworzy zaszyfrowany plik zip bez postępu (cicho)',
          ru: 'Создает зашифрованный файл zip без уведомления о прогрессе (тихо)'
        }
      },
      {
        command: 'zip -r docs.zip . -x "*.tmp" "cache/*"',
        explanation: {
          en: 'Zips current directory but excludes .tmp files and cache folder',
          uk: 'Стискає поточну директорію, але виключає .tmp файли та папку cache',
          pl: 'Tworzy zip bieżącego katalogu, ale wyklucza pliki .tmp i folder cache',
          ru: 'Запаковывает текущий каталог, но исключает файлы .tmp и папку cache'
        }
      }
    ],
    relatedCommands: ['unzip', 'tar', 'gzip'],
    translations: {
      en: {
        title: 'Create Archive',
        shortDescription: 'Creates ZIP archive files',
        explanation: 'The zip command creates compressed ZIP archives, which are more portable than tar/gzip on Windows. Can encrypt files, create archives from multiple sources, and exclude specific files or patterns. Widely compatible.',
        commonMistakes: [
          'Forgetting -r for recursive archiving of directories',
          'Not realizing zip doesn\'t delete original files',
          'Using zip instead of tar on Unix systems (tar is preferred)'
        ],
        thinkingTip: 'zip is "create compressed archive" - more portable than tar for Windows compatibility'
      },
      uk: {
        title: 'Створити Архів',
        shortDescription: 'Створює файли архівів ZIP',
        explanation: 'Команда zip створює стиснені архіви ZIP, які є більш портативними ніж tar/gzip на Windows. Можуть зашифрувати файли, створити архіви з кількох джерел та виключити конкретні файли чи шаблони. Широко сумісна.',
        commonMistakes: [
          'Забувати -r для рекурсивного архівування директорій',
          'Не знати що zip не видаляє оригінальні файли',
          'Використання zip замість tar на Unix системах (tar краще)'
        ],
        thinkingTip: 'zip - це "створити стиснений архів" - більш портативний ніж tar для сумісності Windows'
      },
      pl: {
        title: 'Utwórz Archiwum',
        shortDescription: 'Tworzy pliki archiwów ZIP',
        explanation: 'Polecenie zip tworzy ściskane archiwa ZIP, które są bardziej przenośne niż tar/gzip na Windows. Może szyfrować pliki, tworzyć archiwa z wielu źródeł i wykluczać określone pliki lub wzorce. Szeroko kompatybilne.',
        commonMistakes: [
          'Zapominanie -r do rekursywnego archiwizowania katalogów',
          'Niezrealz owanie że zip nie usuwa oryginalnych plików',
          'Używanie zip zamiast tar na systemach Unix (tar preferowany)'
        ],
        thinkingTip: 'zip to "utwórz skompresowane archiwum" - bardziej przenośne niż tar dla kompatybilności Windows'
      },
      ru: {
        title: 'Создать Архив',
        shortDescription: 'Создает файлы архивов ZIP',
        explanation: 'Команда zip создает сжатые архивы ZIP, которые более переносимы чем tar/gzip на Windows. Может шифровать файлы, создавать архивы из нескольких источников и исключать определенные файлы или шаблоны. Широко совместима.',
        commonMistakes: [
          'Забывание -r для рекурсивного архивирования каталогов',
          'Неразумение что zip не удаляет оригинальные файлы',
          'Использование zip вместо tar на системах Unix (tar предпочтительно)'
        ],
        thinkingTip: 'zip - это "создать сжатый архив" - более переносима чем tar для совместимости Windows'
      }
    }
  },
  {
    id: 'unzip',
    category: 'files',
    command: 'unzip',
    syntax: 'unzip [options] archive.zip',
    flags: ['-l (list)', '-d (directory)', '-q (quiet)', '-o (overwrite)'],
    examples: [
      {
        command: 'unzip archive.zip',
        explanation: {
          en: 'Extracts all files from zip archive',
          uk: 'Витягує всі файли з zip архіву',
          pl: 'Wyodrębnia wszystkie pliki z archiwu zip',
          ru: 'Извлекает все файлы из архива zip'
        }
      },
      {
        command: 'unzip -l archive.zip',
        explanation: {
          en: 'Lists contents without extracting',
          uk: 'Перераховує вміст без витягу',
          pl: 'Wyświetla zawartość bez wyodrębniania',
          ru: 'Перечисляет содержимое без извлечения'
        }
      },
      {
        command: 'unzip -d output_folder archive.zip',
        explanation: {
          en: 'Extracts files to specific directory',
          uk: 'Витягує файли до конкретної директорії',
          pl: 'Wyodrębnia pliki do określonego katalogu',
          ru: 'Извлекает файлы в определенный каталог'
        }
      },
      {
        command: 'unzip -o archive.zip',
        explanation: {
          en: 'Overwrites existing files without asking',
          uk: 'Перезаписує існуючі файли без питання',
          pl: 'Zastępuje istniejące pliki bez pytania',
          ru: 'Перезаписывает существующие файлы без вопроса'
        }
      },
      {
        command: 'unzip archive.zip "*.txt"',
        explanation: {
          en: 'Extracts only .txt files from archive',
          uk: 'Витягує лише .txt файли з архіву',
          pl: 'Wyodrębnia tylko pliki .txt z archiwu',
          ru: 'Извлекает только файлы .txt из архива'
        }
      }
    ],
    relatedCommands: ['zip', 'tar', 'gzip'],
    translations: {
      en: {
        title: 'Extract Archive',
        shortDescription: 'Extracts ZIP archive files',
        explanation: 'The unzip command extracts files from ZIP archives. Can preview contents without extracting, extract to specific directories, and selectively extract specific files. Useful for unpacking downloaded software and archives.',
        commonMistakes: [
          'Assuming all zip files use standard compression (some use different methods)',
          'Not checking contents with -l before extracting large archives',
          'Forgetting to use -d when you want extract to specific folder'
        ],
        thinkingTip: 'unzip is "extract archive" - unwrap your compressed files'
      },
      uk: {
        title: 'Витягти Архі в',
        shortDescription: 'Витягає файли архівів ZIP',
        explanation: 'Команда unzip витягує файли з архівів ZIP. Може переглядати вміст без витягу, витягувати до конкретних директорій та вибірково витягувати конкретні файли. Корисно для розпакування завантаженого програмного забезпечення та архівів.',
        commonMistakes: [
          'Припущення що всі zip файли використовують стандартну компресію (деякі використовують різні методи)',
          'Непередбачення вмісту з -l перед витягом великих архівів',
          'Забувати використовувати -d, коли ви хочете витягти до конкретної папки'
        ],
        thinkingTip: 'unzip - це "витягти архів" - розпакуйте ваші стиснені файли'
      },
      pl: {
        title: 'Wyodrębnia Archiwum',
        shortDescription: 'Wyodrębnia pliki archiwów ZIP',
        explanation: 'Polecenie unzip wyodrębnia pliki z archiwów ZIP. Może wyświetlać zawartość bez wyodrębniania, wyodrębniać do określonych katalogów i selektywnie wyodrębniać określone pliki. Przydatne do rozpakowywania pobranego oprogramowania i archiwów.',
        commonMistakes: [
          'Założenie że wszystkie pliki zip używają standardowej kompresji (niektóre używają różnych metod)',
          'Nieobejrzenie zawartości z -l przed wyodrębianiem dużych archiwów',
          'Zapominanie użycia -d gdy chcesz wyodrębni ć do określonego folderu'
        ],
        thinkingTip: 'unzip to "wyodrębnia archiwum" - rozpakuj swoje ściskane pliki'
      },
      ru: {
        title: 'Извлечь Архив',
        shortDescription: 'Извлекает файлы из архивов ZIP',
        explanation: 'Команда unzip извлекает файлы из архивов ZIP. Может просматривать содержимое без извлечения, извлекать в определенные каталоги и выборочно извлекать определенные файлы. Полезно для распаковки загруженного программного обеспечения и архивов.',
        commonMistakes: [
          'Предположение что все файлы zip используют стандартное сжатие (некоторые используют разные методы)',
          'Непросмотр содержимого с -l перед извлечением больших архивов',
          'Забывание использовать -d когда хотите извлечь в определенную папку'
        ],
        thinkingTip: 'unzip - это "извлечь архив" - распакуйте ваши сжатые файлы'
      }
    }
  },
  {
    id: 'netstat',
    category: 'networking',
    command: 'netstat',
    syntax: 'netstat [options]',
    flags: ['-a (all)', '-l (listening)', '-p (processes)', '-n (numeric)'],
    examples: [
      {
        command: 'netstat -a',
        explanation: {
          en: 'Shows all active connections and listening ports',
          uk: 'Показує всі активні з\'єднання та прослуховуючі порти',
          pl: 'Pokazuje wszystkie aktywne połączenia i porty nasłuchujące',
          ru: 'Показывает все активные подключения и прослушивающие порты'
        }
      },
      {
        command: 'netstat -l',
        explanation: {
          en: 'Shows only listening ports',
          uk: 'Показує лише прослуховуючі порти',
          pl: 'Pokazuje tylko porty nasłuchujące',
          ru: 'Показывает только прослушивающие порты'
        }
      },
      {
        command: 'netstat -lp',
        explanation: {
          en: 'Shows listening ports with process names',
          uk: 'Показує прослуховуючі порти з назвами процесів',
          pl: 'Pokazuje porty nasłuchujące z nazwami procesów',
          ru: 'Показывает прослушивающие порты с именами процессов'
        }
      },
      {
        command: 'netstat -an | grep ESTABLISHED',
        explanation: {
          en: 'Shows only established connections',
          uk: 'Показує лише встановлені з\'єднання',
          pl: 'Pokazuje tylko ustanowione połączenia',
          ru: 'Показывает только установленные соединения'
        }
      },
      {
        command: 'netstat -rn',
        explanation: {
          en: 'Shows network routing table',
          uk: 'Показує таблицю мережевої маршрутизації',
          pl: 'Pokazuje tabelę routingu sieciowego',
          ru: 'Показывает таблицу сетевой маршрутизации'
        }
      }
    ],
    relatedCommands: ['ss', 'lsof', 'ip'],
    translations: {
      en: {
        title: 'Network Statistics',
        shortDescription: 'Shows network connections and statistics',
        explanation: 'The netstat command displays network connections, routing tables, and interface statistics. Useful for troubleshooting network issues and identifying listening ports and processes. Modern systems often prefer ss command instead.',
        commonMistakes: [
          'Forgetting that netstat is deprecated on modern Linux (use ss instead)',
          'Not using -p to see which process is using a port',
          'Assuming all connections shown are important (many are normal)'
        ],
        thinkingTip: 'netstat is "network statistics" - see what\'s connected and listening'
      },
      uk: {
        title: 'Мережеві Статистики',
        shortDescription: 'Показує мережеві з\'єднання та статистику',
        explanation: 'Команда netstat відображає мережеві з\'єднання, таблиці маршрутизації та статистику інтерфейсів. Корисна для вирішення проблем мережі та виявлення прослуховуючих портів та процесів. Сучасні системи часто вважають перевагою команду ss замість цієї.',
        commonMistakes: [
          'Забувати що netstat застаріла на сучасному Linux (використовуйте ss замість)',
          'Не використання -p для перегляду яким процесом користується порт',
          'Припущення що всі показані з\'єднання важливі (багато нормальні)'
        ],
        thinkingTip: 'netstat - це "мережеві статистики" - див що з\'єднано та прослуховується'
      },
      pl: {
        title: 'Statystyki Sieciowe',
        shortDescription: 'Pokazuje połączenia sieciowe i statystyki',
        explanation: 'Polecenie netstat wyświetla połączenia sieciowe, tabele routingu i statystyki interfejsów. Przydatne do rozwiązywania problemów sieciowych i identyfikacji portów nasłuchujących i procesów. Nowoczesne systemy często preferują polecenie ss zamiast tego.',
        commonMistakes: [
          'Zapominanie że netstat jest przestarzała na nowoczesnym Linux (użyj ss zamiast)',
          'Nie używanie -p do zobaczenia jaki proces używa port',
          'Założenie że wszystkie pokazane połączenia są ważne (wiele jest normalne)'
        ],
        thinkingTip: 'netstat to "statystyki sieciowe" - zobacz co jest podłączone i nasłuchuje'
      },
      ru: {
        title: 'Сетевые Статистики',
        shortDescription: 'Показывает сетевые подключения и статистику',
        explanation: 'Команда netstat отображает сетевые подключения, таблицы маршрутизации и статистику интерфейсов. Полезна для устранения проблем сети и определения прослушивающих портов и процессов. Современные системы часто предпочитают команду ss вместо этой.',
        commonMistakes: [
          'Забывание что netstat устарела на современном Linux (используйте ss вместо)',
          'Неиспользование -p для просмотра какой процесс использует порт',
          'Предположение что все показанные подключения важны (многие нормальные)'
        ],
        thinkingTip: 'netstat - это "сетевые статистики" - смотрите что подключено и прослушивается'
      }
    }
  },
  {
    id: 'apt',
    category: 'files',
    command: 'apt',
    syntax: 'apt [command] [package]',
    flags: ['-y (yes)', '-q (quiet)', '--fix-broken (fix dependencies)'],
    examples: [
      {
        command: 'apt update',
        explanation: {
          en: 'Updates package list from repositories',
          uk: 'Оновлює список пакетів з репозиторіїв',
          pl: 'Aktualizuje listę pakietów z repozytoriów',
          ru: 'Обновляет список пакетов из репозиториев'
        }
      },
      {
        command: 'apt install nginx',
        explanation: {
          en: 'Installs the nginx package',
          uk: 'Встановлює пакет nginx',
          pl: 'Instaluje pakiet nginx',
          ru: 'Устанавливает пакет nginx'
        }
      },
      {
        command: 'apt remove apache2',
        explanation: {
          en: 'Removes the apache2 package',
          uk: 'Видаляє пакет apache2',
          pl: 'Usuwa pakiet apache2',
          ru: 'Удаляет пакет apache2'
        }
      },
      {
        command: 'apt upgrade',
        explanation: {
          en: 'Upgrades all installed packages to latest versions',
          uk: 'Оновлює всі встановлені пакети до останніх версій',
          pl: 'Uaktualnia wszystkie zainstalowane pakiety do najnowszych wersji',
          ru: 'Обновляет все установленные пакеты до последних версий'
        }
      },
      {
        command: 'apt search git',
        explanation: {
          en: 'Searches for packages matching "git"',
          uk: 'Шукає пакети, що відповідають "git"',
          pl: 'Wyszukuje pakiety pasujące do "git"',
          ru: 'Ищет пакеты, соответствующие "git"'
        }
      }
    ],
    relatedCommands: ['apt-get', 'dpkg', 'snap'],
    translations: {
      en: {
        title: 'Package Manager',
        shortDescription: 'Manages packages on Debian/Ubuntu systems',
        explanation: 'The apt command is used to manage packages on Debian-based systems (Ubuntu, Debian, etc.). Use it to install, remove, and upgrade software packages. Always run "update" before "install" to ensure you have the latest package information.',
        commonMistakes: [
          'Forgetting to run apt update before install',
          'Using apt instead of apt-get (apt is newer and simpler)',
          'Not running with sudo (most apt commands need root)'
        ],
        thinkingTip: 'apt is "software installer" - manages programs on Debian/Ubuntu'
      },
      uk: {
        title: 'Менеджер Пакетів',
        shortDescription: 'Керує пакетами на системах Debian/Ubuntu',
        explanation: 'Команда apt використовується для управління пакетами на системах на основі Debian (Ubuntu, Debian тощо). Використовуйте її для встановлення, видалення та оновлення програмних пакетів. Завжди запускайте "update" перед "install" щоб переконатися що має останню інформацію про пакети.',
        commonMistakes: [
          'Забувати запустити apt update перед install',
          'Використання apt замість apt-get (apt новіша та простіша)',
          'Неробити з sudo (більшість команд apt потребують root)'
        ],
        thinkingTip: 'apt - це "встановлювач програм" - керує програмами на Debian/Ubuntu'
      },
      pl: {
        title: 'Menedżer Pakietów',
        shortDescription: 'Zarządza pakietami na systemach Debian/Ubuntu',
        explanation: 'Polecenie apt jest używane do zarządzania pakietami na systemach opartych na Debian (Ubuntu, Debian itp.). Użyj go do instalacji, usuwania i aktualizacji pakietów oprogramowania. Zawsze uruchamiaj "update" przed "install" aby upewnić się że masz najnowsze informacje o pakietach.',
        commonMistakes: [
          'Zapominanie aby uruchomić apt update przed install',
          'Używanie apt zamiast apt-get (apt jest nowsza i prostsza)',
          'Nie uruchamianie z sudo (większość poleceń apt wymaga root)'
        ],
        thinkingTip: 'apt to "instalator oprogramowania" - zarządza programami na Debian/Ubuntu'
      },
      ru: {
        title: 'Менеджер Пакетов',
        shortDescription: 'Управляет пакетами на системах Debian/Ubuntu',
        explanation: 'Команда apt используется для управления пакетами на системах на основе Debian (Ubuntu, Debian и т.д.). Используйте её для установки, удаления и обновления пакетов программного обеспечения. Всегда запускайте "update" перед "install" чтобы убедиться что у вас последняя информация о пакетах.',
        commonMistakes: [
          'Забывание запустить apt update перед install',
          'Использование apt вместо apt-get (apt новее и проще)',
          'Невыполнение с sudo (большинство команд apt требуют root)'
        ],
        thinkingTip: 'apt - это "установщик программ" - управляет программами на Debian/Ubuntu'
      }
    }
  },
  {
    id: 'lsof',
    category: 'files',
    command: 'lsof',
    syntax: 'lsof [options]',
    flags: ['-i (network)', '-p (process)', '-u (user)', '-c (command)'],
    examples: [
      {
        command: 'lsof -i :8080',
        explanation: {
          en: 'Shows which process is using port 8080',
          uk: 'Показує який процес використовує порт 8080',
          pl: 'Pokazuje który proces używa port 8080',
          ru: 'Показывает какой процесс использует порт 8080'
        }
      },
      {
        command: 'lsof -i -P -n | grep LISTEN',
        explanation: {
          en: 'Shows all listening network ports',
          uk: 'Показує всі прослуховуючі мережеві порти',
          pl: 'Pokazuje wszystkie porty sieciowe nasłuchujące',
          ru: 'Показывает все прослушивающие сетевые порты'
        }
      },
      {
        command: 'lsof -p 1234',
        explanation: {
          en: 'Shows all files opened by process with PID 1234',
          uk: 'Показує всі файли відкриті процесом з PID 1234',
          pl: 'Pokazuje wszystkie pliki otwarte przez proces z PID 1234',
          ru: 'Показывает все файлы, открытые процессом с PID 1234'
        }
      },
      {
        command: 'lsof /var/log/syslog',
        explanation: {
          en: 'Shows which processes have /var/log/syslog open',
          uk: 'Показує які процеси мають /var/log/syslog відкритим',
          pl: 'Pokazuje które procesy mają /var/log/syslog otwarte',
          ru: 'Показывает какие процессы имеют /var/log/syslog открытым'
        }
      },
      {
        command: 'lsof -u john',
        explanation: {
          en: 'Shows all files opened by user john',
          uk: 'Показує всі файли відкриті користувачем john',
          pl: 'Pokazuje wszystkie pliki otwarte przez użytkownika john',
          ru: 'Показывает все файлы, открытые пользователем john'
        }
      }
    ],
    relatedCommands: ['netstat', 'ss', 'ps'],
    translations: {
      en: {
        title: 'List Open Files',
        shortDescription: 'Shows open files and network connections by processes',
        explanation: 'The lsof command lists all open files and network connections. Very useful for finding which process is using a specific file or port. Can investigate network connections, file descriptors, and process resource usage.',
        commonMistakes: [
          'Forgetting lsof shows ALL open files (can be a long list)',
          'Not using grep to filter output for specific ports or files',
          'Not realizing lsof needs root to see all processes'
        ],
        thinkingTip: 'lsof is "list open files" - find what\'s using what'
      },
      uk: {
        title: 'Перелік Відкритих Файлів',
        shortDescription: 'Показує відкриті файли та мережеві з\'єднання процесів',
        explanation: 'Команда lsof перелічує всі відкриті файли та мережеві з\'єднання. Дуже корисна для знаходження яким процесом використовується конкретний файл або порт. Може розслідувати мережеві з\'єднання, файлові дескриптори та використання ресурсів процесу.',
        commonMistakes: [
          'Забувати що lsof показує ВСІ відкриті файли (може бути довгий список)',
          'Не використання grep для фільтрування виводу для конкретних портів або файлів',
          'Не виконання що lsof потребує root для перегляду всіх процесів'
        ],
        thinkingTip: 'lsof - це "перелік відкритих файлів" - знайдіть що що використовує'
      },
      pl: {
        title: 'Wyświetl Otwarte Pliki',
        shortDescription: 'Pokazuje otwarte pliki i połączenia sieciowe procesów',
        explanation: 'Polecenie lsof wykazuje wszystkie otwarte pliki i połączenia sieciowe. Bardzo przydatne do znalezienia którego procesu używa określony plik lub port. Może badać połączenia sieciowe, deskryptory plików i wykorzystanie zasobów procesu.',
        commonMistakes: [
          'Zapominanie że lsof pokazuje WSZYSTKIE otwarte pliki (może być długa lista)',
          'Nie używanie grep do filtrowania wyniku dla konkretnych portów lub plików',
          'Nie zdawanie sobie sprawy że lsof wymaga root do zobaczenia wszystkich procesów'
        ],
        thinkingTip: 'lsof to "wyświetl otwarte pliki" - znajdź co co używa'
      },
      ru: {
        title: 'Список Открытых Файлов',
        shortDescription: 'Показывает открытые файлы и сетевые соединения процессов',
        explanation: 'Команда lsof выводит список всех открытых файлов и сетевых соединений. Очень полезна для поиска какой процесс использует определенный файл или порт. Может исследовать сетевые соединения, файловые дескрипторы и использование ресурсов процесса.',
        commonMistakes: [
          'Забывание что lsof показывает ВСЕ открытые файлы (может быть длинный список)',
          'Неиспользование grep для фильтрации вывода для конкретных портов или файлов',
          'Непонимание что lsof требует root для просмотра всех процессов'
        ],
        thinkingTip: 'lsof - это "список открытых файлов" - найдите что что использует'
      }
    }
  },
  {
    id: 'chgrp',
    category: 'files',
    command: 'chgrp',
    syntax: 'chgrp [options] group file',
    flags: ['-R (recursive)', '-v (verbose)', '-f (force)'],
    examples: [
      {
        command: 'chgrp developers file.txt',
        explanation: {
          en: 'Changes group ownership of file.txt to developers',
          uk: 'Змінює групову власність file.txt на developers',
          pl: 'Zmienia grupową własność file.txt na developers',
          ru: 'Изменяет групповую собственность file.txt на developers'
        }
      },
      {
        command: 'chgrp -R admins project/',
        explanation: {
          en: 'Recursively changes group of project directory and contents',
          uk: 'Рекурсивно змінює групу директорії project та вмісту',
          pl: 'Rekursywnie zmienia grupę katalogu project i zawartości',
          ru: 'Рекурсивно изменяет группу каталога project и содержимого'
        }
      },
      {
        command: 'chgrp -v wheel script.sh',
        explanation: {
          en: 'Changes group to wheel with verbose output',
          uk: 'Змінює групу на wheel з докладним виводом',
          pl: 'Zmienia grupę na wheel ze szczegółowym wyjściem',
          ru: 'Изменяет группу на wheel с подробным выводом'
        }
      },
      {
        command: 'chgrp --reference=template.txt target.txt',
        explanation: {
          en: 'Changes group of target.txt to match template.txt',
          uk: 'Змінює групу target.txt щоб збігалася з template.txt',
          pl: 'Zmienia grupę target.txt aby pasować do template.txt',
          ru: 'Изменяет группу target.txt чтобы соответствовать template.txt'
        }
      }
    ],
    relatedCommands: ['chown', 'chmod', 'groups'],
    translations: {
      en: {
        title: 'Change Group',
        shortDescription: 'Changes group ownership of files',
        explanation: 'The chgrp command changes the group owner of files and directories. Usually requires root/sudo privileges. Use -R for recursive changes on directories. Different from chown which changes both owner and group.',
        commonMistakes: [
          'Forgetting you need sudo for most chgrp operations',
          'Confusing chgrp with chown (chgrp changes only group)',
          'Not using -R when changing ownership of directories'
        ],
        thinkingTip: 'chgrp is "change group" - change file group ownership only'
      },
      uk: {
        title: 'Змінити Групу',
        shortDescription: 'Змінює групову власність файлів',
        explanation: 'Команда chgrp змінює групового власника файлів та директорій. Зазвичай потребує привілеїв root/sudo. Використовуйте -R для рекурсивних змін на директоріях. Відрізняється від chown яка змінює власника та групу.',
        commonMistakes: [
          'Забувати що вам потрібен sudo для більшості операцій chgrp',
          'Плутати chgrp з chown (chgrp змінює лише групу)',
          'Не використання -R при зміні власності директорій'
        ],
        thinkingTip: 'chgrp - це "змінити групу" - змініть групову власність файлу лише'
      },
      pl: {
        title: 'Zmień Grupę',
        shortDescription: 'Zmienia grupową własność plików',
        explanation: 'Polecenie chgrp zmienia grupowego właściciela plików i katalogów. Zwykle wymaga uprawnień root/sudo. Użyj -R dla zmian rekursywnych w katalogach. Różne od chown która zmienia zarówno właściciela jak i grupę.',
        commonMistakes: [
          'Zapominanie że potrzebujesz sudo dla większości operacji chgrp',
          'Mylić chgrp z chown (chgrp zmienia tylko grupę)',
          'Nie używanie -R przy zmianie własności katalogów'
        ],
        thinkingTip: 'chgrp to "zmień grupę" - zmień grupową własność pliku tylko'
      },
      ru: {
        title: 'Изменить Группу',
        shortDescription: 'Изменяет групповую собственность файлов',
        explanation: 'Команда chgrp изменяет группового владельца файлов и каталогов. Обычно требует привилегий root/sudo. Используйте -R для рекурсивных изменений в каталогах. Отличается от chown которая изменяет и владельца и группу.',
        commonMistakes: [
          'Забывание что вам нужен sudo для большинства операций chgrp',
          'Путать chgrp с chown (chgrp изменяет только группу)',
          'Неиспользование -R при изменении собственности каталогов'
        ],
        thinkingTip: 'chgrp - это "изменить группу" - измените групповую собственность файла только'
      }
    }
  },
  {
    id: 'usermod',
    category: 'system',
    command: 'usermod',
    syntax: 'usermod [options] username',
    flags: ['-a (append)', '-G (groups)', '-s (shell)', '-d (home)'],
    examples: [
      {
        command: 'usermod -a -G sudo john',
        explanation: {
          en: 'Adds user john to sudo group',
          uk: 'Додає користувача john до групи sudo',
          pl: 'Dodaje użytkownika john do grupy sudo',
          ru: 'Добавляет пользователя john в группу sudo'
        }
      },
      {
        command: 'usermod -s /bin/bash john',
        explanation: {
          en: 'Changes john\'s login shell to bash',
          uk: 'Змінює оболонку входу john на bash',
          pl: 'Zmienia powłokę logowania john na bash',
          ru: 'Изменяет оболочку входа john на bash'
        }
      },
      {
        command: 'usermod -d /home/newhome john',
        explanation: {
          en: 'Changes john\'s home directory',
          uk: 'Змінює домашню директорію john',
          pl: 'Zmienia katalog domowy john',
          ru: 'Изменяет домашний каталог john'
        }
      },
      {
        command: 'usermod -G developers,admin john',
        explanation: {
          en: 'Sets john\'s groups to developers and admin (replaces all)',
          uk: 'Встановлює групи john на developers та admin (замінює всі)',
          pl: 'Ustawia grupy john na developers i admin (zastępuje wszystkie)',
          ru: 'Устанавливает группы john на developers и admin (заменяет все)'
        }
      }
    ],
    relatedCommands: ['useradd', 'userdel', 'groups'],
    translations: {
      en: {
        title: 'Modify User',
        shortDescription: 'Modifies user account properties',
        explanation: 'The usermod command modifies user account properties like groups, shell, and home directory. Requires root/sudo. Use -a with -G to append groups instead of replacing them. Cannot change username (need different tool).',
        commonMistakes: [
          'Forgetting -a with -G (will replace all groups instead of adding)',
          'Trying to change username with usermod (use different methods)',
          'Not using sudo (most usermod operations need root)'
        ],
        thinkingTip: 'usermod is "modify user" - change user account settings'
      },
      uk: {
        title: 'Модифікувати Користувача',
        shortDescription: 'Модифікує властивості облікового запису користувача',
        explanation: 'Команда usermod модифікує властивості облікового запису користувача як групи, оболонка та домашня директорія. Потребує root/sudo. Використовуйте -a з -G для додавання груп замість заміни. Не може змінити ім\'я користувача (потрібен інший інструмент).',
        commonMistakes: [
          'Забувати -a з -G (замінить всі групи замість додавання)',
          'Спроба змінити імя користувача з usermod (використовуйте інші методи)',
          'Не використання sudo (більшість операцій usermod потребують root)'
        ],
        thinkingTip: 'usermod - це "модифікувати користувача" - змініть налаштування облікового запису користувача'
      },
      pl: {
        title: 'Modyfikuj Użytkownika',
        shortDescription: 'Modyfikuje właściwości konta użytkownika',
        explanation: 'Polecenie usermod modyfikuje właściwości konta użytkownika takie jak grupy, powłoka i katalog domowy. Wymaga root/sudo. Użyj -a z -G aby dołączyć grupy zamiast je zastępować. Nie można zmienić nazwy użytkownika (potrzebny inny sposób).',
        commonMistakes: [
          'Zapominanie -a z -G (zastąpi wszystkie grupy zamiast dodawania)',
          'Próba zmiany nazwy użytkownika z usermod (użyj innych metod)',
          'Nie używanie sudo (większość operacji usermod wymaga root)'
        ],
        thinkingTip: 'usermod to "modyfikuj użytkownika" - zmień ustawienia konta użytkownika'
      },
      ru: {
        title: 'Изменить Пользователя',
        shortDescription: 'Изменяет свойства учетной записи пользователя',
        explanation: 'Команда usermod изменяет свойства учетной записи пользователя такие как группы, оболочка и домашний каталог. Требует root/sudo. Используйте -a с -G для добавления групп вместо их замены. Не может изменить имя пользователя (нужен другой способ).',
        commonMistakes: [
          'Забывание -a с -G (заменит все группы вместо добавления)',
          'Попытка изменить имя пользователя с usermod (используйте другие методы)',
          'Неиспользование sudo (большинство операций usermod требуют root)'
        ],
        thinkingTip: 'usermod - это "изменить пользователя" - измените параметры учетной записи пользователя'
      }
    }
  },
  {
    id: 'mount',
    category: 'system',
    command: 'mount',
    syntax: 'mount [options] [device] [mount-point]',
    flags: ['-t (type)', '-o (options)', '-a (all)'],
    examples: [
      {
        command: 'mount /dev/sda1 /mnt',
        explanation: {
          en: 'Mounts /dev/sda1 filesystem at /mnt',
          uk: 'Монтує файлову систему /dev/sda1 на /mnt',
          pl: 'Montuje system plików /dev/sda1 na /mnt',
          ru: 'Монтирует файловую систему /dev/sda1 на /mnt'
        }
      },
      {
        command: 'mount -t iso9660 image.iso /mnt',
        explanation: {
          en: 'Mounts ISO image as read-only filesystem',
          uk: 'Монтує ISO образ як файлову систему, доступну лише для читання',
          pl: 'Montuje obraz ISO jako system plików tylko do odczytu',
          ru: 'Монтирует образ ISO как файловую систему, доступную только для чтения'
        }
      },
      {
        command: 'mount -a',
        explanation: {
          en: 'Mounts all filesystems listed in /etc/fstab',
          uk: 'Монтує всі файлові системи перелічені в /etc/fstab',
          pl: 'Montuje wszystkie systemy plików wymienione w /etc/fstab',
          ru: 'Монтирует все файловые системы перечисленные в /etc/fstab'
        }
      },
      {
        command: 'mount -o remount,rw /',
        explanation: {
          en: 'Remounts root filesystem as read-write',
          uk: 'Перемонтує кореву файлову систему як читаний-записуваний',
          pl: 'Remontuje system plików root jako odczyt-zapis',
          ru: 'Перемонтирует корневую файловую систему как чтение-запись'
        }
      }
    ],
    relatedCommands: ['umount', 'lsblk', 'df'],
    translations: {
      en: {
        title: 'Mount Filesystem',
        shortDescription: 'Mounts filesystems or devices',
        explanation: 'The mount command attaches filesystems (from devices or images) to specific mount points in the directory tree. Essential for accessing USB drives, external disks, and ISO files. Requires root/sudo privileges.',
        commonMistakes: [
          'Forgetting that mount requires root/sudo',
          'Not creating mount point directory before mounting',
          'Trying to mount without specifying filesystem type (use -t)'
        ],
        thinkingTip: 'mount is "attach filesystem" - make files accessible at a location'
      },
      uk: {
        title: 'Монтувати Файлову Систему',
        shortDescription: 'Монтує файлові системи або пристрої',
        explanation: 'Команда mount прикріплює файлові системи (з пристроїв або образів) до конкретних точок монтування в дереві директорій. Необхідна для доступу до USB накопичувачів, зовнішніх дисків та ISO файлів. Потребує привілеїв root/sudo.',
        commonMistakes: [
          'Забувати що mount потребує root/sudo',
          'Не створення директорії точки монтування перед монтуванням',
          'Спроба монтування без визначення типу файлової системи (використовуйте -t)'
        ],
        thinkingTip: 'mount - це "прикріпити файлову систему" - зробити файли доступними в місцеположенні'
      },
      pl: {
        title: 'Montuj System Plików',
        shortDescription: 'Montuje systemy plików lub urządzenia',
        explanation: 'Polecenie mount podłącza systemy plików (z urządzeń lub obrazów) do określonych punktów montowania w drzewie katalogów. Niezbędne do dostępu do napędów USB, dysków zewnętrznych i plików ISO. Wymaga uprawnień root/sudo.',
        commonMistakes: [
          'Zapominanie że mount wymaga root/sudo',
          'Nie utworzenie katalogu punktu montowania przed montowaniem',
          'Spróba montowania bez określenia typu systemu plików (użyj -t)'
        ],
        thinkingTip: 'mount to "podłącz system plików" - udostępnij pliki w lokalizacji'
      },
      ru: {
        title: 'Монтировать Файловую Систему',
        shortDescription: 'Монтирует файловые системы или устройства',
        explanation: 'Команда mount подключает файловые системы (с устройств или образов) к определенным точкам монтирования в дереве каталогов. Необходима для доступа к USB накопителям, внешним дискам и ISO файлам. Требует привилегий root/sudo.',
        commonMistakes: [
          'Забывание что mount требует root/sudo',
          'Не создание каталога точки монтирования перед монтированием',
          'Попытка монтирования без указания типа файловой системы (используйте -t)'
        ],
        thinkingTip: 'mount - это "подключить файловую систему" - сделать файлы доступными в месте'
      }
    }
  },
  {
    id: 'reboot',
    category: 'system',
    command: 'reboot',
    syntax: 'reboot [options]',
    flags: ['-f (force)', '--no-wtmp (skip wtmp)', '-n (skip shutdown)'],
    examples: [
      {
        command: 'sudo reboot',
        explanation: {
          en: 'Reboots the system (requires sudo)',
          uk: 'Перезагружає систему (потребує sudo)',
          pl: 'Restartuje system (wymaga sudo)',
          ru: 'Перезагружает систему (требует sudo)'
        }
      },
      {
        command: 'sudo reboot -f',
        explanation: {
          en: 'Force reboot without graceful shutdown',
          uk: 'Примусово перезагружає без graceful завершення',
          pl: 'Wymusza restart bez łagodnego wyłączenia',
          ru: 'Принудительно перезагружает без graceful завершения'
        }
      },
      {
        command: 'sudo shutdown -r now',
        explanation: {
          en: 'Scheduled reboot now with shutdown warnings',
          uk: 'Запланована перезагрузка зараз з попередженнями про завершення',
          pl: 'Zaplanowany restart teraz z ostrzeżeniami wyłączenia',
          ru: 'Запланированная перезагрузка сейчас с предупреждениями выключения'
        }
      },
      {
        command: 'sudo shutdown -r +30',
        explanation: {
          en: 'Schedules reboot in 30 minutes with warnings',
          uk: 'Планує перезагрузку через 30 хвилин з попередженнями',
          pl: 'Harmonogramy restart za 30 minut ze ostrzeżeniami',
          ru: 'Планирует перезагрузку через 30 минут с предупреждениями'
        }
      }
    ],
    relatedCommands: ['shutdown', 'poweroff', 'systemctl'],
    translations: {
      en: {
        title: 'Reboot System',
        shortDescription: 'Reboots the computer',
        explanation: 'The reboot command restarts the system. Usually requires root/sudo privileges. Allows immediate or scheduled reboots. Use shutdown command for more control over timing and notifications to users.',
        commonMistakes: [
          'Running reboot without sudo (will fail on most systems)',
          'Using reboot instead of shutdown for scheduled reboots',
          'Not warning users before rebooting'
        ],
        thinkingTip: 'reboot is "restart" - immediately reboot the system'
      },
      uk: {
        title: 'Перезагрузити Систему',
        shortDescription: 'Перезагружує комп\'ютер',
        explanation: 'Команда reboot перезавантажує систему. Зазвичай потребує привілеїв root/sudo. Дозволяє негайну або заплановану перезавантажку. Використовуйте команду shutdown для більшого контролю над часом та сповіщеннями користувачам.',
        commonMistakes: [
          'Запуск reboot без sudo (буде невдачу на більшості систем)',
          'Використання reboot замість shutdown для запланованих перезавантажень',
          'Невідправлення попередження користувачам перед перезавантажкою'
        ],
        thinkingTip: 'reboot - це "перезавантажити" - негайно перезавантажити систему'
      },
      pl: {
        title: 'Restart Systemu',
        shortDescription: 'Restartuje komputer',
        explanation: 'Polecenie reboot restartuje system. Zwykle wymaga uprawnień root/sudo. Pozwala na natychmiastowy lub zaplanowany restart. Użyj polecenia shutdown do większej kontroli nad czasem i powiadomieniami użytkowników.',
        commonMistakes: [
          'Uruchomienie reboot bez sudo (będzie porażka na większości systemów)',
          'Używanie reboot zamiast shutdown do zaplanowanych restartów',
          'Nie ostrzeżenie użytkowników przed restartowaniem'
        ],
        thinkingTip: 'reboot to "restart" - natychmiast zrestartuj system'
      },
      ru: {
        title: 'Перезагрузить Систему',
        shortDescription: 'Перезагружает компьютер',
        explanation: 'Команда reboot перезагружает систему. Обычно требует привилегий root/sudo. Позволяет немедленную или запланированную перезагрузку. Используйте команду shutdown для большего контроля над временем и уведомлениями пользователям.',
        commonMistakes: [
          'Запуск reboot без sudo (будет неудача на большинстве систем)',
          'Использование reboot вместо shutdown для запланированных перезагрузок',
          'Невысылание предупреждения пользователям перед перезагрузкой'
        ],
        thinkingTip: 'reboot - это "перезагрузить" - немедленно перезагрузить систему'
      }
    }
  },
  {
    id: 'gzip',
    category: 'files',
    command: 'gzip',
    syntax: 'gzip [options] filename',
    flags: ['-d (decompress)', '-k (keep)', '-1-9 (compression level)'],
    examples: [
      {
        command: 'gzip file.txt',
        explanation: {
          en: 'Compresses file.txt to file.txt.gz',
          uk: 'Стискає file.txt в file.txt.gz',
          pl: 'Kompresuje file.txt do file.txt.gz',
          ru: 'Сжимает file.txt в file.txt.gz'
        }
      },
      {
        command: 'gzip -d file.txt.gz',
        explanation: {
          en: 'Decompresses file.txt.gz back to file.txt',
          uk: 'Розстискає file.txt.gz назад до file.txt',
          pl: 'Dekompresuje file.txt.gz z powrotem do file.txt',
          ru: 'Распаковывает file.txt.gz обратно в file.txt'
        }
      },
      {
        command: 'gzip -k file.txt',
        explanation: {
          en: 'Compresses file.txt but keeps original file',
          uk: 'Стискає file.txt але зберігає оригінальний файл',
          pl: 'Kompresuje file.txt ale zachowuje oryginalny plik',
          ru: 'Сжимает file.txt но сохраняет исходный файл'
        }
      },
      {
        command: 'gzip -9 file.txt',
        explanation: {
          en: 'Compresses with maximum compression level (slowest)',
          uk: 'Стискає з максимальним рівнем стиску (найповільніше)',
          pl: 'Kompresuje z maksymalnym poziomem kompresji (najwolniej)',
          ru: 'Сжимает с максимальным уровнем сжатия (медленнее)'
        }
      }
    ],
    relatedCommands: ['gunzip', 'tar', 'zip'],
    translations: {
      en: {
        title: 'Compress File',
        shortDescription: 'Compresses files with gzip',
        explanation: 'The gzip command compresses files to reduce disk space. Creates .gz files. By default removes original file (use -k to keep). Cannot compress multiple files directly (use tar first).',
        commonMistakes: [
          'Forgetting that gzip removes original file by default',
          'Using gzip on single files (should use tar for directories)',
          'Thinking gzip is same as tar (different purposes)'
        ],
        thinkingTip: 'gzip is "compress file" - reduce file size with gzip compression'
      },
      uk: {
        title: 'Стиснути Файл',
        shortDescription: 'Стискає файли з gzip',
        explanation: 'Команда gzip стискає файли для зменшення дискового простору. Створює .gz файли. За замовчуванням видаляє оригінальний файл (використовуйте -k щоб зберегти). Не може стиснути кілька файлів безпосередньо (спочатку використовуйте tar).',
        commonMistakes: [
          'Забувати що gzip видаляє оригінальний файл за замовчуванням',
          'Використання gzip на окремих файлах (слід використовувати tar для директорій)',
          'Думка що gzip те саме що tar (різні цілі)'
        ],
        thinkingTip: 'gzip - це "стиснути файл" - зменшити розмір файлу з компресією gzip'
      },
      pl: {
        title: 'Kompresuj Plik',
        shortDescription: 'Kompresuje pliki z gzip',
        explanation: 'Polecenie gzip kompresuje pliki aby zmniejszyć przestrzeń dyskową. Tworzy pliki .gz. Domyślnie usuwa oryginalny plik (użyj -k aby zachować). Nie może kompresować wielu plików bezpośrednio (najpierw użyj tar).',
        commonMistakes: [
          'Zapominanie że gzip domyślnie usuwa oryginalny plik',
          'Używanie gzip na pojedynczych plikach (należy używać tar dla katalogów)',
          'Myślenie że gzip to to samo co tar (różne cele)'
        ],
        thinkingTip: 'gzip to "kompresuj plik" - zmniejsz rozmiar pliku z kompresją gzip'
      },
      ru: {
        title: 'Сжать Файл',
        shortDescription: 'Сжимает файлы с gzip',
        explanation: 'Команда gzip сжимает файлы для уменьшения дискового пространства. Создает файлы .gz. По умолчанию удаляет исходный файл (используйте -k чтобы сохранить). Не может сжимать несколько файлов напрямую (сначала используйте tar).',
        commonMistakes: [
          'Забывание что gzip по умолчанию удаляет исходный файл',
          'Использование gzip на отдельных файлах (следует использовать tar для каталогов)',
          'Мысль что gzip то же самое что tar (разные цели)'
        ],
        thinkingTip: 'gzip - это "сжать файл" - уменьшить размер файла с сжатием gzip'
      }
    }
  },
  {
    id: 'scp',
    category: 'networking',
    command: 'scp',
    syntax: 'scp [options] source destination',
    flags: ['-r (recursive)', '-P (port)', '-C (compression)', '-p (preserve)'],
    examples: [
      {
        command: 'scp file.txt user@host:/tmp/',
        explanation: {
          en: 'Copies file.txt to remote host in /tmp',
          uk: 'Копіює file.txt на віддалений хост в /tmp',
          pl: 'Kopiuje file.txt na zdalny host do /tmp',
          ru: 'Копирует file.txt на удаленный хост в /tmp'
        }
      },
      {
        command: 'scp -r folder/ user@host:/home/user/',
        explanation: {
          en: 'Recursively copies entire folder to remote host',
          uk: 'Рекурсивно копіює всю папку на віддалений хост',
          pl: 'Rekursywnie kopiuje całą folder na zdalny host',
          ru: 'Рекурсивно копирует всю папку на удаленный хост'
        }
      },
      {
        command: 'scp user@host:/tmp/file.txt .',
        explanation: {
          en: 'Downloads file from remote host to current directory',
          uk: 'Завантажує файл с віддаленого хосту в поточну директорію',
          pl: 'Pobiera plik ze zdalnego hosta do bieżącego katalogu',
          ru: 'Загружает файл с удаленного хоста в текущий каталог'
        }
      },
      {
        command: 'scp -P 2222 file.txt user@host:/tmp/',
        explanation: {
          en: 'Copies file using non-standard SSH port 2222',
          uk: 'Копіює файл використовуючи нестандартний SSH порт 2222',
          pl: 'Kopiuje plik używając niestandardowego portu SSH 2222',
          ru: 'Копирует файл используя нестандартный SSH порт 2222'
        }
      }
    ],
    relatedCommands: ['ssh', 'sftp', 'rsync'],
    translations: {
      en: {
        title: 'Secure Copy',
        shortDescription: 'Copies files between hosts via SSH',
        explanation: 'The scp command securely copies files between local and remote computers over SSH. Encrypt transfer like SSH. Can copy single files or entire directories with -r. Requires SSH access to remote host.',
        commonMistakes: [
          'Forgetting to use -r for directories',
          'Using capital P for port (SSH specifically uses capital -P)',
          'Mixing up source and destination order'
        ],
        thinkingTip: 'scp is "secure copy" - safely transfer files to remote servers'
      },
      uk: {
        title: 'Безпечне Копіювання',
        shortDescription: 'Копіює файли між хостами через SSH',
        explanation: 'Команда scp безпечно копіює файли між локальним та віддаленим комп\'ютерами через SSH. Шифрує передачу як SSH. Може копіювати окремі файли або цілі директорії з -r. Потребує SSH доступу до віддаленого хоста.',
        commonMistakes: [
          'Забувати використовувати -r для директорій',
          'Використання великої P для порту (SSH конкретно використовує велику -P)',
          'Змішування порядку джерела та місця призначення'
        ],
        thinkingTip: 'scp - це "безпечне копіювання" - безпечно передайте файли на віддалені сервери'
      },
      pl: {
        title: 'Bezpieczna Kopia',
        shortDescription: 'Kopiuje pliki między hostami przez SSH',
        explanation: 'Polecenie scp bezpiecznie kopiuje pliki między komputerem lokalnym a zdalnym przez SSH. Szyfruje transfer jak SSH. Może kopiować pojedyncze pliki lub całe katalogi z -r. Wymaga dostępu SSH do hosta zdalnego.',
        commonMistakes: [
          'Zapominanie użycia -r dla katalogów',
          'Używanie wielkiej P dla portu (SSH specyficznie używa wielkiej -P)',
          'Pomylenie porządku źródła i miejsca docelowego'
        ],
        thinkingTip: 'scp to "bezpieczna kopia" - bezpiecznie przenieś pliki na serwery zdalne'
      },
      ru: {
        title: 'Безопасная Копия',
        shortDescription: 'Копирует файлы между хостами через SSH',
        explanation: 'Команда scp безопасно копирует файлы между локальным и удаленным компьютерами через SSH. Шифрует передачу как SSH. Может копировать отдельные файлы или целые каталоги с -r. Требует SSH доступа к удаленному хосту.',
        commonMistakes: [
          'Забывание использовать -r для каталогов',
          'Использование большой P для порта (SSH специфически использует большую -P)',
          'Смешивание порядка источника и пункта назначения'
        ],
        thinkingTip: 'scp - это "безопасная копия" - безопасно передайте файлы на удаленные серверы'
      }
    }
  }
];

export const getCommandReference = (id: string): CommandReference | undefined => {
  return commandReferences.find(cmd => cmd.id === id);
};

export const getCommandsByCategory = (category: CommandCategory): CommandReference[] => {
  return commandReferences.filter(cmd => cmd.category === category);
};

export const searchCommands = (query: string): CommandReference[] => {
  const lowerQuery = query.toLowerCase();
  return commandReferences.filter(cmd =>
    cmd.command.toLowerCase().includes(lowerQuery) ||
    cmd.translations.en.title.toLowerCase().includes(lowerQuery) ||
    cmd.translations.en.shortDescription.toLowerCase().includes(lowerQuery)
  );
};