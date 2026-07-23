import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Cpu, Wrench, Factory, Sun, HardHat, Truck, Shield, Award, Building2, HeartHandshake, Sparkles, Zap, Users } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { Seo } from "@/components/Seo";
import { Reveal, RevealStagger, RevealItem } from "@/components/Reveal";
import { whatsappUrl } from "@/lib/whatsapp";

const categories = [
  { icon: Cpu, name: "Technology", desc: "iPhones, Samsung, MacBooks, iPads, Watches" },
  { icon: Wrench, name: "Professional Tools", desc: "INGCO welders, grinders, drills, saws" },
  { icon: Factory, name: "Industrial Equipment", desc: "Mixers, compressors, generators, pumps" },
  { icon: Sun, name: "Solar Solutions", desc: "3Kva to 10Kva systems, batteries, panels" },
  { icon: HardHat, name: "Safety & PPE", desc: "Boots, helmets, reflective wear, gloves" },
];

const values = [
  { icon: Shield, label: "Integrity" },
  { icon: Award, label: "Professionalism" },
  { icon: Sparkles, label: "Innovation" },
  { icon: HeartHandshake, label: "Customer First" },
  { icon: CheckCircle2, label: "Reliability" },
  { icon: Zap, label: "Growth" },
  { icon: Building2, label: "Excellence" },
];

const industries = [
  "Construction", "Mining", "Manufacturing", "Education", "Healthcare",
  "Agriculture", "Retail & Hardware", "Corporate Offices", "Government", "NGOs",
];

const whyUs = [
  "100% Original Products", "Competitive Pricing", "Nationwide Delivery",
  "Warranty Support", "Corporate Supply Agreements", "Expert After-Sales Support",
];

const corpServices = [
  "Bulk Procurement", "Corporate Supply Agreements", "Project-Based Supply",
  "Special Import Orders", "Product Sourcing", "Nationwide Distribution",
];

