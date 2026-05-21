import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { id, password } = await req.json();

    // Complex ID and Password
    const VALID_ID = process.env.ADMIN_ID || "BlackPapaAdmin_2026!";
    const VALID_PASSWORD = process.env.ADMIN_PASSWORD || "Papa@P@ssw0rd!Complex123";

    if (id === VALID_ID && password === VALID_PASSWORD) {
      const response = NextResponse.json({ success: true }, { status: 200 });
      response.cookies.set('adminToken', 'complex-admin-token-super-secure', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        path: '/'
      });
      return response;
    }

    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
