"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Save, Eye, X, Plus, Trash2 } from "lucide-react";
import { homepageContent, testimonials } from "@/lib/dummy-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Testimonial } from "@/types";
import toast from "react-hot-toast";

export default function AdminEditorPage() {
  const [heroTitle, setHeroTitle] = useState(homepageContent.heroTitle);
  const [heroSubtitle, setHeroSubtitle] = useState(homepageContent.heroSubtitle);
  const [heroCTA, setHeroCTA] = useState(homepageContent.heroCTA);
  const [featuredTitle, setFeaturedTitle] = useState(homepageContent.featuredTitle);
  const [featuredSubtitle, setFeaturedSubtitle] = useState(homepageContent.featuredSubtitle);
  const [aboutTitle, setAboutTitle] = useState(homepageContent.aboutTitle);
  const [aboutContent, setAboutContent] = useState(homepageContent.aboutContent);
  const [testimonialList, setTestimonialList] = useState<Testimonial[]>(testimonials);

  const addTestimonial = () => {
    setTestimonialList([...testimonialList, { id: `t${Date.now()}`, name: "", content: "", rating: 5 }]);
  };

  const updateTestimonial = (id: string, field: keyof Testimonial, value: string | number) => {
    setTestimonialList(testimonialList.map((t) => (t.id === id ? { ...t, [field]: value } : t)));
  };

  const removeTestimonial = (id: string) => {
    setTestimonialList(testimonialList.filter((t) => t.id !== id));
  };

  const handleSave = () => {
    toast.success("Homepage content saved successfully!");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-playfair font-bold text-white">Homepage Editor</h1>
          <p className="text-cream/50 mt-1">Customize your homepage content</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => window.open("/", "_blank")}><Eye size={18} className="mr-2" /> Preview</Button>
          <Button variant="gold" onClick={handleSave}><Save size={18} className="mr-2" /> Save Changes</Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="p-6 rounded-2xl glass">
            <h2 className="text-xl font-playfair text-white mb-4">Hero Section</h2>
            <div className="space-y-4">
              <Input label="Tagline (Title)" value={heroTitle} onChange={(e) => setHeroTitle(e.target.value)} />
              <div>
                <label className="block text-sm font-medium text-cream/80 mb-2">Subtitle</label>
                <textarea value={heroSubtitle} onChange={(e) => setHeroSubtitle(e.target.value)} rows={3} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-cream placeholder-gray-500 focus:outline-none focus:border-gold/50 transition-all resize-none" />
              </div>
              <Input label="CTA Button Text" value={heroCTA} onChange={(e) => setHeroCTA(e.target.value)} />
            </div>
          </div>

          <div className="p-6 rounded-2xl glass">
            <h2 className="text-xl font-playfair text-white mb-4">Featured Section</h2>
            <div className="space-y-4">
              <Input label="Section Title" value={featuredTitle} onChange={(e) => setFeaturedTitle(e.target.value)} />
              <Input label="Section Subtitle" value={featuredSubtitle} onChange={(e) => setFeaturedSubtitle(e.target.value)} />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-6 rounded-2xl glass">
            <h2 className="text-xl font-playfair text-white mb-4">About Section</h2>
            <div className="space-y-4">
              <Input label="Section Title" value={aboutTitle} onChange={(e) => setAboutTitle(e.target.value)} />
              <div>
                <label className="block text-sm font-medium text-cream/80 mb-2">Content</label>
                <textarea value={aboutContent} onChange={(e) => setAboutContent(e.target.value)} rows={4} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-cream placeholder-gray-500 focus:outline-none focus:border-gold/50 transition-all resize-none" />
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl glass">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-playfair text-white">Testimonials</h2>
              <Button variant="outline" size="sm" onClick={addTestimonial}><Plus size={16} className="mr-1" /> Add</Button>
            </div>
            <div className="space-y-4">
              {testimonialList.map((t) => (
                <div key={t.id} className="p-4 rounded-xl bg-white/5 relative group">
                  <button onClick={() => removeTestimonial(t.id)} className="absolute top-2 right-2 p-1 text-cream/30 hover:text-primary opacity-0 group-hover:opacity-100 transition-all"><Trash2 size={14} /></button>
                  <div className="grid grid-cols-2 gap-3">
                    <Input label="Name" value={t.name} onChange={(e) => updateTestimonial(t.id, "name", e.target.value)} />
                    <div>
                      <label className="block text-sm font-medium text-cream/80 mb-2">Rating (1-5)</label>
                      <input type="number" min={1} max={5} value={t.rating} onChange={(e) => updateTestimonial(t.id, "rating", Number(e.target.value))} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-cream focus:outline-none focus:border-gold/50" />
                    </div>
                  </div>
                  <div className="mt-3">
                    <label className="block text-sm font-medium text-cream/80 mb-2">Content</label>
                    <textarea value={t.content} onChange={(e) => updateTestimonial(t.id, "content", e.target.value)} rows={2} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-cream placeholder-gray-500 focus:outline-none focus:border-gold/50 transition-all resize-none" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
