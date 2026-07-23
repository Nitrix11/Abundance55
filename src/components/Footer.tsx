import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-white/5 bg-black/60 pt-20 pb-10 backdrop-blur">
      <div className="gold-divider absolute inset-x-0 top-0" />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4 lg:col-span-2">
          <Logo />
          <p className="max-w-sm text-sm text-muted-foreground">
            Powering Businesses. Equipping Professionals. Delivering Excellence.
            Your trusted supply partner across Zimbabwe since 2010.
          </p>
          <div className="flex gap-3">
            <a
              href="https://www.facebook.com/abundance.solutions/"
              target="_blank"
              rel="noreferrer"
              aria-label="Abundance Solutions on Facebook"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-muted-foreground transition hover:border-brand-gold/50 hover:text-brand-gold"
            >
              <Facebook className="h-4 w-4" />
            </a>
            {[Instagram, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-muted-foreground transition hover:border-brand-gold/50 hover:text-brand-gold">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 font-display text-sm tracking-widest text-brand-gold">EXPLORE</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-foreground">Home</Link></li>
            <li><Link to="/products" className="hover:text-foreground">Products</Link></li>
            <li><Link to="/solar" className="hover:text-foreground">Solar Solutions</Link></li>
            <li><Link to="/hire" className="hover:text-foreground">Equipment Hire</Link></li>
            <li><Link to="/about" className="hover:text-foreground">About & Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-sm tracking-widest text-brand-gold">CONTACT</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0" />{CONTACT_PHONE}</li>
            <li className="flex items-start gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0" />{CONTACT_EMAIL}</li>
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0" />Harare, Zimbabwe</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="gold-divider" />
        <div className="mt-6 flex flex-col items-start justify-between gap-4 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Abundance Solutions (Private) Limited. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2">We accept:</span>
            {["Cash", "EcoCash", "InnBucks", "O'mari", "Mukuru", "Bank Transfer"].map((m) => (
              <span key={m} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] tracking-wide">
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
