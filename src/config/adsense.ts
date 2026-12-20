/**
 * Google AdSense configuration for Animal Status Report.
 *
 * Leave both values empty until the real IDs from the AdSense account are known.
 * Do not invent, copy, or paste example or placeholder IDs.
 *
 * publisherId: the AdSense publisher ID, including the "ca-" prefix
 *   (Account → Settings → Account information).
 * slotId: the numeric ID of the single manually created display ad unit.
 *
 * While publisherId is empty or invalid:
 * - the google-adsense-account verification meta tag is not output
 * While either value is empty or invalid:
 * - the AdSense script is not loaded
 * - no ad box or reserved blank space is shown
 *
 * After filling these in:
 * - add the matching ads.txt line described in public/ads.txt
 * - keep Auto ads turned off in AdSense so only this one unit can appear
 * - for visitors in the EEA, UK, and Switzerland, enable Google's consent
 *   message in AdSense under Privacy & messaging
 */
export const adsense = {
  publisherId: '',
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
