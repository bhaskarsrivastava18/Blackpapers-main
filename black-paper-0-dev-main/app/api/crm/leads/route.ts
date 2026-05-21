import { NextResponse } from "next/server";
import { getDBConnection } from "@/lib/db";
import { Lead } from "@/entities/Lead";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const stage = searchParams.get("stage");
    const assignedBgcId = searchParams.get("assignedBgcId");

    const db = await getDBConnection();
    const leadRepo = db.getRepository(Lead);
    
    let where: any = {};
    if (stage) where.stage = stage;
    if (assignedBgcId) where.assignedBgcId = Number(assignedBgcId);

    const leads = await leadRepo.find({ where, order: { createdAt: "DESC" } });

    return NextResponse.json(leads);
  } catch (error) {
    console.error("Failed to fetch leads:", error);
    return NextResponse.json({ error: "Failed to fetch leads" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const db = await getDBConnection();
    const leadRepo = db.getRepository(Lead);

    // If body is an array, perform bulk insert (for raw data import)
    if (Array.isArray(body)) {
      const leads = leadRepo.create(body);
      await leadRepo.save(leads);
      return NextResponse.json({ message: `Successfully imported ${leads.length} leads.`, count: leads.length });
    }

    // Otherwise insert single lead
    const newLead = leadRepo.create(body);
    await leadRepo.save(newLead);
    return NextResponse.json(newLead);
  } catch (error) {
    console.error("Failed to create lead(s):", error);
    return NextResponse.json({ error: "Failed to create lead(s)" }, { status: 500 });
  }
}
