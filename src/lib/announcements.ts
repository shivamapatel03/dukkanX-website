export interface WebsiteAnnouncementSettings {
  pageTitle: string;
  pageSubtitle: string;
  testAppCtaLabel: string;
  testAppUrl: string;
  testBuildVersion: string;
  popupEnabled: boolean;
  updatedAt: string;
}

export interface WebsitePopupPayload {
  enabled: boolean;
  badge: string;
  version: string;
  title: string;
  message: string;
  ctaText: string;
  ctaHref: string;
  announcementId: string | null;
}

export interface WebsiteAnnouncementItem {
  id: string;
  badge: string;
  version: string;
  title: string;
  summary: string;
  actionLabel: string;
  actionUrl: string;
  isPinned: boolean;
  showInPopup: boolean;
  publishedAt: string;
  updatedAt: string;
}

export interface WebsiteAnnouncementsPayload {
  settings: WebsiteAnnouncementSettings;
  popup: WebsitePopupPayload;
  announcements: WebsiteAnnouncementItem[];
  source: "admin" | "fallback";
}

export const FALLBACK_WEBSITE_ANNOUNCEMENTS: WebsiteAnnouncementsPayload = {
  settings: {
    pageTitle: "DukaanX App Updates & Announcements",
    pageSubtitle:
      "Follow the latest DukaanX app builds, feature drops, and release announcements directly from the team.",
    testAppCtaLabel: "Download Test Build",
    testAppUrl: "",
    testBuildVersion: "v1.0.0 Beta",
    popupEnabled: true,
    updatedAt: "",
  },
  popup: {
    enabled: true,
    badge: "App Update",
    version: "v1.0.0 Beta",
    title: "DukaanX Latest Update Available",
    message:
      "Explore the latest billing, Khata ledger, and release updates on our announcements page.",
    ctaText: "View Updates",
    ctaHref: "/announcements",
    announcementId: null,
  },
  announcements: [],
  source: "fallback",
};

export function getAdminApiBaseUrl(): string {
  const configured =
    process.env.ADMIN_API_URL ||
    process.env.NEXT_PUBLIC_ADMIN_API_URL ||
    "http://localhost:3000";
  return configured.replace(/\/$/, "");
}

export async function fetchWebsiteAnnouncementsFromAdmin(): Promise<WebsiteAnnouncementsPayload> {
  const baseUrl = getAdminApiBaseUrl();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3500);

  try {
    const response = await fetch(`${baseUrl}/api/v1/website/announcements`, {
      cache: "no-store",
      signal: controller.signal,
    });
    if (!response.ok) {
      return FALLBACK_WEBSITE_ANNOUNCEMENTS;
    }
    const json = (await response.json()) as {
      success?: boolean;
      data?: Omit<WebsiteAnnouncementsPayload, "source">;
    };
    if (!json.success || !json.data) {
      return FALLBACK_WEBSITE_ANNOUNCEMENTS;
    }
    return {
      ...json.data,
      source: "admin",
    };
  } catch {
    return FALLBACK_WEBSITE_ANNOUNCEMENTS;
  } finally {
    clearTimeout(timeout);
  }
}
