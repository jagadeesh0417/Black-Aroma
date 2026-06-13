"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { Product } from "@/types";
import { formatPrice, calculateDiscount, cn } from "@/lib/utils";
import { useCartStore, useWishlistStore } from "@/lib/store";

interface ProductCardFloatProps {
  product: Product;
  index?: number;
  inView?: boolean;
}

export function ProductCardFloat({ product, index = 0, inView }: ProductCardFloatProps) {
  const ref = useRef(null);
  const localInView = useInView(ref, { once: true, margin: "-50px" });
  const visible = inView ?? localInView;
  const addItem = useCartStore((s) => s.addItem);
  const { toggleItem, isWishlisted } = useWishlistStore();
  const discount = product.comparePrice ? calculateDiscount(product.price, product.comparePrice) : 0;
  const floatDelay = index * 0.4;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80, scale: 0.9 }}
      animate={visible ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 2.5 + floatDelay, ease: "easeInOut", delay: floatDelay }}
        className="group relative"
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-charcoal/50 mb-4">
          <div className="absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
          <Link href={`/products/${product.slug}`}>
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </Link>

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20" />

          <div className="absolute top-4 left-4 flex flex-col gap-2 z-30">
            {discount > 0 && (
              <span className="px-3 py-1 bg-primary text-white text-xs font-semibold rounded-full">
                -{discount}%
              </span>
            )}
            {product.isFeatured && (
              <span className="px-3 py-1 bg-gold text-black text-xs font-semibold rounded-full">
                Featured
              </span>
            )}
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => toggleItem(product.id)}
            className={cn(
              "absolute top-4 right-4 z-30 p-2.5 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100",
              isWishlisted(product.id)
                ? "bg-primary text-white"
                : "bg-black/50 text-white hover:bg-black/70"
            )}
          >
            <Heart size={16} className={cn(isWishlisted(product.id) && "fill-current")} />
          </motion.button>

          <div className="absolute bottom-4 left-4 right-4 z-30 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => addItem(product)}
              className="w-full py-3 bg-gold text-black font-semibold rounded-lg flex items-center justify-center gap-2 hover:bg-gold-light transition-all"
            >
              <ShoppingBag size={16} />
              Add to Cart
            </motion.button>
          </div>
        </div>

        <Link href={`/products/${product.slug}`}>
          <div className="flex items-center gap-1 mb-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={cn(
                  "fill-current",
                  i < Math.floor(product.rating) ? "text-gold" : "text-gray-600"
                )}
              />
            ))}
            <span className="text-xs text-cream/50 ml-1">({product.reviewCount})</span>
          </div>
          <h3 className="text-lg font-playfair text-white group-hover:text-gold transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-cream/60">{product.weight}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-lg font-semibold text-gold">{formatPrice(product.price)}</span>
            {product.comparePrice && (
              <span className="text-sm text-cream/40 line-through">{formatPrice(product.comparePrice)}</span>
            )}
          </div>
        </Link>
      </motion.div>
    </motion.div>
  );
}
