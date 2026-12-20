import type { Lang } from './i18n';
import { LANG_META } from './i18n';
import { t } from '../i18n';

export type IucnCode = 'EX' | 'EW' | 'CR' | 'EN' | 'VU' | 'NT' | 'LC' | 'DD' | 'NE';

export interface IucnCategoryInfo {
  code: IucnCode;
  name: string;
  shortDesc: string;
  color: string;
  bg: string;
  border: string;
  severityOrder: number;
}

export const IUCN_CATEGORIES: Record<IucnCode, IucnCategoryInfo> = {
  EX: {
    code: 'EX',
    name: 'Extinct',
    shortDesc: 'No reasonable doubt that the last individual has died.',
    color: '#FFFFFF',
    bg: '#1C1917',
    border: '#1C1917',
    severityOrder: 1,
  },
  EW: {
    code: 'EW',
    name: 'Extinct in the Wild',
    shortDesc: 'Known only to survive in cultivation, captivity, or as a naturalized population outside its historic range.',
    color: '#FFFFFF',
    bg: '#4C1D95',
    border: '#4C1D95',
    severityOrder: 2,
  },
  CR: {
    code: 'CR',
    name: 'Critically Endangered',
    shortDesc: 'Facing an extremely high risk of extinction in the wild.',
    color: '#FFFFFF',
    bg: '#A61C1C',
    border: '#8A1515',
    severityOrder: 3,
  },
  EN: {
    code: 'EN',
    name: 'Endangered',
    shortDesc: 'Facing a very high risk of extinction in the wild.',
    color: '#FFFFFF',
    bg: '#BF4A1B',
    border: '#9C3B14',
    severityOrder: 4,
  },
  VU: {
    code: 'VU',
    name: 'Vulnerable',
    shortDesc: 'Facing a high risk of extinction in the wild.',
    color: '#FFFFFF',
    bg: '#A96B16',
    border: '#8A5610',
    severityOrder: 5,
  },
  NT: {
    code: 'NT',
    name: 'Near Threatened',
    shortDesc: 'Close to qualifying for, or likely to qualify for, a threatened category in the near future.',
    color: '#FFFFFF',
    bg: '#4B6E2A',
    border: '#3C5921',
    severityOrder: 6,
  },
  LC: {
    code: 'LC',
    name: 'Least Concern',
    shortDesc: 'Evaluated and does not qualify for a higher risk category; widespread and abundant or recovering globally.',
    color: '#FFFFFF',
    bg: '#236647',
    border: '#1A4F36',
    severityOrder: 7,
  },
  DD: {
    code: 'DD',
    name: 'Data Deficient',
    shortDesc: 'Inadequate information to make a direct or indirect assessment of extinction risk.',
    color: '#FFFFFF',
    bg: '#57534E',
    border: '#44403C',
    severityOrder: 8,
  },
  NE: {
    code: 'NE',
    name: 'Not Evaluated',
    shortDesc: 'Not yet evaluated against the IUCN Red List criteria.',
    color: '#1E241F',
    bg: '#D6D3CD',
    border: '#BDB8AE',
    severityOrder: 9,
  },
};

export function getIucnCategory(code: IucnCode, lang: Lang = 'en'): IucnCategoryInfo {
  const base = IUCN_CATEGORIES[code];
  const strings = t(lang);
  return {
    ...base,
    name: strings.iucnNames[code],
    shortDesc: strings.iucnDescriptions[code],
  };
}

export function formatDate(isoDate: string, lang: Lang = 'en'): string {
  const d = new Date(isoDate + 'T00:00:00Z');
  return d.toLocaleDateString(LANG_META[lang].dateLocale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function trendSymbol(
  trend: 'Increasing' | 'Stable' | 'Decreasing' | 'Unknown',
  lang: Lang = 'en',
): string {
  const label = t(lang).trends[trend];
  switch (trend) {
    case 'Increasing': return `↗ ${label}`;
    case 'Decreasing': return `↘ ${label}`;
    case 'Stable': return `→ ${label}`;
    default: return `? ${label}`;
  }
}
