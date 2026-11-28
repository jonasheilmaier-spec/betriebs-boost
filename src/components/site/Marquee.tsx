const items = ["Tagesberichte", "Stunden", "E-Mails", "Angebote", "Rechnungen", "Termine"];

const Marquee = () => (
  <div className="overflow-hidden border-y border-border bg-card py-5" aria-label={items.join(", ")}>
    <div className="flex w-max animate-marquee gap-10 motion-reduce:animate-none" aria-hidden>
      {[...items, ...items, ...items, ...items].map((t, i) => (
        <span key={i} className="flex items-center gap-10 font-display text-2xl font-bold uppercase tracking-tight sm:text-3xl">
          {t} <span className="text-primary">·</span>
        </span>
      ))}
    </div>
  </div>
);

export default Marquee;
