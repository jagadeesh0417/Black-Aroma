"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Leaf, Shield, CheckCircle, Package } from "lucide-react";

const features = [
  { icon: Leaf, title: "Premium Ingredients", description: "We source only the finest spices from trusted farms, ensuring rich aroma and authentic taste.", gradient: "from-emerald-500/20 to-emerald-500/5" },
  { icon: Shield, title: "Hygienic Manufacturing", description: "Our spices are processed in clean, sanitized facilities following strict hygiene protocols.", gradient: "from-blue-500/20 to-blue-500/5" },
  { icon: CheckCircle, title: "FSSAI Certified", description: "All our products meet FSSAI quality standards, guaranteeing safety and purity.", gradient: "from-amber-500/20 to-amber-500/5" },
  { icon: Package, title: "Freshly Packed", description: "Each pack is sealed at peak freshness to lock in aroma and flavor.", gradient: "from-rose-500/20 to-rose-500/5" },
];

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-28 bg-black overflow-hidden">
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.03, 0.06, 0.03] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold rounded-full blur-[200px]"
      />
      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm tracking-[0.3em] uppercase">Why Choose Us</span>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white mt-4">
            Quality You Can <span className="text-gradient">Trust</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12, ease: "easeOut" }}
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 3 + i * 0.3, ease: "easeInOut", delay: i * 0.4 }}
                className="group relative h-full"
              >
                <div className="relative p-8 rounded-2xl glass hover:border-gold/30 transition-all duration-500 h-full">
                  <div className={`w-16 h-16 mx-auto mb-5 rounded-full bg-gradient-to-br ${feature.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-500`}>
                    <feature.icon size={30} className="text-gold" />
                  </div>
                  <h3 className="text-xl font-playfair font-bold text-white mb-3 text-center">{feature.title}</h3>
                  <p className="text-cream/60 text-sm leading-relaxed text-center">{feature.description}</p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
