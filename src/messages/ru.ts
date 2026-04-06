const ru = {
  ui: {
    appTitle: 'Linux CLI Trainer',
    learnMode: 'Учиться',
    practiceMode: 'Практика',
    sandboxMode: 'Песочница',
    objective: 'Цель',
    hint: 'Подсказка',
    explainSolution: 'Объяснить решение',
    resetEnvironment: 'Сбросить среду',
    nextMission: 'Следующая миссия',
    showObjective: 'Показать цель',
    getHint: 'Получить подсказку',
    success: 'Успех',
    error: 'Ошибка',
    clearTerminal: 'Очистить терминал',
    language: 'Язык',
    mode: 'Режим',
    mission: 'Миссия',
    progress: 'Прогресс',
    terminal: 'Терминал',
    history: 'История',
    commandPrompt: 'Введите команду и нажмите Enter...',
    ready: 'Готово к команде',
    topPanel: 'Терминальная среда для новичков',
    noHints: 'Пока нет подсказок.',
    missionCompleted: 'Миссия выполнена!',
    resetNotice: 'Окружение миссии было сброшено.',
    hintLevel: 'Уровень подсказки',
    solutionExplanation: 'Объяснение решения',
    step: 'Шаг',
    back: 'Назад',
    next: 'Далее'
  },
  mission: {
    terminalBasics: {
      title: 'Основы терминала',
      goal: 'Узнайте, где вы находитесь',
      description: 'Терминал — это ваш доступ к системе. Покажите текущую локацию.',
      objective: 'Выполните pwd, чтобы вывести текущую рабочую директорию.',
      success: 'Вы использовали pwd, чтобы показать текущий путь.',
      hints: [
        'Команда для вывода текущей папки — pwd.',
        'Попробуйте ввести pwd и нажать Enter.',
        'Введите pwd точно, и терминал покажет /home/user.'
      ],
      solution: 'Используйте pwd, чтобы отобразить текущую рабочую директорию. Это одна из первых команд в Linux.'
    },
    navigation: {
      title: 'Навигация',
      goal: 'Переходите между каталогами',
      description: 'Научитесь менять каталог и смотреть содержимое папок.',
      objective: 'Используйте cd, чтобы перейти в /home/user/documents, а затем выполните pwd.',
      success: 'Вы перешли в /home/user/documents.',
      hints: [
        'Команда для смены каталога — cd.',
        'Используйте cd /home/user/documents, чтобы перейти в documents.',
        'После cd выполните pwd, чтобы проверить местоположение.'
      ],
      solution: 'cd меняет текущую папку. Добавьте путь, затем используйте pwd, чтобы проверить результат.'
    },
    listHidden: {
      title: 'Показать скрытые файлы',
      goal: 'Увидеть файлы, которые начинаются с точки',
      description: 'Некоторые файлы скрыты по умолчанию. Используйте флаг, чтобы увидеть их.',
      objective: 'Используйте ls -la в /home/user, чтобы увидеть скрытые файлы.',
      success: 'Вы перечислили скрытые файлы с помощью ls -la.',
      hints: [
        'ls показывает содержимое каталога. Скрытый файл начинается с точки.',
        'Используйте ls -la, чтобы показать все файлы и детали.',
        'Введите ls -la /home/user, чтобы увидеть скрытые файлы в home.'
      ],
      solution: 'ls -la показывает все файлы, включая скрытые, и детальную информацию о каждом.'
    },
    readFile: {
      title: 'Прочитать файл',
      goal: 'Открыть заметки через простой просмотр',
      description: 'Файлы содержат текст, который можно читать в терминале. Используйте команду, чтобы отобразить его.',
      objective: 'Покажите содержимое /home/user/notes.txt с помощью cat.',
      success: 'Вы использовали cat для чтения notes.txt.',
      hints: [
        'cat выводит содержимое файла на экран.',
        'Используйте cat и путь к файлу.',
        'Введите cat /home/user/notes.txt, чтобы прочитать заметки.'
      ],
      solution: 'cat читает файл и выводит его в терминал. Это простой способ просмотреть текст.'
    },
    searchText: {
      title: 'Поиск в тексте',
      goal: 'Найти ключевое слово внутри файла',
      description: 'Используйте grep, чтобы найти термин в файле.',
      objective: 'Найдите слово password в /home/user/notes.txt с помощью grep.',
      success: 'Вы нашли ключевое слово с помощью grep.',
      hints: [
        'grep ищет текст по шаблону.',
        'Используйте grep password /home/user/notes.txt.',
        'Команда должна показать строку, содержащую слово.'
      ],
      solution: 'grep проверяет каждую строку файла и показывает только те, которые содержат искомый термин.'
    },
    redirect: {
      title: 'Перенаправление вывода',
      goal: 'Сохранить вывод команды в файл',
      description: 'Используйте >, чтобы отправить вывод команды в файл вместо экрана.',
      objective: 'Создайте /home/user/result.txt, перенаправив вывод echo.',
      success: 'Вы записали текст в result.txt с помощью перенаправления.',
      hints: [
        'echo выводит текст в терминал.',
        'Используйте > после команды, чтобы сохранить вывод в файл.',
        'Команда echo hello > /home/user/result.txt создаст файл.'
      ],
      solution: 'Оператор > отправляет вывод команды в файл. Если файл не существует, он создается.'
    }
  },
  terminal: {
    commandNotFound: 'Команда не найдена: {command}. Попробуйте другую команду Linux или help.',
    cdNoDirectory: 'cd: нет такого каталога: {path}',
    permissionDenied: 'Доступ запрещен: {path}',
    notDirectory: 'Не каталог: {path}',
    fileNotFound: 'Файл не найден: {path}',
    invalidOption: 'Неверная опция или синтаксис для {command}.',
    missingArguments: 'Не хватает аргументов для {command}.',
    cannotRemove: 'Невозможно удалить {path}. Убедитесь, что он существует и пуст, если это каталог.',
    noMatch: 'Совпадений не найдено.',
    welcome: 'Добро пожаловать в Linux CLI Trainer. Начните с pwd, чтобы проверить текущий каталог.',
    serviceNotFound: 'Сервис не найден: {name}',
    needSudo: 'Нужно sudo, чтобы запустить {command}. Попробуйте добавить sudo.',
    environmentReset: 'Среда миссии сброшена. Готово к новой попытке.',
    commandHistory: 'История команд:',
    bashPrompt: 'user@linux:$ '
  },
  reference: {
    title: 'Справочник команд',
    searchPlaceholder: 'Поиск команд...',
    filterByCategory: 'Фильтр по категории',
    allCategories: 'Все категории',
    categories: {
      navigation: 'Навигация',
      files: 'Файлы',
      text: 'Текст',
      permissions: 'Разрешения',
      processes: 'Процессы',
      system: 'Система',
      networking: 'Сеть',
      logs: 'Логи',
      docker: 'Docker'
    },
    commandDetails: 'Детали команды',
    syntax: 'Синтаксис',
    commonFlags: 'Общие флаги',
    examples: 'Примеры',
    commonMistakes: 'Распространенные ошибки',
    thinkingTip: 'Совет для мышления',
    relatedCommands: 'Связанные команды',
    noResults: 'Команды не найдены',
    openReference: 'Открыть справочник команд',
    learnCommand: 'Изучить эту команду',
    viewExamples: 'Посмотреть примеры'
  }
};

export default ru;
