"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { Quote } from "lucide-react";

const founders = [
  { name: "Mohan G", role: "Founder", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400" },
  { name: "Prashant B S", role: "Co-Founder", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400" },
  { name: "Prajwal C", role: "Co-Founder", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400" },
];

export function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-28 bg-gradient-to-b from-black via-charcoal/[0.02] to-black overflow-hidden">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 90, ease: "linear" }}
        className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-[150px]"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 70, ease: "linear" }}
        className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[150px]"
      />

      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm tracking-[0.3em] uppercase">About Us</span>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white mt-4">
            Meet Our <span className="text-gradient">Founders</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-16">
          {founders.map((f, i) => (
            <motion.div
              key={f.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3 + i * 0.3, ease: "easeInOut", delay: i * 0.5 }}
                className="text-center group"
              >
                <div className="relative w-36 h-36 mx-auto mb-5 rounded-full overflow-hidden ring-2 ring-gold/20 group-hover:ring-gold/50 transition-all duration-500 group-hover:shadow-[0_0_40px_rgba(212,165,90,0.3)]">
                  <Image src={f.image} alt={f.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="text-xl font-playfair font-bold text-white">{f.name}</h3>
                <p className="text-gold text-sm mt-1">{f.role}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
          className="max-w-4xl mx-auto relative"
        >
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          >
            <Quote size={48} className="text-gold/10 absolute -top-4 -left-4" />
            <div className="p-10 md:p-14 rounded-2xl glass border border-gold/10 text-center">
              <h3 className="text-2xl font-playfair font-bold text-white mb-6">Our Story</h3>
              <p className="text-cream/70 leading-relaxed text-lg">
                Black Aroma was born from a passion for bringing people together through food. We believe that the aroma of spices has the power to create memories, celebrate traditions, and turn everyday meals into special moments. Inspired by authentic flavors and crafted with carefully selected ingredients, our mission is to deliver spices that bring warmth, taste, and joy to every kitchen. At Black Aroma, every pack is more than just a blend of spices — it&apos;s a promise of quality, tradition, and unforgettable flavor.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
