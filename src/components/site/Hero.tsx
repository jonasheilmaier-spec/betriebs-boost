import { Button } from "@/components/ui/button";
import { Camera, Check, Phone, MessageCircle } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/contact";

const Chip = ({ children, className }: { children: React.ReactNode; className: string }) => (
  <div className={`absolute z-10 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold shadow-card ${className}`}>
    {children}
  </div>
);

const PhoneMockup = () => (
  <div className="relative mx-auto w-[270px]">
    <Chip className="-left-12 -top-4 text-muted-foreground">Bericht gesendet ✓</Chip>
    <Chip className="-right-12 top-28">3 Mails sortiert</Chip>
    <Chip className="-left-14 bottom-32">Stunden: <span className="text-foreground">38,5 h</span></Chip>
    <div className="rounded-[2.5rem] border border-border bg-muted p-3">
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
    <div className="container-tight relative grid items-center gap-16 py-16 sm:py-24 lg:grid-cols-[1.2fr_1fr] lg:py-28">
      <div>
        <h1 className="text-display">
          Weniger Büroarbeit. Mehr Zeit für Ihr <span className="text-primary">Handwerk.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          Tagesberichte, Stunden, Material und E-Mails werden direkt auf der Baustelle erfasst – statt abends am Küchentisch getippt.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button asChild size="lg" className="h-14 rounded-[10px] bg-primary px-8 text-base font-semibold">
            <a href="#kontakt">Kostenloses Gespräch (15 Min.)</a>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-14 rounded-[10px] border-input bg-card px-8 text-base font-semibold">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-4 w-4" /> Per WhatsApp schreiben</a>
          </Button>
        </div>
        <p className="mt-5 text-sm text-muted-foreground">Antwort in der Regel am selben Werktag.</p>
        <a href={PHONE_TEL} className="mt-3 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"><Phone className="h-4 w-4" /> {PHONE_DISPLAY}</a>
      </div>
      <PhoneMockup />
    </div>
  </section>
);

export default Hero;
