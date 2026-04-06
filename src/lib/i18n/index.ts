import en from '../../messages/en';
import uk from '../../messages/uk';
import pl from '../../messages/pl';
import ru from '../../messages/ru';

export type SupportedLanguage = 'en' | 'uk' | 'pl' | 'ru';

const messages = { en, uk, pl, ru };

export type TranslationKey = `${string}`;

export function getMessages(lang: SupportedLanguage) {
  return messages[lang] ?? messages.en;
}

export function translate(lang: SupportedLanguage, key: string, params?: Record<string, string>) {
  const keys = key.split('.');
  let value: any = getMessages(lang);

  for (const segment of keys) {
    if (typeof value !== 'object' || value === null) return key;
    value = value[segment];
  }

  if (typeof value !== 'string') return key;

  if (params) {
    Object.entries(params).forEach(([paramKey, paramValue]) => {
      value = value.replace(`{${paramKey}}`, paramValue);
    });
  }

  return value;
}
