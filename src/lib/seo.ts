import { localizePath, type Lang } from './i18n';

export const SITE_URL = 'https://www.animalstatusreport.com';
export const SITE_NAME = 'Animal Status Report';
export const SITE_LOGO_PATH = '/brand/emblem-256.png';
export const SITE_EMAIL = 'contact@animalstatusreport.com';
export const DEFAULT_OG_IMAGE = '/images/og-animal-status-report-1200.jpg';
export const SOCIAL_PROFILES = {
  x: 'https://x.com/Animalstatusrep',
  facebook: 'https://www.facebook.com/AnimalStatusReport/',
} as const;
export const ORGANIZATION_SAME_AS = [SOCIAL_PROFILES.x, SOCIAL_PROFILES.facebook];
export const SITE_FOUNDER_NAME = 'Alwin Boeijkens';

export type JsonLd = Record<string, unknown>;

export function absoluteUrl(pathOrUrl: string): string {
  return new URL(pathOrUrl, SITE_URL).toString();
}

export function localizedAbsoluteUrl(path: string, lang: Lang): string {
  return absoluteUrl(localizePath(path, lang));
}

export function trimMetaDescription(text: string, maxLength = 160): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLength) return normalized;

  const ellipsis = '…';
  const budget = Math.max(1, maxLength - ellipsis.length);
  const sliced = normalized.slice(0, budget);
  const lastSpace = sliced.lastIndexOf(' ');
  const minWordBoundary = Math.min(140, budget);
  const clipped = (lastSpace >= minWordBoundary ? sliced.slice(0, lastSpace) : sliced)
    .replace(/[\s,;:–—-]+$/u, '')
    .trim();

  return `${clipped}${ellipsis}`;
}

export function serializeJsonLd(data: JsonLd | JsonLd[]): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

function founderPerson(): JsonLd {
  return {
    '@type': 'Person',
    name: SITE_FOUNDER_NAME,
  };
}

function publisherOrganization(): JsonLd {
  return {
    '@type': 'Organization',
    name: SITE_NAME,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl(SITE_LOGO_PATH),
    },
    sameAs: ORGANIZATION_SAME_AS,
    founder: founderPerson(),
  };
}

export function homepageJsonLd(lang: Lang): JsonLd[] {
  const homeUrl = localizedAbsoluteUrl('/', lang);
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
      logo: absoluteUrl(SITE_LOGO_PATH),
      email: SITE_EMAIL,
      sameAs: ORGANIZATION_SAME_AS,
      founder: founderPerson(),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_NAME,
      url: homeUrl,
      inLanguage: lang,
    },
  ];
}

export function breadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
  lang: Lang,
): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: localizedAbsoluteUrl(item.path, lang),
    })),
  };
}

export function newsArticleJsonLd(options: {
  lang: Lang;
  headline: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
  path: string;
}): JsonLd {
  const pageUrl = localizedAbsoluteUrl(options.path, options.lang);
  const article: JsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: options.headline,
    description: options.description,
    datePublished: options.datePublished,
    image: absoluteUrl(options.image ?? DEFAULT_OG_IMAGE),
    author: publisherOrganization(),
    publisher: publisherOrganization(),
    mainEntityOfPage: pageUrl,
    inLanguage: options.lang,
  };

  if (options.dateModified) {
    article.dateModified = options.dateModified;
  }

  return article;
}

export function articleJsonLd(options: {
  lang: Lang;
  headline: string;
  description: string;
  dateModified?: string;
  image?: string;
  path: string;
}): JsonLd {
  const pageUrl = localizedAbsoluteUrl(options.path, options.lang);
  const article: JsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: options.headline,
    description: options.description,
    image: absoluteUrl(options.image ?? DEFAULT_OG_IMAGE),
    publisher: publisherOrganization(),
    mainEntityOfPage: pageUrl,
    inLanguage: options.lang,
  };

  if (options.dateModified) {
    article.dateModified = options.dateModified;
  }

  return article;
}
