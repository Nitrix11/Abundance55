import { useState } from "react";
import { ArrowRight, Clock, CalendarDays } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { Seo } from "@/components/Seo";
import { Reveal, RevealStagger, RevealItem } from "@/components/Reveal";
import { hireEquipment } from "@/lib/catalogue";
import { whatsappUrl } from "@/lib/whatsapp";

export default function HirePage() {
  const [term, setTerm] = useState<"short" | "long">("short");

  return (
    <SiteLayout>
      <Seo
        title="Equipment & Generator Hire — Abundance Solutions"
        description="Daily hire rates for compactors, rollers, concrete cutters, mixers, generators and construction equipment across Zimbabwe."
        ogTitle="Power and Progress — Equipment Hire Zimbabwe"
        ogDescription="Short and long-term hire of professional construction equipment."
        ogImage="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80"
      />
      <section className="relative overflow-hidden px-4 pt-12 sm:px-6 lg:px-8">
        <div className="absolute left-1/4 top-0 -z-10 h-[400px] w-[400px] rounded-full bg-brand-red/20 blur-[120px]" />
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="text-xs tracking-widest text-brand-gold">EQUIPMENT & GENERATOR HIRE</p>
            <h1 className="mt-3 font-display text-5xl leading-[0.95] md:text-7xl">Power<br />and<br /><span className="text-gradient-gold">Progress.</span></h1>
            <p className="mt-6 max-w-lg text-muted-foreground">Professional-grade equipment ready to deploy on your site. Daily, weekly and long-term hire options available across Zimbabwe.</p>
            <a href={whatsappUrl("Hi, I'd like to hire equipment. Please send availability and rates.")} target="_blank" rel="noreferrer" className="btn-shine mt-8 inline-flex items-center gap-2 rounded-full bg-brand-red px-7 py-4 font-semibold text-white">
              Book Equipment <ArrowRight className="h-4 w-4" />
            </a>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="glass grain relative overflow-hidden rounded-3xl">
              <img src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1000&q=80" alt="Construction equipment" className="aspect-[4/5] w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Term toggle */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs tracking-widest text-brand-gold">DAILY HIRE RATES</p>
              <h2 className="mt-3 font-display text-4xl md:text-5xl">Transparent pricing.</h2>
            </div>
            <div className="glass inline-flex rounded-full p-1">
              <button onClick={() => setTerm("short")} className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition ${term === "short" ? "bg-brand-red text-white" : "text-muted-foreground"}`}>
                <Clock className="h-4 w-4" /> Short-term
              </button>
              <button onClick={() => setTerm("long")} className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition ${term === "long" ? "bg-brand-red text-white" : "text-muted-foreground"}`}>
                <CalendarDays className="h-4 w-4" /> Long-term
              </button>
            </div>
          </Reveal>

          <Reveal>
            <div className="glass grain rounded-2xl p-5 text-sm text-muted-foreground">
              {term === "short"
                ? "Short-term hire — perfect for 1–14 day jobs. Rates shown per day, delivery available across Harare & surrounding areas."
                : "Long-term hire — discounted rates from 15 days onwards. Contact us for custom quotations on monthly and project-length contracts."}
            </div>
          </Reveal>

          <RevealStagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
            {hireEquipment.map((e) => (
              <RevealItem key={e.name}>
                <div className="glass glass-hover grain flex flex-col justify-between rounded-2xl p-6">
                  <h3 className="font-display text-xl">{e.name}</h3>
                  <div className="mt-6 flex items-end justify-between">
                    <div>
                      <span className="font-display text-3xl text-gradient-gold">{e.rate}</span>
                      <span className="text-sm text-muted-foreground">{e.unit}</span>
                    </div>
                    <a href={whatsappUrl(`Hi, I'd like to hire the ${e.name} (${e.rate}${e.unit}).`)} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium transition hover:border-brand-gold/50 hover:text-brand-gold">
                      Book
                    </a>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="glass grain relative overflow-hidden rounded-3xl p-10 md:p-14">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-gold/20 blur-3xl" />
            <div className="relative flex flex-wrap items-end justify-between gap-8">
              <div className="max-w-xl">
                <h3 className="font-display text-3xl md:text-4xl">Need equipment on-site tomorrow?</h3>
                <p className="mt-3 text-muted-foreground">Send us your requirements on WhatsApp — we'll confirm availability and delivery within the hour.</p>
              </div>
              <a href={whatsappUrl("Hi, I'd like an equipment hire quote — details:")} target="_blank" rel="noreferrer" className="btn-shine inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-amber to-brand-red px-8 py-4 font-semibold text-black">
                Request Hire Quote <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
