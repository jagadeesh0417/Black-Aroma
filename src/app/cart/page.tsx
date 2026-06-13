"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Trash2, Minus, Plus, ShoppingBag, ArrowLeft, Tag } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import toast from "react-hot-toast";

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotal } = useCartStore();
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const shipping = getTotal() >= 999 ? 0 : 99;

  const applyCoupon = () => {
    if (couponCode.toLowerCase() === "welcome10") {
      setDiscount(getTotal() * 0.1);
      toast.success("Coupon applied! 10% off");
    } else if (couponCode.toLowerCase() === "freeship") {
      toast.success("Free shipping applied!");
    } else {
      toast.error("Invalid coupon code");
    }
  };

  return (
    <div className="min-h-screen bg-black pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-white">Your Cart</h1>
          <p className="text-cream/60 mt-2">{items.length} items in your cart</p>
        </motion.div>

        {items.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
            <ShoppingBag size={80} className="mx-auto text-white/10 mb-6" />
            <h2 className="text-2xl font-playfair text-white mb-4">Your cart is empty</h2>
            <p className="text-cream/60 mb-8">Looks like you haven&apos;t added any spices yet</p>
            <Link href="/products">
              <Button size="lg">Explore Collection</Button>
            </Link>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-4">
              {items.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex gap-6 p-6 rounded-2xl glass"
                >
                  <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <Link href={`/product/${item.productId}`} className="text-lg font-playfair text-white hover:text-gold transition-colors">
                      {item.name}
                    </Link>
                    <p className="text-cream/50 text-sm mt-1">{item.weight}</p>
                    <p className="text-gold font-semibold mt-2">{formatPrice(item.price)}</p>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-white/10 rounded-lg">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 text-cream/60 hover:text-cream">
                          <Minus size={16} />
                        </button>
                        <span className="px-4 text-white text-sm">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 text-cream/60 hover:text-cream">
                          <Plus size={16} />
                        </button>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="p-2 text-cream/40 hover:text-primary transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-28 p-6 rounded-2xl glass">
                <h3 className="text-xl font-playfair text-white mb-6">Order Summary</h3>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-cream/60 text-sm">
                    <span>Subtotal</span>
                    <span className="text-white">{formatPrice(getTotal())}</span>
                  </div>
                  <div className="flex justify-between text-cream/60 text-sm">
                    <span>Shipping</span>
                    <span className={shipping === 0 ? "text-green-400" : "text-white"}>
                      {shipping === 0 ? "FREE" : formatPrice(shipping)}
                    </span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-400 text-sm">
                      <span>Discount</span>
                      <span>-{formatPrice(discount)}</span>
                    </div>
                  )}
                  <div className="border-t border-white/10 pt-3 flex justify-between">
                    <span className="text-white font-semibold">Total</span>
                    <span className="text-xl font-bold text-gold">{formatPrice(Math.max(0, getTotal() + shipping - discount))}</span>
                  </div>
                </div>

                <div className="flex gap-2 mb-6">
                  <div className="relative flex-1">
                    <Tag size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-cream/40" />
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="Coupon code"
                      className="w-full pl-10 pr-3 py-2.5 bg-white/5 border border-white/10 rounded-lg text-cream text-sm placeholder-cream/30 focus:outline-none focus:border-gold/50"
                    />
                  </div>
                  <Button variant="outline" size="sm" onClick={applyCoupon}>Apply</Button>
                </div>

                <Link href="/checkout">
                  <Button size="lg" className="w-full">Proceed to Checkout</Button>
                </Link>
                <Link href="/products" className="block text-center mt-4 text-sm text-cream/50 hover:text-gold transition-colors">
                  <ArrowLeft size={14} className="inline mr-1" />
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
