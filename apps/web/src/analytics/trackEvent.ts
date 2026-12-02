/** Generic browser Track Events sent through the Pendo agent (typed in objectEvents.ts). */

export type TrackEventProperties = Record<string, string | boolean | number>;

export function trackEvent(eventName: string, properties: TrackEventProperties): void {
  try {
    window.pendo?.track(eventName, properties);
  } catch {
    // Analytics must never break the app.
  }
}
