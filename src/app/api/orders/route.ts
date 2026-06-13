import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, amount, currency = "INR" } = body;

    if (action === "create-razorpay-order") {
      return NextResponse.json({
        id: `order_${Date.now()}`,
        amount: amount * 100,
        currency,
        status: "created",
      });
    }

    if (action === "create-payment-intent") {
      return NextResponse.json({
        clientSecret: `pi_${Date.now()}_secret_${Math.random().toString(36).slice(2)}`,
        amount: amount * 100,
        currency,
      });
    }

    return NextResponse.json({
      id: `ORD-${Date.now().toString(36).toUpperCase()}`,
      ...body,
      status: "pending",
      createdAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ orders: [] });
}
