import { NextRequest, NextResponse } from "next/server";
import { getDBConnection } from "@/lib/db";
import { CookieConsent } from "@/entities/CookieConsent";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { status } = body; // 'accepted' or 'declined'

    if (!status || !['accepted', 'declined'].includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    const ipAddress = req.headers.get("x-forwarded-for") || req.ip || "Unknown IP";
    const userAgent = req.headers.get("user-agent") || "Unknown User Agent";

    const db = await getDBConnection();
    const cookieConsentRepo = db.getRepository(CookieConsent);

    const consent = new CookieConsent();
    consent.status = status;
    consent.ipAddress = ipAddress;
    consent.userAgent = userAgent;

    await cookieConsentRepo.save(consent);

    return NextResponse.json({ success: true, id: consent.id }, { status: 201 });
  } catch (error) {
    console.error("Error saving cookie consent:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
