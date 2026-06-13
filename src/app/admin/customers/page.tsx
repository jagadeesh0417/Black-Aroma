"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Mail, Phone, Calendar, ShoppingBag } from "lucide-react";
import { formatDate } from "@/lib/utils";

const dummyCustomers = [
  { id: "C001", name: "Priya Sharma", email: "priya@example.com", phone: "9876543210", orders: 5, totalSpent: 3499, joined: "2024-01-15", lastOrder: "2024-06-01" },
  { id: "C002", name: "Arun Kumar", email: "arun@example.com", phone: "9876543211", orders: 3, totalSpent: 2199, joined: "2024-02-20", lastOrder: "2024-05-28" },
  { id: "C003", name: "Meera Patel", email: "meera@example.com", phone: "9876543212", orders: 8, totalSpent: 8999, joined: "2024-01-05", lastOrder: "2024-06-10" },
  { id: "C004", name: "Vikram Singh", email: "vikram@example.com", phone: "9876543213", orders: 2, totalSpent: 1299, joined: "2024-03-10", lastOrder: "2024-04-15" },
  { id: "C005", name: "Ananya Reddy", email: "ananya@example.com", phone: "9876543214", orders: 12, totalSpent: 15999, joined: "2023-11-01", lastOrder: "2024-06-08" },
];

export default function AdminCustomersPage() {
  const [search, setSearch] = useState("");

  const filtered = dummyCustomers.filter(
    (c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-playfair font-bold text-white">Customers</h1>
        <p className="text-cream/50 mt-1">{dummyCustomers.length} registered customers</p>
      </div>

      <div className="relative max-w-md">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-cream/40" />
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search customers..." className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-cream placeholder-cream/30 focus:outline-none focus:border-gold/50 transition-all" />
      </div>

      <div className="rounded-2xl glass overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left p-4 text-cream/50 text-sm font-medium">Customer</th>
                <th className="text-left p-4 text-cream/50 text-sm font-medium">Contact</th>
                <th className="text-left p-4 text-cream/50 text-sm font-medium">Orders</th>
                <th className="text-left p-4 text-cream/50 text-sm font-medium">Total Spent</th>
                <th className="text-left p-4 text-cream/50 text-sm font-medium">Joined</th>
                <th className="text-left p-4 text-cream/50 text-sm font-medium">Last Order</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((customer, i) => (
                <motion.tr
                  key={customer.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
                        <span className="text-gold font-semibold text-sm">{customer.name.split(" ").map((n) => n[0]).join("")}</span>
                      </div>
                      <div>
                        <p className="text-white text-sm font-medium">{customer.name}</p>
                        <p className="text-cream/40 text-xs">{customer.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="space-y-1">
                      <p className="text-cream/60 text-sm flex items-center gap-1"><Mail size={12} /> {customer.email}</p>
                      <p className="text-cream/60 text-sm flex items-center gap-1"><Phone size={12} /> {customer.phone}</p>
                    </div>
                  </td>
                  <td className="p-4"><span className="text-cream text-sm">{customer.orders}</span></td>
                  <td className="p-4"><span className="text-gold font-semibold text-sm">₹{customer.totalSpent.toLocaleString()}</span></td>
                  <td className="p-4"><span className="text-cream/60 text-sm flex items-center gap-1"><Calendar size={12} /> {formatDate(customer.joined)}</span></td>
                  <td className="p-4"><span className="text-cream/60 text-sm flex items-center gap-1"><ShoppingBag size={12} /> {formatDate(customer.lastOrder)}</span></td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
