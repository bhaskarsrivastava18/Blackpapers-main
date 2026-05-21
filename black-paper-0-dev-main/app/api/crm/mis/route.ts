import { NextResponse } from "next/server";
import { getDBConnection } from "@/lib/db";
import { MISReport } from "@/entities/MISReport";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    const db = await getDBConnection();
    const repo = db.getRepository(MISReport);

    let where: any = {};
    if (userId) where.userId = parseInt(userId, 10);

    const reports = await repo.find({ 
      where, 
      order: { date: "DESC" },
      relations: ["task", "task.client", "user"] 
    });

    return NextResponse.json(reports);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch MIS reports" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const db = await getDBConnection();
    const repo = db.getRepository(MISReport);

    const report = repo.create({
      ...body,
      date: new Date().toISOString().split('T')[0] // Use today's date if not specified
    });

    await repo.save(report);
    return NextResponse.json(report);
  } catch (error) {
    return NextResponse.json({ error: "Failed to submit MIS report" }, { status: 500 });
  }
}
