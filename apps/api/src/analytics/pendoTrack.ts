/** Server-side Pendo Track Events sent to the Pendo Track API. */

export type TrackEventProperties = Record<string, string | number | boolean>;

// The Track Event secret is read from the environment and must never be committed.
const dataHost = process.env.PENDO_DATA_HOST ?? "data.pendo-dev.pendo-dev.com";
const trackEventSecret = process.env.PENDO_TRACK_EVENT_SECRET;

/**
 * Sends one Track Event to Pendo. Fire-and-forget: tracking failures are logged and never
 * change the response the route sends.
 */
export function trackServerEvent(
  event: string,
  visitorId: string,
  accountId: string,
  properties: TrackEventProperties = {}
): void {
  if (!trackEventSecret) return;
  try {
    void fetch(`https://${dataHost}/data/track`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-pendo-integration-key": trackEventSecret,
      },
      body: JSON.stringify({
        type: "track",
        event,
        visitorId,
        accountId,
        timestamp: Date.now(),
        properties,
      }),
    })
      .then((response) => {
        if (!response.ok) {
          console.error(`Pendo track event "${event}" failed with ${response.status}`);
        }
      })
      .catch((error: unknown) => {
        console.error(`Pendo track event "${event}" failed`, error);
      });
  } catch (error) {
    console.error(`Pendo track event "${event}" failed`, error);
  }
}
