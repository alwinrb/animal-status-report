import type { APIRoute } from 'astro';
import { isTranslatedLang, TRANSLATED_LOCALES } from '../../lib/i18n';
import { reportsRssResponse } from '../../lib/rss';

export function getStaticPaths() {
  return TRANSLATED_LOCALES.map((lang) => ({ params: { lang } }));
}

export const GET: APIRoute = async ({ params }) => {
  const lang = params.lang;
  if (!isTranslatedLang(lang)) {
    throw new Error(`Unsupported locale: ${lang}`);
  }
  return reportsRssResponse(lang);
};
