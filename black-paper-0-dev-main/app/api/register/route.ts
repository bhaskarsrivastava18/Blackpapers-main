import { registerService } from "@/services/auth/registerService";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = await registerService(body);
    
    return NextResponse.json({ message: "Registered", user: result });
  } catch (err) {
    return NextResponse.json({ message: "Error occurred" }, { status: 500 });
  }
}
