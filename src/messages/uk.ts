const uk = {
  ui: {
    appTitle: 'Linux CLI Trainer',
    learnMode: 'Вчитися',
    practiceMode: 'Практика',
    sandboxMode: 'Пісочниця',
    objective: 'Мета',
    hint: 'Підказка',
    explainSolution: 'Пояснити рішення',
    resetEnvironment: 'Скинути середовище',
    nextMission: 'Наступне завдання',
    showObjective: 'Показати мету',
    getHint: 'Отримати підказку',
    success: 'Успіх',
    error: 'Помилка',
    clearTerminal: 'Очистити термінал',
    language: 'Мова',
    mode: 'Режим',
    mission: 'Завдання',
    progress: 'Прогрес',
    terminal: 'Термінал',
    history: 'Історія',
    commandPrompt: 'Введіть команду і натисніть Enter...',
    ready: 'Готово до команди',
    topPanel: 'Термінальне середовище для початківців',
    noHints: 'Підказок поки немає.',
    missionCompleted: 'Завдання виконано!',
    resetNotice: 'Середовище завдання було скинуто.',
    hintLevel: 'Рівень підказки',
    solutionExplanation: 'Пояснення рішення',
    step: 'Крок',
    back: 'Назад',
    next: 'Вперед'
  },
  mission: {
    terminalBasics: {
      title: 'Основи терміналу',
      goal: 'Дізнатися, де ви знаходитеся',
      description: 'Термінал — це ваше вікно до системи. Покажіть поточне місце роботи.',
      objective: 'Виконайте pwd, щоб вивести поточну робочу директорію.',
      success: 'Ви використали pwd, щоб показати поточний шлях.',
      hints: [
        'Команда для виведення поточної папки: pwd.',
        'Спробуйте ввести pwd і натиснути Enter.',
        'Введіть pwd точно, і термінал покаже /home/user.'
      ],
      solution: 'Використайте pwd, щоб відобразити поточну робочу директорію. Це одна з перших команд у Linux.'
    },
    navigation: {
      title: 'Навігація',
      goal: 'Переміщатися між директоріями',
      description: 'Навчіться змінювати директорію та переглядати вміст папок.',
      objective: 'Використайте cd, щоб перейти до /home/user/documents, а потім запустіть pwd.',
      success: 'Ви перейшли до /home/user/documents.',
      hints: [
        'Команда для зміни директорії: cd.',
        'Використайте cd /home/user/documents, щоб перейти в documents.',
        'Після cd запустіть pwd, щоб перевірити місцезнаходження.'
      ],
      solution: 'cd змінює поточну папку. Додайте шлях, після чого використайте pwd для перевірки.'
    },
    listHidden: {
      title: 'Показати приховані файли',
      goal: 'Побачити файли, що починаються з крапки',
      description: 'Деякі файли за замовчуванням приховані. Використайте прапорець, щоб побачити їх.',
      objective: 'Використайте ls -la в /home/user, щоб побачити приховані файли.',
      success: 'Ви перелічили приховані файли за допомогою ls -la.',
      hints: [
        'ls показує вміст директорії. Прихований файл починається з крапки.',
        'Використайте ls -la, щоб показати всі файли з деталями.',
        'Введіть ls -la /home/user, щоб побачити приховані файли в home.'
      ],
      solution: 'ls -la перелічує всі файли, включаючи приховані, і показує деталі для кожного.'
    },
    readFile: {
      title: 'Прочитати файл',
      goal: 'Відкрити нотатки через простий перегляд',
      description: 'Файли містять текст, який можна читати в терміналі. Використайте команду для виведення.',
      objective: 'Покажіть вміст /home/user/notes.txt за допомогою cat.',
      success: 'Ви використали cat для читання notes.txt.',
      hints: [
        'cat виводить вміст файлу на екран.',
        'Використайте cat і шлях до файлу.',
        'Введіть cat /home/user/notes.txt, щоб прочитати нотатки.'
      ],
      solution: 'cat читає файл і виводить його в термінал. Це простий спосіб переглянути текст.'
    },
    searchText: {
      title: 'Пошук тексту',
      goal: 'Знайти ключове слово всередині файлу',
      description: 'Використайте grep для пошуку терміну в файлі.',
      objective: 'Знайдіть слово password у /home/user/notes.txt за допомогою grep.',
      success: 'Ви знайшли ключове слово за допомогою grep.',
      hints: [
        'grep шукає текст за шаблоном.',
        'Використайте grep password /home/user/notes.txt.',
        'Команда повинна вивести рядок, який містить слово.'
      ],
      solution: 'grep перевіряє кожен рядок файлу і показує лише ті, що містять потрібне слово.'
    },
    redirect: {
      title: 'Перенаправлення виводу',
      goal: 'Зберегти вивід команди в файл',
      description: 'Використайте >, щоб направити вивід команди в файл замість екрану.',
      objective: 'Створіть /home/user/result.txt, перенаправивши echo-вивід.',
      success: 'Ви записали текст у result.txt за допомогою перенаправлення.',
      hints: [
        'echo виводить текст у термінал.',
        'Використайте > після команди, щоб зберегти вивід у файл.',
        'Команда на зразок echo hello > /home/user/result.txt створить файл.'
      ],
      solution: 'Оператор > відправляє вивід команди у файл. Якщо файл не існує, він створюється.'
    }
  },
  terminal: {
    commandNotFound: 'Команда не знайдена: {command}. Спробуйте іншу Linux-команду або help.',
    cdNoDirectory: 'cd: немає такого каталогу: {path}',
    permissionDenied: 'Доступ заборонено: {path}',
    notDirectory: 'Не каталог: {path}',
    fileNotFound: 'Файл не знайдено: {path}',
    invalidOption: 'Неправильна опція або синтаксис для {command}.',
    missingArguments: 'Не вистачає аргументів для {command}.',
    cannotRemove: 'Неможливо видалити {path}. Переконайтеся, що він існує і порожній, якщо видаляєте каталог.',
    noMatch: 'Співпадінь не знайдено.',
    welcome: 'Ласкаво просимо до Linux CLI Trainer. Почніть з pwd, щоб перевірити поточну директорію.',
    serviceNotFound: 'Сервіс не знайдено: {name}',
    needSudo: 'Потрібен sudo для запуску {command}. Спробуйте додати sudo.',
    environmentReset: 'Середовище завдання скинуто. Готово до нової спроби.',
    commandHistory: 'Історія команд:',
    bashPrompt: 'user@linux:$ '
  },
  reference: {
    title: 'Довідник команд',
    searchPlaceholder: 'Пошук команд...',
    filterByCategory: 'Фільтр за категорією',
    allCategories: 'Всі категорії',
    categories: {
      navigation: 'Навігація',
      files: 'Файли',
      text: 'Текст',
      permissions: 'Дозволи',
      processes: 'Процеси',
      system: 'Система',
      networking: 'Мережа',
      logs: 'Логи',
      docker: 'Docker'
    },
    commandDetails: 'Деталі команди',
    syntax: 'Синтаксис',
    commonFlags: 'Поширені прапорці',
    examples: 'Приклади',
    commonMistakes: 'Поширені помилки',
    thinkingTip: 'Порада для мислення',
    relatedCommands: 'Пов\'язані команди',
    noResults: 'Команди не знайдено',
    openReference: 'Відкрити довідник команд',
    learnCommand: 'Вивчити цю команду',
    viewExamples: 'Переглянути приклади'
  }
};

export default uk;
