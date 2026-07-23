import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SiteLayout } from "@/components/SiteLayout";
import { Seo } from "@/components/Seo";
import { ProductModal } from "@/components/ProductModal";
import { Reveal } from "@/components/Reveal";
import { products, type Product } from "@/lib/catalogue";

const categories = ["All", "Technology", "Professional Tools", "Industrial Equipment", "Safety & PPE"] as const;

export default function ProductsPage() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const [selected, setSelected] = useState<Product | null>(null);

  const filtered = useMemo(
    () => (active === "All" ? products : products.filter((p) => p.category === active)),
    [active],
  );
  const featured = products.slice(0, 6);

  return (
    <SiteLayout>
      <Seo
        title="Products & Catalogue — Abundance Solutions"
        description="Browse power tools, industrial equipment, mobile phones, MacBooks, iPads, PPE and more. WhatsApp ordering with nationwide delivery in Zimbabwe."
        ogTitle="Products & Catalogue — Abundance Solutions"
        ogDescription="INGCO tools, iPhones, Samsung Galaxy, MacBooks, safety gear and industrial equipment."
      />
      <section className="px-4 pt-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="text-xs tracking-widest text-brand-gold">PRODUCTS & CATALOGUE</p>
            <h1 className="mt-3 font-display text-5xl md:text-6xl">Original products.<br /><span className="text-gradient-gold">Honest prices.</span></h1>
            <p className="mt-4 max-w-2xl text-muted-foreground">Every item ships nationwide across Zimbabwe. Click any product for details and one-tap WhatsApp ordering.</p>
          </Reveal>
        </div>
      </section>

      {/* Featured carousel */}
      <section className="mt-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="font-display text-2xl">Featured / Best Sellers</h2>
          </div>
          <div className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0">
            {featured.map((p) => (
              <button key={p.code} onClick={() => setSelected(p)} className="glass glass-hover group w-72 shrink-0 snap-start overflow-hidden rounded-3xl text-left">
                <div className="aspect-square overflow-hidden bg-black">
                  <img src={p.image} alt={p.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" loading="lazy" />
                </div>
                <div className="p-5">
                  <p className="text-[10px] tracking-widest text-brand-gold">{p.category.toUpperCase()}</p>
                  <h3 className="mt-1 font-display text-lg leading-tight">{p.name}</h3>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-display text-lg text-gradient-gold">{p.price}</span>
                    <span className="text-xs text-muted-foreground">{p.code}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Filter + grid */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
                  active === c
                    ? "bg-brand-red text-white shadow-[0_8px_30px_-8px_rgba(227,6,19,0.6)]"
                    : "glass glass-hover text-muted-foreground hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p) => (
              <motion.button
                key={p.code}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => setSelected(p)}
                className="glass glass-hover group overflow-hidden rounded-3xl text-left"
              >
                <div className="aspect-square overflow-hidden bg-black">
                  <img src={p.image} alt={p.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" loading="lazy" />
                </div>
                <div className="p-5">
                  <p className="text-[10px] tracking-widest text-brand-gold">{p.category.toUpperCase()}</p>
                  <h3 className="mt-1 font-display text-base leading-tight">{p.name}</h3>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-display text-lg text-gradient-gold">{p.price}</span>
                    <span className="text-[11px] text-muted-foreground">{p.code}</span>
                  </div>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </SiteLayout>
  );
}
