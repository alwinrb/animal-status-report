import type { Lang } from '../lib/i18n';
import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import { nl } from './nl';
import type { UiStrings } from './types';

export const ui: Record<Lang, UiStrings> = { en, nl, es, fr };

export function t(lang: Lang): UiStrings {
  return ui[lang];
}

export function interpolate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''));
}

export type { UiStrings };
