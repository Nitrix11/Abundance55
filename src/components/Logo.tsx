export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <img
        src="/logo.jpg"
        alt="Abundance Solutions"
        className={`${compact ? "h-10 w-10" : "h-12 w-12"} shrink-0 rounded-md object-contain shadow-[0_0_20px_rgba(227,6,19,0.35)] ring-1 ring-white/10`}
      />
      {!compact && (
        <div className="hidden flex-col leading-none sm:flex">
          <span className="font-display text-sm tracking-[0.15em] text-foreground">ABUNDANCE</span>
          <span className="font-display text-sm tracking-[0.15em] text-brand-red">SOLUTIONS</span>
        </div>
      )}
    </div>
  );
}
