"use client";

import { motion } from "framer-motion";
import { ProductCard } from "../product/product-card";
import { products } from "@/lib/dummy-data";

export function FeaturedProducts() {
  const featured = products.filter((p) => p.isFeatured).slice(0, 4);

  return (
    <section className="relative py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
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
