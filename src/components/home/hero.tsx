"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { HeroScene } from "./hero-scene";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-content > *",
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power3.out" }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center overflow-hidden bg-black">
      <HeroScene />

      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent z-10" />

      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          <div className="hero-content">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="mb-6"
            >
              <div className="relative w-24 h-24 md:w-32 md:h-32 mb-4">
                <Image src="/logo.png" alt="BLACK AROMA" fill className="object-contain drop-shadow-[0_0_20px_rgba(212,165,90,0.3)]" />
              </div>
            </motion.div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-playfair font-bold text-white mb-4 leading-tight">
              BLACK <span className="text-gradient">AROMA</span>
            </h1>

            <p className="text-xl md:text-2xl text-gold font-playfair italic mb-8 drop-shadow-[0_0_10px_rgba(212,165,90,0.3)]">
              &ldquo;Authentic Spices, Rich Aroma&rdquo;
            </p>

            <p className="text-cream/60 max-w-lg mb-10 leading-relaxed text-lg">
              Premium masala blends crafted with tradition. Biryani Masala &amp; Garam Masala — made with love, packed with flavor.
            </p>

            <div className="flex flex-col sm:flex-row items-start gap-4">
              <a
                href="https://wa.me/917676978854?text=Hi%20Black%20Aroma!%20I%20want%20to%20place%20an%20order."
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-10 py-4 bg-[#25D366] text-white font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(37,211,102,0.4)] flex items-center gap-2 text-lg"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Order on WhatsApp
              </a>
              <Link
                href="/products"
                className="group relative px-10 py-4 border border-gold/50 text-gold rounded-lg overflow-hidden transition-all duration-300 hover:border-gold text-lg"
              >
                <span className="relative z-10">Explore Collection</span>
                <div className="absolute inset-0 bg-gold/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </Link>
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.3 }}
              className="relative"
            >
              <div className="relative w-80 h-80 xl:w-96 xl:h-96">
                <div className="absolute inset-0 rounded-full bg-gold/10 blur-3xl animate-pulse" />
                <Image
                  src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800"
                  alt="Premium Masala Blends"
                  fill
                  className="object-contain drop-shadow-2xl"
                  priority
                />
              </div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-4 p-4 rounded-xl glass glow-gold"
              >
                <p className="text-2xl font-playfair font-bold text-gold">4</p>
                <p className="text-cream/70 text-xs">Premium Blends</p>
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 p-4 rounded-xl glass glow-gold"
              >
                <p className="text-2xl font-playfair font-bold text-gold">10K+</p>
                <p className="text-cream/70 text-xs">Happy Customers</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
