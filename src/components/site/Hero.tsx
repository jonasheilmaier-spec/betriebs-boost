import { Button } from "@/components/ui/button";
import { Camera, Check, Phone } from "lucide-react";
import { PHONE_TEL } from "@/lib/contact";

const Chip = ({ children, className }: { children: React.ReactNode; className: string }) => (
  <div className={`absolute z-10 rounded-full border border-border bg-card/90 px-3 py-1.5 text-xs font-semibold shadow-lg backdrop-blur ${className}`}>
    {children}
  </div>
);

const PhoneMockup = () => (
  <div className="relative mx-auto w-[270px] animate-float motion-reduce:animate-none">
    <Chip className="-left-12 -top-4 text-success">Bericht gesendet ✓</Chip>
    <Chip className="-right-12 top-28">3 Mails sortiert</Chip>
    <Chip className="-left-14 bottom-32">Stunden: <span className="text-primary">38,5 h</span></Chip>
    <div className="rounded-[2.5rem] border border-border bg-card p-3 shadow-2xl">
      <div className="rounded-[2rem] bg-background p-4">
        <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-muted" />
        <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Tagesbericht</p>
        <p className="mt-1 font-display text-lg font-bold leading-tight">Gartenanlage Huber, Freising</p>
        <p className="text-xs text-muted-foreground">Di, 14.10.</p>
        <ul className="mt-4 space-y-2 text-sm">
          {[["M. Bauer", "8,5 h"], ["S. Kraus", "8,0 h"], ["T. Wimmer", "6,5 h"]].map(([n, h]) => (
            <li key={n} className="flex justify-between rounded-lg border border-border bg-card px-3 py-2">
              <span>{n}</span><span className="font-semibold">{h}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex h-20 items-center justify-center gap-2 rounded-lg border border-dashed border-input text-xs text-muted-foreground">
          <Camera className="h-4 w-4" /> 4 Fotos
        </div>
        <div className="mt-4 flex h-12 items-center justify-center gap-2 rounded-xl bg-success font-semibold text-success-foreground">
          <Check className="h-4 w-4" /> Bericht abschicken
        </div>
        <p className="mt-3 text-center text-[10px] text-muted-foreground">Beispiel</p>
      </div>
    </div>
  </div>
);

const Hero = () => (
  <section id="top" className="relative overflow-hidden">
    <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[700px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,hsl(var(--primary)/0.28),transparent)]" />
    <div className="container-tight relative grid items-center gap-16 py-16 sm:py-24 lg:grid-cols-[1.2fr_1fr] lg:py-28">
      <div>
        <h1 className="text-display">
          Feierabend heißt <span className="text-primary">Feierabend.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          Ich automatisiere den Papierkram in Handwerksbetrieben: Berichte, Stunden, Mails, Angebote.
          Persönlich bei Ihnen vor Ort in Bayern. Ohne IT-Gedöns.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" className="h-14 rounded-full px-8 text-base font-semibold">
            <a href="#kontakt">Erstgespräch anfragen</a>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-14 rounded-full border-input bg-transparent px-8 text-base font-semibold hover:bg-card">
            <a href={PHONE_TEL}><Phone className="h-4 w-4" /> Direkt anrufen</a>
          </Button>
        </div>
        <p className="mt-5 text-sm text-muted-foreground">Kostenlos · Unverbindlich · Kein Verkaufsdruck</p>
      </div>
      <PhoneMockup />
    </div>
  </section>
);

export default Hero;
