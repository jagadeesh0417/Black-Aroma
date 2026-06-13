"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Leaf, Award, Shield, Truck } from "lucide-react";

const features = [
  { icon: Leaf, title: "100% Natural", description: "No additives, no preservatives. Just pure spices." },
  { icon: Award, title: "Premium Quality", description: "Hand-selected from the finest regions of India." },
  { icon: Shield, title: "Age-Old Wisdom", description: "Traditional methods meet modern quality standards." },
  { icon: Truck, title: "Direct to Door", description: "Farm-fresh spices delivered to your kitchen." },
];

export function AboutSection() {
  return (
    <section className="relative py-24 bg-charcoal/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold text-sm tracking-[0.3em] uppercase">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white mt-4 mb-6">
              Crafted with <span className="text-gradient">Passion</span>
            </h2>
            <p className="text-cream/70 leading-relaxed mb-8">
              At Black Aroma, we believe that great food starts with exceptional spices. 
              We travel to the source — from the saffron fields of Kashmir to the pepper 
              vines of Kerala — to bring you the finest ingredients nature has to offer. 
              Every spice is hand-selected, aged, and packed with love.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-4 rounded-xl glass"
                >
                  <feature.icon size={24} className="text-gold mb-3" />
                  <h4 className="text-white font-semibold mb-1">{feature.title}</h4>
                  <p className="text-cream/50 text-sm">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800"
                alt="Premium Spices"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 p-6 rounded-2xl glass glow-gold">
              <p className="text-4xl font-playfair font-bold text-gold">50+</p>
              <p className="text-cream/70 text-sm">Years of Heritage</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
