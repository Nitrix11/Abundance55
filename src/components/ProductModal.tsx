import { AnimatePresence, motion } from "framer-motion";
import { X, MessageCircle } from "lucide-react";
import { useEffect } from "react";
import type { Product } from "@/lib/catalogue";
import { whatsappUrl } from "@/lib/whatsapp";

export function ProductModal({ product, onClose }: { product: Product | null; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="fixed inset-0 z-[60] grid place-items-center bg-black/70 p-4 backdrop-blur-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="glass grain relative w-full max-w-3xl overflow-hidden rounded-3xl"
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", damping: 22, stiffness: 240 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-black/40 backdrop-blur transition hover:border-brand-gold/50"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid gap-0 md:grid-cols-2">
              <div className="aspect-square overflow-hidden bg-black md:aspect-auto">
                <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-col justify-between gap-6 p-6 md:p-8">
                <div>
                  <p className="text-xs tracking-widest text-brand-gold">{product.category.toUpperCase()}</p>
                  <h3 className="mt-2 font-display text-2xl leading-tight">{product.name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">Code: {product.code}</p>
                  <div className="mt-4 text-3xl font-display text-gradient-gold">{product.price}</div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
                </div>

                <a
                  href={whatsappUrl(`Hello Abundance Solutions, I'd like to order: ${product.name} (${product.code}) — ${product.price}.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition hover:scale-[1.02]"
                >
                  <MessageCircle className="h-4 w-4" /> Order via WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
