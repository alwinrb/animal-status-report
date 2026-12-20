/**
 * Google AdSense configuration for Animal Status Report.
 *
 * publisherId: the AdSense publisher ID, including the "ca-" prefix.
 * slotId: the numeric ID of the single manually created display ad unit
 *   named "Onderaan inhoud".
 *
 * While publisherId is set:
 * - the AdSense verification script is loaded once in <head> on every page
 * - the google-adsense-account verification meta tag is output
 * While slotId is set:
 * - the single manual ad unit is rendered on the selected content pages
 *
 * Keep Auto ads turned off in AdSense so only this one unit can appear.
 * For visitors in the EEA, UK, and Switzerland, enable Google's consent
 * message in AdSense under Privacy & messaging.
 */
export const adsense = {
  publisherId: 'ca-pub-5709943219561162',
  slotId: '2829481221',
} as const;

const PUBLISHER_ID_PATTERN = /^ca-pub-\d+$/;
const SLOT_ID_PATTERN = /^\d+$/;

export function hasAdSensePublisherId(): boolean {
  return PUBLISHER_ID_PATTERN.test(adsense.publisherId.trim());
}

export function isAdSenseReady(): boolean {
  return hasAdSensePublisherId() && SLOT_ID_PATTERN.test(adsense.slotId.trim());
}
