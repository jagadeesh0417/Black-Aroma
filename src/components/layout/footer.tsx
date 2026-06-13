"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Camera, Play, Globe, Share, Heart, Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  shop: [
    { href: "/products", label: "All Products" },
    { href: "/products?category=blends", label: "Blends" },
    { href: "/products?category=whole-spices", label: "Whole Spices" },
    { href: "/products?category=premium", label: "Premium" },
    { href: "/products?category=limited-edition", label: "Limited Edition" },
  ],
  company: [
    { href: "/about", label: "Our Story" },
    { href: "/blog", label: "Journal" },
    { href: "/contact", label: "Contact" },
    { href: "/about", label: "Sustainability" },
  ],
  support: [
    { href: "/contact", label: "FAQ" },
    { href: "/contact", label: "Shipping" },
    { href: "/contact", label: "Returns" },
    { href: "/contact", label: "Privacy Policy" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-10 h-10">
                <Image src="/logo.png" alt="BLACK AROMA" fill className="object-contain" />
              </div>
              <span className="text-2xl font-playfair font-bold">
                <span className="text-white">BLACK</span>
                <span className="text-gold"> AROMA</span>
              </span>
            </Link>
            <p className="mt-4 text-cream/60 text-sm leading-relaxed max-w-sm">
              Love in Every Spice. Hand-selected premium spices from the finest regions of India. Aged to perfection for unparalleled flavor.
            </p>
            <div className="flex gap-4 mt-6">
              {[Camera, Play, Globe, Heart].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-cream/60 hover:text-gold hover:border-gold/50 transition-all"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 text-cream/60 text-sm">
                <Mail size={14} className="text-gold" />
                hello@blackaroma.com
              </div>
              <div className="flex items-center gap-3 text-cream/60 text-sm">
                <Phone size={14} className="text-gold" />
                +91 7676978854
              </div>
              <div className="flex items-center gap-3 text-cream/60 text-sm">
                <MapPin size={14} className="text-gold" />
                Nagarbhavi, Bangalore - 560 072
              </div>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-playfair text-lg mb-4 capitalize">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-cream/50 hover:text-gold transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-cream/40 text-sm">
            &copy; 2026 BLACK AROMA. All rights reserved.
          </p>
          <p className="text-cream/30 text-xs">
            Love in Every Spice
          </p>
        </div>
      </div>
    </footer>
  );
}
