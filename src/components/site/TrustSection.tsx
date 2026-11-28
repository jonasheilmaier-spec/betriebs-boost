import { KeyRound, Server, Hand, WifiOff } from "lucide-react";
import Reveal from "./Reveal";

const items = [
  { icon: KeyRound, title: "Ihre Daten, Ihre Konten" },
  { icon: Server, title: "Server in der EU" },
  { icon: Hand, title: "Bedienbar mit Arbeitshandschuhen" },
  { icon: WifiOff, title: "Läuft auch ohne Netz" },
];

const TrustSection = () => (
  <section className="section bg-card">
    <div className="container-tight">
      <Reveal><h2 className="text-headline">Bodenständig <span className="text-primary">gebaut.</span></h2></Reveal>
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, title }, i) => (
          <Reveal key={title} delay={i * 80}>
            <div className="flex h-full items-center gap-4 rounded-2xl border border-border bg-background p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/15">
                <Icon className="h-6 w-6 text-primary" />
              </span>
              <span className="text-lg font-semibold">{title}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default TrustSection;
