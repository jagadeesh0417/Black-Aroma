"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import { CreditCard, Wallet, Truck, ChevronRight, Shield } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { formatPrice, cn, validateEmail, validatePhone } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import toast from "react-hot-toast";

type PaymentMethod = "razorpay" | "stripe" | "cod";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getTotal, clearCart } = useCartStore();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("razorpay");
  const [isProcessing, setIsProcessing] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", address: "", city: "", state: "", pincode: "", notes: ""
  });
  const shipping = getTotal() >= 999 ? 0 : 99;

  const updateForm = (key: string, value: string) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(form.email)) { toast.error("Please enter a valid email"); return; }
    if (!validatePhone(form.phone)) { toast.error("Please enter a valid 10-digit phone number"); return; }

    setIsProcessing(true);

    try {
      if (paymentMethod === "cod") {
        toast.success("Order placed successfully! (COD)");
        clearCart();
        router.push("/");
        return;
      }

      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: paymentMethod === "razorpay" ? "create-razorpay-order" : "create-payment-intent",
          amount: getTotal() + shipping,
          currency: "INR",
          items,
          customer: { name: form.name, email: form.email, phone: form.phone },
        }),
      });

      const data = await response.json();

      if (paymentMethod === "razorpay") {
        const razorpay = new (window as any).Razorpay({
          key: process.env.NEXT_PUBLIC_RAZORPAY_KEY,
          amount: data.amount,
          currency: "INR",
          order_id: data.id,
          name: "BLACK AROMA",
          description: "Premium Masala Purchase",
          prefill: { name: form.name, email: form.email, contact: form.phone },
          theme: { color: "#D4A55A" },
          handler: () => {
            toast.success("Payment successful! Order placed.");
            clearCart();
            router.push("/");
          },
          modal: { ondismiss: () => setIsProcessing(false) },
        });
        razorpay.open();
      }
    } catch {
      toast.error("Payment failed. Please try again.");
      setIsProcessing(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center pt-20">
        <div className="text-center">
          <h1 className="text-3xl font-playfair text-white mb-4">Your cart is empty</h1>
          <Button onClick={() => router.push("/products")}>Shop Now</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-white">Checkout</h1>
        </motion.div>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-2xl glass">
                <h2 className="text-xl font-playfair text-white mb-6">Contact Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="Full Name" id="name" value={form.name} onChange={(e) => updateForm("name", e.target.value)} required />
                  <Input label="Email" id="email" type="email" value={form.email} onChange={(e) => updateForm("email", e.target.value)} required />
                  <Input label="Phone" id="phone" type="tel" value={form.phone} onChange={(e) => updateForm("phone", e.target.value)} required />
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="p-6 rounded-2xl glass">
                <h2 className="text-xl font-playfair text-white mb-6">Shipping Address</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <Input label="Address" id="address" value={form.address} onChange={(e) => updateForm("address", e.target.value)} required />
                  </div>
                  <Input label="City" id="city" value={form.city} onChange={(e) => updateForm("city", e.target.value)} required />
                  <Input label="State" id="state" value={form.state} onChange={(e) => updateForm("state", e.target.value)} required />
                  <Input label="Pincode" id="pincode" value={form.pincode} onChange={(e) => updateForm("pincode", e.target.value)} required />
                  <Input label="Order Notes (Optional)" id="notes" value={form.notes} onChange={(e) => updateForm("notes", e.target.value)} />
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="p-6 rounded-2xl glass">
                <h2 className="text-xl font-playfair text-white mb-6">Payment Method</h2>
                <div className="space-y-3">
                  {[
                    { id: "razorpay" as const, label: "Razorpay", icon: Wallet, desc: "Pay via UPI, Card, Netbanking or Wallet" },
                    { id: "stripe" as const, label: "Stripe", icon: CreditCard, desc: "Pay via Credit/Debit Card" },
                    { id: "cod" as const, label: "Cash on Delivery", icon: Truck, desc: "Pay when you receive your order" },
                  ].map((method) => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id)}
                      className={cn(
                        "w-full flex items-center gap-4 p-4 rounded-xl border transition-all text-left",
                        paymentMethod === method.id
                          ? "border-gold/50 bg-gold/10"
                          : "border-white/5 hover:border-white/20"
                      )}
                    >
                      <method.icon size={24} className={paymentMethod === method.id ? "text-gold" : "text-cream/40"} />
                      <div className="flex-1">
                        <p className="text-white font-medium">{method.label}</p>
                        <p className="text-cream/50 text-sm">{method.desc}</p>
                      </div>
                      <div className={cn("w-5 h-5 rounded-full border-2 flex items-center justify-center", paymentMethod === method.id ? "border-gold" : "border-white/20")}>
                        {paymentMethod === method.id && <div className="w-2.5 h-2.5 rounded-full bg-gold" />}
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-28 p-6 rounded-2xl glass">
                <h3 className="text-xl font-playfair text-white mb-6">Order Summary</h3>
                <div className="space-y-3 mb-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm truncate">{item.name}</p>
                        <p className="text-cream/50 text-xs">x{item.quantity}</p>
                      </div>
                      <span className="text-cream text-sm">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 text-sm border-t border-white/10 pt-4">
                  <div className="flex justify-between text-cream/60"><span>Subtotal</span><span className="text-white">{formatPrice(getTotal())}</span></div>
                  <div className="flex justify-between text-cream/60"><span>Shipping</span><span className={shipping === 0 ? "text-green-400" : "text-white"}>{shipping === 0 ? "FREE" : formatPrice(shipping)}</span></div>
                  <div className="border-t border-white/10 pt-2 flex justify-between text-base"><span className="text-white font-semibold">Total</span><span className="text-xl font-bold text-gold">{formatPrice(getTotal() + shipping)}</span></div>
                </div>

                <Button type="submit" size="lg" className="w-full mt-6" isLoading={isProcessing}>
                  <Shield size={18} className="mr-2" />
                  Place Order
                </Button>
                <p className="text-center text-xs text-cream/40 mt-3">Your payment information is secure and encrypted</p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
