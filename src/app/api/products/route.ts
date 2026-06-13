import { NextResponse } from "next/server";
import { products } from "@/lib/dummy-data";

export async function GET() {
  return NextResponse.json({ products });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    return NextResponse.json({
      success: true,
      product: { id: `prod-${Date.now()}`, ...body, createdAt: new Date().toISOString() },
    });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
