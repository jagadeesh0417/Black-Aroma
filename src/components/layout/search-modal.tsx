"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useUIStore } from "@/lib/store";
import { products } from "@/lib/dummy-data";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

export function SearchModal() {
  const { isSearchOpen, toggleSearch } = useUIStore();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery("");
      setResults([]);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    if (query.length > 1) {
      const q = query.toLowerCase();
      setResults(
        products.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.tags.some((t) => t.toLowerCase().includes(q))
        )
      );
    } else {
      setResults([]);
    }
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleSearch}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 w-full max-w-2xl z-50 px-6"
          >
            <div className="glass rounded-2xl overflow-hidden premium-shadow">
              <div className="flex items-center gap-3 p-4 border-b border-white/5">
                <Search size={20} className="text-cream/40" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search spices, blends, collections..."
                  className="flex-1 bg-transparent text-white placeholder-cream/30 outline-none text-lg"
                />
                <button onClick={toggleSearch} className="p-2 text-cream/40 hover:text-cream">
                  <X size={20} />
                </button>
              </div>

              {results.length > 0 && (
                <div className="max-h-96 overflow-y-auto p-2">
                  {results.map((product) => (
                    <Link
                      key={product.id}
                      href={`/products/${product.slug}`}
                      onClick={toggleSearch}
                      className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors"
                    >
                      <div className="relative w-14 h-14 rounded-lg overflow-hidden flex-shrink-0">
                        <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-medium truncate">{product.name}</p>
                        <p className="text-cream/50 text-sm">{product.weight}</p>
                      </div>
                      <span className="text-gold font-semibold">{formatPrice(product.price)}</span>
                    </Link>
                  ))}
                </div>
              )}

              {query.length > 1 && results.length === 0 && (
                <div className="p-8 text-center text-cream/40">
                  No products found for &ldquo;{query}&rdquo;
                </div>
              )}

              {query.length === 0 && (
                <div className="p-8 text-center text-cream/30 text-sm">
                  Type to search our premium collection
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
