"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Search, Edit2, Trash2, ChevronDown, X, Check, AlertTriangle } from "lucide-react";
import { products as initialProducts, categories, stockTransactions } from "@/lib/dummy-data";
import { formatPrice, cn, generateId } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Product, StockTransaction } from "@/types";
import toast from "react-hot-toast";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [txns, setTxns] = useState<StockTransaction[]>(stockTransactions);
  const [search, setSearch] = useState("");
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const stockThreshold = 10;

  const filtered = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  const defaultProduct: Partial<Product> = {
    name: "", slug: "", description: "", price: 0, images: [""], category: "Blends",
    tags: [], weight: "250g", inStock: true, stockCount: 10, isFeatured: false,
    rating: 0, reviewCount: 0, ingredients: [], usage: "", shelfLife: "12 months",
  };

  const [form, setForm] = useState<Partial<Product>>({ ...defaultProduct });

  const resetForm = () => {
    setForm({ ...defaultProduct });
    setEditingProduct(null);
    setIsAdding(false);
    setShowForm(false);
  };

  const openEdit = (product: Product) => {
    setForm({ ...product });
    setEditingProduct(product);
    setIsAdding(false);
    setShowForm(true);
  };

  const openAdd = () => {
    setForm({ ...defaultProduct, id: generateId(), slug: "", createdAt: new Date().toISOString().split("T")[0], updatedAt: new Date().toISOString().split("T")[0] });
    setEditingProduct(null);
    setIsAdding(true);
    setShowForm(true);
  };

  const handleSave = () => {
    if (!form.name || !form.price) {
      toast.error("Name and price are required");
      return;
    }
    const slug = form.slug || form.name.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]/g, "");
    const product: Product = {
      id: form.id || generateId(),
      name: form.name!,
      slug,
      description: form.description || "",
      price: form.price!,
      comparePrice: form.comparePrice,
      images: form.images?.filter(Boolean) || [],
      category: form.category || "Blends",
      tags: form.tags || [],
      weight: form.weight || "250g",
      inStock: form.inStock ?? true,
      stockCount: form.stockCount || 0,
      isFeatured: form.isFeatured || false,
      rating: form.rating || 0,
      reviewCount: form.reviewCount || 0,
      ingredients: form.ingredients || [],
      usage: form.usage || "",
      shelfLife: form.shelfLife || "12 months",
      createdAt: form.createdAt || new Date().toISOString().split("T")[0],
      updatedAt: new Date().toISOString().split("T")[0],
    };

    if (editingProduct) {
      const oldProduct = products.find((p) => p.id === editingProduct.id);
      setProducts(products.map((p) => (p.id === editingProduct.id ? product : p)));
      if (oldProduct && oldProduct.stockCount !== product.stockCount) {
        const change = product.stockCount - oldProduct.stockCount;
        const txn: StockTransaction = {
          id: `st-${Date.now()}`,
          productId: product.id,
          productName: product.name,
          productImage: product.images[0] || "",
          change,
          previousStock: oldProduct.stockCount,
          newStock: product.stockCount,
          type: "manual",
          reason: "Stock updated via product edit",
          createdBy: "Admin",
          createdAt: new Date().toISOString(),
        };
        setTxns([txn, ...txns]);
      }
      toast.success("Product updated");
    } else {
      setProducts([product, ...products]);
      const txn: StockTransaction = {
        id: `st-${Date.now()}`,
        productId: product.id,
        productName: product.name,
        productImage: product.images[0] || "",
        change: product.stockCount,
        previousStock: 0,
        newStock: product.stockCount,
        type: "restock",
        reason: "New product added",
        createdBy: "Admin",
        createdAt: new Date().toISOString(),
      };
      setTxns([txn, ...txns]);
      toast.success("Product added");
    }
    resetForm();
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter((p) => p.id !== id));
      toast.success("Product deleted");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-playfair font-bold text-white">Products</h1>
          <p className="text-cream/50 mt-1">{products.length} products total</p>
        </div>
        <Button onClick={openAdd} variant="gold">
          <Plus size={18} className="mr-2" /> Add Product
        </Button>
      </div>

      <div className="relative max-w-md">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-cream/40" />
        <input
          type="text" value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..." className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-cream placeholder-cream/30 focus:outline-none focus:border-gold/50 transition-all"
        />
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
            <div className="p-6 rounded-2xl glass border border-gold/20">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-playfair text-white">{isAdding ? "Add Product" : "Edit Product"}</h2>
                <button onClick={resetForm} className="p-2 text-cream/40 hover:text-cream"><X size={18} /></button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Input label="Product Name" value={form.name || ""} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <Input label="Slug" value={form.slug || ""} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
                <Input label="Price (₹)" type="number" value={form.price || ""} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
                <Input label="Compare Price (₹)" type="number" value={form.comparePrice || ""} onChange={(e) => setForm({ ...form, comparePrice: Number(e.target.value) || undefined })} />
                <Input label="Weight" value={form.weight || ""} onChange={(e) => setForm({ ...form, weight: e.target.value })} />
                <Input label="Stock Count" type="number" value={form.stockCount || ""} onChange={(e) => setForm({ ...form, stockCount: Number(e.target.value) })} />
                <Input label="Shelf Life" value={form.shelfLife || ""} onChange={(e) => setForm({ ...form, shelfLife: e.target.value })} />
                <div>
                  <label className="block text-sm font-medium text-cream/80 mb-2">Category</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-cream focus:outline-none focus:border-gold/50">
                    {categories.filter((c) => c.slug !== "all").map((c) => (
                      <option key={c.slug} value={c.name} className="bg-black">{c.name}</option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center gap-4 pt-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={form.inStock ?? true} onChange={(e) => setForm({ ...form, inStock: e.target.checked })} className="w-4 h-4 rounded border-white/20 bg-white/5 text-gold focus:ring-gold/50" />
                    <span className="text-cream/80 text-sm">In Stock</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={form.isFeatured || false} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} className="w-4 h-4 rounded border-white/20 bg-white/5 text-gold focus:ring-gold/50" />
                    <span className="text-cream/80 text-sm">Featured</span>
                  </label>
                </div>
              </div>
              <div className="mt-4">
                <label className="block text-sm font-medium text-cream/80 mb-2">Description</label>
                <textarea value={form.description || ""} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-cream placeholder-gray-500 focus:outline-none focus:border-gold/50 transition-all resize-none" />
              </div>
              <div className="flex gap-4 mt-6">
                <Button onClick={handleSave} variant="gold">{isAdding ? "Add Product" : "Save Changes"}</Button>
                <Button onClick={resetForm} variant="ghost">Cancel</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="rounded-2xl glass overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left p-4 text-cream/50 text-sm font-medium">Product</th>
                <th className="text-left p-4 text-cream/50 text-sm font-medium">Category</th>
                <th className="text-left p-4 text-cream/50 text-sm font-medium">Price</th>
                <th className="text-left p-4 text-cream/50 text-sm font-medium">Stock</th>
                <th className="text-left p-4 text-cream/50 text-sm font-medium">Status</th>
                <th className="text-right p-4 text-cream/50 text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((product) => (
                <tr key={product.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-charcoal overflow-hidden flex-shrink-0">
                        {product.images[0] && <img src={product.images[0]} alt="" className="w-full h-full object-cover" />}
                      </div>
                      <div>
                        <p className="text-white text-sm font-medium">{product.name}</p>
                        <p className="text-cream/40 text-xs">{product.weight}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4"><span className="text-cream/60 text-sm">{product.category}</span></td>
                  <td className="p-4"><span className="text-gold font-semibold text-sm">{formatPrice(product.price)}</span></td>
                  <td className="p-4">
                    <span className="flex items-center gap-1.5">
                      <span className="text-cream/60 text-sm">{product.stockCount}</span>
                      {product.stockCount <= stockThreshold && (
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-medium bg-red-500/10 text-red-400">
                          <AlertTriangle size={10} /> Low
                        </span>
                      )}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${product.inStock ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"}`}>
                      {product.inStock ? <Check size={12} /> : <X size={12} />}
                      {product.inStock ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => openEdit(product)} className="p-2 text-cream/40 hover:text-gold transition-colors"><Edit2 size={16} /></button>
                      <button onClick={() => handleDelete(product.id)} className="p-2 text-cream/40 hover:text-primary transition-colors"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
