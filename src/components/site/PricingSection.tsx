import { Button } from "@/components/ui/button";
import Reveal from "./Reveal";

const plans = [
  { label: "Einrichtung (einmalig)", price: "ab 1.500 €", text: "Festes Angebot nach dem Erstgespräch, abhängig vom Umfang." },
  { label: "Betrieb und Support (monatlich)", price: "ab 300 €", text: "Inklusive Pflege, Support und Weiterentwicklung." },
];

const PricingSection = () => (
  <section id="preise" className="section bg-paper text-paper-foreground">
    <div className="container-tight">
      <Reveal><h2 className="text-headline text-paper-foreground">Transparente <span className="text-primary">Preise.</span></h2></Reveal>
      <div className="mt-14 grid gap-4 md:grid-cols-2">
        {plans.map((p, i) => (
          <Reveal key={p.label} delay={i * 100}>
            <div className="h-full rounded-lg border border-border bg-paper-card p-8 shadow-card">
              <p className="text-sm font-semibold uppercase tracking-widest text-paper-muted">{p.label}</p>
              <p className="mt-4 font-display text-5xl font-black sm:text-6xl">{p.price}</p>
              <p className="mt-3 text-lg text-paper-muted">{p.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xl font-semibold">4 Wochen testen. Danach monatlich kündbar. Kein Vertrag über Jahre.</p>
          <p className="mt-3 text-lg text-paper-muted">Ich nehme bis Frühjahr nur eine kleine Zahl an Betrieben auf, damit jeder Betrieb wirklich betreut wird.</p>
          <p className="mt-1 font-mono text-sm text-primary">[PREISE VOR VERÖFFENTLICHUNG PRÜFEN]</p>
        </div>
        <Button asChild size="lg" className="h-14 rounded-[10px] px-8 text-base font-semibold">
          <a href="#kontakt">Erstgespräch anfragen</a>
        </Button>
      </div>
    </div>
  </section>
);

export default PricingSection;
