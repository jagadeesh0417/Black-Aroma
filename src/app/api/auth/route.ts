import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (email === "admin@blackaroma.com" && password === "admin123") {
      return NextResponse.json({
        success: true,
        user: { id: "admin-1", email, name: "Admin", role: "admin" },
      });
    }

    return NextResponse.json({ success: false, error: "Invalid credentials" }, { status: 401 });
  } catch {
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
