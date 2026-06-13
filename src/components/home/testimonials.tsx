"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const founders = [
  { name: "Mohan G", role: "Founder", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400" },
  { name: "Prashant B S", role: "Co-Founder", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400" },
  { name: "Prajwal C", role: "Co-Founder", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400" },
];

export function Testimonials() {
  return (
    <section className="relative py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm tracking-[0.3em] uppercase">About Us</span>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white mt-4">
            Meet Our <span className="text-gradient">Founders</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
          {founders.map((f, i) => (
            <motion.div
              key={f.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center group"
            >
              <div className="relative w-40 h-40 mx-auto mb-5 rounded-full overflow-hidden ring-2 ring-gold/20 group-hover:ring-gold/50 transition-all">
                <Image src={f.image} alt={f.name} fill className="object-cover" />
              </div>
              <h3 className="text-xl font-playfair font-bold text-white">{f.name}</h3>
              <p className="text-gold text-sm mt-1">{f.role}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center p-10 rounded-2xl glass"
        >
          <h3 className="text-2xl font-playfair font-bold text-white mb-6">Our Story</h3>
          <p className="text-cream/70 leading-relaxed text-lg">
            Black Aroma was born from a passion for bringing people together through food. We believe that the aroma of spices has the power to create memories, celebrate traditions, and turn everyday meals into special moments. Inspired by authentic flavors and crafted with carefully selected ingredients, our mission is to deliver spices that bring warmth, taste, and joy to every kitchen. At Black Aroma, every pack is more than just a blend of spices — it&apos;s a promise of quality, tradition, and unforgettable flavor.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
