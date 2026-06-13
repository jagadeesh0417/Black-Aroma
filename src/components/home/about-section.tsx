"use client";

import { motion } from "framer-motion";
import { Leaf, Shield, CheckCircle, Package } from "lucide-react";

const features = [
  { icon: Leaf, title: "Premium Ingredients", description: "We source only the finest spices from trusted farms, ensuring rich aroma and authentic taste in every blend." },
  { icon: Shield, title: "Hygienic Manufacturing", description: "Our spices are processed in clean, sanitized facilities following strict hygiene protocols." },
  { icon: CheckCircle, title: "FSSAI Certified", description: "All our products meet FSSAI quality standards, guaranteeing safety and purity." },
  { icon: Package, title: "Freshly Packed", description: "Each pack is sealed at peak freshness to lock in aroma and flavor until it reaches your kitchen." },
];

export function AboutSection() {
  return (
    <section className="relative py-24 bg-charcoal/20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm tracking-[0.3em] uppercase">Why Choose Us</span>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white mt-4">
            Quality You Can <span className="text-gradient">Trust</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-8 rounded-2xl glass hover:border-gold/30 transition-all duration-500 group"
            >
              <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-all">
                <feature.icon size={32} className="text-gold" />
              </div>
              <h3 className="text-xl font-playfair font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-cream/60 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
