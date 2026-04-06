const pl = {
  ui: {
    appTitle: 'Linux CLI Trainer',
    learnMode: 'Nauka',
    practiceMode: 'Praktyka',
    sandboxMode: 'Piaskownica',
    objective: 'Cel',
    hint: 'Wskazówka',
    explainSolution: 'Wyjaśnij rozwiązanie',
    resetEnvironment: 'Resetuj środowisko',
    nextMission: 'Następne zadanie',
    showObjective: 'Pokaż cel',
    getHint: 'Pobierz wskazówkę',
    success: 'Sukces',
    error: 'Błąd',
    clearTerminal: 'Wyczyść terminal',
    language: 'Język',
    mode: 'Tryb',
    mission: 'Misja',
    progress: 'Postęp',
    terminal: 'Terminal',
    history: 'Historia',
    commandPrompt: 'Wpisz komendę i naciśnij Enter...',
    ready: 'Gotowy na komendę',
    topPanel: 'Środowisko terminala dla początkujących',
    noHints: 'Brak wskazówek w tej chwili.',
    missionCompleted: 'Misja ukończona!',
    resetNotice: 'Środowisko misji zostało zresetowane.',
    hintLevel: 'Poziom wskazówki',
    solutionExplanation: 'Wyjaśnienie rozwiązania',
    step: 'Krok',
    back: 'Wstecz',
    next: 'Dalej'
  },
  mission: {
    terminalBasics: {
      title: 'Podstawy terminala',
      goal: 'Sprawdź, gdzie jesteś',
      description: 'Terminal to twoje okno do systemu. Pokaż aktualną lokalizację.',
      objective: 'Uruchom pwd, aby wyświetlić bieżący katalog roboczy.',
      success: 'Użyłeś pwd, aby pokazać bieżącą ścieżkę.',
      hints: [
        'Polecenie do wyświetlenia bieżącego folderu to pwd.',
        'Spróbuj wpisać pwd i nacisnąć Enter.',
        'Wpisz dokładnie pwd, a terminal pokaże /home/user.'
      ],
      solution: 'Użyj pwd, aby zobaczyć bieżący katalog roboczy. To jedna z pierwszych komend w Linux.'
    },
    navigation: {
      title: 'Nawigacja',
      goal: 'Przemieszczaj się między katalogami',
      description: 'Naucz się zmieniać katalog i przeglądać zawartość folderów.',
      objective: 'Użyj cd, aby przejść do /home/user/documents, a następnie uruchom pwd.',
      success: 'Przeszedłeś do /home/user/documents.',
      hints: [
        'Polecenie do zmiany katalogu to cd.',
        'Użyj cd /home/user/documents, aby przejść do documents.',
        'Po cd uruchom pwd, żeby zweryfikować lokalizację.'
      ],
      solution: 'cd zmienia bieżący folder. Dodaj ścieżkę, a następnie użyj pwd, żeby sprawdzić wynik.'
    },
    listHidden: {
      title: 'Pokaż ukryte pliki',
      goal: 'Zobacz pliki zaczynające się od kropki',
      description: 'Niektóre pliki są domyślnie ukryte. Użyj flagi, by je wyświetlić.',
      objective: 'Użyj ls -la w /home/user, aby zobaczyć ukryte pliki.',
      success: 'Wyświetliłeś ukryte pliki za pomocą ls -la.',
      hints: [
        'ls pokazuje zawartość katalogu. Ukryty plik zaczyna się od kropki.',
        'Użyj ls -la, aby zobaczyć wszystkie pliki i szczegóły.',
        'Wpisz ls -la /home/user, aby zobaczyć ukryte pliki w home.'
      ],
      solution: 'ls -la pokazuje wszystkie pliki, w tym ukryte, oraz szczegóły dla każdego elementu.'
    },
    readFile: {
      title: 'Odczytaj plik',
      goal: 'Otwórz notatki przy użyciu prostego polecenia',
      description: 'Pliki zawierają tekst, który możesz przeczytać w terminalu. Użyj komendy, aby go wyświetlić.',
      objective: 'Pokaż zawartość /home/user/notes.txt używając cat.',
      success: 'Użyłeś cat, aby przeczytać notes.txt.',
      hints: [
        'cat wypisuje zawartość pliku na ekran.',
        'Użyj cat i ścieżkę do pliku.',
        'Wpisz cat /home/user/notes.txt, aby przeczytać notatki.'
      ],
      solution: 'cat odczytuje cały plik i wysyła go do terminala. To podstawowy sposób do przeglądania tekstu.'
    },
    searchText: {
      title: 'Wyszukaj tekst',
      goal: 'Znajdź słowo kluczowe w pliku',
      description: 'Użyj grep, aby wyszukać termin w pliku.',
      objective: 'Wyszukaj słowo password w /home/user/notes.txt używając grep.',
      success: 'Znalazłeś słowo kluczowe za pomocą grep.',
      hints: [
        'grep szuka tekstu według wzorca.',
        'Użyj grep password /home/user/notes.txt.',
        'Powinno wyświetlić linię zawierającą słowo.'
      ],
      solution: 'grep sprawdza każdą linię pliku i pokazuje tylko te, które zawierają wyszukiwany termin.'
    },
    redirect: {
      title: 'Przekierowanie wyjścia',
      goal: 'Zapisz wynik polecenia do pliku',
      description: 'Użyj >, aby wysłać wynik polecenia do pliku zamiast na ekran.',
      objective: 'Utwórz /home/user/result.txt, przekierowując wynik echo.',
      success: 'Zapisano tekst do result.txt za pomocą przekierowania.',
      hints: [
        'echo wypisuje tekst w terminalu.',
        'Użyj > po komendzie, aby zapisać wynik do pliku.',
        'Polecenie echo hello > /home/user/result.txt utworzy plik.'
      ],
      solution: 'Operator > przekierowuje wynik polecenia do pliku. Jeśli plik nie istnieje, zostanie utworzony.'
    }
  },
  terminal: {
    commandNotFound: 'Nie znaleziono polecenia: {command}. Spróbuj innej komendy Linux lub help.',
    cdNoDirectory: 'cd: nie ma takiego katalogu: {path}',
    permissionDenied: 'Odmowa dostępu: {path}',
    notDirectory: 'To nie jest katalog: {path}',
    fileNotFound: 'Nie znaleziono pliku: {path}',
    invalidOption: 'Nieprawidłowa opcja lub składnia dla {command}.',
    missingArguments: 'Brakuje argumentów dla {command}.',
    cannotRemove: 'Nie można usunąć {path}. Upewnij się, że istnieje i jest pusty, jeśli to katalog.',
    noMatch: 'Brak dopasowań.',
    welcome: 'Witamy w Linux CLI Trainer. Zacznij od pwd, aby sprawdzić bieżący katalog.',
    serviceNotFound: 'Nie znaleziono usługi: {name}',
    needSudo: 'Musisz użyć sudo, aby uruchomić {command}. Spróbuj poprzedzić komendę sudo.',
    environmentReset: 'Środowisko misji zresetowane. Gotowy do nowej próby.',
    commandHistory: 'Historia poleceń:',
    bashPrompt: 'user@linux:$ '
  },
  reference: {
    title: 'Podręcznik poleceń',
    searchPlaceholder: 'Szukaj poleceń...',
    filterByCategory: 'Filtruj według kategorii',
    allCategories: 'Wszystkie kategorie',
    categories: {
      navigation: 'Nawigacja',
      files: 'Pliki',
      text: 'Narzędzia tekstowe',
      permissions: 'Uprawnienia',
      processes: 'Procesy',
      system: 'Informacje systemowe',
      networking: 'Sieć',
      logs: 'Logi',
      docker: 'Docker'
    },
    commandDetails: 'Szczegóły polecenia',
    syntax: 'Składnia',
    commonFlags: 'Wspólne flagi',
    examples: 'Przykłady',
    commonMistakes: 'Wspólne błędy',
    thinkingTip: 'Wskazówka do myślenia',
    relatedCommands: 'Powiązane polecenia',
    noResults: 'Nie znaleziono poleceń',
    openReference: 'Otwórz podręcznik poleceń',
    learnCommand: 'Naucz się tego polecenia',
    viewExamples: 'Zobacz przykłady'
  }
};

export default pl;
