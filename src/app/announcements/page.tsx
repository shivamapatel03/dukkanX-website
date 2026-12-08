import React from "react";
import { AnnouncementsFeedClient } from "@/components/AnnouncementsFeedClient";
import { fetchWebsiteAnnouncementsFromAdmin } from "@/lib/announcements";

export const dynamic = "force-dynamic";

export default async function AnnouncementsPage() {
  const initialData = await fetchWebsiteAnnouncementsFromAdmin();
  return <AnnouncementsFeedClient initialData={initialData} />;
}
