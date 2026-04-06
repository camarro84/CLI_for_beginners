const LANGUAGE_KEY = 'linux-trainer-language';
const PROGRESS_KEY = 'linux-trainer-progress';

export function loadLanguage(): string | null {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem(LANGUAGE_KEY);
}

export function saveLanguage(language: string) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(LANGUAGE_KEY, language);
}

export function loadProgress(): string | null {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem(PROGRESS_KEY);
}

export function saveProgress(data: unknown) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(data));
}
