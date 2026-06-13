"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Package, ShoppingCart, Tag, Users, FileText, Image, Search, Settings,
  ChevronLeft, Menu, LogOut, Bell, X, Sparkles, ClipboardList
} from "lucide-react";
import { cn } from "@/lib/utils";

const sidebarLinks = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { href: "/admin/stock", label: "Stock", icon: ClipboardList },
  { href: "/admin/coupons", label: "Coupons", icon: Tag },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/editor", label: "Homepage Editor", icon: FileText },
  { href: "/admin/media", label: "Media", icon: Image },
  { href: "/admin/seo", label: "SEO", icon: Search },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  if (pathname === "/admin/login") return <>{children}</>;

  const isAuthenticated = typeof window !== "undefined" && sessionStorage.getItem("admin_authenticated") === "true";
  if (mounted && !isAuthenticated && pathname !== "/admin/login") {
    router.push("/admin/login");
    return null;
  }

  const handleLogout = () => {
    sessionStorage.removeItem("admin_authenticated");
    router.push("/admin/login");
  };

  return (
    <div className="min-h-screen bg-black">
      <button onClick={() => setSidebarOpen(!sidebarOpen)} className="fixed top-4 left-4 z-50 p-2.5 rounded-lg bg-charcoal border border-white/10 text-cream/60 hover:text-cream lg:hidden">
        <Menu size={20} />
      </button>

      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            className="fixed top-0 left-0 h-full w-72 bg-charcoal border-r border-white/5 z-40 overflow-y-auto"
          >
            <div className="p-6 border-b border-white/5">
              <div className="flex items-center justify-between">
                <Link href="/admin/dashboard" className="flex items-center gap-2">
                  <Sparkles size={24} className="text-gold" />
                  <div>
                    <span className="text-white font-playfair font-bold">BLACK AROMA</span>
                    <p className="text-xs text-cream/40">Admin Panel</p>
                  </div>
                </Link>
                <button onClick={() => setSidebarOpen(false)} className="p-1 text-cream/40 hover:text-cream lg:hidden">
                  <X size={18} />
                </button>
              </div>
            </div>

            <nav className="p-4 space-y-1">
              {sidebarLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                    pathname === link.href
                      ? "bg-gold/20 text-gold border border-gold/30"
                      : "text-cream/50 hover:text-cream hover:bg-white/5"
                  )}
                >
                  <link.icon size={20} />
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/5 bg-charcoal">
              <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-cream/50 hover:text-primary hover:bg-primary/10 transition-all w-full">
                <LogOut size={20} /> Sign Out
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <div className={cn("transition-all", sidebarOpen ? "lg:ml-72" : "")}>
        <header className="sticky top-0 z-30 bg-black/80 backdrop-blur-xl border-b border-white/5">
          <div className="flex items-center justify-between px-6 h-16">
            <div className="flex items-center gap-3">
              {!sidebarOpen && <button onClick={() => setSidebarOpen(true)} className="p-2 text-cream/60 hover:text-cream"><Menu size={20} /></button>}
              <h2 className="text-white font-playfair text-lg hidden sm:block">Admin Dashboard</h2>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-cream/60 hover:text-cream">
                <Bell size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
              </button>
              <Link href="/" className="text-xs text-cream/40 hover:text-gold transition-colors">View Site</Link>
            </div>
          </div>
        </header>
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
