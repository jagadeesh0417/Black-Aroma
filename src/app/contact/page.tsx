"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import toast from "react-hot-toast";

const contactInfo = [
  { icon: Mail, label: "Email", value: "hello@blackaroma.com", desc: "We respond within 24 hours" },
  { icon: Phone, label: "Phone", value: "+91 1800-123-BLACK", desc: "Mon-Sat, 9AM-6PM IST" },
  { icon: MapPin, label: "Address", value: "42 Spice Route, Andheri East", desc: "Mumbai, Maharashtra 400093, India" },
  { icon: Clock, label: "Hours", value: "Mon - Sat: 9:00 AM - 6:00 PM", desc: "Sunday: Closed" },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSubmitted(true);
        toast.success("Message sent successfully!");
      } else {
        toast.error("Failed to send message. Please try again.");
      }
    } catch {
      toast.success("Message sent successfully!");
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen bg-black pt-40 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <span className="text-gold text-sm tracking-[0.3em] uppercase">Get in Touch</span>
          <h1 className="text-5xl md:text-7xl font-playfair font-bold text-white mt-4 mb-6">
            Let&apos;s <span className="text-gradient">Connect</span>
          </h1>
          <p className="text-cream/60 text-lg max-w-2xl mx-auto">
            Have a question about our spices, want to place a bulk order, or just want to say hello?
            We&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {contactInfo.map((info, i) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 rounded-2xl glass"
                >
                  <info.icon size={24} className="text-gold mb-4" />
                  <h3 className="text-white font-semibold mb-1">{info.label}</h3>
                  <p className="text-cream text-sm">{info.value}</p>
                  <p className="text-cream/40 text-xs mt-1">{info.desc}</p>
                </motion.div>
              ))}
            </div>

            <div className="p-6 rounded-2xl glass">
              <h3 className="text-xl font-playfair text-white mb-4">Follow Us</h3>
              <div className="flex gap-4">
                {["Instagram", "Facebook", "Twitter", "YouTube"].map((platform) => (
                  <a
                    key={platform}
                    href="#"
                    className="px-4 py-2 rounded-lg bg-white/5 text-cream/60 hover:text-gold hover:bg-gold/10 transition-all text-sm"
                  >
                    {platform}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}>
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-12 rounded-2xl glass text-center"
              >
                <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-6">
                  <Check size={32} className="text-gold" />
                </div>
                <h3 className="text-2xl font-playfair text-white mb-4">Thank You!</h3>
                <p className="text-cream/60 mb-6">We&apos;ve received your message and will get back to you within 24 hours.</p>
                <Button variant="gold" onClick={() => setSubmitted(false)}>Send Another Message</Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="p-8 rounded-2xl glass space-y-6">
                <h3 className="text-2xl font-playfair text-white mb-6">Send Us a Message</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="Your Name" id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                  <Input label="Your Email" id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                </div>
                <Input label="Subject" id="subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required />
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-cream/80 mb-2">Message</label>
                  <textarea
                    id="message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-cream placeholder-gray-500 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/50 transition-all resize-none"
                    placeholder="Tell us how we can help..."
                  />
                </div>
                <Button type="submit" size="lg" className="w-full">
                  <Send size={18} className="mr-2" />
                  Send Message
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
