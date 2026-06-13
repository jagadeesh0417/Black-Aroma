"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Award, Leaf, Shield, Users, Sparkles, Heart } from "lucide-react";

const stats = [
  { value: "4", label: "Premium Blends" },
  { value: "10+", label: "Spices Sourced" },
  { value: "10K+", label: "Happy Customers" },
  { value: "4.9", label: "Average Rating" },
];

const values = [
  { icon: Leaf, title: "Quality Ingredients", desc: "We carefully select every spice to ensure authentic flavor in every blend." },
  { icon: Award, title: "Uncompromising Quality", desc: "Every batch is crafted with precision to deliver consistent taste and aroma." },
  { icon: Shield, title: "Traditional Recipes", desc: "Our blends honor authentic Indian recipes passed down through generations." },
  { icon: Users, title: "Community First", desc: "We believe in bringing people together through the joy of food and shared meals." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black">
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/95 to-black" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[150px]" />
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-4xl mx-auto">
            <span className="text-gold text-sm tracking-[0.3em] uppercase">Our Story</span>
            <h1 className="text-5xl md:text-7xl font-playfair font-bold text-white mt-6 mb-8">
              Love in Every{" "}
              <span className="text-gradient">Spice</span>
            </h1>
            <p className="text-xl text-cream/70 leading-relaxed max-w-4xl mx-auto">
              Black Aroma was born from a passion for bringing people together through food. 
              We believe that the aroma of spices has the power to create memories, celebrate 
              traditions, and turn everyday meals into special moments. Inspired by authentic 
              flavors and crafted with carefully selected ingredients, our mission is to deliver 
              spices that bring warmth, taste, and joy to every kitchen. At Black Aroma, every 
              pack is more than just a blend of spices — it's a promise of quality, tradition, 
              and unforgettable flavor.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-charcoal/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 rounded-2xl glass"
              >
                <p className="text-4xl md:text-5xl font-playfair font-bold text-gold mb-2">{stat.value}</p>
                <p className="text-cream/60">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-gold text-sm tracking-[0.3em] uppercase">Our Mission</span>
              <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white mt-4 mb-6">
                Bringing People Together{" "}
                <span className="text-gradient">Through Food</span>
              </h2>
              <p className="text-cream/70 leading-relaxed mb-6">
                Black Aroma was born from a passion for bringing people together through food. 
                We believe that the aroma of spices has the power to create memories, celebrate 
                traditions, and turn everyday meals into special moments.
              </p>
              <p className="text-cream/70 leading-relaxed">
                Inspired by authentic flavors and crafted with carefully selected ingredients, 
                our mission is to deliver spices that bring warmth, taste, and joy to every 
                kitchen. Every pack is more than just a blend of spices — it&apos;s a promise 
                of quality, tradition, and unforgettable flavor.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1532336414038-cf19250c5757?w=800"
                  alt="Premium spices"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              <div className="absolute -bottom-6 -right-6 p-6 rounded-2xl glass glow-gold">
                <Heart size={32} className="text-gold mb-2" />
                <p className="text-white font-playfair text-lg">Love in Every Spice</p>
              </div>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl glass group hover:border-gold/30 transition-all"
              >
                <value.icon size={32} className="text-gold mb-4" />
                <h3 className="text-xl font-playfair text-white mb-3">{value.title}</h3>
                <p className="text-cream/60 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-charcoal/20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <span className="text-gold text-sm tracking-[0.3em] uppercase">Founder</span>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white mt-4">
              Meet Our <span className="text-gradient">Founder</span>
            </h2>
          </motion.div>
          <div className="max-w-xs mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden ring-2 ring-gold/20 group-hover:ring-gold/50 transition-all">
                <Image
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400"
                  alt="Mohan G"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-2xl font-playfair text-white">Mohan G</h3>
              <p className="text-gold text-lg mt-1">Founder</p>
              <p className="text-cream/60 mt-4 max-w-md mx-auto leading-relaxed">
                Driven by a passion for authentic flavors, Mohan G founded Black Aroma 
                with a vision to bring the warmth of traditional Indian spices to every 
                kitchen. His commitment to quality and tradition is the heart of everything we do.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
