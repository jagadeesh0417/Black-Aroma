"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

export function ContactSection() {
  return (
    <section className="relative py-24 bg-charcoal/20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm tracking-[0.3em] uppercase">Contact</span>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white mt-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-cream/60 mt-4 max-w-xl mx-auto">
            Have a question or want to place an order? We&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0 }}
            className="text-center p-8 rounded-2xl glass hover:border-gold/30 transition-all"
          >
            <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gold/10 flex items-center justify-center">
              <Phone size={28} className="text-gold" />
            </div>
            <h3 className="text-lg font-playfair font-bold text-white mb-2">Phone</h3>
            <p className="text-cream/70">+91 7676978854</p>
            <a
              href="https://wa.me/917676978854?text=Hi%20Black%20Aroma!%20I%20have%20a%20question."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 bg-[#25D366] text-white text-sm font-semibold rounded-lg hover:shadow-[0_0_20px_rgba(37,211,102,0.3)] transition-all"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Chat on WhatsApp
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-center p-8 rounded-2xl glass hover:border-gold/30 transition-all"
          >
            <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gold/10 flex items-center justify-center">
              <Mail size={28} className="text-gold" />
            </div>
            <h3 className="text-lg font-playfair font-bold text-white mb-2">Email</h3>
            <p className="text-cream/70">hello@blackaroma.com</p>
            <a
              href="mailto:hello@blackaroma.com"
              className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 border border-gold/50 text-gold text-sm font-semibold rounded-lg hover:bg-gold/10 transition-all"
            >
              Send Email
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-center p-8 rounded-2xl glass hover:border-gold/30 transition-all"
          >
            <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gold/10 flex items-center justify-center">
              <MapPin size={28} className="text-gold" />
            </div>
            <h3 className="text-lg font-playfair font-bold text-white mb-2">Address</h3>
            <p className="text-cream/70 leading-relaxed">Nagarbhavi,<br />Bangalore - 560 072</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
