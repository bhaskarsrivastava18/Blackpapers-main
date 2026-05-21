import { NextResponse } from "next/server";
import { loginService } from "@/services/auth/loginService";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = await loginService(body);
    if (!result) {
      return NextResponse.json({ message: "Invalid credentials" }, { status: 400 });
    }

    const { user, accessToken, refreshToken } = result;

    const response = NextResponse.json(
      { message: "Login successful", user },
      { status: 200 }
    );

    // Set cookies
    response.cookies.set("accessToken", accessToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 15, // 15 minutes
    });

    response.cookies.set("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error) {
    return NextResponse.json({ message: "Login error" }, { status: 500 });
  }
}   
 