"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, ShoppingBag, Heart, Minus, Plus, Truck, Shield, RefreshCw, ChevronLeft, Check } from "lucide-react";
import { products } from "@/lib/dummy-data";
import { formatPrice, calculateDiscount, cn } from "@/lib/utils";
import { useCartStore, useWishlistStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/product/product-card";
import toast from "react-hot-toast";

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = products.find((p) => p.slug === slug);
  const addItem = useCartStore((s) => s.addItem);
  const { toggleItem, isWishlisted } = useWishlistStore();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center pt-20">
        <div className="text-center">
          <h1 className="text-4xl font-playfair text-white mb-4">Product Not Found</h1>
          <Link href="/products" className="text-gold hover:text-gold-light">Back to Collection</Link>
        </div>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const discount = product.comparePrice ? calculateDiscount(product.price, product.comparePrice) : 0;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) addItem(product);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="min-h-screen bg-black pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <Link href="/products" className="inline-flex items-center gap-2 text-cream/50 hover:text-gold transition-colors mb-8">
          <ChevronLeft size={18} />
          Back to Collection
        </Link>

        <div className="grid lg:grid-cols-2 gap-12 mb-24">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-charcoal/50 mb-4">
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                priority
              />
              {discount > 0 && (
                <div className="absolute top-6 left-6">
                  <Badge variant="primary">-{discount}% OFF</Badge>
                </div>
              )}
            </div>
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={cn(
                    "relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-all",
                    selectedImage === i ? "border-gold" : "border-transparent opacity-60 hover:opacity-100"
                  )}
                >
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}>
            <Badge variant="gold" className="mb-4">{product.category}</Badge>
            <h1 className="text-3xl md:text-5xl font-playfair font-bold text-white mb-4">{product.name}</h1>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} className={cn("fill-current", i < Math.floor(product.rating) ? "text-gold" : "text-gray-600")} />
                ))}
              </div>
              <span className="text-cream/50 text-sm">{product.rating} ({product.reviewCount} reviews)</span>
            </div>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-bold text-gold">{formatPrice(product.price)}</span>
              {product.comparePrice && (
                <span className="text-lg text-cream/40 line-through">{formatPrice(product.comparePrice)}</span>
              )}
              <span className="text-sm text-cream/50">/ {product.weight}</span>
            </div>

            <p className="text-cream/70 leading-relaxed mb-8">{product.description}</p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 text-sm text-cream/60">
                <Truck size={16} className="text-gold" /> Free shipping on orders above ₹999
              </div>
              <div className="flex items-center gap-3 text-sm text-cream/60">
                <Shield size={16} className="text-gold" /> Premium quality guaranteed
              </div>
              <div className="flex items-center gap-3 text-sm text-cream/60">
                <RefreshCw size={16} className="text-gold" /> Easy returns within 7 days
              </div>
            </div>

            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center border border-white/10 rounded-lg">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 text-cream/60 hover:text-cream transition-colors">
                  <Minus size={18} />
                </button>
                <span className="px-4 text-white font-medium min-w-[40px] text-center">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="p-3 text-cream/60 hover:text-cream transition-colors">
                  <Plus size={18} />
                </button>
              </div>
              <span className="text-cream/50 text-sm">{product.weight} per unit</span>
            </div>

            <div className="flex gap-4">
              <Button size="lg" onClick={handleAddToCart} className="flex-1">
                <ShoppingBag size={18} className="mr-2" />
                Add to Cart
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => { toggleItem(product.id); toast.success(isWishlisted(product.id) ? "Removed from wishlist" : "Added to wishlist"); }}
              >
                <Heart size={18} className={cn(isWishlisted(product.id) && "fill-current text-gold")} />
              </Button>
            </div>

            <div className="mt-8 p-6 rounded-xl glass">
              <h3 className="text-white font-playfair text-lg mb-4">Product Details</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-cream/50">Weight</span>
                  <p className="text-cream">{product.weight}</p>
                </div>
                <div>
                  <span className="text-cream/50">Shelf Life</span>
                  <p className="text-cream">{product.shelfLife}</p>
                </div>
                <div className="col-span-2">
                  <span className="text-cream/50">Ingredients</span>
                  <p className="text-cream mt-1">{product.ingredients.join(", ")}</p>
                </div>
                <div className="col-span-2">
                  <span className="text-cream/50">Usage</span>
                  <p className="text-cream mt-1">{product.usage}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {related.length > 0 && (
          <div>
            <h2 className="text-3xl font-playfair font-bold text-white mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
