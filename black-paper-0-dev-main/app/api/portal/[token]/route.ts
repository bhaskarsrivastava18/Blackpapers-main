import { NextResponse } from "next/server";
import { getDBConnection } from "@/lib/db";
import { Client } from "@/entities/Client";
import { ExecutionTask } from "@/entities/ExecutionTask";
import { ChecklistItem } from "@/entities/ChecklistItem";

export async function GET(request: Request, { params }: { params: { token: string } }) {
  try {
    const token = params.token;
    const db = await getDBConnection();
    
    const clientRepo = db.getRepository(Client);
    const client = await clientRepo.findOne({ where: { portalToken: token } });
    
    if (!client) {
      return NextResponse.json({ error: "Invalid token" }, { status: 404 });
    }

    const exeRepo = db.getRepository(ExecutionTask);
    const tasks = await exeRepo.find({ 
      where: { clientId: client.id },
      order: { createdAt: "DESC" }
    });

    const checkRepo = db.getRepository(ChecklistItem);
    
    // Fetch checklists for all active tasks
    const activeTasksWithChecklists = await Promise.all(
      tasks.map(async (task) => {
        const checklist = await checkRepo.find({ where: { taskId: task.id }, order: { id: "ASC" } });
        return { ...task, checklist };
      })
    );

    return NextResponse.json({
      client: {
        name: client.name,
        entityName: client.entityName
      },
      services: activeTasksWithChecklists
    });

  } catch (error) {
    console.error("Portal fetch error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
