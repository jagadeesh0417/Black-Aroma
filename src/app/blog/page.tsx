"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, User, Tag, ArrowRight, Search } from "lucide-react";
import { blogPosts } from "@/lib/dummy-data";
import { formatDate } from "@/lib/utils";

const allTags = [...new Set(blogPosts.flatMap((p) => p.tags))];

export default function BlogPage() {
  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const filtered = blogPosts.filter((post) => {
    const matchesSearch = !search || post.title.toLowerCase().includes(search.toLowerCase()) || post.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchesTag = !selectedTag || post.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  return (
    <div className="min-h-screen bg-black pt-40 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <span className="text-gold text-sm tracking-[0.3em] uppercase">Journal</span>
          <h1 className="text-5xl md:text-7xl font-playfair font-bold text-white mt-4 mb-6">
            Our <span className="text-gradient">Journal</span>
          </h1>
          <p className="text-cream/60 text-lg max-w-2xl mx-auto">
            Stories, recipes, and insights from the world of premium spices
          </p>
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <div className="relative flex-1 max-w-md">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-cream/40" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles..."
              className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-cream placeholder-cream/30 focus:outline-none focus:border-gold/50 transition-all"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedTag(null)}
              className={`px-4 py-2 rounded-lg text-sm transition-all ${!selectedTag ? "bg-gold text-black" : "bg-white/5 text-cream/60 hover:text-cream"}`}
            >
              All
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-2 rounded-lg text-sm transition-all capitalize ${selectedTag === tag ? "bg-gold text-black" : "bg-white/5 text-cream/60 hover:text-cream"}`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link href={`/blog/${post.slug}`} className="group block">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-6">
                  <Image src={post.image} alt={post.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                <div className="flex items-center gap-4 text-sm text-cream/50 mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar size={14} /> {formatDate(post.publishedAt)}
                  </span>
                  <span className="flex items-center gap-1">
                    <User size={14} /> {post.author}
                  </span>
                </div>
                <h2 className="text-xl font-playfair text-white group-hover:text-gold transition-colors mb-3">
                  {post.title}
                </h2>
                <p className="text-cream/60 text-sm leading-relaxed mb-4">{post.excerpt}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag) => (
                    <span key={tag} className="flex items-center gap-1 text-xs text-cream/40">
                      <Tag size={12} /> {tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-gold text-sm font-medium group-hover:gap-2 transition-all">
                  Read More <ArrowRight size={14} />
                </span>
              </Link>
            </motion.article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-cream/40 text-lg">No articles found</p>
          </div>
        )}
      </div>
    </div>
  );
}