export default function Home() {
  return (
    <SiteLayout>
      <Seo
        title="Abundance Solutions — Professional Tools, Solar & Equipment Zimbabwe"
        description="Powering Businesses. Equipping Professionals. Delivering Excellence. Zimbabwe's trusted supplier of power tools, solar solutions, PPE, mobile phones and equipment hire."
        ogTitle="Abundance Solutions — Zimbabwe's Trusted Supply Partner"
        ogDescription="Professional tools, industrial equipment, solar solutions, PPE and equipment hire across Zimbabwe."
      />
      {/* HERO */}
      <section className="relative overflow-hidden px-4 pb-32 pt-16 sm:px-6 lg:px-8">
        <div className="absolute left-1/2 top-1/3 -z-10 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-brand-red/20 blur-[120px]" />
        <div className="absolute right-0 top-0 -z-10 h-[400px] w-[400px] rounded-full bg-brand-gold/10 blur-[120px]" />

        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass mx-auto mb-8 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs tracking-widest text-brand-gold"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-gold animate-pulse" />
            YOUR TRUSTED SUPPLY PARTNER ACROSS ZIMBABWE
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mx-auto max-w-5xl text-center font-display text-5xl leading-[0.95] sm:text-6xl md:text-7xl lg:text-8xl"
          >
            Professional Tools.
            <br />
            <span className="text-gradient-gold">Professional Service.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mx-auto mt-6 max-w-2xl text-center text-lg text-muted-foreground"
          >
            Powering Businesses. Equipping Professionals. Delivering Excellence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Link to="/products" className="btn-shine group inline-flex items-center gap-2 rounded-full bg-brand-red px-8 py-4 font-semibold text-white shadow-[0_10px_40px_-10px_rgba(227,6,19,0.6)] transition hover:scale-105">
              Browse Catalogue <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <a href={whatsappUrl("Hi, I'd like a quote from Abundance Solutions.")} target="_blank" rel="noreferrer" className="glass glass-hover inline-flex items-center gap-2 rounded-full px-8 py-4 font-semibold">
              Request a Quote
            </a>
          </motion.div>

          {/* Hero product marquee */}
          <div className="relative mt-20 overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
            <div className="flex gap-6" style={{ animation: "marquee 40s linear infinite", width: "max-content" }}>
              {[...Array(2)].flatMap((_, r) => [
                "photo-1504328345606-18bbc8c9d7d1",
                "photo-1509391366360-2e959784a276",
                "photo-1592286927505-1def25115558",
                "photo-1584277261846-c6a1672ed979",
                "photo-1503387762-592deb58ef4e",
                "photo-1520639888713-7851133b1ed0",
                "photo-1610945265064-0e34e5519bbf",
              ].map((id, i) => (
                <div key={`${r}-${i}`} className="glass grain relative h-64 w-80 shrink-0 overflow-hidden rounded-2xl">
                  <img src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=80`} alt="" className="h-full w-full object-cover opacity-90" />
                </div>
              )))}
            </div>
          </div>
        </div>
      </section>

      <div className="gold-divider mx-auto max-w-6xl" />

      {/* WHO WE ARE */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-16 max-w-3xl">
            <p className="text-xs tracking-widest text-brand-gold">WHO WE ARE</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">Zimbabwe's supply partner since 2010.</h2>
          </Reveal>
          <RevealStagger className="grid gap-6 md:grid-cols-3">
            {[
              { icon: Building2, title: "Who We Are", body: "Abundance Solutions is a Zimbabwean supplier of technology, professional tools, industrial equipment, safety solutions and solar energy products. We serve individuals, SMEs, corporate organisations, contractors, mines, NGOs, educational institutions, hardware retailers, and government departments by supplying genuine products backed by professional service and dependable nationwide delivery." },
              { icon: Award, title: "Our Vision", body: "To become Zimbabwe's most trusted supplier of technology, professional tools, industrial equipment and solar solutions." },
              { icon: HeartHandshake, title: "Our Mission", body: "To provide original products, exceptional customer service, and dependable nationwide delivery while building long-term partnerships with every customer we serve." },
            ].map((c) => (
              <RevealItem key={c.title}>
                <div className="glass glass-hover grain h-full rounded-3xl p-8">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-red/15 text-brand-red">
                    <c.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl">{c.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal><p className="mb-6 text-center text-xs tracking-widest text-brand-gold">CORE VALUES</p></Reveal>
          <RevealStagger className="flex flex-wrap justify-center gap-3" stagger={0.05}>
            {values.map((v) => (
              <RevealItem key={v.label}>
                <div className="glass glass-hover inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm">
                  <v.icon className="h-4 w-4 text-brand-gold" />
                  {v.label}
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs tracking-widest text-brand-gold">OUR SOLUTIONS</p>
              <h2 className="mt-3 font-display text-4xl md:text-5xl">Five categories. One partner.</h2>
            </div>
            <Link to="/products" className="story-link text-sm text-muted-foreground hover:text-foreground">View full catalogue →</Link>
          </Reveal>
          <RevealStagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <RevealItem key={c.name}>
                <Link to="/products" className="glass glass-hover grain group block h-full overflow-hidden rounded-3xl p-8">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-red to-brand-red-glow text-white shadow-[0_10px_30px_-10px_rgba(227,6,19,0.6)]">
                    <c.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl">{c.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
                  <div className="mt-6 inline-flex items-center gap-1 text-sm text-brand-gold opacity-0 transition group-hover:opacity-100">
                    Explore <ArrowRight className="h-4 w-4" />
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <div className="gold-divider mx-auto max-w-6xl" />

      {/* INDUSTRIES */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-10">
            <p className="text-xs tracking-widest text-brand-gold">INDUSTRIES WE SERVE</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">From construction sites to boardrooms.</h2>
          </Reveal>
          <div className="relative overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
            <div className="flex gap-4" style={{ animation: "marquee 30s linear infinite", width: "max-content" }}>
              {[...industries, ...industries].map((ind, i) => (
                <div key={i} className="glass grain flex h-24 w-56 shrink-0 items-center justify-center rounded-2xl px-6">
                  <span className="font-display text-lg">{ind}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="text-xs tracking-widest text-brand-gold">WHY ABUNDANCE SOLUTIONS</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">Built on trust. Delivered with precision.</h2>
            <p className="mt-4 text-muted-foreground">
              We partner with corporates, contractors, mines, universities and government institutions across Zimbabwe.
              Our promise: original products, honest pricing and dependable delivery.
            </p>
          </Reveal>
          <RevealStagger className="grid gap-4 sm:grid-cols-2">
            {whyUs.map((w) => (
              <RevealItem key={w}>
                <div className="glass glass-hover flex items-start gap-3 rounded-2xl p-5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold" />
                  <span className="text-sm font-medium">{w}</span>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* CORPORATE SERVICES */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-10 text-center">
            <p className="text-xs tracking-widest text-brand-gold">CORPORATE SERVICES</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">Procurement at scale.</h2>
          </Reveal>
          <RevealStagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {corpServices.map((s) => (
              <RevealItem key={s}>
                <div className="glass glass-hover flex items-center gap-4 rounded-2xl p-6">
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-brand-gold/15 text-brand-gold">
                    <Users className="h-5 w-5" />
                  </div>
                  <span className="font-medium">{s}</span>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="px-4 pb-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="glass grain relative overflow-hidden rounded-3xl p-10 md:p-16">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-red/30 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-brand-gold/20 blur-3xl" />
            <div className="relative flex flex-wrap items-end justify-between gap-8">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 text-xs tracking-widest text-brand-gold"><Truck className="h-4 w-4" /> NATIONWIDE DELIVERY</div>
                <h3 className="mt-3 font-display text-4xl md:text-5xl">Ready to place an order?</h3>
                <p className="mt-3 text-muted-foreground">Cash · EcoCash · InnBucks · O'mari · Mukuru · Bank Transfer accepted. Talk to us on WhatsApp for instant quotes.</p>
              </div>
              <a href={whatsappUrl("Hi, I'd like to place an order with Abundance Solutions.")} target="_blank" rel="noreferrer" className="btn-shine inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-amber to-brand-red px-8 py-4 font-semibold text-black transition hover:scale-105">
                Chat on WhatsApp <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
