import { NextResponse } from "next/server";
import { getDBConnection } from "@/lib/db";
import { Quotation } from "@/entities/Quotation";
import { Lead } from "@/entities/Lead";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const leadId = searchParams.get("leadId");

    const db = await getDBConnection();
    const quotRepo = db.getRepository(Quotation);

    let where: any = {};
    if (leadId) where.leadId = parseInt(leadId, 10);

    const quotations = await quotRepo.find({ 
      where, 
      order: { createdAt: "DESC" },
      relations: ["lead"] 
    });

    return NextResponse.json(quotations);
  } catch (error) {
    console.error("Failed to fetch quotations:", error);
    return NextResponse.json({ error: "Failed to fetch quotations" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const db = await getDBConnection();
    const quotRepo = db.getRepository(Quotation);
    const leadRepo = db.getRepository(Lead);

    // Calculate total amount
    const amount = Number(body.amount);
    const discount = Number(body.discount || 0);
    const gstPercentage = Number(body.gstPercentage || 18);
    const subtotal = amount - discount;
    const totalAmount = subtotal + (subtotal * gstPercentage / 100);

    const newQuot = quotRepo.create({
      ...body,
      amount,
      discount,
      gstPercentage,
      totalAmount
    });

    await quotRepo.save(newQuot);

    // Automatically update lead stage to 'Prospect' if it's currently earlier in the funnel
    if (body.leadId) {
      const lead = await leadRepo.findOne({ where: { id: body.leadId } });
      if (lead && ["L1 Lead", "Take It 1", "Take It 2", "Documents Received"].includes(lead.stage)) {
        lead.stage = "Prospect";
        await leadRepo.save(lead);
      }
    }

    return NextResponse.json(newQuot);
  } catch (error) {
    console.error("Failed to create quotation:", error);
    return NextResponse.json({ error: "Failed to create quotation" }, { status: 500 });
  }
}
