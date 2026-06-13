"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Award, Leaf, Shield, Users, Sparkles, Heart } from "lucide-react";

const stats = [
  { value: "50+", label: "Years of Heritage" },
  { value: "200+", label: "Premium Spices" },
  { value: "50K+", label: "Happy Customers" },
  { value: "4.9", label: "Average Rating" },
];

const values = [
  { icon: Leaf, title: "Farm to Table", desc: "We source directly from farmers, ensuring fair trade and the highest quality spices." },
  { icon: Award, title: "Uncompromising Quality", desc: "Every batch is tested for purity, potency, and freshness before reaching your kitchen." },
  { icon: Shield, title: "Traditional Wisdom", desc: "Our methods blend ancient aging techniques with modern quality standards." },
  { icon: Users, title: "Community First", desc: "We empower local farming communities and preserve traditional spice cultivation." },
];

const team = [
  { name: "Chef Vikram Singh", role: "Master Blender", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400" },
  { name: "Ananya Sharma", role: "Head of Quality", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400" },
  { name: "Arun Patel", role: "Supply Chain Director", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400" },
  { name: "Priya Mehta", role: "Customer Experience", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400" },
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
            <p className="text-xl text-cream/70 leading-relaxed max-w-3xl mx-auto">
              At BLACK AROMA, we believe that great food starts with exceptional spices. 
              For over five decades, we have traveled to the source — from the saffron fields 
              of Kashmir to the pepper vines of Kerala — to bring you the finest ingredients 
              nature has to offer.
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
                Crafting Excellence Since{" "}
                <span className="text-gradient">1974</span>
              </h2>
              <p className="text-cream/70 leading-relaxed mb-6">
                What started as a small family operation has grown into India&apos;s most 
                trusted premium spice house. Our secret? We never compromise on quality. 
                Every spice in our collection is hand-selected, aged in optimal conditions, 
                and packed at the peak of its flavor.
              </p>
              <p className="text-cream/70 leading-relaxed">
                From the smoky hills of Sikkim to the sun-drenched fields of Kerala, 
                we work directly with farmers who share our passion for perfection. 
                This is not just spice — it is love, carefully bottled.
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
            <span className="text-gold text-sm tracking-[0.3em] uppercase">Team</span>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white mt-4">
              Meet Our <span className="text-gradient">Artisans</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="relative w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden ring-2 ring-gold/20 group-hover:ring-gold/50 transition-all">
                  <Image src={member.image} alt={member.name} fill className="object-cover" />
                </div>
                <h3 className="text-xl font-playfair text-white">{member.name}</h3>
                <p className="text-gold text-sm mt-1">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
