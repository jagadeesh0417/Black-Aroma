"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, ArrowUpDown, ArrowUpRight, ArrowDownRight, Plus, RefreshCw, ShoppingCart, Package } from "lucide-react";
import { products, stockTransactions as initialTransactions } from "@/lib/dummy-data";
import { formatDate, cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { StockTransaction } from "@/types";
import toast from "react-hot-toast";

const typeIcons: Record<string, typeof ArrowUpDown> = {
  restock: RefreshCw,
  manual: ArrowUpDown,
  order: ShoppingCart,
  refund: Package,
};

const typeColors: Record<string, string> = {
  restock: "text-green-400 bg-green-500/10",
  manual: "text-blue-400 bg-blue-500/10",
  order: "text-orange-400 bg-orange-500/10",
  refund: "text-purple-400 bg-purple-500/10",
};

export default function AdminStockPage() {
  const [transactions, setTransactions] = useState<StockTransaction[]>(initialTransactions);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [showAddForm, setShowAddForm] = useState(false);
  const [adjustForm, setAdjustForm] = useState({ productId: "", change: 0, reason: "" });

  const lowStockProducts = useMemo(() => products.filter((p) => p.stockCount <= 10), []);

  const filtered = transactions.filter((t) => {
    const matchesSearch = t.productName.toLowerCase().includes(search.toLowerCase()) || t.reason.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === "all" || t.type === filterType;
    return matchesSearch && matchesType;
  });

  const handleStockAdjust = () => {
    if (!adjustForm.productId || !adjustForm.change || !adjustForm.reason) {
      toast.error("All fields required");
      return;
    }
    const product = products.find((p) => p.id === adjustForm.productId);
    if (!product) return;
    const newStock = Math.max(0, product.stockCount + adjustForm.change);
    const txn: StockTransaction = {
      id: `st-${Date.now()}`,
      productId: product.id,
      productName: product.name,
      productImage: product.images[0] || "",
      change: adjustForm.change,
      previousStock: product.stockCount,
      newStock,
      type: "manual",
      reason: adjustForm.reason,
      createdBy: "Admin",
      createdAt: new Date().toISOString(),
    };
    product.stockCount = newStock;
    setTransactions([txn, ...transactions]);
    setAdjustForm({ productId: "", change: 0, reason: "" });
    setShowAddForm(false);
    toast.success(`Stock adjusted for ${product.name}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-playfair font-bold text-white">Stock Management</h1>
          <p className="text-cream/50 mt-1">{transactions.length} transactions recorded</p>
        </div>
        <Button onClick={() => setShowAddForm(!showAddForm)} variant="gold">
          <Plus size={18} className="mr-2" /> Adjust Stock
        </Button>
      </div>

      {lowStockProducts.length > 0 && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
          <h3 className="text-red-400 font-semibold flex items-center gap-2">
            <Package size={18} /> Low Stock Alert
          </h3>
          <p className="text-red-300/70 text-sm mt-1">
            {lowStockProducts.map((p) => `${p.name} (${p.stockCount} left)`).join(", ")}
          </p>
        </motion.div>
      )}

      {showAddForm && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="overflow-hidden">
          <div className="p-6 rounded-2xl glass border border-gold/20">
            <h2 className="text-xl font-playfair text-white mb-4">Manual Stock Adjustment</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-cream/80 mb-2">Product</label>
                <select
                  value={adjustForm.productId}
                  onChange={(e) => setAdjustForm({ ...adjustForm, productId: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-cream focus:outline-none focus:border-gold/50"
                >
                  <option value="" className="bg-black">Select product</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.id} className="bg-black">
                      {p.name} ({p.weight}) — Stock: {p.stockCount}
                    </option>
                  ))}
                </select>
              </div>
              <Input
                label="Change (+/-)"
                type="number"
                value={adjustForm.change || ""}
                onChange={(e) => setAdjustForm({ ...adjustForm, change: Number(e.target.value) })}
              />
              <Input
                label="Reason"
                value={adjustForm.reason}
                onChange={(e) => setAdjustForm({ ...adjustForm, reason: e.target.value })}
              />
            </div>
            <div className="flex gap-4 mt-4">
              <Button onClick={handleStockAdjust} variant="gold">Apply Adjustment</Button>
              <Button onClick={() => setShowAddForm(false)} variant="ghost">Cancel</Button>
            </div>
          </div>
        </motion.div>
      )}

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-cream/40" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search transactions..." className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-cream placeholder-cream/30 focus:outline-none focus:border-gold/50 transition-all" />
        </div>
        <select value={filterType} onChange={(e) => setFilterType(e.target.value)} className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-cream focus:outline-none focus:border-gold/50">
          <option value="all" className="bg-black">All Types</option>
          <option value="restock" className="bg-black">Restock</option>
          <option value="manual" className="bg-black">Manual</option>
          <option value="order" className="bg-black">Order</option>
          <option value="refund" className="bg-black">Refund</option>
        </select>
      </div>

      <div className="rounded-2xl glass overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left p-4 text-cream/50 text-sm font-medium">Product</th>
                <th className="text-left p-4 text-cream/50 text-sm font-medium">Type</th>
                <th className="text-left p-4 text-cream/50 text-sm font-medium">Change</th>
                <th className="text-left p-4 text-cream/50 text-sm font-medium">Previous</th>
                <th className="text-left p-4 text-cream/50 text-sm font-medium">New Stock</th>
                <th className="text-left p-4 text-cream/50 text-sm font-medium">Reason</th>
                <th className="text-left p-4 text-cream/50 text-sm font-medium">By</th>
                <th className="text-left p-4 text-cream/50 text-sm font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((tx) => {
                const TypeIcon = typeIcons[tx.type] || ArrowUpDown;
                const isPositive = tx.change > 0;
                return (
                  <tr key={tx.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-charcoal overflow-hidden flex-shrink-0">
                          {tx.productImage && <img src={tx.productImage} alt="" className="w-full h-full object-cover" />}
                        </div>
                        <span className="text-white text-sm">{tx.productName}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${typeColors[tx.type] || ""}`}>
                        <TypeIcon size={12} /> {tx.type}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={cn("inline-flex items-center gap-1 text-sm font-semibold", isPositive ? "text-green-400" : "text-red-400")}>
                        {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                        {isPositive ? "+" : ""}{tx.change}
                      </span>
                    </td>
                    <td className="p-4"><span className="text-cream/60 text-sm">{tx.previousStock}</span></td>
                    <td className="p-4"><span className="text-white font-medium text-sm">{tx.newStock}</span></td>
                    <td className="p-4"><span className="text-cream/50 text-sm max-w-[200px] truncate block">{tx.reason}</span></td>
                    <td className="p-4"><span className="text-cream/60 text-sm">{tx.createdBy}</span></td>
                    <td className="p-4"><span className="text-cream/40 text-sm whitespace-nowrap">{formatDate(tx.createdAt)}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
