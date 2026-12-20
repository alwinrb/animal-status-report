/**
 * Google Analytics 4 configuration for Animal Status Report.
 *
 * measurementId: the GA4 measurement ID supplied by the site owner.
 *
 * Consent Mode:
 * - analytics_storage (and the Consent Mode v2 advertising signals) default
 *   to denied for visitors in the EEA, the United Kingdom, and Switzerland
 * - Google's existing AdSense Privacy & messaging consent message updates
 *   those defaults after the visitor chooses
 * - visitors outside those regions default to granted, because Google's CMP
 *   only updates consent for people who are shown the European regulations
 *   message
 *
 * In AdSense, enable both "Consent mode for advertising purposes" and
 * "Consent mode for analytics purposes" on the European regulations message
 * so the published consent message can update analytics_storage.
 */
export const analytics = {
  measurementId: 'G-6LWQ22YDSK',
} as const;

const MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]+$/;

export function hasGaMeasurementId(): boolean {
  return MEASUREMENT_ID_PATTERN.test(analytics.measurementId.trim());
}

/**
 * ISO 3166-1 alpha-2 codes for the EEA, the United Kingdom, and Switzerland.
 * Used with gtag consent default `region` so Analytics cookies stay off
 * until the visitor consents in those places.
 */
export const CONSENT_REQUIRED_REGIONS = [
  'AT',
  'BE',
  'BG',
  'HR',
  'CY',
  'CZ',
  'DK',
  'EE',
  'FI',
  'FR',
  'DE',
  'GR',
  'HU',
  'IE',
  'IT',
  'LV',
  'LT',
  'LU',
  'MT',
  'NL',
  'PL',
  'PT',
  'RO',
  'SK',
  'SI',
  'ES',
  'SE',
  'IS',
  'LI',
  'NO',
  'GB',
  'CH',
] as const;
