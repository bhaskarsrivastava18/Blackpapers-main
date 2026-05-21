import { NextResponse } from "next/server";
import { getDBConnection } from "@/lib/db";
import { ExecutionTask } from "@/entities/ExecutionTask";
import { Client } from "@/entities/Client";

export async function GET(request: Request) {
  try {
    const db = await getDBConnection();
    const exeRepo = db.getRepository(ExecutionTask);

    const tasks = await exeRepo.find({
      order: { createdAt: "DESC" },
      relations: ["client", "assignedExe"]
    });

    return NextResponse.json(tasks);
  } catch (error) {
    console.error("Failed to fetch execution tasks:", error);
    return NextResponse.json({ error: "Failed to fetch execution tasks" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const { taskId, assignedExeId, status, priority } = await request.json();
    const db = await getDBConnection();
    const exeRepo = db.getRepository(ExecutionTask);

    const task = await exeRepo.findOne({ where: { id: taskId } });
    if (!task) return NextResponse.json({ error: "Task not found" }, { status: 404 });

    if (assignedExeId !== undefined) {
      task.assignedExeId = assignedExeId;
      if (task.status === "Unassigned") task.status = "Assigned";
    }
    if (status) task.status = status;
    if (priority) task.priority = priority;

    await exeRepo.save(task);

    return NextResponse.json(task);
  } catch (error) {
    console.error("Failed to update execution task:", error);
    return NextResponse.json({ error: "Failed to update execution task" }, { status: 500 });
  }
}
