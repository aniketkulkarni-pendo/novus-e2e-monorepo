/** Browser Track Events for the admin portal, sent through the Pendo agent. */

declare global {
  interface Window {
    pendo?: {
      track: (eventName: string, metadata?: Record<string, string | boolean | number>) => void;
    };
  }
}

export type TrackEventProperties = Record<string, string | boolean | number>;

export function trackEvent(eventName: string, properties: TrackEventProperties): void {
  try {
    window.pendo?.track(eventName, properties);
  } catch {
    // Analytics must never break the app.
  }
}
