import { ui, defaultLang } from './ui';

export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as keyof typeof ui;
  return defaultLang;
}

export function useTranslations(lang: keyof typeof ui) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]) {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/** Strip the locale prefix from a URL pathname so it can be used with getRelativeLocaleUrl. */
export function getPathWithoutLocale(url: URL): string {
  const parts = url.pathname.split('/').filter(Boolean);
  if (parts.length > 0 && parts[0] in ui && parts[0] !== defaultLang) {
    const rest = parts.slice(1).join('/');
    return rest ? `/${rest}/` : '/';
  }
  return url.pathname;
}
