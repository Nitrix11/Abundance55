import { Sun, Battery, Zap, Cable, Shield, Wrench, ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { Seo } from "@/components/Seo";
import { Reveal, RevealStagger, RevealItem } from "@/components/Reveal";
import { solarPackages } from "@/lib/catalogue";
import { whatsappUrl } from "@/lib/whatsapp";

const accessories = ["DC & AC Cables", "Cable Trunking", "Surge Protection Kits", "Anti-Theft Bolts", "Roof Tile Brackets", "Aluminium Rails"];
const fixServices = [
  { icon: Sun, name: "Solar System Installation" },
  { icon: Cable, name: "Accessories Supply" },
  { icon: Battery, name: "Battery Fix & Supply" },
  { icon: Zap, name: "Panel Fix & Supply" },
  { icon: Wrench, name: "Inverter Fix & Supply" },
];

export default function SolarPage() {
  return (
    <SiteLayout>
      <Seo
        title="Solar Solutions — Abundance Solutions Zimbabwe"
        description="Complete solar packages from 3Kva to 10Kva. Installation, batteries, panels, inverters and accessories across Zimbabwe."
        ogTitle="Powering Businesses Sustainably — Solar Solutions"
        ogDescription="3Kva Lite, Premium, 6.2Kva and 10Kva packages with lithium batteries and hybrid inverters."
        ogImage="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80"
      />
      {/* Hero */}
      <section className="relative overflow-hidden px-4 pt-12 sm:px-6 lg:px-8">
        <div className="absolute right-0 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-brand-gold/20 blur-[120px]" />
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="text-xs tracking-widest text-brand-gold">SOLAR SOLUTIONS</p>
            <h1 className="mt-3 font-display text-5xl leading-[0.95] md:text-7xl">Powering<br /><span className="text-gradient-gold">Businesses</span><br />Sustainably.</h1>
            <p className="mt-6 max-w-lg text-muted-foreground">Complete off-grid and hybrid solar systems designed, supplied and installed by trusted Zimbabwean engineers.</p>
            <div className="mt-8 flex gap-3">
              <a href={whatsappUrl("Hi, I'd like a solar quote for my home/business.")} target="_blank" rel="noreferrer" className="btn-shine inline-flex items-center gap-2 rounded-full bg-brand-red px-7 py-4 font-semibold text-white shadow-[0_10px_40px_-10px_rgba(227,6,19,0.6)]">
                Request Solar Quote <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="glass grain relative overflow-hidden rounded-3xl">
              <img src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=80" alt="Solar panels" className="aspect-[4/5] w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Packages */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-12">
            <p className="text-xs tracking-widest text-brand-gold">PACKAGES</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">Choose your power.</h2>
          </Reveal>
          <RevealStagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {solarPackages.map((p, i) => (
              <RevealItem key={p.name}>
                <div className={`glass glass-hover grain relative flex h-full flex-col rounded-3xl p-8 ${i === 2 ? "border-brand-gold/40" : ""}`}>
                  {i === 2 && <span className="absolute -top-3 right-6 rounded-full bg-brand-gold px-3 py-1 text-[10px] font-bold tracking-widest text-black">POPULAR</span>}
                  <Sun className="h-8 w-8 text-brand-gold" />
                  <h3 className="mt-4 font-display text-2xl">{p.name}</h3>
                  <p className="mt-1 font-display text-3xl text-gradient-gold">{p.price}</p>
                  <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                    <li className="flex justify-between border-b border-white/5 pb-2"><span>Panels</span><span className="text-foreground">{p.panels}</span></li>
                    <li className="flex justify-between border-b border-white/5 pb-2"><span>Battery</span><span className="text-foreground">{p.battery}</span></li>
                    <li className="flex justify-between border-b border-white/5 pb-2"><span>Inverter</span><span className="text-foreground">{p.inverter}</span></li>
                    <li className="pt-2"><span className="text-xs uppercase tracking-widest text-brand-gold">Powers</span><p className="mt-1 text-foreground">{p.powers}</p></li>
                  </ul>
                  <a href={whatsappUrl(`Hi, I'm interested in the ${p.name} solar package.`)} target="_blank" rel="noreferrer" className="btn-shine mt-8 inline-flex justify-center rounded-full bg-brand-red px-5 py-3 text-sm font-semibold text-white">
                    Enquire on WhatsApp
                  </a>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <div className="gold-divider mx-auto max-w-6xl" />

      {/* Accessories */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-10">
            <p className="text-xs tracking-widest text-brand-gold">ACCESSORIES</p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl">Everything down to the last bolt.</h2>
          </Reveal>
          <RevealStagger className="flex flex-wrap gap-3">
            {accessories.map((a) => (
              <RevealItem key={a}>
                <div className="glass glass-hover inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm">
                  <Shield className="h-4 w-4 text-brand-gold" /> {a}
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* Fix & Supply */}
      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-10">
            <p className="text-xs tracking-widest text-brand-gold">FIX & SUPPLY</p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl">Installed, repaired, maintained.</h2>
          </Reveal>
          <RevealStagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {fixServices.map((s) => (
              <RevealItem key={s.name}>
                <div className="glass glass-hover flex h-full flex-col items-start gap-4 rounded-2xl p-6">
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-brand-red/15 text-brand-red"><s.icon className="h-5 w-5" /></div>
                  <span className="font-medium">{s.name}</span>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>
    </SiteLayout>
  );
}
