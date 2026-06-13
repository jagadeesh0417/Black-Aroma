"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ProductCardFloat } from "../product/product-card-float";
import { products } from "@/lib/dummy-data";

export function FeaturedProducts() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const featured = products.filter((p) => p.isFeatured).slice(0, 4);

  return (
    <section ref={ref} className="relative py-28 bg-gradient-to-b from-black via-charcoal/[0.02] to-black overflow-hidden">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
        className="absolute top-20 -left-40 w-80 h-80 bg-gold/5 rounded-full blur-[120px]"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 80, ease: "linear" }}
        className="absolute bottom-20 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-[120px]"
      />
      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-gold text-sm tracking-[0.3em] uppercase"
          >
            Our Products
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-4xl md:text-5xl font-playfair font-bold text-white mt-4"
          >
            Premium Masala <span className="text-gradient">Blends</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="text-cream/60 mt-4 max-w-xl mx-auto"
          >
            Biryani Masala &amp; Garam Masala — available in 50g and 100g packs
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featured.map((product, i) => (
            <ProductCardFloat key={product.id} product={product} index={i} inView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}
