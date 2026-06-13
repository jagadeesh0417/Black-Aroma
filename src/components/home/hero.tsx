"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current.querySelectorAll(".char"),
          { y: 100, opacity: 0, rotateX: -90 },
          { y: 0, opacity: 1, rotateX: 0, duration: 1, stagger: 0.05, ease: "power4.out" }
        );
      }
      if (subtitleRef.current) {
        gsap.fromTo(subtitleRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, delay: 1.5, ease: "power3.out" });
      }
      if (ctaRef.current) {
        gsap.fromTo(ctaRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, delay: 2, ease: "power3.out" });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!particlesRef.current) return;
    const particles = particlesRef.current;
    for (let i = 0; i < 50; i++) {
      const particle = document.createElement("div");
      particle.className = "absolute w-1 h-1 bg-gold/30 rounded-full";
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.animation = `float ${3 + Math.random() * 4}s ease-in-out infinite`;
      particle.style.animationDelay = `${Math.random() * 5}s`;
      particle.style.opacity = `${0.1 + Math.random() * 0.4}`;
      particles.appendChild(particle);
    }
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[150px]" />
      </div>

      <div ref={particlesRef} className="absolute inset-0 pointer-events-none" />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="mb-6"
        >
          <span className="inline-block px-4 py-2 text-xs tracking-[0.3em] uppercase text-gold border border-gold/30 rounded-full glass">
            Premium Masala Since 2024
          </span>
        </motion.div>

        <h1 ref={titleRef} className="text-6xl md:text-8xl lg:text-9xl font-playfair font-bold mb-8">
          <span className="char inline-block text-white">BLACK</span>{" "}
          <span className="char inline-block text-gradient">AROMA</span>
        </h1>

        <p ref={subtitleRef} className="text-xl md:text-2xl text-cream/80 font-playfair italic max-w-2xl mx-auto leading-relaxed">
          &ldquo;Love in Every Spice&rdquo;
        </p>

        <p className="text-base md:text-lg text-cream/60 max-w-xl mx-auto mt-4">
          Hand-selected premium spices from the finest regions of India. Aged to perfection for unparalleled flavor.
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
          <Link
            href="/products"
            className="group relative px-10 py-4 bg-gold text-black font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,165,90,0.3)]"
          >
            <span className="relative z-10">Explore Our Collection</span>
            <div className="absolute inset-0 bg-gold-light translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </Link>
          <Link
            href="/about"
            className="group relative px-10 py-4 border border-gold/50 text-gold rounded-lg overflow-hidden transition-all duration-300 hover:border-gold"
          >
            <span className="relative z-10">Our Story</span>
            <div className="absolute inset-0 bg-gold/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </Link>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(-10px) translateX(-10px); }
          75% { transform: translateY(-30px) translateX(5px); }
        }
      `}</style>
    </section>
  );
}
