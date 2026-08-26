// Google Analytics 4 event helper

declare global {
  interface Window {
    gtag?: (
      command: string,
      targetId: string,
      config?: Record<string, any>
    ) => void;
  }
}

export type AnalyticsEvent =
  | "page_view"
  | "menu_view"
  | "reservation_start"
  | "reservation_submit"
  | "call_click"
  | "map_click"
  | "instagram_click"
  | "whatsapp_click"
  | "event_view";

export function trackEvent(
  eventName: AnalyticsEvent,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    const gaId = process.env.NEXT_PUBLIC_GA_ID || "G-XXXXXXXXXX";
    window.gtag("event", eventName, {
      ...params,
      send_to: gaId,
    });
  }
  // Console logging in dev mode for easy inspection
  if (process.env.NODE_ENV === "development") {
    console.log(`[Analytics: ${eventName}]`, params);
  }
}
