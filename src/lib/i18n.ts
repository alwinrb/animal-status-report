export const LOCALES = ['en', 'nl', 'es', 'fr'] as const;
export type Lang = (typeof LOCALES)[number];
export const TRANSLATED_LOCALES = ['nl', 'es', 'fr'] as const;
export type TranslatedLang = (typeof TRANSLATED_LOCALES)[number];

export const LANG_META: Record<Lang, { nativeName: string; htmlLang: string; hreflang: string; dateLocale: string }> = {
  en: { nativeName: 'English', htmlLang: 'en', hreflang: 'en', dateLocale: 'en-US' },
  nl: { nativeName: 'Nederlands', htmlLang: 'nl', hreflang: 'nl', dateLocale: 'nl-NL' },
  es: { nativeName: 'Español', htmlLang: 'es', hreflang: 'es', dateLocale: 'es-ES' },
  fr: { nativeName: 'Français', htmlLang: 'fr', hreflang: 'fr', dateLocale: 'fr-FR' },
};

export function isLang(value: string | undefined): value is Lang {
  return LOCALES.includes(value as Lang);
}

export function isTranslatedLang(value: string | undefined): value is TranslatedLang {
  return TRANSLATED_LOCALES.includes(value as TranslatedLang);
}

export function normalizePath(pathname: string): string {
  if (!pathname) return '/';
  const withSlash = pathname.endsWith('/') || pathname.includes('.') ? pathname : `${pathname}/`;
  return withSlash === '' ? '/' : withSlash;
}

export function getLangFromPath(pathname: string): Lang {
  const segment = pathname.split('/').filter(Boolean)[0];
  return isLang(segment) && segment !== 'en' ? segment : 'en';
}

export function stripLangPrefix(pathname: string): string {
  const path = normalizePath(pathname);
  const lang = getLangFromPath(path);
  if (lang === 'en') return path;
  const stripped = path.replace(new RegExp(`^/${lang}`), '') || '/';
  return stripped.startsWith('/') ? stripped : `/${stripped}`;
}

export function localizePath(path: string, lang: Lang): string {
  const bare = stripLangPrefix(path);
  if (lang === 'en') return bare;
  if (bare === '/') return `/${lang}/`;
  return `/${lang}${bare}`;
}

export function switchLanguagePath(currentPath: string, target: Lang): string {
  return localizePath(currentPath, target);
}

export function htmlLang(lang: Lang): string {
  return LANG_META[lang].htmlLang;
}
