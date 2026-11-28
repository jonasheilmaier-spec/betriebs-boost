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
        <h2 className="text-headline">Aktuell in der Erprobung</h2>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          Das System läuft derzeit im Pilotbetrieb bei einem Garten- und Landschaftsbaubetrieb in Bayern. Ich entwickle es gemeinsam mit dem Betrieb weiter, damit es im Alltag funktioniert und nicht nur im Büro.
        </p>
      </Reveal>
    </div>
  </section>
);

export default PracticeSection;
