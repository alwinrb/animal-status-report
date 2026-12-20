/**
 * Google AdSense configuration for Animal Status Report.
 *
 * publisherId: the AdSense publisher ID, including the "ca-" prefix.
 * slotId: the numeric ID of the single manually created display ad unit.
 *   Leave this empty until the real slot ID is known. Do not invent one.
 *
 * While publisherId is set:
 * - the AdSense verification script is loaded once in <head> on every page
 * - the google-adsense-account verification meta tag is output
 * While slotId is empty or invalid:
 * - no ad box or reserved blank space is shown
 *
 * After filling slotId:
 * - keep Auto ads turned off in AdSense so only this one unit can appear
 * - for visitors in the EEA, UK, and Switzerland, enable Google's consent
 *   message in AdSense under Privacy & messaging
 */
export const adsense = {
  publisherId: 'ca-pub-5709943219561162',
  slotId: '',
} as const;

const PUBLISHER_ID_PATTERN = /^ca-pub-\d+$/;
const SLOT_ID_PATTERN = /^\d+$/;

export function hasAdSensePublisherId(): boolean {
  return PUBLISHER_ID_PATTERN.test(adsense.publisherId.trim());
}

export function isAdSenseReady(): boolean {
  return hasAdSensePublisherId() && SLOT_ID_PATTERN.test(adsense.slotId.trim());
}
