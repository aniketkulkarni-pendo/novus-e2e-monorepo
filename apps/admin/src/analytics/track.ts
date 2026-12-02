/** Browser Pendo Track Events for the admin portal. */

type TrackMetadata = Record<string, string | boolean | number>;

declare global {
  interface Window {
    pendo?: {
      track: (eventName: string, metadata?: TrackMetadata) => void;
    };
  }
}

export function trackAdminEvent(eventName: string, metadata: TrackMetadata): void {
  window.pendo?.track(eventName, metadata);
}
