import { useState } from "react";
import { Rocket, Eye, Heart, MapPin, Mail, Phone, Clock, Send, Building2 } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { Seo } from "@/components/Seo";
import { Reveal, RevealStagger, RevealItem } from "@/components/Reveal";
import { CONTACT_EMAIL, CONTACT_PHONE, WHATSAPP_NUMBER, whatsappUrl } from "@/lib/whatsapp";

export default function AboutPage() {
  const [sent, setSent] = useState(false);

  return (
    <SiteLayout>
      <Seo
        title="About & Contact — Abundance Solutions Zimbabwe"
        description="Incorporated March 2010 in Zimbabwe. Learn about our mission, leadership and get in touch — Harare based, nationwide delivery."
        ogTitle="About Abundance Solutions"
        ogDescription="Trusted Zimbabwean supplier of tools, technology and solar solutions since 2010."
      />
      {/* Hero */}
      <section className="px-4 pt-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <p className="text-xs tracking-widest text-brand-gold">ABOUT US</p>
            <h1 className="mt-3 font-display text-5xl leading-[0.95] md:text-7xl">Trusted since <span className="text-gradient-gold">2010.</span></h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Abundance Solutions is a Zimbabwean supplier of technology, professional tools, industrial equipment,
              safety solutions and solar energy products. We serve individuals, SMEs, corporate organisations, contractors,
              mines, NGOs, educational institutions, hardware retailers, and government departments by supplying genuine
              products backed by professional service and dependable nationwide delivery.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission Vision Values */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <RevealStagger className="grid gap-6 md:grid-cols-3">
            {[
              { icon: Rocket, title: "Mission", body: "To provide original products, exceptional customer service, and dependable nationwide delivery while building long-term partnerships with every customer we serve." },
              { icon: Eye, title: "Vision", body: "To become Zimbabwe's most trusted supplier of technology, professional tools, industrial equipment and solar solutions." },
              { icon: Heart, title: "Values", body: "Integrity, professionalism, innovation, customer first, reliability, growth and excellence guide every deal." },
            ].map((c) => (
              <RevealItem key={c.title}>
                <div className="glass glass-hover grain h-full rounded-3xl p-8">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-red to-brand-red-glow text-white shadow-[0_10px_30px_-10px_rgba(227,6,19,0.6)]">
                    <c.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 font-display text-3xl">{c.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{c.body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <div className="gold-divider mx-auto max-w-6xl" />

      {/* Leadership */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-12">
            <p className="text-xs tracking-widest text-brand-gold">LEADERSHIP</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">The people behind the brand.</h2>
          </Reveal>
          <RevealStagger className="grid gap-6 md:grid-cols-2">
            {[
              { name: "Lynch Chisango", role: "Managing Director", bio: "Accountant by profession (B Compt, UNISA). Formerly at Ernst & Young, Lynch leads strategy, finance and corporate partnerships at Abundance Solutions.", initials: "LC" },
              { name: "Natasha Mutiba", role: "Marketing & Sales Director", bio: "15+ years of customer service and sales leadership. Natasha drives client relationships, corporate accounts and market expansion.", initials: "NM" },
            ].map((p) => (
              <RevealItem key={p.name}>
                <div className="glass glass-hover grain flex gap-6 rounded-3xl p-8">
                  <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-amber to-brand-red font-display text-2xl text-black">
                    {p.initials}
                  </div>
                  <div>
                    <h3 className="font-display text-2xl">{p.name}</h3>
                    <p className="text-sm text-brand-gold">{p.role}</p>
                    <p className="mt-3 text-sm text-muted-foreground">{p.bio}</p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* Contact */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-12 text-center">
            <p className="text-xs tracking-widest text-brand-gold">GET IN TOUCH</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">Let's build together.</h2>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-5">
            <Reveal className="space-y-4 lg:col-span-2">
              <div className="glass grain rounded-2xl p-6">
                <div className="flex items-start gap-3">
                  <Phone className="mt-1 h-5 w-5 text-brand-gold" />
                  <div>
                    <p className="text-xs tracking-widest text-muted-foreground">PHONE / WHATSAPP</p>
                    <p className="font-medium">{CONTACT_PHONE}</p>
                  </div>
                </div>
              </div>
              <div className="glass grain rounded-2xl p-6">
                <div className="flex items-start gap-3">
                  <Mail className="mt-1 h-5 w-5 text-brand-gold" />
                  <div>
                    <p className="text-xs tracking-widest text-muted-foreground">EMAIL</p>
                    <p className="font-medium break-all">{CONTACT_EMAIL}</p>
                  </div>
                </div>
              </div>
              <div className="glass grain rounded-2xl p-6">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 text-brand-gold" />
                  <div>
                    <p className="text-xs tracking-widest text-muted-foreground">LOCATION</p>
                    <p className="font-medium">Harare, Zimbabwe</p>
                  </div>
                </div>
              </div>
              <div className="glass grain rounded-2xl p-6">
                <div className="flex items-start gap-3">
                  <Clock className="mt-1 h-5 w-5 text-brand-gold" />
                  <div>
                    <p className="text-xs tracking-widest text-muted-foreground">BUSINESS HOURS</p>
                    <p className="font-medium">Mon – Fri · 07:00 – 18:00</p>
                    <p className="text-sm text-muted-foreground">Sat · 08:00 – 17:00</p>
                  </div>
                </div>
              </div>
              <div className="glass grain rounded-2xl p-6">
                <div className="flex items-start gap-3">
                  <Building2 className="mt-1 h-5 w-5 text-brand-gold" />
                  <div>
                    <p className="text-xs tracking-widest text-muted-foreground">CORPORATE BANKING</p>
                    <p className="font-medium">Contact us for banking details</p>
                    <p className="text-sm text-muted-foreground">Available on request for verified corporate clients.</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15} className="lg:col-span-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const fd = new FormData(e.currentTarget);
                  const msg = `Hello Abundance Solutions%0A%0AName: ${fd.get("name")}%0AEmail: ${fd.get("email")}%0A%0A${fd.get("message")}`;
                  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
                  setSent(true);
                }}
                className="glass grain space-y-5 rounded-3xl p-8"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="text-xs tracking-widest text-muted-foreground">NAME</label>
                    <input name="name" required className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-brand-gold/50" />
                  </div>
                  <div>
                    <label className="text-xs tracking-widest text-muted-foreground">EMAIL</label>
                    <input name="email" type="email" required className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-brand-gold/50" />
                  </div>
                </div>
                <div>
                  <label className="text-xs tracking-widest text-muted-foreground">MESSAGE</label>
                  <textarea name="message" required rows={6} className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-brand-gold/50" placeholder="Tell us what you're looking for..." />
                </div>
                <button type="submit" className="btn-shine inline-flex items-center gap-2 rounded-full bg-brand-red px-7 py-3.5 font-semibold text-white transition hover:scale-[1.02]">
                  <Send className="h-4 w-4" /> Send via WhatsApp
                </button>
                {sent && <p className="text-sm text-brand-gold">Opening WhatsApp with your message…</p>}
              </form>

              <div className="glass grain mt-6 overflow-hidden rounded-3xl">
                <iframe
                  title="Harare map"
                  className="h-72 w-full grayscale"
                  loading="lazy"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=30.9%2C-17.9%2C31.2%2C-17.75&layer=mapnik"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
