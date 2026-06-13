"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Save, Globe, Search, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import toast from "react-hot-toast";

export default function AdminSEOPage() {
  const [settings, setSettings] = useState({
    siteTitle: "BLACK AROMA | Premium Masala - Love in Every Spice",
    siteDescription: "Hand-selected premium spices from the finest regions of India. Aged to perfection for unparalleled flavor. Love in Every Spice.",
    keywords: "premium masala, garam masala, spices, black aroma, indian spices, luxury spices",
    ogTitle: "BLACK AROMA | Premium Masala",
    ogDescription: "Love in Every Spice - Hand-selected premium spices from India",
    ogImage: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=1200",
    twitterHandle: "@blackaroma",
    googleAnalytics: "G-XXXXXXXXXX",
  });

  const handleSave = () => {
    toast.success("SEO settings saved successfully!");
  };

  const previewUrl = `${settings.siteTitle} | BLACK AROMA`;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-playfair font-bold text-white">SEO Settings</h1>
          <p className="text-cream/50 mt-1">Manage your site&apos;s search engine optimization</p>
        </div>
        <Button variant="gold" onClick={handleSave}><Save size={18} className="mr-2" /> Save Changes</Button>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="p-6 rounded-2xl glass">
            <h2 className="text-xl font-playfair text-white mb-4 flex items-center gap-2"><Globe size={20} className="text-gold" /> General SEO</h2>
            <div className="space-y-4">
              <Input label="Site Title" value={settings.siteTitle} onChange={(e) => setSettings({ ...settings, siteTitle: e.target.value })} />
              <div>
                <label className="block text-sm font-medium text-cream/80 mb-2">Meta Description</label>
                <textarea value={settings.siteDescription} onChange={(e) => setSettings({ ...settings, siteDescription: e.target.value })} rows={3} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-cream placeholder-gray-500 focus:outline-none focus:border-gold/50 transition-all resize-none" />
                <p className="text-xs text-cream/40 mt-1">{settings.siteDescription.length} characters</p>
              </div>
              <Input label="Keywords (comma separated)" value={settings.keywords} onChange={(e) => setSettings({ ...settings, keywords: e.target.value })} />
            </div>
          </div>

          <div className="p-6 rounded-2xl glass">
            <h2 className="text-xl font-playfair text-white mb-4 flex items-center gap-2"><Search size={20} className="text-gold" /> Open Graph</h2>
            <div className="space-y-4">
              <Input label="OG Title" value={settings.ogTitle} onChange={(e) => setSettings({ ...settings, ogTitle: e.target.value })} />
              <div>
                <label className="block text-sm font-medium text-cream/80 mb-2">OG Description</label>
                <textarea value={settings.ogDescription} onChange={(e) => setSettings({ ...settings, ogDescription: e.target.value })} rows={2} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-cream placeholder-gray-500 focus:outline-none focus:border-gold/50 transition-all resize-none" />
              </div>
              <Input label="OG Image URL" value={settings.ogImage} onChange={(e) => setSettings({ ...settings, ogImage: e.target.value })} />
              <Input label="Twitter Handle" value={settings.twitterHandle} onChange={(e) => setSettings({ ...settings, twitterHandle: e.target.value })} />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-6 rounded-2xl glass">
            <h2 className="text-xl font-playfair text-white mb-4 flex items-center gap-2"><Eye size={20} className="text-gold" /> Preview</h2>
            <div className="p-4 rounded-xl bg-white/5">
              <p className="text-xs text-cream/40 mb-2">Google Search Result Preview</p>
              <div className="p-4 bg-white rounded-lg">
                <p className="text-[#1a0dab] text-xl font-medium hover:underline cursor-pointer line-clamp-1">{previewUrl}</p>
                <p className="text-[#006621] text-sm mt-1">blackaroma.com</p>
                <p className="text-[#545454] text-sm mt-1 line-clamp-2">{settings.siteDescription}</p>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl glass">
            <h2 className="text-xl font-playfair text-white mb-4">Advanced</h2>
            <div className="space-y-4">
              <Input label="Google Analytics ID" value={settings.googleAnalytics} onChange={(e) => setSettings({ ...settings, googleAnalytics: e.target.value })} />
              <div className="p-4 rounded-xl bg-white/5">
                <h3 className="text-white font-medium mb-2">Structured Data</h3>
                <p className="text-cream/50 text-sm mb-3">Schema.org markup is automatically generated for products and organization.</p>
                <code className="text-xs text-cream/40 block p-3 bg-black/50 rounded-lg">
                  {`{\n  "@context": "https://schema.org",\n  "@type": "Organization",\n  "name": "BLACK AROMA",\n  "slogan": "Love in Every Spice"\n}`}
                </code>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl glass">
            <h2 className="text-xl font-playfair text-white mb-4">Sitemap & Robots</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                <div>
                  <p className="text-white text-sm font-medium">sitemap.xml</p>
                  <p className="text-cream/40 text-xs">Automatically generated</p>
                </div>
                <a href="/sitemap.xml" target="_blank" className="text-gold text-sm hover:text-gold-light">View</a>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                <div>
                  <p className="text-white text-sm font-medium">robots.txt</p>
                  <p className="text-cream/40 text-xs">Search engine crawling rules</p>
                </div>
                <a href="/robots.txt" target="_blank" className="text-gold text-sm hover:text-gold-light">View</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
