"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { IndianRupee, ShoppingCart, Users, Package, TrendingUp, TrendingDown, ArrowUpRight, AlertTriangle } from "lucide-react";
import { products, sampleOrders, stockTransactions } from "@/lib/dummy-data";
import { formatPrice, formatDate } from "@/lib/utils";
import Link from "next/link";

const statCards = [
  { label: "Total Revenue", value: "₹12,45,890", change: "+23%", icon: IndianRupee, trend: "up", color: "from-green-500/20 to-emerald-500/10" },
  { label: "Total Orders", value: "1,234", change: "+12%", icon: ShoppingCart, trend: "up", color: "from-blue-500/20 to-cyan-500/10" },
  { label: "Total Customers", value: "890", change: "+8%", icon: Users, trend: "up", color: "from-purple-500/20 to-pink-500/10" },
  { label: "Products", value: String(products.length), change: "+2 this month", icon: Package, trend: "up", color: "from-gold/20 to-amber-500/10" },
];

const recentOrders = sampleOrders.slice(0, 5);

const statusColors: Record<string, string> = {
  delivered: "text-green-400 bg-green-500/10",
  processing: "text-blue-400 bg-blue-500/10",
  pending: "text-yellow-400 bg-yellow-500/10",
  shipped: "text-purple-400 bg-purple-500/10",
  cancelled: "text-red-400 bg-red-500/10",
};

const monthlyRevenue = [
  { month: "Jan", revenue: 85000 },
  { month: "Feb", revenue: 92000 },
  { month: "Mar", revenue: 78000 },
  { month: "Apr", revenue: 101000 },
  { month: "May", revenue: 115000 },
  { month: "Jun", revenue: 128000 },
];

export default function AdminDashboardPage() {
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  }, []);

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-playfair font-bold text-white">{greeting}, Admin</h1>
        <p className="text-cream/50 mt-1">Here&apos;s what&apos;s happening with your store today.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="relative p-6 rounded-2xl glass overflow-hidden group hover:border-gold/30 transition-all"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-50`} />
            <div className="relative flex items-start justify-between">
              <div>
                <p className="text-cream/50 text-sm mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <div className="flex items-center gap-1 mt-2">
                  {stat.trend === "up" ? (
                    <TrendingUp size={14} className="text-green-400" />
                  ) : (
                    <TrendingDown size={14} className="text-red-400" />
                  )}
                  <span className="text-xs text-green-400">{stat.change}</span>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-white/5">
                <stat.icon size={24} className="text-gold" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {(() => {
        const lowStock = products.filter((p) => p.stockCount <= 10);
        if (lowStock.length === 0) return null;
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <Link href="/admin/stock" className="block p-4 rounded-xl bg-red-500/10 border border-red-500/20 hover:bg-red-500/15 transition-all">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-red-500/20">
                  <AlertTriangle size={20} className="text-red-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-red-400 font-semibold">Low Stock Alert</h3>
                  <p className="text-red-300/70 text-sm mt-0.5">
                    {lowStock.map((p) => `${p.name} (${p.weight}) — ${p.stockCount} left`).join(", ")}
                  </p>
                </div>
                <ArrowUpRight size={18} className="text-red-400/50" />
              </div>
            </Link>
          </motion.div>
        );
      })()}

      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="p-6 rounded-2xl glass">
          <h2 className="text-xl font-playfair text-white mb-6">Revenue Overview</h2>
          <div className="flex items-end gap-2 h-48">
            {monthlyRevenue.map((item, i) => {
              const maxRevenue = Math.max(...monthlyRevenue.map((r) => r.revenue));
              const height = (item.revenue / maxRevenue) * 100;
              return (
                <div key={item.month} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-xs text-cream/40">₹{(item.revenue / 1000).toFixed(0)}k</span>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ delay: 0.3 + i * 0.05, duration: 0.5 }}
                    className="w-full bg-gradient-to-t from-gold/80 to-gold/20 rounded-t-lg max-w-[40px]"
                  />
                  <span className="text-xs text-cream/40">{item.month}</span>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="p-6 rounded-2xl glass">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-playfair text-white">Recent Orders</h2>
            <Link href="/admin/orders" className="text-sm text-gold hover:text-gold-light flex items-center gap-1">
              View All <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                <div>
                  <p className="text-white font-medium text-sm">{order.id}</p>
                  <p className="text-cream/50 text-xs">{order.email}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-gold font-semibold text-sm">{formatPrice(order.total)}</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${statusColors[order.status] || ""}`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
