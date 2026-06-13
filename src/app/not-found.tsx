"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-lg"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="w-20 h-20 mx-auto mb-8 rounded-3xl bg-gold/20 flex items-center justify-center"
        >
          <Sparkles size={40} className="text-gold" />
        </motion.div>

        <h1 className="text-8xl font-playfair font-bold text-white mb-4">404</h1>
        <h2 className="text-2xl font-playfair text-gold mb-4">Page Not Found</h2>
        <p className="text-cream/60 mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back to something delicious.
        </p>
        <Link href="/">
          <Button size="lg">
            <Home size={18} className="mr-2" /> Back to Home
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
