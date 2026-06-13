export function loadRazorpay(): Promise<boolean> {
  return new Promise((resolve) => {
    if ((window as any).Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: {
    name?: string;
    email?: string;
    contact?: string;
  };
  notes?: Record<string, string>;
  theme: {
    color: string;
  };
}

export async function createRazorpayOrder(
  amount: number,
  currency: string = "INR"
) {
  try {
    const response = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "create-razorpay-order", amount, currency }),
    });
    return await response.json();
  } catch (error) {
    console.error("Razorpay order error:", error);
    throw error;
  }
}

export function initiateRazorpayPayment(options: RazorpayOptions): Promise<{
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}> {
  return new Promise((resolve, reject) => {
    const razorpay = new (window as any).Razorpay({
      ...options,
      handler: function (response: any) {
        resolve(response);
      },
      modal: {
        ondismiss: function () {
          reject(new Error("Payment cancelled"));
        },
      },
    });
    razorpay.open();
  });
}
