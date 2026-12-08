import { NextResponse } from "next/server";
import { fetchWebsiteAnnouncementsFromAdmin } from "@/lib/announcements";

export const dynamic = "force-dynamic";

export async function GET() {
  const payload = await fetchWebsiteAnnouncementsFromAdmin();
  return NextResponse.json(payload, {
    status: 200,
    headers: {
      "Cache-Control": "no-store, no-cache, must-revalidate",
    },
  });
}
