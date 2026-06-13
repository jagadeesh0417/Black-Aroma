"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Search, Edit2, Trash2, X, Check } from "lucide-react";
import { coupons as initialCoupons } from "@/lib/dummy-data";
import { cn, generateId } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Coupon } from "@/types";
import toast from "react-hot-toast";

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>(initialCoupons);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Coupon | null>(null);
  const [form, setForm] = useState<Partial<Coupon>>({
    code: "", type: "percentage", value: 0, minOrder: 0, maxUses: 100, usedCount: 0, isActive: true,
  });

  const filtered = coupons.filter((c) => c.code.toLowerCase().includes(search.toLowerCase()));

  const resetForm = () => {
    setForm({ code: "", type: "percentage", value: 0, minOrder: 0, maxUses: 100, usedCount: 0, isActive: true });
    setEditing(null);
    setShowForm(false);
  };

  const openEdit = (coupon: Coupon) => {
    setForm({ ...coupon });
    setEditing(coupon);
    setShowForm(true);
  };

  const handleSave = () => {
    if (!form.code || !form.value) { toast.error("Code and value required"); return; }
    const coupon: Coupon = {
      id: editing?.id || generateId(),
      code: form.code!.toUpperCase(),
      type: form.type as "percentage" | "fixed",
      value: form.value!,
      minOrder: form.minOrder || 0,
      maxUses: form.maxUses || 100,
      usedCount: form.usedCount || 0,
      expiresAt: form.expiresAt || new Date(Date.now() + 365 * 86400000).toISOString().split("T")[0],
      isActive: form.isActive ?? true,
    };
    if (editing) {
      setCoupons(coupons.map((c) => (c.id === editing.id ? coupon : c)));
      toast.success("Coupon updated");
    } else {
      setCoupons([coupon, ...coupons]);
      toast.success("Coupon added");
    }
    resetForm();
  };

  const handleDelete = (id: string) => {
    if (confirm("Delete this coupon?")) {
      setCoupons(coupons.filter((c) => c.id !== id));
      toast.success("Coupon deleted");
    }
  };

  const toggleActive = (id: string) => {
    setCoupons(coupons.map((c) => (c.id === id ? { ...c, isActive: !c.isActive } : c)));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-playfair font-bold text-white">Coupons</h1>
          <p className="text-cream/50 mt-1">{coupons.length} coupons</p>
        </div>
        <Button onClick={() => { setEditing(null); setShowForm(true); }} variant="gold">
          <Plus size={18} className="mr-2" /> Add Coupon
        </Button>
      </div>

      <div className="relative max-w-md">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-cream/40" />
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search coupons..." className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-cream placeholder-cream/30 focus:outline-none focus:border-gold/50 transition-all" />
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
            <div className="p-6 rounded-2xl glass border border-gold/20">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-playfair text-white">{editing ? "Edit Coupon" : "Add Coupon"}</h2>
                <button onClick={resetForm} className="p-2 text-cream/40 hover:text-cream"><X size={18} /></button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input label="Code" value={form.code || ""} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })} placeholder="e.g. SAVE20" />
                <div>
                  <label className="block text-sm font-medium text-cream/80 mb-2">Type</label>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as "percentage" | "fixed" })} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-cream focus:outline-none focus:border-gold/50">
                    <option value="percentage" className="bg-black">Percentage</option>
                    <option value="fixed" className="bg-black">Fixed Amount</option>
                  </select>
                </div>
                <Input label="Value" type="number" value={form.value || ""} onChange={(e) => setForm({ ...form, value: Number(e.target.value) })} placeholder={form.type === "percentage" ? "e.g. 10 for 10%" : "e.g. 100"} />
                <Input label="Min Order (₹)" type="number" value={form.minOrder || ""} onChange={(e) => setForm({ ...form, minOrder: Number(e.target.value) })} />
                <Input label="Max Uses" type="number" value={form.maxUses || ""} onChange={(e) => setForm({ ...form, maxUses: Number(e.target.value) })} />
                <Input label="Expires At" type="date" value={form.expiresAt || ""} onChange={(e) => setForm({ ...form, expiresAt: e.target.value })} />
              </div>
              <div className="flex gap-4 mt-6">
                <Button onClick={handleSave} variant="gold">{editing ? "Update" : "Add"} Coupon</Button>
                <Button onClick={resetForm} variant="ghost">Cancel</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((coupon) => (
          <motion.div key={coupon.id} layout className="p-6 rounded-2xl glass group hover:border-gold/30 transition-all">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-gold font-mono">{coupon.code}</h3>
                <p className="text-cream/50 text-sm mt-1">
                  {coupon.type === "percentage" ? `${coupon.value}% OFF` : `₹${coupon.value} OFF`}
                  {coupon.minOrder > 0 && ` · Min: ₹${coupon.minOrder}`}
                </p>
              </div>
              <button
                onClick={() => toggleActive(coupon.id)}
                className={cn("w-10 h-6 rounded-full transition-all relative", coupon.isActive ? "bg-green-500/30" : "bg-white/10")}
              >
                <div className={cn("w-4 h-4 rounded-full absolute top-1 transition-all", coupon.isActive ? "bg-green-400 right-1" : "bg-gray-500 left-1")} />
              </button>
            </div>
            <div className="flex items-center justify-between text-xs text-cream/40">
              <span>Used: {coupon.usedCount}/{coupon.maxUses}</span>
              <span>Expires: {coupon.expiresAt}</span>
            </div>
            <div className="flex gap-2 mt-4 pt-4 border-t border-white/5">
              <button onClick={() => openEdit(coupon)} className="flex-1 py-2 rounded-lg bg-white/5 text-cream/60 hover:text-gold text-sm transition-all">Edit</button>
              <button onClick={() => handleDelete(coupon.id)} className="flex-1 py-2 rounded-lg bg-white/5 text-cream/60 hover:text-primary text-sm transition-all">Delete</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
