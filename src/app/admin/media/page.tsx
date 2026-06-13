"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, Image as ImageIcon, X, File, Copy, Check, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";

interface MediaItem {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
  createdAt: string;
}

const defaultImages: MediaItem[] = [
  { id: "img-1", name: "spices-1.jpg", url: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400", type: "image/jpeg", size: 245000, createdAt: "2024-01-01" },
  { id: "img-2", name: "spices-2.jpg", url: "https://images.unsplash.com/photo-1532336414038-cf19250c5757?w=400", type: "image/jpeg", size: 312000, createdAt: "2024-01-01" },
  { id: "img-3", name: "turmeric.jpg", url: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400", type: "image/jpeg", size: 189000, createdAt: "2024-01-01" },
  { id: "img-4", name: "saffron.jpg", url: "https://images.unsplash.com/photo-1596202862050-13137c4fd433?w=400", type: "image/jpeg", size: 278000, createdAt: "2024-01-01" },
];

export default function AdminMediaPage() {
  const [media, setMedia] = useState<MediaItem[]>(defaultImages);
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    for (const file of Array.from(files)) {
      const url = URL.createObjectURL(file);
      const newItem: MediaItem = {
        id: `media-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        name: file.name,
        url,
        type: file.type,
        size: file.size,
        createdAt: new Date().toISOString(),
      };
      setMedia((prev) => [newItem, ...prev]);
    }
    toast.success(`${files.length} file(s) uploaded`);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const copyUrl = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    toast.success("URL copied to clipboard");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const deleteItem = (id: string) => {
    setMedia(media.filter((m) => m.id !== id));
    if (selectedItem?.id === id) setSelectedItem(null);
    toast.success("File deleted");
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1048576).toFixed(1)} MB`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-playfair font-bold text-white">Media Library</h1>
          <p className="text-cream/50 mt-1">{media.length} files</p>
        </div>
        <div>
          <input ref={fileInputRef} type="file" multiple accept="image/*" onChange={handleUpload} className="hidden" />
          <Button variant="gold" onClick={() => fileInputRef.current?.click()}>
            <Upload size={18} className="mr-2" /> Upload Files
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {media.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.03 }}
            onClick={() => setSelectedItem(item)}
            className="group relative aspect-square rounded-xl overflow-hidden bg-charcoal cursor-pointer border border-white/5 hover:border-gold/50 transition-all"
          >
            {item.type.startsWith("image/") ? (
              <img src={item.url} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <File size={40} className="text-cream/30" />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
              <p className="text-white text-xs truncate">{item.name}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedItem && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedItem(null)} className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50" />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl z-50 p-6"
            >
              <div className="rounded-2xl glass overflow-hidden">
                <div className="relative aspect-video bg-charcoal">
                  <img src={selectedItem.url} alt={selectedItem.name} className="w-full h-full object-contain" />
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-playfair text-white">{selectedItem.name}</h3>
                      <p className="text-cream/50 text-sm">{formatSize(selectedItem.size)} · {selectedItem.type}</p>
                    </div>
                    <button onClick={() => setSelectedItem(null)} className="p-2 text-cream/40 hover:text-cream"><X size={20} /></button>
                  </div>
                  <div className="flex items-center gap-2 bg-white/5 rounded-lg p-3">
                    <code className="flex-1 text-xs text-cream/60 truncate">{selectedItem.url}</code>
                    <button onClick={() => copyUrl(selectedItem.url, selectedItem.id)} className="p-1.5 rounded text-cream/40 hover:text-gold transition-colors">
                      {copiedId === selectedItem.id ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
                    </button>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline" size="sm" onClick={() => copyUrl(selectedItem.url, selectedItem.id)}>Copy URL</Button>
                    <Button variant="ghost" size="sm" onClick={() => { deleteItem(selectedItem.id); setSelectedItem(null); }}>
                      <Trash2 size={16} className="mr-2 text-primary" /> Delete
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
