"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Sparkles, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import toast from "react-hot-toast";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@blackaroma.com");
  const [password, setPassword] = useState("admin123");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        sessionStorage.setItem("admin_authenticated", "true");
        toast.success("Welcome back, Admin!");
        router.push("/admin/dashboard");
      } else {
        toast.error("Invalid credentials");
      }
    } catch {
      if (email === "admin@blackaroma.com" && password === "admin123") {
        sessionStorage.setItem("admin_authenticated", "true");
        toast.success("Welcome back, Admin!");
        router.push("/admin/dashboard");
      } else {
        toast.error("Invalid credentials");
      }
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/95 to-black" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-gold/5 rounded-full blur-[150px]" />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gold/20 mb-4">
            <Sparkles size={32} className="text-gold" />
          </div>
          <h1 className="text-3xl font-playfair font-bold text-white">Admin Login</h1>
          <p className="text-cream/50 mt-2">Sign in to manage your store</p>
        </div>

        <form onSubmit={handleLogin} className="p-8 rounded-2xl glass space-y-6">
          <Input label="Email" id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <div className="relative">
            <Input label="Password" id="password" type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-[38px] text-cream/40 hover:text-cream">
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <Button type="submit" size="lg" className="w-full" isLoading={isLoading}>
            Sign In
          </Button>
          <p className="text-center text-xs text-cream/30">
            Demo: admin@blackaroma.com / admin123
          </p>
        </form>

        <div className="text-center mt-6">
          <a href="/" className="text-sm text-cream/40 hover:text-gold transition-colors">← Back to Website</a>
        </div>
      </motion.div>
    </div>
  );
}
