"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronDown, Eye, X, Package, MapPin, CreditCard, CheckCircle, XCircle, Clock, ArrowRight } from "lucide-react";
import { sampleOrders } from "@/lib/dummy-data";
import { formatPrice, formatDate, cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { Order, OrderStatus } from "@/types";
import toast from "react-hot-toast";

const statusColors: Record<string, string> = {
  delivered: "text-green-400 bg-green-500/10",
  processing: "text-blue-400 bg-blue-500/10",
  pending: "text-yellow-400 bg-yellow-500/10",
  shipped: "text-purple-400 bg-purple-500/10",
  cancelled: "text-red-400 bg-red-500/10",
  refunded: "text-gray-400 bg-gray-500/10",
  confirmed: "text-cyan-400 bg-cyan-500/10",
};

const statusOptions: OrderStatus[] = ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled", "refunded"];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>(sampleOrders);
  const [search, setSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filtered = orders.filter((o) => o.id.toLowerCase().includes(search.toLowerCase()) || o.email.toLowerCase().includes(search.toLowerCase()));

  const updateStatus = (orderId: string, status: OrderStatus) => {
    setOrders(orders.map((o) => (o.id === orderId ? { ...o, status, updatedAt: new Date().toISOString() } : o)));
    toast.success(`Order ${orderId} updated to ${status}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-playfair font-bold text-white">Orders</h1>
        <p className="text-cream/50 mt-1">{orders.length} orders total</p>
      </div>

      <div className="relative max-w-md">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-cream/40" />
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by order ID or email..." className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-cream placeholder-cream/30 focus:outline-none focus:border-gold/50 transition-all" />
      </div>

      <div className="rounded-2xl glass overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left p-4 text-cream/50 text-sm font-medium">Order</th>
                <th className="text-left p-4 text-cream/50 text-sm font-medium">Customer</th>
                <th className="text-left p-4 text-cream/50 text-sm font-medium">Date</th>
                <th className="text-left p-4 text-cream/50 text-sm font-medium">Total</th>
                <th className="text-left p-4 text-cream/50 text-sm font-medium">Payment</th>
                <th className="text-left p-4 text-cream/50 text-sm font-medium">Status</th>
                <th className="text-right p-4 text-cream/50 text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => (
                <tr key={order.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="p-4"><span className="text-white font-medium text-sm">{order.id}</span></td>
                  <td className="p-4">
                    <div>
                      <p className="text-cream text-sm">{order.email}</p>
                      <p className="text-cream/40 text-xs">{order.phone}</p>
                    </div>
                  </td>
                  <td className="p-4"><span className="text-cream/60 text-sm">{formatDate(order.createdAt)}</span></td>
                  <td className="p-4"><span className="text-gold font-semibold text-sm">{formatPrice(order.total)}</span></td>
                  <td className="p-4">
                    <span className="capitalize text-cream/60 text-sm">{order.paymentMethod}</span>
                    <span className={`ml-2 px-1.5 py-0.5 rounded text-xs ${order.paymentStatus === "paid" ? "text-green-400" : "text-yellow-400"}`}>
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td className="p-4">
                    <select
                      value={order.status}
                      onChange={(e) => updateStatus(order.id, e.target.value as OrderStatus)}
                      className={`px-2.5 py-1 rounded-full text-xs font-medium border-0 cursor-pointer ${statusColors[order.status] || ""}`}
                    >
                      {statusOptions.map((s) => (
                        <option key={s} value={s} className="bg-black">{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="p-4 text-right">
                    <button onClick={() => setSelectedOrder(order)} className="p-2 text-cream/40 hover:text-gold transition-colors">
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {selectedOrder && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedOrder(null)} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" />
            <motion.div
              initial={{ opacity: 0, x: "100%" }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: "100%" }}
              className="fixed top-0 right-0 h-full w-full max-w-lg bg-black border-l border-white/10 z-50 overflow-y-auto"
            >
              <div className="sticky top-0 bg-black/90 backdrop-blur-xl border-b border-white/5 p-6 flex items-center justify-between">
                <h2 className="text-xl font-playfair text-white">Order {selectedOrder.id}</h2>
                <button onClick={() => setSelectedOrder(null)} className="p-2 text-cream/40 hover:text-cream"><X size={20} /></button>
              </div>
              <div className="p-6 space-y-6">
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${statusColors[selectedOrder.status] || ""}`}>{selectedOrder.status}</span>
                  <span className="text-cream/40 text-sm">{formatDate(selectedOrder.createdAt)}</span>
                </div>

                <div className="p-4 rounded-xl glass">
                  <h3 className="text-white font-medium mb-3 flex items-center gap-2"><Package size={16} className="text-gold" /> Items</h3>
                  <div className="space-y-3">
                    {selectedOrder.items.map((item) => (
                      <div key={item.id} className="flex items-center justify-between">
                        <div>
                          <p className="text-cream text-sm">{item.name}</p>
                          <p className="text-cream/40 text-xs">x{item.quantity} · {item.weight}</p>
                        </div>
                        <span className="text-cream text-sm">{formatPrice(item.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl glass">
                  <h3 className="text-white font-medium mb-3 flex items-center gap-2"><MapPin size={16} className="text-gold" /> Shipping Address</h3>
                  <p className="text-cream/70 text-sm">{selectedOrder.shippingAddress.line1}</p>
                  {selectedOrder.shippingAddress.line2 && <p className="text-cream/70 text-sm">{selectedOrder.shippingAddress.line2}</p>}
                  <p className="text-cream/70 text-sm">{selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} - {selectedOrder.shippingAddress.pincode}</p>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-cream/60"><span>Subtotal</span><span className="text-white">{formatPrice(selectedOrder.subtotal)}</span></div>
                  <div className="flex justify-between text-cream/60"><span>Shipping</span><span className="text-white">{formatPrice(selectedOrder.shipping)}</span></div>
                  {selectedOrder.discount > 0 && <div className="flex justify-between text-green-400"><span>Discount</span><span>-{formatPrice(selectedOrder.discount)}</span></div>}
                  <div className="border-t border-white/10 pt-2 flex justify-between"><span className="text-white font-semibold">Total</span><span className="text-xl font-bold text-gold">{formatPrice(selectedOrder.total)}</span></div>
                </div>

                <div className="p-4 rounded-xl glass">
                  <h3 className="text-white font-medium mb-3 flex items-center gap-2"><CreditCard size={16} className="text-gold" /> Payment</h3>
                  <div className="flex justify-between text-sm"><span className="text-cream/60">Method</span><span className="text-cream capitalize">{selectedOrder.paymentMethod}</span></div>
                  <div className="flex justify-between text-sm mt-2"><span className="text-cream/60">Status</span><span className={`capitalize ${selectedOrder.paymentStatus === "paid" ? "text-green-400" : "text-yellow-400"}`}>{selectedOrder.paymentStatus}</span></div>
                </div>

                {selectedOrder.transactions.length > 0 && (
                  <div className="p-4 rounded-xl glass">
                    <h3 className="text-white font-medium mb-4 flex items-center gap-2"><Clock size={16} className="text-gold" /> Transaction History</h3>
                    <div className="space-y-3">
                      {selectedOrder.transactions.map((tx, i) => (
                        <div key={tx.id} className="flex gap-3">
                          <div className="flex flex-col items-center">
                            <div className={`p-1.5 rounded-full ${tx.status === "success" ? "bg-green-500/20 text-green-400" : tx.status === "failed" ? "bg-red-500/20 text-red-400" : "bg-yellow-500/20 text-yellow-400"}`}>
                              {tx.status === "success" ? <CheckCircle size={14} /> : tx.status === "failed" ? <XCircle size={14} /> : <Clock size={14} />}
                            </div>
                            {i < selectedOrder.transactions.length - 1 && <div className="w-px flex-1 bg-white/5 mt-1" />}
                          </div>
                          <div className="flex-1 pb-3">
                            <div className="flex justify-between">
                              <p className="text-cream text-sm font-medium capitalize">{tx.type.replace("_", " ")}</p>
                              <span className="text-cream/40 text-xs">{new Date(tx.createdAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}</span>
                            </div>
                            <p className="text-cream/50 text-xs mt-0.5">{tx.description}</p>
                            <p className="text-cream/40 text-xs mt-0.5">Ref: {tx.reference}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
