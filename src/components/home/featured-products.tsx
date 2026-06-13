"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ProductCard } from "../product/product-card";
import { products } from "@/lib/dummy-data";

export function FeaturedProducts() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const featured = products.filter((p) => p.isFeatured).slice(0, 4);

  return (
    <section ref={ref} className="relative py-28 bg-gradient-to-b from-black via-charcoal/10 to-black overflow-hidden">
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-gold/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-[120px]" />
      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm tracking-[0.3em] uppercase">Our Products</span>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white mt-4">
            Premium Masala <span className="text-gradient">Blends</span>
          </h2>
          <p className="text-cream/60 mt-4 max-w-xl mx-auto">
            Handcrafted spice blends — Biryani Masala &amp; Garam Masala — available in 50g and 100g packs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featured.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
