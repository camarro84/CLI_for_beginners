'use client';

import { useLanguage } from '../context/LanguageContext';

const languages = [
  { code: 'en', label: 'English' },
  { code: 'uk', label: 'Українська' },
  { code: 'pl', label: 'Polski' },
  { code: 'ru', label: 'Русский' },
];

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();
  return (
    <div className="flex items-center gap-2 text-sm text-slate-200">
      <span>{t('ui.language')}:</span>
      <select
        value={language}
        onChange={(event) => setLanguage(event.target.value as any)}
        className="rounded bg-slate-900 px-2 py-1 text-slate-100 border border-slate-700"
      >
        {languages.map((item) => (
          <option key={item.code} value={item.code}>
            {item.label}
          </option>
        ))}
      </select>
    </div>
  );
}
