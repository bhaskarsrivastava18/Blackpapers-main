import { NextResponse } from "next/server";
import { getDBConnection } from "@/lib/db";
import { Lead } from "@/entities/Lead";
import { Client } from "@/entities/Client";
import { ExecutionTask } from "@/entities/ExecutionTask";
import { Quotation } from "@/entities/Quotation";

export async function POST(request: Request) {
  try {
    const { leadId, quotationId, serviceName } = await request.json();
    const db = await getDBConnection();
    const leadRepo = db.getRepository(Lead);
    const clientRepo = db.getRepository(Client);
    const executionRepo = db.getRepository(ExecutionTask);
    const quotRepo = db.getRepository(Quotation);

    // 1. Fetch Lead
    const lead = await leadRepo.findOne({ where: { id: leadId } });
    if (!lead) return NextResponse.json({ error: "Lead not found" }, { status: 404 });

    // 2. Check if Client already exists
    let client = await clientRepo.findOne({ where: { leadId } });
    
    // 3. Create Client if not exists
    if (!client) {
      client = clientRepo.create({
        leadId: lead.id,
        name: lead.name,
        entityName: lead.entityName,
        mobile: lead.mobile,
        email: lead.email,
        portalToken: Math.random().toString(36).substring(2, 15) // Generate simple secure token
      });
      await clientRepo.save(client);
    }

    // 4. Update Lead Stage
    lead.stage = "Converted";
    await leadRepo.save(lead);

    // 5. Update Quotation Status if provided
    if (quotationId) {
      const quote = await quotRepo.findOne({ where: { id: quotationId } });
      if (quote) {
        quote.status = "Converted";
        await quotRepo.save(quote);
      }
    }

    // 6. Create Execution Task
    const executionTask = executionRepo.create({
      clientId: client.id,
      serviceName: serviceName || "General Service",
      status: "Unassigned",
      priority: "Medium"
    });
    await executionRepo.save(executionTask);

    return NextResponse.json({
      message: "Successfully converted",
      client,
      executionTask
    });
  } catch (error) {
    console.error("Conversion failed:", error);
    return NextResponse.json({ error: "Failed to convert lead" }, { status: 500 });
  }
}
