"use client";

import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, User, Tag, ChevronLeft, ArrowRight } from "lucide-react";
import { blogPosts } from "@/lib/dummy-data";
import { formatDate } from "@/lib/utils";

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== slug && p.tags.some((t) => post.tags.includes(t))).slice(0, 2);

  return (
    <div className="min-h-screen bg-black pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        <Link href="/blog" className="inline-flex items-center gap-2 text-cream/50 hover:text-gold transition-colors mb-8">
          <ChevronLeft size={18} /> Back to Journal
        </Link>

        <motion.article initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-8">
            <Image src={post.image} alt={post.title} fill className="object-cover" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>

          <div className="flex items-center gap-4 text-sm text-cream/50 mb-4">
            <span className="flex items-center gap-1"><Calendar size={14} /> {formatDate(post.publishedAt)}</span>
            <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-playfair font-bold text-white mb-6">{post.title}</h1>

          <div className="flex flex-wrap gap-2 mb-8">
            {post.tags.map((tag) => (
              <span key={tag} className="flex items-center gap-1 px-3 py-1 rounded-full bg-white/5 text-cream/60 text-xs">
                <Tag size={12} /> {tag}
              </span>
            ))}
          </div>

          <div className="prose prose-invert prose-gold max-w-none">
            <p className="text-xl text-cream/70 leading-relaxed mb-8 font-playfair italic">{post.excerpt}</p>
            <div className="text-cream/70 leading-relaxed space-y-6">
              <p>
                Welcome to the BLACK AROMA Journal, where we share our passion for premium spices, 
                traditional cooking methods, and the stories behind the world&apos;s most treasured flavors.
              </p>
              <p>
                {post.content}
              </p>
              <p>
                At BLACK AROMA, we believe that every dish tells a story. The right spice can transport 
                you to the misty hills of a cardamom plantation in Kerala, or the sun-baked fields of 
                a turmeric farm in Tamil Nadu. Our mission is to bring these stories to your kitchen.
              </p>
              <p>
                Whether you are a seasoned chef or a home cook exploring new flavors, our spices are 
                crafted to elevate your culinary creations. Stay tuned for more stories, recipes, 
                and spice wisdom from our team.
              </p>
            </div>
          </div>
        </motion.article>

        {related.length > 0 && (
          <div className="mt-16 pt-16 border-t border-white/5">
            <h2 className="text-2xl font-playfair text-white mb-8">Related Articles</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {related.map((r) => (
                <Link key={r.id} href={`/blog/${r.slug}`} className="group">
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-4">
                    <Image src={r.image} alt={r.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <h3 className="text-lg font-playfair text-white group-hover:text-gold transition-colors">{r.title}</h3>
                  <span className="inline-flex items-center gap-1 text-gold text-sm mt-2 group-hover:gap-2 transition-all">
                    Read More <ArrowRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
