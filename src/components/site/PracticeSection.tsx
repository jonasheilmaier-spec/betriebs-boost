import { ImageIcon } from "lucide-react";
import Reveal from "./Reveal";

const PracticeSection = () => (
  <section className="section">
    <div className="container-tight grid items-center gap-10 md:grid-cols-2">
      <Reveal>
        <div className="flex aspect-[4/3] flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-input bg-card text-muted-foreground">
          <ImageIcon className="h-8 w-8" />
          <span className="font-mono text-sm">[FOTO PILOTPROJEKT]</span>
        </div>
      </Reveal>
      <Reveal delay={100}>
        <h2 className="text-headline">Aus der <span className="text-primary">Praxis.</span></h2>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          Pilotprojekt im Garten- und Landschaftsbau: Der Papierrapport wird durch eine App ersetzt. Tagesberichte, Stunden und Fotos werden vom Handy erfasst, die Geschäftsführung erhält die Auswertung auf einen Blick. Aktuell in der Erprobung.
        </p>
        <blockquote className="mt-8 border-l-2 border-primary pl-5 font-mono text-sm text-muted-foreground">
          [ZITAT KUNDE – FOLGT]
        </blockquote>
      </Reveal>
    </div>
  </section>
);

export default PracticeSection;
