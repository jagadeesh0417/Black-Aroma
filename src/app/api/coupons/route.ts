import { NextResponse } from "next/server";
import { coupons } from "@/lib/dummy-data";

export async function GET() {
  return NextResponse.json({ coupons });
}

export async function POST(request: Request) {
  try {
    const { code } = await request.json();
    const coupon = coupons.find((c) => c.code.toUpperCase() === code.toUpperCase() && c.isActive);

    if (!coupon) {
      return NextResponse.json({ valid: false, error: "Invalid or expired coupon" });
    }

    return NextResponse.json({ valid: true, coupon });
  } catch {
    return NextResponse.json({ valid: false, error: "Internal server error" }, { status: 500 });
  }
}
