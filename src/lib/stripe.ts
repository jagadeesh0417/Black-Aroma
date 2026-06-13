import { loadStripe } from "@stripe/stripe-js";

export const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_KEY || ""
);

export async function createStripePaymentIntent(
  amount: number,
  currency: string = "inr"
) {
  try {
    const response = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "create-payment-intent",
        amount,
        currency,
      }),
    });
    return await response.json();
  } catch (error) {
    console.error("Stripe payment intent error:", error);
    throw error;
  }
}
